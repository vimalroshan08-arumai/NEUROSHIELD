const notifications = [];

exports.sendNotification = async ({
    message,
    severity = "info",
    userId = null
}) => {

    const notification = {

        id:
            Date.now().toString(),

        userId,

        message,

        severity,

        read:
            false,

        createdAt:
            new Date()
    };

    notifications.push(
        notification
    );

    console.log(
        `[NEUROSHIELD ${severity.toUpperCase()}] ${message}`
    );

    return notification;
};


exports.getNotifications = () => {

    return notifications;
};