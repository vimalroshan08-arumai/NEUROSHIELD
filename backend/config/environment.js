require("dotenv").config();

const config = {
    port: process.env.PORT || 5000,

    mongoURI:
        process.env.MONGO_URI ||
        "mongodb://127.0.0.1:27017/neuroshield",

    jwtSecret:
        process.env.JWT_SECRET ||
        "change-this-secret",

    jwtExpiresIn:
        process.env.JWT_EXPIRES_IN || "7d",

    nodeEnv:
        process.env.NODE_ENV || "development"
};

module.exports = config;