// types/index.ts
export type Role = 'QA' | 'API_DEV' | 'UI_DEV' | 'BA' | 'PM';
export type Priority = 'HIGH' | 'MEDIUM' | 'LOW';
export type Region = 'IN' | 'US' | 'UK' | 'custom';

export interface Project {
    id: string;
    name: string;
    startDate: string;
    endDate: string;
    sprintDurationDays: number;
    totalSprints: number;
    publicHolidays: string[];
    region: Region;
    createdAt: string;
    updatedAt: string;
}

export interface Resource {
    id: string;
    projectId: string;
    name: string;
    role: Role;
    dailyCapacityPD: number;
    leaves: LeaveRecord[];
    createdAt: string;
    updatedAt: string;
}

export interface LeaveRecord {
    from: string;
    to: string;
    reason: string;
}

export interface Feature {
    id: string;
    projectId: string;
    featureId: string;
    name: string;
    description: string;
    priority: Priority;
    effort: Record<Role, number>;
    dependencies: string[];
    sprintOverride?: number;
    createdAt: string;
    updatedAt: string;
}

export interface EstimationResult {
    featureId: string;
    sprintAllocations: Record<Role, number[]>;
    devCompletionDate: string;
    qaCompletionDate: string;
    demoDate: string;
    handoverDate: string;
    utilizationByRole: Record<Role, number>;
    status: 'scheduled' | 'in-progress' | 'completed';
}

export interface SprintCapacity {
    sprintNumber: number;
    startDate: string;
    endDate: string;
    byRole: Record<Role, { available: number; allocated: number; utilization: number }>;
}

export interface AIMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
}