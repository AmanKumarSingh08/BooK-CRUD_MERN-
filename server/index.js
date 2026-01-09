const express = require("express");
const databaseConnection = require("./database");
const router = require("./routes/book.routes");
const cors = require("cors");

databaseConnection();

const app = express();

// ✅ CORS FIRST
app.use(cors());

// ✅ Body parser
app.use(express.json());

// ✅ Routes
app.use("/book", router);

app.get("/", (req, res) => {
  res.send("Hello G");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Port is listening on ${PORT}`);
});
