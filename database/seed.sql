USE neuroshield;


INSERT INTO users
(
    name,
    email,
    password_hash,
    role
)
VALUES
(
    'NEUROSHIELD Admin',
    'admin@neuroshield.local',
    'CHANGE_THIS_HASH',
    'admin'
);


INSERT INTO firewall_rules
(
    rule_name,
    source_ip,
    destination_ip,
    port,
    protocol,
    action,
    priority,
    enabled
)
VALUES
(
    'Monitor Suspicious Traffic',
    'any',
    'any',
    'any',
    'monitor',
    50,
    TRUE
);


INSERT INTO firewall_rules
(
    rule_name,
    source_ip,
    destination_ip,
    port,
    protocol,
    action,
    priority,
    enabled
)
VALUES
(
    'Protect SSH',
    'any',
    'any',
    '22',
    'TCP',
    'monitor',
    20,
    TRUE
);