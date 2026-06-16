import { Router } from "express";
import {
  getToken,
  handleWebhook,
  initiateCall,
  handleCallStatusCallback,
  sendSmsHandler,
  handleSmsWebhook,
  handleSmsStatusCallback,
  getCallHistoryHandler,
  getSmsHistoryHandler,
  getCallAnalyticsHandler,
} from "@repo/api-features";

const router = Router();

// ─── Voice Endpoints ─────────────────────────────────────────────────────────
router.get("/token", getToken);
router.post("/webhook", handleWebhook);
router.post("/call", initiateCall);
router.post("/status-callback", handleCallStatusCallback);
router.get("/calls", getCallHistoryHandler);
router.get("/analytics", getCallAnalyticsHandler);

// ─── SMS Endpoints ───────────────────────────────────────────────────────────
router.post("/sms/send", sendSmsHandler);
router.post("/sms/webhook", handleSmsWebhook);
router.post("/sms/status-callback", handleSmsStatusCallback);
router.get("/sms/history", getSmsHistoryHandler);

export default router;
