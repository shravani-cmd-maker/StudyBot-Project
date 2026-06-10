const express = require("express");
const cors = require("cors");
require("dotenv").config();
const chatRoutes = require("./routes/chatRoutes");

const connectDB = require("./config/db");

const fileRoutes = require("./routes/fileRoutes");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/files", fileRoutes);
app.use("/api/chat", chatRoutes);

connectDB();

const PORT = process.env.PORT;

app.get("/", (req, res) => {
  res.send("DocBot Backend Running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});