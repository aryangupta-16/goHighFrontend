export type UserRole = 'traveller' | 'operator' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  location: string;
  avatar: string;
  joined: string; // ISO date
  treksCompleted?: number;
  operatorId?: string; // Link to operators data when role is operator
  isVerified?: boolean;
}

export const users: User[] = [
  {
    id: 'u-001',
    name: 'Aarav Mehta',
    email: 'aarav.mehta@example.com',
    role: 'traveller',
    location: 'Mumbai, India',
    avatar: '/assets/avatars/aarav.png',
    joined: '2023-02-14',
    treksCompleted: 3,
  },
  {
    id: 'u-002',
    name: 'Zara Khan',
    email: 'zara.khan@example.com',
    role: 'traveller',
    location: 'Bengaluru, India',
    avatar: '/assets/avatars/zara.png',
    joined: '2023-08-21',
    treksCompleted: 5,
  },
  {
    id: 'u-003',
    name: 'Rohan Gupta',
    email: 'rohan.gupta@example.com',
    role: 'traveller',
    location: 'Delhi, India',
    avatar: '/assets/avatars/rohan.png',
    joined: '2024-01-10',
    treksCompleted: 1,
  },
  {
    id: 'u-101',
    name: 'Summit Adventures',
    email: 'ops@summitadventures.com',
    role: 'operator',
    location: 'Manali, India',
    avatar: '/assets/operators/summit-adventures.jpg',
    joined: '2022-06-05',
    operatorId: 'op-001',
    isVerified: true,
  },
  {
    id: 'u-102',
    name: 'Himalaya Treks Co.',
    email: 'hello@himalayatreks.co',
    role: 'operator',
    location: 'Dehradun, India',
    avatar: '/assets/operators/himalaya-treks.jpg',
    joined: '2023-03-18',
    operatorId: 'op-002',
    isVerified: false,
  },
  {
    id: 'u-900',
    name: 'Priya Sharma',
    email: 'priya.sharma@gohigh.com',
    role: 'admin',
    location: 'Remote',
    avatar: '/assets/avatars/admin-priya.png',
    joined: '2021-11-30',
    isVerified: true,
  },
];
