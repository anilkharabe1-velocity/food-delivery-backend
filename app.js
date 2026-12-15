import express from "express";

const app = express();

// application level middleware
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "okey",
    message: "everything is fine",
  });
});

export default app;
