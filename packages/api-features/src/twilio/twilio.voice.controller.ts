import type { Request, Response } from "express";
import {
  generateAccessToken,
  buildBridgeTwiML,
  initiateBridgeCall,
  sendSms,
  getCallHistory,
  getSmsHistory,
  getCallAnalytics,
} from "./twilio.voice.service";
import { prisma } from "@repo/api-configs";

// ─── GET /voice/token ────────────────────────────────────────────────────────
export const getToken = (req: Request, res: Response): void => {
  try {
    const identity = (req as any).user?.id?.toString() ?? "crm-agent";
    const token = generateAccessToken(identity);
    res.json({ token, identity });
  } catch (err) {
    console.error("[Voice] Token generation failed:", err);
    res.status(500).json({ error: "Could not generate access token" });
  }
};

// ─── POST /voice/webhook ─────────────────────────────────────────────────────
export const handleWebhook = (req: Request, res: Response): void => {
  try {
    const contactPhone =
      (req.query.contact as string) ?? (req.body.To as string) ?? "";
    const twimlXml = buildBridgeTwiML(contactPhone);
    res.type("text/xml").send(twimlXml);
  } catch (err) {
    console.error("[Voice] Webhook handler failed:", err);
    res
      .type("text/xml")
      .status(500)
      .send(
        "<Response><Say>An error occurred. Please try again.</Say></Response>",
      );
  }
};

// ─── POST /voice/call ────────────────────────────────────────────────────────
export const initiateCall = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { to, agentPhone, agentId } = req.body as {
      to: string;
      agentPhone: string;
      agentId: string;
    };

    if (!to || !agentPhone || !agentId) {
      res.status(400).json({
        error: "`to`, `agentPhone`, and `agentId` are required",
      });
      return;
    }

    const baseUrl = process.env.VITE_API_URL ?? "http://localhost:8000";
    const result = await initiateBridgeCall(agentPhone, to, baseUrl, agentId);

    res.json({ callSid: result.callSid, status: result.status });
  } catch (err: any) {
    console.error("[Voice] Outbound call failed:", err?.message ?? err);
    res.status(500).json({ error: err?.message ?? "Could not initiate call" });
  }
};

// ─── POST /voice/status-callback ─────────────────────────────────────────────
export const handleCallStatusCallback = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { CallSid, CallStatus, Duration, RecordingUrl } = req.body;

    const duration = Duration ? parseInt(Duration, 10) : 0;

    await prisma.callLog.updateMany({
      where: { callSid: CallSid },
      data: {
        status: CallStatus,
        duration,
        recordingUrl: RecordingUrl ?? undefined,
      },
    });

    res.status(204).send();
  } catch (err) {
    console.error("[Voice] Status callback failed:", err);
    res.status(500).send();
  }
};

// ─── POST /sms/send ──────────────────────────────────────────────────────────
export const sendSmsHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { to, body, agentId, contactId } = req.body as {
      to: string;
      body: string;
      agentId: string;
      contactId?: string;
    };

    if (!to || !body || !agentId) {
      res
        .status(400)
        .json({ error: "`to`, `body`, and `agentId` are required" });
      return;
    }

    const result = await sendSms(to, body, agentId, contactId);
    res.json({ messageSid: result.messageSid, status: result.status });
  } catch (err: any) {
    console.error("[SMS] Send failed:", err?.message ?? err);
    res.status(500).json({ error: err?.message ?? "Could not send SMS" });
  }
};

// ─── POST /sms/webhook ───────────────────────────────────────────────────────
export const handleSmsWebhook = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { From, To, Body, MessageSid } = req.body;

    const contact = await prisma.contact.findFirst({
      where: { phone: From },
      select: { id: true },
    });

    await prisma.messageLog.create({
      data: {
        messageSid,
        from: From,
        to: To,
        agentId: "",
        contactId: contact?.id ?? undefined,
        body: Body ?? "",
        direction: "inbound",
        status: "received",
      },
    });

    res.status(204).send();
  } catch (err) {
    console.error("[SMS] Webhook failed:", err);
    res.status(500).send();
  }
};

// ─── POST /sms/status-callback ───────────────────────────────────────────────
export const handleSmsStatusCallback = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { MessageSid, MessageStatus } = req.body;

    await prisma.messageLog.updateMany({
      where: { messageSid: MessageSid },
      data: { status: MessageStatus },
    });

    res.status(204).send();
  } catch (err) {
    console.error("[SMS] Status callback failed:", err);
    res.status(500).send();
  }
};

// ─── GET /voice/calls ────────────────────────────────────────────────────────
export const getCallHistoryHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { agentId, contactId } = req.query;
    const calls = await getCallHistory(
      agentId as string | undefined,
      contactId as string | undefined,
    );
    res.json(calls);
  } catch (err) {
    console.error("[Voice] Get call history failed:", err);
    res.status(500).json({ error: "Could not fetch call history" });
  }
};

// ─── GET /sms/history ────────────────────────────────────────────────────────
export const getSmsHistoryHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { agentId, contactId } = req.query;
    const messages = await getSmsHistory(
      agentId as string | undefined,
      contactId as string | undefined,
    );
    res.json(messages);
  } catch (err) {
    console.error("[SMS] Get SMS history failed:", err);
    res.status(500).json({ error: "Could not fetch SMS history" });
  }
};

// ─── GET /voice/analytics ────────────────────────────────────────────────────
export const getCallAnalyticsHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { startDate, endDate } = req.query;
    const analytics = await getCallAnalytics(
      startDate ? new Date(startDate as string) : undefined,
      endDate ? new Date(endDate as string) : undefined,
    );
    res.json(analytics);
  } catch (err) {
    console.error("[Voice] Get analytics failed:", err);
    res.status(500).json({ error: "Could not fetch analytics" });
  }
};
