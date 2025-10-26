const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    //await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({ ...obj, owner: "68e27b540f0618a8fc176130" }));   //... -> spread operator that copies properties or elements from an existing object or array into a new one.
    await Listing.insertMany(initData.data);
    console.log("Data was initialized");
}
initDB();