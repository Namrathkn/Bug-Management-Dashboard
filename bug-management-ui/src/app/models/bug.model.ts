export enum BugStatus {
    Open = 'Open',
    WorkInProgress = 'WorkInProgress',
    Hold = 'Hold',
    Closed = 'Closed',
    Rejected = 'Rejected'
}

export interface Bug {
    id?: number;
    title: string;
    description: string;
    status: BugStatus;
    createdDate?: Date;
    updatedDate?: Date;
}

export interface DashboardStats {
    totalBugs: number;
    openCount: number;
    workInProgressCount: number;
    holdCount: number;
    closedCount: number;
    rejectedCount: number;
}
