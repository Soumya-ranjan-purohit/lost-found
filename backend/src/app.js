import express from "express";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5500", // if you open frontend using Live Server (VS Code)
      "http://127.0.0.1:5500", // sometimes VS Code uses this URL
      "http://localhost:5173", // if you run frontend using Vite
    ],
    credentials: true,
  })
);

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));

// Routes
import lostItemRouter from "./routes/lostItem.routes.js";
import foundItemRouter from "./routes/foundItem.routes.js";

app.use("/api/v1/lost", lostItemRouter);
app.use("/api/v1/found", foundItemRouter);

export { app };
