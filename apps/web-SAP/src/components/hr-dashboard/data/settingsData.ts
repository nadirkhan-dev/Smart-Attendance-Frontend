import type{ WorkspaceSettings } from '../types/settingsTypes';

export const initialSettings: WorkspaceSettings = {
  companyName: 'Algotix AI',
  defaultTimezone: 'UTC-08:00 (Pacific Time)',
  workWeek: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  checkInWindow: {
    start: '09:00',
    end: '09:30',
  },
};