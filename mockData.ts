import { Student, Stats } from './types';

export const MOCK_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'Rahul Kumar',
    roomNumber: '302',
    phone: '+91 98765 43210',
    joinDate: '12 Aug 2024',
    subscriptionType: 'Both',
    balance: -500,
    status: 'Active',
    avatarColor: '#E53935',
    email: 'rahul.k@example.com',
    emergencyContact: '+91 98765 43211',
    attendanceRate: 85,
    attendanceHistory: {
      '2026-01-01': 'present',
      '2026-01-02': 'present',
      '2026-01-03': 'absent',
      '2026-01-04': 'present',
      '2026-01-05': 'present',
    }
  },
  {
    id: '2',
    name: 'Anjali Singh',
    roomNumber: '204',
    phone: '+91 98765 12345',
    joinDate: '15 Sep 2024',
    subscriptionType: 'Lunch Only',
    balance: 0,
    status: 'Active',
    avatarColor: '#1E88E5',
    email: 'anjali.s@example.com',
    emergencyContact: '+91 98765 12346',
    attendanceRate: 92,
    attendanceHistory: {
      '2026-01-01': 'present',
      '2026-01-02': 'present',
      '2026-01-04': 'present',
    }
  },
  {
    id: '3',
    name: 'Vikram Malhotra',
    roomNumber: '101',
    phone: '+91 98765 67890',
    joinDate: '01 Jan 2024',
    subscriptionType: 'Both',
    balance: 1200,
    status: 'Active',
    avatarColor: '#43A047',
    email: 'vikram.m@example.com',
    emergencyContact: '+91 98765 67891',
    attendanceRate: 78,
    attendanceHistory: {
      '2026-01-01': 'absent',
      '2026-01-03': 'present',
    }
  },
  {
    id: '4',
    name: 'Sneha Gupta',
    roomNumber: '205',
    phone: '+91 98765 11223',
    joinDate: '20 Oct 2024',
    subscriptionType: 'Dinner Only',
    balance: -150,
    status: 'Inactive',
    avatarColor: '#FB8C00',
    email: 'sneha.g@example.com',
    emergencyContact: '+91 98765 11224',
    attendanceRate: 45,
    attendanceHistory: {}
  },
  {
    id: '5',
    name: 'Arjun Reddy',
    roomNumber: '305',
    phone: '+91 98765 33445',
    joinDate: '10 Nov 2024',
    subscriptionType: 'Both',
    balance: 0,
    status: 'Active',
    avatarColor: '#8E24AA',
    email: 'arjun.r@example.com',
    emergencyContact: '+91 98765 33446',
    attendanceRate: 95,
    attendanceHistory: {
      '2026-01-05': 'present'
    }
  },
  {
    id: '6',
    name: 'Priya Sharma',
    roomNumber: '102',
    phone: '+91 98765 55667',
    joinDate: '05 Dec 2024',
    subscriptionType: 'Lunch Only',
    balance: 500,
    status: 'Active',
    avatarColor: '#00ACC1',
    email: 'priya.s@example.com',
    emergencyContact: '+91 98765 55668',
    attendanceRate: 88,
    attendanceHistory: {}
  },
  {
    id: '7',
    name: 'Rohan Das',
    roomNumber: '401',
    phone: '+91 98765 77889',
    joinDate: '15 Jan 2024',
    subscriptionType: 'Both',
    balance: -2000,
    status: 'Active',
    avatarColor: '#F4511E',
    email: 'rohan.d@example.com',
    emergencyContact: '+91 98765 77890',
    attendanceRate: 60,
    attendanceHistory: {}
  },
  {
    id: '8',
    name: 'Meera Iyer',
    roomNumber: '208',
    phone: '+91 98765 99001',
    joinDate: '28 Feb 2024',
    subscriptionType: 'Both',
    balance: 300,
    status: 'Active',
    avatarColor: '#3949AB',
    email: 'meera.i@example.com',
    emergencyContact: '+91 98765 99002',
    attendanceRate: 98,
    attendanceHistory: {}
  },
];

export const MOCK_STATS: Stats & {
  lunchTime: string;
  dinnerTime: string;
  yesterdayLunch: number;
  yesterdayDinner: number;
  todayMenu: { lunch: string; dinner: string };
} = {
  lunchCount: 142,
  dinnerCount: 135,
  monthlyProfit: 125000,
  lunchTime: '12:30 - 2:00 PM',
  dinnerTime: '7:00 - 9:00 PM',
  yesterdayLunch: 138,
  yesterdayDinner: 140,
  todayMenu: {
    lunch: 'Paneer Curry, Rice, Roti',
    dinner: 'Dal Makhani, Jeera Rice',
  },
};

export const MOCK_FINANCE = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      data: [
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100
      ]
    }
  ]
};

export const MOCK_EXPENSES = [
  { id: '1', description: 'Vegetables', amount: '₹12,000' },
  { id: '2', description: 'Groceries', amount: '₹45,000' },
  { id: '3', description: 'Gas Utility', amount: '₹8,000' },
  { id: '4', description: 'Staff Salary', amount: '₹35,000' },
];

export const MOCK_ALERTS = [
  { id: '1', message: 'Low inventory: Rice', type: 'warning', time: '10:30 AM' },
  { id: '2', message: 'Payment overdue: Rohan Das', type: 'error', time: 'Yesterday' },
  { id: '3', message: 'New student joined: Rahul Kumar', type: 'info', time: '2 days ago' },
];
