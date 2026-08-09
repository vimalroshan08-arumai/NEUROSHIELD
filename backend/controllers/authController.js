const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("../config/environment");

const users = [];

function createToken(user) {

    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role,
            name: user.name
        },
        config.jwtSecret,
        {
            expiresIn: config.jwtExpiresIn
        }
    );
}


// REGISTER
exports.register = async (req, res, next) => {

    try {

        const {
            name,
            email,
            password,
            role
        } = req.body;

        if (!name || !email || !password) {

            return res.status(400).json({
                success: false,
                message:
                    "Name, email and password are required"
            });
        }

        const existingUser = users.find(
            user =>
                user.email ===
                email.toLowerCase()
        );

        if (existingUser) {

            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user = {

            id: Date.now().toString(),

            name,

            email:
                email.toLowerCase(),

            password:
                hashedPassword,

            role:
                role || "user",

            createdAt:
                new Date()
        };

        users.push(user);

        const token =
            createToken(user);

        res.status(201).json({

            success: true,

            message:
                "NEUROSHIELD account created",

            token,

            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {

        next(error);
    }
};


// LOGIN
exports.login = async (req, res, next) => {

    try {

        const {
            email,
            password
        } = req.body;

        const user = users.find(
            item =>
                item.email ===
                email?.toLowerCase()
        );

        if (!user) {

            return res.status(401).json({
                success: false,
                message:
                    "Invalid email or password"
            });
        }

        const valid =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!valid) {

            return res.status(401).json({
                success: false,
                message:
                    "Invalid email or password"
            });
        }

        const token =
            createToken(user);

        res.json({

            success: true,

            message:
                "Login successful",

            token,

            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {

        next(error);
    }
};


// PROFILE
exports.profile = async (req, res) => {

    res.json({
        success: true,
        user: req.user
    });
};