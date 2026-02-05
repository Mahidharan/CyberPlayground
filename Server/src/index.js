import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = 8000;

connectDB();

app.listen(PORT, "0.0.0.0", () => {
  console.log("Backend running on 8000");
});
