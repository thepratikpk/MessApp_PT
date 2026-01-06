export interface Student {
    id: string;
    name: string;
    roomNumber: string;
    phone: string;
    joinDate: string;
    subscriptionType: "Lunch Only" | "Both" | "Dinner Only";
    balance: number;
    status: "Active" | "Inactive";
    avatarColor: string;
    email?: string;
    emergencyContact?: string;
    attendanceRate?: number; // 0-100
    attendanceHistory: {
        [date: string]: 'present' | 'absent';
    };
}

export interface Stats {
    lunchCount: number;
    dinnerCount: number;
    monthlyProfit: number;
}

export type RootStackParamList = {
    Login: undefined;
    Signup: undefined;
    MainTabs: undefined;
    StudentDetail: { studentId: string };
    MealStudents: { mealType: 'lunch' | 'dinner' };
    OwnerProfile: undefined;
};

export type MainTabParamList = {
    Dashboard: undefined;
    Students: undefined;
    Analytics: undefined;
};
