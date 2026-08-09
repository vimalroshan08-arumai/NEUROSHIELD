USE neuroshield;

ALTER TABLE threats
ADD COLUMN attack_chain_confidence
DECIMAL(5,2)
DEFAULT 0;