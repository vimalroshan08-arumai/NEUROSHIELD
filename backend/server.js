const express = require("express");
const cors = require("cors");

const config =
    require("./config/environment");

const connectDatabase =
    require("./config/database");

const errorHandler =
    require("./middleware/errorHandler");


const app =
    express();


// DATABASE
connectDatabase();


// MIDDLEWARE
app.use(cors());

app.use(
    express.json()
);

app.use(
    express.urlencoded({
        extended: true
    })
);


// --------------------------------
// ROOT
// --------------------------------

app.get("/", (req, res) => {

    res.json({

        success: true,

        project:
            "NEUROSHIELD",

        description:
            "Predictive AI Firewall with Attack-Chain Intelligence and Zero-Trust Enforcement",

        status:
            "running",

        version:
            "1.0.0"
    });
});


// --------------------------------
// API ROUTES
// --------------------------------

app.use(
    "/api/auth",
    require("./routes/authRoutes")
);


app.use(
    "/api/threats",
    require("./routes/threatRoutes")
);


app.use(
    "/api/devices",
    require("./routes/deviceRoutes")
);


app.use(
    "/api/firewall",
    require("./routes/firewallRoutes")
);


app.use(
    "/api/trust",
    require("./routes/trustRoutes")
);


app.use(
    "/api/incidents",
    require("./routes/incidentRoutes")
);


app.use(
    "/api/reports",
    require("./routes/reportRoutes")
);


// --------------------------------
// 404
// --------------------------------

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message:
            "NEUROSHIELD API endpoint not found"
    });
});


// --------------------------------
// ERROR HANDLER
// --------------------------------

app.use(
    errorHandler
);


// --------------------------------
// SERVER
// --------------------------------

app.listen(
    config.port,
    () => {

        console.log("");
        console.log(
            "======================================"
        );

        console.log(
            "       NEUROSHIELD BACKEND"
        );

        console.log(
            "======================================"
        );

        console.log(
            `Server: http://localhost:${config.port}`
        );

        console.log(
            "Predictive Threat Detection: ON"
        );

        console.log(
            "Attack-Chain Intelligence: ON"
        );

        console.log(
            "Zero-Trust Enforcement: ON"
        );

        console.log(
            "Dynamic Risk Scoring: ON"
        );

        console.log(
            "======================================"
        );
    }
);