import twilio from "twilio";
import VoiceResponse from "twilio/lib/twiml/VoiceResponse";
import { twilioConfig, prisma } from "@repo/api-configs";

const {
  accountSid,
  authToken,
  apiKey,
  apiSecret,
  twimlAppSid,
  phoneNumber,
  callTimeout,
  tokenTtl,
  recordCalls,
} = twilioConfig;

export const twilioClient = twilio(accountSid, authToken);

// ─── Generate Access Token ───────────────────────────────────────────────────
export const generateAccessToken = (identity: string): string => {
  const AccessToken = twilio.jwt.AccessToken;
  const VoiceGrant = AccessToken.VoiceGrant;

  const voiceGrant = new VoiceGrant({
    outgoingApplicationSid: twimlAppSid,
    incomingAllow: true,
  });

  const token = new AccessToken(accountSid, apiKey, apiSecret, {
    identity,
    ttl: tokenTtl,
  });

  token.addGrant(voiceGrant);
  return token.toJwt();
};

// ─── Build TwiML to bridge agent → contact ───────────────────────────────────
export const buildBridgeTwiML = (contactPhone: string): string => {
  const response = new VoiceResponse();
  response.say("Connecting you now.");
  const dial = response.dial({
    callerId: phoneNumber,
    timeout: callTimeout,
    ...(recordCalls && { record: "record-from-answer" }),
  });
  dial.number(contactPhone);
  return response.toString();
};

// ─── Initiate call: agent first, then bridge to contact ──────────────────────
export const initiateBridgeCall = async (
  agentPhone: string,
  contactPhone: string,
  webhookBaseUrl: string,
  agentId: string,
) => {
  const call = await twilioClient.calls.create({
    to: agentPhone,
    from: phoneNumber,
    url: `${webhookBaseUrl}/voice/webhook?contact=${encodeURIComponent(contactPhone)}`,
    statusCallback: `${webhookBaseUrl}/voice/status-callback`,
    statusCallbackEvent: ["completed"],
    timeout: callTimeout,
  });

  await prisma.callLog.create({
    data: {
      callSid: call.sid,
      from: phoneNumber,
      to: contactPhone,
      agentId,
      direction: "outbound",
      status: "initiated",
    },
  });

  return { callSid: call.sid, status: call.status };
};

// ─── Send SMS ────────────────────────────────────────────────────────────────
export const sendSms = async (
  to: string,
  body: string,
  agentId: string,
  contactId?: string,
) => {
  const message = await twilioClient.messages.create({
    to,
    from: phoneNumber,
    body,
    statusCallback: `${process.env.VITE_API_URL}/sms/status-callback`,
  });

  await prisma.messageLog.create({
    data: {
      messageSid: message.sid,
      from: phoneNumber,
      to,
      agentId,
      contactId: contactId ?? null,
      body,
      direction: "outbound",
      status: message.status ?? "queued",
    },
  });

  return { messageSid: message.sid, status: message.status };
};

// ─── Get call history ────────────────────────────────────────────────────────
export const getCallHistory = async (agentId?: string, contactId?: string) => {
  const where: Record<string, unknown> = {};
  if (agentId) where.agentId = agentId;
  if (contactId) where.contactId = contactId;

  return prisma.callLog.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { agent: { select: { name: true, email: true } } },
  });
};

// ─── Get SMS history ─────────────────────────────────────────────────────────
export const getSmsHistory = async (agentId?: string, contactId?: string) => {
  const where: Record<string, unknown> = {};
  if (agentId) where.agentId = agentId;
  if (contactId) where.contactId = contactId;

  return prisma.messageLog.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { agent: { select: { name: true, email: true } } },
  });
};

// ─── Get call analytics ──────────────────────────────────────────────────────
export const getCallAnalytics = async (startDate?: Date, endDate?: Date) => {
  const where: Record<string, unknown> = {};
  if (startDate || endDate) {
    where.createdAt = {
      ...(startDate && { gte: startDate }),
      ...(endDate && { lte: endDate }),
    };
  }

  const [totalCalls, completedCalls, totalDuration, byStatus, byAgent] =
    await Promise.all([
      prisma.callLog.count({ where }),
      prisma.callLog.count({ where: { ...where, status: "completed" } }),
      prisma.callLog.aggregate({
        where: { ...where, status: "completed" },
        _sum: { duration: true },
      }),
      prisma.callLog.groupBy({
        by: ["status"],
        where,
        _count: true,
      }),
      prisma.callLog.groupBy({
        by: ["agentId"],
        where,
        _count: true,
        _sum: { duration: true },
      }),
    ]);

  return {
    totalCalls,
    completedCalls,
    totalDurationSeconds: totalDuration._sum.duration ?? 0,
    byStatus,
    byAgent,
  };
};
