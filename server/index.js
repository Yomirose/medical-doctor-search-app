const express = require("express");
const cors = require("cors")
const app =express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const userRoutes = require("./routes/userRoutes")
const cookieParser = require("cookie-parser");



dotenv.config();

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("DB Connection Successful!");
    console.log("Connected to:", mongoose.connection.name);
})
.catch((err) => {
    console.log(err);
});

// API
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
  }));
app.use(express.json());
app.use(cookieParser());
app.use("/api", userRoutes)


app.listen(process.env.PORT || 5000, () => {
    console.log("Backend server is running!");
})