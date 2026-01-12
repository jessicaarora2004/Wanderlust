// data initialization
const mongoose = require("mongoose");
const initData = require("./data.js");
const listings = require("../models/listings.js");

const mongourl ="mongodb://127.0.0.1:27017/wanderlust";

async function main(){
    await mongoose.connect(mongourl);// Connecting to MongoDB
}

const initDB = async()=>{
    await listings.deleteMany({});//deleting random listings or data
    await listings.insertMany(initData.data);//initData is the object here
    console.log("Database initialized with sample data");
    console.log("Data:", initData.data);
};

// ✅ Only one call
main().then(async ()=>{
    console.log("Connected to MongoDB");
    await initDB();
}).catch((err)=>{
    console.error("Error connecting to MongoDB", err);
});

