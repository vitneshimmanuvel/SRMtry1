
import React, { useState } from 'react';
import { 
    User, Calendar, Clock, Rocket, Menu, X, ChevronDown, 
    Download, Eye, Filter, Save, RefreshCw, ChevronRight,
    Briefcase, DollarSign, Landmark, Award, FileText
} from 'lucide-react';
import { Zone, AdvanceRequest, WalletHRTab, SalaryDetails, AttendanceBalance, AttendanceCalendarDay } from '../types';

// --- MOCK DATA ---

const mockSalary: SalaryDetails = {
    fixedBasic: 17472,
    fixedHRA: 1174,
    fixedDA: 2816,
    fixedOtherAllowance: 538,
    agp: 6000,
    fixedGross: 28000,
    pf: 1800,
    esi: 0,
    netPay: 26200
};

const leaveBalances: AttendanceBalance[] = [
    { type: 'Casual Leave', opening: 2, credit: 0, used: 1, balance: 1 },
    { type: 'Sick Leave', opening: 5, credit: 0, used: 0, balance: 5 },
    { type: 'Permission', opening: 2, credit: 0, used: 0, balance: 2 }, // Count typically
    { type: 'On Duty', opening: 0, credit: 0, used: 0, balance: 0 }
];

// Generate current month calendar
const generateCalendar = (): AttendanceCalendarDay[] => {
    const days: AttendanceCalendarDay[] = [];
    for (let i = 1; i <= 30; i++) {
        const isSunday = i % 7 === 3; // Fake Sunday logic for demo
        days.push({
            date: `2023-11-${String(i).padStart(2, '0')}`,
            day: i,
            shift: isSunday ? 'Week Off' : 'General Shift 4.30',
            status: isSunday ? 'Weekoff' : (i === 12 ? 'Leave' : (i === 14 ? 'Holiday' : 'Present')),
            inTime: isSunday ? '-' : '09:22 AM',
            outTime: isSunday ? '-' : '04:32 PM',
            effectiveHours: isSunday ? '-' : '07:10',
            shortfall: !isSunday && i === 5 // demo shortfall
        });
    }
    return days;
};

const mockCalendar = generateCalendar();

interface HumanResourcesProps {
    branches?: Zone[];
    advanceRequests?: AdvanceRequest[];
}

const HumanResources: React.FC<HumanResourcesProps> = ({ branches = [], advanceRequests = [] }) => {
    const [activeTab, setActiveTab] = useState<WalletHRTab>(WalletHRTab.EIP);
    
    // EIP State
    const [eipView, setEipView] = useState<'PROFILE' | 'DIRECTORY' | 'PAY_DETAILS'>('PROFILE');
    const [profileSection, setProfileSection] = useState<'COMPANY' | 'SALARY' | 'BANK' | 'PERSONAL'>('COMPANY');
    
    // Attendance State
    const [attendanceView, setAttendanceView] = useState<'CALENDAR' | 'REQUEST' | 'APPROVAL'>('CALENDAR');
    const [eventType, setEventType] = useState('Casual Leave');

    // --- HEADER COMPONENT ---
    const Header = () => (
        <div className="bg-white border-b border-gray-200">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 py-3 bg-blue-600 text-white">
                <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-white/20 rounded-lg">
                        <Landmark size={20} />
                    </div>
                    <h1 className="text-lg font-bold tracking-wide">SRM Sweets & Cakes Portal</h1>
                </div>
                <div className="flex items-center gap-4 text-sm">
                    <span className="bg-blue-700 px-3 py-1 rounded-full text-xs font-medium">Version 1.0.3519</span>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold">RM</div>
                        <span>R. Mohanasundaram</span>
                    </div>
                </div>
            </div>

            {/* Main Navigation Tabs */}
            <div className="flex justify-center bg-white shadow-sm">
                <button 
                    onClick={() => setActiveTab(WalletHRTab.EIP)}
                    className={`flex flex-col items-center gap-1 px-8 py-3 border-b-4 transition-colors ${activeTab === WalletHRTab.EIP ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    <User size={24} strokeWidth={activeTab === WalletHRTab.EIP ? 2.5 : 2} />
                    <span className="text-xs font-bold tracking-wider">EIP</span>
                </button>
                <button 
                    onClick={() => setActiveTab(WalletHRTab.APPRAISAL)}
                    className={`flex flex-col items-center gap-1 px-8 py-3 border-b-4 transition-colors ${activeTab === WalletHRTab.APPRAISAL ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    <Rocket size={24} strokeWidth={activeTab === WalletHRTab.APPRAISAL ? 2.5 : 2} />
                    <span className="text-xs font-bold tracking-wider">APPRAISAL</span>
                </button>
                <button 
                    onClick={() => setActiveTab(WalletHRTab.ATTENDANCE)}
                    className={`flex flex-col items-center gap-1 px-8 py-3 border-b-4 transition-colors ${activeTab === WalletHRTab.ATTENDANCE ? 'border-lime-500 text-lime-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    <Clock size={24} strokeWidth={activeTab === WalletHRTab.ATTENDANCE ? 2.5 : 2} />
                    <span className="text-xs font-bold tracking-wider">ATTENDANCE</span>
                </button>
            </div>
        </div>
    );

    // --- EIP MODULE ---
    const renderEIP = () => (
        <div className="flex h-full bg-gray-50">
            {/* EIP Sidebar */}
            <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-4 bg-blue-50 border-b border-blue-100">
                    <h3 className="font-bold text-blue-800">Employee Portal</h3>
                </div>
                <nav className="flex-1 overflow-y-auto py-2">
                    {[
                        { id: 'PROFILE', label: 'My Profile', icon: User },
                        { id: 'DIRECTORY', label: 'Employee Directory', icon: Menu },
                        { id: 'PAY_DETAILS', label: 'Pay Details', icon: DollarSign },
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => setEipView(item.id as any)}
                            className={`w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${eipView === item.id ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                        >
                            <item.icon size={18} />
                            {item.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* EIP Content */}
            <div className="flex-1 p-6 overflow-y-auto">
                {eipView === 'PROFILE' && (
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[600px] flex">
                        {/* Profile Sub-Menu */}
                        <div className="w-64 border-r border-gray-200 p-4 space-y-1">
                            {['Company Details', 'Statutory Details', 'Bank Details', 'Salary Details', 'Assets', 'Academic Qualification', 'Previous Employment', 'Personal Details', 'Family Details'].map(section => {
                                const key = section.split(' ')[0].toUpperCase() as any;
                                return (
                                    <button
                                        key={section}
                                        onClick={() => setProfileSection(key)}
                                        className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors ${profileSection === key ? 'bg-blue-600 text-white font-medium shadow-sm' : 'text-gray-600 hover:bg-gray-100'}`}
                                    >
                                        {section}
                                    </button>
                                );
                            })}
                        </div>
                        
                        {/* Profile Details Content */}
                        <div className="flex-1 p-8">
                            <h2 className="text-xl font-bold text-gray-800 border-b pb-4 mb-6 flex items-center gap-2">
                                {profileSection === 'COMPANY' && <Briefcase className="text-blue-600" />}
                                {profileSection === 'SALARY' && <DollarSign className="text-green-600" />}
                                {profileSection === 'BANK' && <Landmark className="text-purple-600" />}
                                {profileSection.charAt(0) + profileSection.slice(1).toLowerCase().replace('_', ' ')} Details
                            </h2>

                            {profileSection === 'SALARY' ? (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-3 gap-4 mb-4">
                                        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded shadow-sm">Earnings</button>
                                        <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 text-sm font-medium rounded hover:bg-gray-50">Deductions</button>
                                        <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 text-sm font-medium rounded hover:bg-gray-50">Reimbursement</button>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-x-12 gap-y-6 max-w-3xl">
                                        {[
                                            { label: 'Fixed Basic', value: mockSalary.fixedBasic },
                                            { label: 'Fixed HRA', value: mockSalary.fixedHRA },
                                            { label: 'Fixed Spl Allowance', value: 0 },
                                            { label: 'Fixed DA', value: mockSalary.fixedDA },
                                            { label: 'Fixed Other Allowance', value: mockSalary.fixedOtherAllowance },
                                            { label: 'Fixed Gross', value: mockSalary.fixedGross, bold: true },
                                            { label: 'AGP', value: mockSalary.agp },
                                            { label: 'PF', value: mockSalary.pf, color: 'text-red-500' },
                                            { label: 'Total', value: mockSalary.netPay, bold: true, size: 'text-lg' },
                                        ].map((item, idx) => (
                                            <div key={idx} className="flex justify-between items-center border-b border-dashed border-gray-200 pb-2">
                                                <span className={`text-sm ${item.bold ? 'font-bold text-gray-800' : 'text-gray-500'}`}>{item.label}</span>
                                                <span className={`font-mono ${item.size || 'text-sm'} ${item.bold ? 'font-bold' : 'font-medium'} ${item.color || 'text-gray-800'}`}>
                                                    {item.label === 'Total' || item.label.includes('Gross') ? '₹' : ''}{item.value.toLocaleString()}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-8 max-w-4xl">
                                    <div className="space-y-4">
                                        {[
                                            { label: 'Paygroup', value: 'SRM - General' },
                                            { label: 'First Name', value: 'R. Mohanasundaram' },
                                            { label: 'Father Name', value: 'M.Ramasamy' },
                                            { label: 'Date Of Joining', value: '24/06/2019' },
                                            { label: 'Designation', value: 'Department Coordinator' },
                                        ].map((field, i) => (
                                            <div key={i} className="flex flex-col">
                                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">{field.label}</span>
                                                <span className="text-sm font-semibold text-gray-800 border-b border-gray-100 pb-1">{field.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="space-y-4">
                                        {[
                                            { label: 'Associate Code', value: '7029' },
                                            { label: 'Gender', value: 'Male' },
                                            { label: 'Date Of Birth', value: '01/06/1975' },
                                            { label: 'Official Email', value: 'mohan.srm@gmail.com' },
                                            { label: 'Department', value: 'Administration' },
                                        ].map((field, i) => (
                                            <div key={i} className="flex flex-col">
                                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">{field.label}</span>
                                                <span className="text-sm font-semibold text-gray-800 border-b border-gray-100 pb-1">{field.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {eipView === 'PAY_DETAILS' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <FileText size={20} className="text-blue-600" /> Payslips
                            </h3>
                            <div className="space-y-3">
                                {['October 2023', 'September 2023', 'August 2023'].map((month, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100 hover:bg-blue-50 transition-colors group">
                                        <span className="text-sm font-medium text-gray-700">{month}</span>
                                        <button className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-xs font-bold">
                                            <Download size={14} /> PDF
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <Landmark size={20} className="text-green-600" /> Form 16 & Tax
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <span className="text-sm font-medium text-gray-700">Form 16 (FY 2022-23)</span>
                                    <button className="text-blue-600 text-xs font-bold"><Download size={14} /></button>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <span className="text-sm font-medium text-gray-700">PF Statement</span>
                                    <button className="text-blue-600 text-xs font-bold"><Download size={14} /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    // --- ATTENDANCE MODULE ---
    const renderAttendance = () => (
        <div className="flex h-full bg-gray-50">
            {/* Attendance Sidebar */}
            <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-4 bg-lime-50 border-b border-lime-100">
                    <h3 className="font-bold text-lime-800">Attendance</h3>
                </div>
                <nav className="flex-1 overflow-y-auto py-2 text-sm">
                    {[
                        { id: 'CALENDAR', label: 'Calendar' },
                        { id: 'REQUEST', label: 'Event Request' },
                        { id: 'EXCESS_REQ', label: 'Excess Time Request' },
                        { id: 'APPROVAL', label: 'Event Approval' },
                        { id: 'BALANCE', label: 'Balance' },
                        { id: 'TEAM', label: 'Team In/Out' },
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => setAttendanceView(item.id as any)}
                            className={`w-full text-left px-6 py-3 transition-colors ${attendanceView === item.id ? 'text-lime-700 bg-lime-50 font-bold border-r-4 border-lime-500' : 'text-gray-600 hover:bg-gray-50'}`}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Attendance Content */}
            <div className="flex-1 p-6 overflow-y-auto">
                {attendanceView === 'CALENDAR' && (
                    <div className="flex gap-6">
                        <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-gray-800 text-lg">November 2023</h3>
                                <div className="flex gap-2">
                                    <button className="p-1 hover:bg-gray-100 rounded"><RefreshCw size={16} className="text-gray-500" /></button>
                                </div>
                            </div>
                            
                            {/* Calendar Grid Header */}
                            <div className="grid grid-cols-7 text-center text-xs font-bold text-gray-500 border-b border-gray-200 pb-2 mb-2">
                                <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
                            </div>
                            
                            {/* Calendar Grid Body */}
                            <div className="grid grid-cols-7 gap-1">
                                {/* Padding for empty cells if needed */}
                                <div className="min-h-[80px] bg-gray-50 rounded"></div>
                                <div className="min-h-[80px] bg-gray-50 rounded"></div>
                                <div className="min-h-[80px] bg-gray-50 rounded"></div>
                                
                                {mockCalendar.map((day, i) => (
                                    <div key={i} className={`min-h-[80px] p-1.5 rounded border text-[10px] flex flex-col justify-between ${
                                        day.status === 'Weekoff' ? 'bg-gray-100 border-gray-200' :
                                        day.status === 'Absent' ? 'bg-red-50 border-red-100' :
                                        day.status === 'Leave' ? 'bg-blue-50 border-blue-100' :
                                        day.status === 'Holiday' ? 'bg-teal-50 border-teal-100' :
                                        'bg-white border-gray-100'
                                    }`}>
                                        <div className="flex justify-between">
                                            <span className="font-bold text-gray-700">{day.day}</span>
                                            {day.shortfall && <span className="w-2 h-2 rounded-full bg-red-500" title="Shortfall"></span>}
                                        </div>
                                        <div className="text-gray-500 truncate font-medium">{day.shift}</div>
                                        
                                        {day.status === 'Present' ? (
                                            <div className="mt-1">
                                                <div className="flex justify-between text-green-700 font-mono">
                                                    <span>{day.inTime}</span>
                                                </div>
                                                <div className="text-right text-gray-400">{day.outTime}</div>
                                                <div className="text-center bg-green-100 text-green-800 rounded mt-0.5 font-bold">
                                                    {day.effectiveHours}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className={`mt-auto text-center font-bold py-1 rounded ${
                                                day.status === 'Weekoff' ? 'text-gray-400 bg-gray-200' :
                                                day.status === 'Leave' ? 'text-blue-600 bg-blue-100' :
                                                day.status === 'Holiday' ? 'text-teal-700 bg-teal-100' :
                                                'text-red-600 bg-red-100'
                                            }`}>
                                                {day.status.toUpperCase()}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Monthly Details Panel */}
                        <div className="w-80 space-y-4">
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                                <h4 className="text-purple-700 font-bold mb-3 text-lg">Monthly Details</h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between p-2 bg-gray-50 rounded border border-gray-100">
                                        <span className="text-sm font-bold text-gray-600">Shortfall</span>
                                        <span className="text-sm font-bold text-red-500">00:32</span>
                                    </div>
                                    <div className="flex justify-between p-2 bg-gray-50 rounded border border-gray-100">
                                        <span className="text-sm font-bold text-gray-600">Difference</span>
                                        <span className="text-sm font-bold text-green-600">00:32</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                                <div className="bg-gray-100 px-4 py-2 border-b border-gray-200 font-bold text-gray-700 text-sm">Leave Balances</div>
                                <table className="w-full text-left text-xs">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-3 py-2 font-medium text-gray-500">Leave</th>
                                            <th className="px-3 py-2 font-medium text-gray-500 text-center">Open</th>
                                            <th className="px-3 py-2 font-medium text-gray-500 text-center">Used</th>
                                            <th className="px-3 py-2 font-medium text-gray-500 text-center">Bal</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {leaveBalances.map((lb, i) => (
                                            <tr key={i}>
                                                <td className="px-3 py-2 font-medium text-gray-700">{lb.type}</td>
                                                <td className="px-3 py-2 text-center text-gray-500">{lb.opening}</td>
                                                <td className="px-3 py-2 text-center text-gray-500">{lb.used}</td>
                                                <td className="px-3 py-2 text-center font-bold text-gray-800">{lb.balance}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {attendanceView === 'REQUEST' && (
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 max-w-4xl mx-auto">
                        <div className="bg-blue-500 text-white px-4 py-2 rounded-t-lg -mt-6 -mx-6 mb-6 font-bold flex justify-between items-center">
                            <span>Apply Event</span>
                            <X size={18} className="cursor-pointer hover:opacity-80" />
                        </div>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <label className="w-32 font-bold text-gray-700 pt-2 text-right">Type <span className="text-red-500">*</span></label>
                                <select 
                                    className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500"
                                    value={eventType}
                                    onChange={(e) => setEventType(e.target.value)}
                                >
                                    <option>Casual Leave</option>
                                    <option>Sick Leave</option>
                                    <option>Permission</option>
                                    <option>On Duty</option>
                                </select>
                            </div>

                            <div className="flex gap-4">
                                <label className="w-32 font-bold text-gray-700 pt-2 text-right">From Date <span className="text-red-500">*</span></label>
                                <div className="flex-1 flex gap-4">
                                    <input type="date" className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm" />
                                    <select className="w-32 border border-gray-300 rounded px-3 py-2 text-sm text-gray-600 bg-gray-50">
                                        <option>Full Day</option>
                                        <option>First Half</option>
                                        <option>Second Half</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <label className="w-32 font-bold text-gray-700 pt-2 text-right">To Date <span className="text-red-500">*</span></label>
                                <div className="flex-1 flex gap-4">
                                    <input type="date" className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm" />
                                    <select className="w-32 border border-gray-300 rounded px-3 py-2 text-sm text-gray-600 bg-gray-50">
                                        <option>Full Day</option>
                                    </select>
                                </div>
                            </div>

                            {/* Balance Table Preview */}
                            <div className="ml-36 border border-blue-200 rounded overflow-hidden">
                                <div className="bg-blue-500 text-white px-4 py-1 text-xs font-bold flex justify-between">
                                    <span>Hours / Count</span>
                                </div>
                                <div className="grid grid-cols-3 text-center text-xs divide-x divide-blue-100 bg-blue-50">
                                    <div className="py-1 font-bold text-blue-800">Opening</div>
                                    <div className="py-1 font-bold text-blue-800">Used</div>
                                    <div className="py-1 font-bold text-blue-800">Balance</div>
                                </div>
                                <div className="grid grid-cols-3 text-center text-sm divide-x divide-gray-200 bg-white py-1">
                                    <div>2</div>
                                    <div>1</div>
                                    <div className="font-bold">1</div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <label className="w-32 font-bold text-gray-700 pt-2 text-right">Reason <span className="text-red-500">*</span></label>
                                <textarea className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 h-24" placeholder="Enter reason here..."></textarea>
                            </div>
                        </div>

                        <div className="border-t border-gray-200 mt-8 pt-4 flex justify-end gap-3">
                            <button 
                                onClick={() => setAttendanceView('CALENDAR')}
                                className="px-6 py-2 border border-red-200 text-red-600 rounded hover:bg-red-50 font-bold text-sm"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={() => { alert("Request Submitted Successfully!"); setAttendanceView('CALENDAR'); }}
                                className="px-6 py-2 bg-green-100 text-green-700 border border-green-200 rounded hover:bg-green-200 font-bold text-sm flex items-center gap-2"
                            >
                                <Save size={16} /> Save
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    // --- APPRAISAL MODULE ---
    const renderAppraisal = () => (
        <div className="flex flex-col items-center justify-center h-full bg-gray-50 text-gray-400">
            <Award size={64} className="mb-4 text-gray-300" />
            <h3 className="text-xl font-bold text-gray-600">Appraisal Module</h3>
            <p>Employee Ratings and Reports will appear here.</p>
        </div>
    );

    return (
        <div className="h-full flex flex-col bg-white overflow-hidden">
            <Header />
            <div className="flex-1 overflow-hidden">
                {activeTab === WalletHRTab.EIP && renderEIP()}
                {activeTab === WalletHRTab.ATTENDANCE && renderAttendance()}
                {activeTab === WalletHRTab.APPRAISAL && renderAppraisal()}
            </div>
        </div>
    );
};

export default HumanResources;
