export const twilioConfig = {
  accountSid: process.env.TWILIO_ACCOUNT_SID!,
  authToken: process.env.TWILIO_AUTH_TOKEN!,
  apiKey: process.env.TWILIO_API_KEY!,
  apiSecret: process.env.TWILIO_API_SECRET!,
  twimlAppSid: process.env.TWILIO_TWIML_APP_SID!,
  phoneNumber: process.env.TWILIO_PHONE_NUMBER!,
  callTimeout: 30,
  tokenTtl: 3600,
  recordCalls: process.env.TWILIO_RECORD_CALLS === 'true',
};
