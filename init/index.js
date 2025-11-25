const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const Mongo_url = "mongodb://127.0.0.1:27017/wanderlust";
 
async function main() {
    await mongoose.connect(Mongo_url);
}

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

const initDB = async () =>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj,owner: '691f02892825e10e5a720ba1',}));
    await Listing.insertMany(initData.data);
    console.log("data was initialize");
}

initDB();