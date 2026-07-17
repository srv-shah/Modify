const mongoose = require("mongoose");

const connectDB = () => {
    mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("connected to databse successfully");
    })
    .catch(err => {
        console.log("Error while connecting to database: ", err.message);
        
    })
}

module.exports = connectDB;