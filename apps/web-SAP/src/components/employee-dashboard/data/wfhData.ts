import type{ WFHRequest } from '../types/wfh';

export const wfhRequests: WFHRequest[] = [
  {
    id: '1',
    date: '2025-11-03',
    reason: 'Doctor appointment in the morning',
    submittedOn: '2025-11-01',
    status: 'approved',
    hrFeedback: 'Approved by HR',
  },
  {
    id: '2',
    date: '2025-11-10',
    reason: 'Home repairs scheduled',
    submittedOn: '2025-11-06',
    status: 'pending',
  },
  {
    id: '3',
    date: '2025-10-28',
    reason: 'Personal matters',
    submittedOn: '2025-10S-25',
    status: 'rejected',
    hrFeedback: 'Insufficient notice provided',
  },
  {
    id: '4',
    date: '2025-11-15',
    reason: 'Family event',
    submittedOn: '2025-11-10',
    status: 'approved',
    hrFeedback: 'Approved by HR',
  },
];