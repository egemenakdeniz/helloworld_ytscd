import express from "express";

const app = express();
const PORT = 8000;

app.get("/hello", (req ,res) => {
  res.json({ message: `Egemen` });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});