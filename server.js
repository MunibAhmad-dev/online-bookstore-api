require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

app.use(logger);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err, ));

app.use("/api/books", require("./routes/books"));


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found"
  });
});
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});