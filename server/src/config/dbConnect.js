const mongoose = require("mongoose");


const dbConnet = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URL);
        console.log(`database connected : ${connection.connection.name}`);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }

};

module.exports = dbConnet;