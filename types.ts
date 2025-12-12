
export enum UserRole {
  SUPERADMIN = 'Superadmin',
  BRANCH_MANAGER = 'Branch Manager',
  EMPLOYEE = 'Employee',
  HR = 'HR'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  branchId?: string;
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  type: 'image' | 'document';
  url: string;
  size?: string;
}

export interface Task {
  id: string;
  title: string;
  department: 'Production' | 'Sales' | 'HR' | 'Accounts';
  priority: 'High' | 'Medium' | 'Low';
  status: string;
  assignee: string;
  dueDate: string;
  branch?: string;
  subtasks?: Subtask[];
  attachments?: Attachment[];
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  activeEmployees: number;
  totalEmployees: number;
  lat: number;
  lng: number;
  status: 'Open' | 'Closed';
}

export interface Zone {
    id: string;
    name: string;
    lat: number;
    lng: number;
    radius: number;
    color: string;
}

export interface TrackingData {
    status: 'INSIDE_ZONE' | 'IN_TRANSIT' | 'OUTSIDE_ZONE' | 'UNKNOWN';
    lastUpdate: string;
    currentZone?: string;
    batteryLevel?: number;
    speed?: number;
    alert?: 'LATE_ENTRY' | 'EARLY_EXIT' | 'NO_SHOW' | 'ROUTE_DEVIATION';
}

export interface Employee {
  id: string;
  name: string;
  designation: string;
  status: 'Present' | 'Absent' | 'On Leave';
  checkInTime?: string;
  checkOutTime?: string;
  location: string;
  branch: string;
  salary?: number;
  tracking?: TrackingData;
  avatarColor?: string;
  email?: string;
  phone?: string;
  joinDate?: string;
  department?: string;
}

export type ViewState = 'DASHBOARD' | 'MAP' | 'TASKS' | 'HR' | 'AI_ASSISTANT' | 'CHAT' | 'EMPLOYEE_PORTAL' | 'MANAGER_DASHBOARD' | 'MAP_CONFIG' | 'SETTINGS';

// --- WALLET HR SPECIFIC TYPES ---

export enum WalletHRTab {
    EIP = 'EIP',
    APPRAISAL = 'APPRAISAL',
    ATTENDANCE = 'ATTENDANCE'
}

export interface SalaryDetails {
    fixedBasic: number;
    fixedHRA: number;
    fixedDA: number;
    fixedOtherAllowance: number;
    agp: number;
    fixedGross: number;
    pf: number;
    esi: number;
    netPay: number;
}

export interface AttendanceBalance {
    type: 'Casual Leave' | 'Sick Leave' | 'Permission' | 'On Duty';
    opening: number;
    credit: number;
    used: number;
    balance: number;
}

export interface AttendanceCalendarDay {
    date: string;
    day: number;
    shift: string;
    status: 'Present' | 'Absent' | 'Holiday' | 'Weekoff' | 'Leave' | 'Onduty';
    inTime?: string;
    outTime?: string;
    effectiveHours?: string;
    shortfall?: boolean;
}

export interface AdvanceRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  amount: number;
  reason: string;
  status: AdvanceStatus;
  requestDate: string;
  approvalChain: {
    manager: 'PENDING' | 'APPROVED' | 'REJECTED';
    md: 'PENDING' | 'APPROVED' | 'REJECTED';
    accounts: 'PENDING' | 'PAID' | 'HOLD';
  };
}

export type AdvanceStatus = 'PENDING_MANAGER' | 'PENDING_MD' | 'PENDING_ACCOUNTS' | 'PAID' | 'REJECTED';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';
  timestamp: string;
  read: boolean;
  actionLink?: ViewState; 
}

export interface NotificationPreferences {
    email: {
        criticalAlerts: boolean;
        overdueTasks: boolean;
        payrollUpdates: boolean;
        geoFencing: boolean;
    };
    push: {
        criticalAlerts: boolean;
        overdueTasks: boolean;
        payrollUpdates: boolean;
        geoFencing: boolean;
    };
}
