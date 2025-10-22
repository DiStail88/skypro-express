const express = require("express");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const cors = require("cors");
const mongoose = require("mongoose");
const userRouter = require("./routers/users");
const bookRouter = require("./routers/books");
const loggerOne = require("./middleware/loggerOne");
const loggerTwo = require("./middleware/loggerTwo");

dotenv.config();

const app = express();

const {
  PORT = 3000,
  API_URL = "http://127.0.0.1",
  MONGO_URL = "mongodb://127.0.0.1:27017/mydatabase",
} = process.env;

// Подключение к MongoDB
mongoose
  .connect(MONGO_URL)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

const helloWorld = (request, response) => {
  response.status(200);
  response.send("Hello, World!");
};

app.use(cors());
app.use(loggerOne);
app.use(loggerTwo);
app.use(bodyParser.json());

app.get("/", helloWorld);
app.post("/", (request, response) => {
  response.status(200);
  response.send("Hello from POST");
});


app.use("/", userRouter);
app.use("/", bookRouter);


app.listen(PORT, () => {
  console.log(`Сервер запущен по адресу ${API_URL}:${PORT}`);
});
