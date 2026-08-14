/**
 * Demo server abstraction to switch API mode without touching UI code.
 *
 * @module mock/mock-server
 */

import { mockApiRequest } from './mock-api.js';
import { APP_CONFIG } from '../utils/constants.js';

export const mockServer = {
  enabled: APP_CONFIG.ENABLE_MOCK_API,
  request: mockApiRequest,
};
