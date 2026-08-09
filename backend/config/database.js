const mongoose = require("mongoose");
const config = require("./environment");

async function connectDatabase() {
    try {
        await mongoose.connect(config.mongoURI);

        console.log("--------------------------------");
        console.log("NEUROSHIELD DATABASE CONNECTED");
        console.log("--------------------------------");
    } catch (error) {
        console.error(
            "Database connection failed:",
            error.message
        );

        process.exit(1);
    }
}

module.exports = connectDatabase;