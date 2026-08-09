const rules = [];


// CREATE RULE
exports.createRule = async (data) => {

    const rule = {

        id:
            Date.now().toString(),

        name:
            data.name || "Unnamed Rule",

        sourceIP:
            data.sourceIP || "any",

        destinationIP:
            data.destinationIP || "any",

        port:
            data.port || "any",

        protocol:
            data.protocol || "any",

        action:
            data.action || "deny",

        enabled:
            data.enabled !== false,

        priority:
            data.priority || 100,

        createdAt:
            new Date()
    };

    rules.push(rule);

    return rule;
};


// GET RULES
exports.getRules = () => {

    return rules;
};


// DELETE
exports.deleteRule = (id) => {

    const index =
        rules.findIndex(
            rule => rule.id === id
        );

    if (index === -1) {
        return false;
    }

    rules.splice(index, 1);

    return true;
};


// CHECK TRAFFIC
exports.checkTraffic = (traffic) => {

    const matchingRule =
        rules.find(rule => {

            const sourceMatch =
                rule.sourceIP === "any" ||
                rule.sourceIP ===
                traffic.sourceIP;

            const destinationMatch =
                rule.destinationIP === "any" ||
                rule.destinationIP ===
                traffic.destinationIP;

            const portMatch =
                rule.port === "any" ||
                String(rule.port) ===
                String(traffic.port);

            return (
                rule.enabled &&
                sourceMatch &&
                destinationMatch &&
                portMatch
            );
        });


    if (!matchingRule) {

        return {

            allowed: true,

            action:
                "allow",

            reason:
                "No blocking rule matched"
        };
    }


    return {

        allowed:
            matchingRule.action === "allow",

        action:
            matchingRule.action,

        rule:
            matchingRule
    };
};