/**
 * Mock data for demo/development mode.
 *
 * @module mock/mock-data
 */

export const mockData = {
  user: {
    id: 'USR-1001',
    name: 'Maya Thompson',
    email: 'maya.thompson@neuroshield.io',
    roles: ['ADMIN'],
    status: 'ACTIVE',
    createdAt: '2025-01-10T08:00:00Z',
  },
  dashboard: {
    overview: {
      activeThreats: 18,
      criticalIncidents: 3,
      monitoredDevices: 246,
      networkEvents: 1421,
      averageTrustScore: 62,
      predictedAttacks: 9,
      blockedActions: 21,
    },
    recentThreats: [
      {
        id: 'THR-2041',
        name: 'Credential Dumping',
        severity: 'CRITICAL',
        confidence: 94,
        status: 'ACTIVE',
        attackStage: 'Privilege Escalation',
        createdAt: '2026-08-14T10:20:00Z',
      },
      {
        id: 'THR-2042',
        name: 'Unusual Login',
        severity: 'HIGH',
        confidence: 86,
        status: 'MONITORING',
        attackStage: 'Execution',
        createdAt: '2026-08-14T09:45:00Z',
      },
    ],
    trust: {
      entityId: 'device-22',
      score: 41,
      previousScore: 82,
      riskLevel: 'HIGH',
      factors: ['Failed authentication', 'Abnormal network behavior', 'Privilege escalation attempt'],
      timestamp: '2026-08-14T10:25:00Z',
    },
    attackChain: {
      stages: [
        { name: 'Failed Login', status: 'completed', confidence: 90 },
        { name: 'Unusual Login', status: 'completed', confidence: 92 },
        { name: 'Privilege Escalation', status: 'active', confidence: 87 },
        { name: 'Lateral Movement', status: 'predicted', confidence: 87 },
      ],
    },
  },
  threats: [
    {
      id: 'THR-2041',
      name: 'Credential Dumping',
      severity: 'CRITICAL',
      confidence: 94,
      status: 'ACTIVE',
      attackStage: 'Privilege Escalation',
      userId: 'USR-1002',
      deviceId: 'DEV-401',
      technique: 'T1003',
      createdAt: '2026-08-14T10:20:00Z',
      recommendedAction: 'Isolate host',
    },
    {
      id: 'THR-2042',
      name: 'Unusual Login',
      severity: 'HIGH',
      confidence: 86,
      status: 'MONITORING',
      attackStage: 'Execution',
      userId: 'USR-1007',
      deviceId: 'DEV-205',
      technique: 'T1078',
      createdAt: '2026-08-14T09:45:00Z',
      recommendedAction: 'Verify session',
    },
  ],
  devices: [
    { id: 'DEV-401', hostname: 'FIN-OPS-3', ipAddress: '10.12.44.18', macAddress: 'AA:BB:CC:DD:EE:01', userId: 'USR-1002', trustScore: 41, riskLevel: 'HIGH', status: 'ISOLATED', lastSeen: '2026-08-14T10:27:00Z' },
    { id: 'DEV-205', hostname: 'ENG-WS-22', ipAddress: '10.12.50.88', macAddress: 'AA:BB:CC:DD:EE:02', userId: 'USR-1007', trustScore: 62, riskLevel: 'CAUTION', status: 'ACTIVE', lastSeen: '2026-08-14T10:26:00Z' },
  ],
  users: [
    { id: 'USR-1002', name: 'Nora Patel', email: 'nora.patel@neuroshield.io', roles: ['ADMIN'], status: 'ACTIVE', lastActivity: '2026-08-14T10:28:00Z' },
    { id: 'USR-1007', name: 'Jonas Reed', email: 'jonas.reed@neuroshield.io', roles: ['SECURITY_ANALYST'], status: 'ACTIVE', lastActivity: '2026-08-14T10:12:00Z' },
  ],
  networkEvents: [
    { id: 'NET-887', timestamp: '2026-08-14T10:20:00Z', user: 'Nora Patel', device: 'FIN-OPS-3', ip: '10.12.44.18', event: 'Failed login burst', severity: 'CRITICAL', trustScore: 41, action: 'Blocked session' },
    { id: 'NET-888', timestamp: '2026-08-14T10:18:00Z', user: 'Jonas Reed', device: 'ENG-WS-22', ip: '10.12.50.88', event: 'Unusual login to privileged region', severity: 'HIGH', trustScore: 62, action: 'Verified' },
  ],
  policies: [
    { id: 'POL-12', name: 'Privilege-Access Gate', priority: 'HIGH', status: 'ACTIVE', action: 'RESTRICT', targetUsers: ['USR-1002'], targetDevices: ['DEV-401'], createdBy: 'Maya Thompson', updatedAt: '2026-08-14T10:00:00Z' },
  ],
  actions: [
    { id: 'ACT-9001', type: 'ISOLATE', targetId: 'DEV-401', reason: 'Privilege escalation attempt', confidence: 91, status: 'PENDING_APPROVAL', createdAt: '2026-08-14T10:24:00Z' },
  ],
  incidents: [
    { id: 'INC-500', name: 'Credential Abuse Attempt', severity: 'CRITICAL', status: 'OPEN', createdAt: '2026-08-14T10:20:00Z' },
  ],
  auditLogs: [
    { id: 'AUD-1', who: 'Maya Thompson', what: 'Policy modified', when: '2026-08-14T10:00:00Z', target: 'POL-12', reason: 'Privilege escalation risk' },
  ],
};
