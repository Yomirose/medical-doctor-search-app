const express = require("express");
const app =express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const userRoutes = require("./routes/userRoutes")


dotenv.config();

mongoose
.connect(process.env.MONGO_URL)
.then(() => console.log("DB Connection Successfull!"))
.catch((err) => {
    console.log(err);
});

// API
app.use(express.json());
app.use("/api", userRoutes)

app.listen(process.env.PORT || 5000, () => {
    console.log("Backend server is running!");
})