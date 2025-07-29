import express from "express";
import cors from "cors";
import profileRoutes from "./routes/profileroutes";

const app = express();

app.use(cors()); // ✅ Enables cross-origin access
app.use(express.json());

// ✅ Make sure this is before any API routes
app.get("/", (req, res) => {
  res.send("✅ API is running!");
});

app.use("/api/profile", profileRoutes);

export default app;
