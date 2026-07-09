import type { CallRecord } from '../types/calls.types';

export const MOCK_CALLS: CallRecord[] = [
  {
    id: '1',
    contactName: 'Mary Lopez',
    type: 'outgoing',
    timestamp: '2019-10-13T14:30:00.000Z',
  },
  {
    id: '2',
    contactName: 'Sabrina Holt',
    type: 'incoming',
    timestamp: '2019-10-13T11:15:00.000Z',
  },
  {
    id: '3',
    contactName: 'Karen Castillo',
    type: 'missed',
    timestamp: '2019-10-12T18:45:00.000Z',
  },
  {
    id: '4',
    contactName: 'Jamie Franco',
    type: 'missed',
    timestamp: '2019-10-12T09:20:00.000Z',
  },
  {
    id: '5',
    contactName: 'Michael Chen',
    type: 'incoming',
    timestamp: '2019-10-11T16:00:00.000Z',
  },
  {
    id: '6',
    contactName: 'Sarah Williams',
    type: 'outgoing',
    timestamp: '2019-10-11T08:30:00.000Z',
  },
  {
    id: '7',
    contactName: 'David Park',
    type: 'incoming',
    timestamp: '2019-10-10T20:10:00.000Z',
  },
  {
    id: '8',
    contactName: 'Emma Johnson',
    type: 'missed',
    timestamp: '2019-10-10T07:55:00.000Z',
  },
];
