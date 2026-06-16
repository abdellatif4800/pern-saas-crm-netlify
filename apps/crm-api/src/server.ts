import "dotenv/config";
import express, { type Request, type Response } from "express";
import { auth, fromNodeHeaders, toNodeHandler } from "@repo/api-configs";
import cors from "cors";
import contactsRoutes from "./routes/contacts.routes";
import dealsRoutes from "./routes/deals.routes";
import employeesRoutes from "./routes/employees.routes";
import voiceRoutes from "./routes/twilio.voice.routes";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.all("/api/auth/*splat", toNodeHandler(auth));

app.get("/api/me", async (req, res) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });

  // console.log("Session Data:", session);

  return res.json(session);
});

//----------------------------------------------------

app.use(express.json());

app.use("/api", contactsRoutes);
app.use("/api", dealsRoutes);
app.use("/api", employeesRoutes);
app.use("/api/voice", voiceRoutes);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
