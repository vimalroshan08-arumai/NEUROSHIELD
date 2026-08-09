const devices = [];


// REGISTER DEVICE
exports.register = async (
    req,
    res,
    next
) => {

    try {

        const {
            name,
            ipAddress,
            macAddress,
            operatingSystem,
            location,
            owner
        } = req.body;

        if (!name || !ipAddress) {

            return res.status(400).json({

                success: false,

                message:
                    "Device name and IP address are required"
            });
        }

        const device = {

            id:
                Date.now().toString(),

            name,

            ipAddress,

            macAddress:
                macAddress || null,

            operatingSystem:
                operatingSystem || "unknown",

            location:
                location || "unknown",

            owner:
                owner || null,

            status:
                "online",

            trustScore:
                50,

            registeredAt:
                new Date()
        };

        devices.push(device);

        res.status(201).json({

            success: true,

            message:
                "Device registered",

            device
        });

    } catch (error) {

        next(error);
    }
};


// GET DEVICES
exports.getAll = async (
    req,
    res,
    next
) => {

    try {

        res.json({

            success: true,

            count:
                devices.length,

            devices
        });

    } catch (error) {

        next(error);
    }
};


// GET DEVICE
exports.getOne = async (
    req,
    res,
    next
) => {

    try {

        const device =
            devices.find(
                item =>
                    item.id ===
                    req.params.id
            );

        if (!device) {

            return res.status(404).json({

                success: false,

                message:
                    "Device not found"
            });
        }

        res.json({

            success: true,

            device
        });

    } catch (error) {

        next(error);
    }
};