
import React, { useState } from 'react';
import { Users, Building2, DollarSign, CalendarCheck, Search, Filter, Edit, Trash2, CheckCircle, XCircle, Save, Plus, X } from 'lucide-react';
import { Zone, Employee, AdvanceRequest, SalaryDetails } from '../types';

// Mock Data for Admin View
const mockEmployees: Employee[] = [
    { id: 'E001', name: 'Rajesh Kumar', designation: 'Delivery Partner', branch: 'Main Branch (Brough Rd)', status: 'Present', salary: 18000, joinDate: '2022-03-15', department: 'Logistics', location: 'Brough Road' },
    { id: 'E002', name: 'Priya Sundar', designation: 'Sales Executive', branch: 'Bhavani Outlet', status: 'Present', salary: 22000, joinDate: '2021-06-10', department: 'Sales', location: 'Bhavani Town' },
    { id: 'E003', name: 'Amit Singh', designation: 'Driver', branch: 'Factory Unit (Perundurai)', status: 'Absent', salary: 19500, joinDate: '2023-01-20', department: 'Logistics', location: 'Unknown' },
    { id: 'E004', name: 'Sara Khan', designation: 'Factory Manager', branch: 'Factory Unit (Perundurai)', status: 'Present', salary: 45000, joinDate: '2020-11-05', department: 'Production', location: 'Perundurai' },
];

const mockRequests = [
    { id: 'R1', employee: 'Rajesh Kumar', type: 'Casual Leave', date: '2023-11-15', status: 'Pending', branch: 'Main Branch (Brough Rd)' },
    { id: 'R2', employee: 'Amit Singh', type: 'Advance Payment', amount: 5000, reason: 'Medical', status: 'Pending', branch: 'Factory Unit (Perundurai)' },
    { id: 'R3', employee: 'Priya Sundar', type: 'Permission', date: '2023-11-12', time: '2 Hours', status: 'Approved', branch: 'Bhavani Outlet' },
];

interface HRAdminProps {
    branches: Zone[];
}

const HumanResourcesAdmin: React.FC<HRAdminProps> = ({ branches }) => {
    const [view, setView] = useState<'DASHBOARD' | 'EMPLOYEES' | 'REQUESTS'>('DASHBOARD');
    const [selectedBranch, setSelectedBranch] = useState<string>('All');
    const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    // Dashboard Stats
    const stats = [
        { label: 'Total Headcount', value: '482', icon: Users, color: 'bg-blue-500' },
        { label: 'Active Branches', value: branches.length.toString(), icon: Building2, color: 'bg-orange-500' },
        { label: 'Payroll Cost (Est)', value: '₹ 84.5L', icon: DollarSign, color: 'bg-green-500' },
        { label: 'Pending Requests', value: '14', icon: CalendarCheck, color: 'bg-red-500' },
    ];

    const filteredEmployees = selectedBranch === 'All' 
        ? mockEmployees 
        : mockEmployees.filter(e => e.branch === selectedBranch);

    const handleEditEmployee = (emp: Employee) => {
        setEditingEmployee({ ...emp }); // Clone to avoid direct mutation
        setIsEditModalOpen(true);
    };

    const handleSaveEmployee = () => {
        // Logic to save updated employee details would go here
        alert("Employee details updated successfully!");
        setIsEditModalOpen(false);
        setEditingEmployee(null);
    };

    return (
        <div className="h-full flex flex-col bg-gray-50 animate-in fade-in">
            {/* Top Bar */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">HR Administration</h2>
                    <p className="text-sm text-gray-500">Centralized Management for all {branches.length} Branches</p>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={() => setView('DASHBOARD')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${view === 'DASHBOARD' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
                    >
                        Overview
                    </button>
                    <button 
                        onClick={() => setView('EMPLOYEES')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${view === 'EMPLOYEES' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
                    >
                        Employees
                    </button>
                    <button 
                        onClick={() => setView('REQUESTS')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${view === 'REQUESTS' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
                    >
                        Requests
                    </button>
                </div>
            </div>

            <div className="p-6 flex-1 overflow-y-auto">
                {view === 'DASHBOARD' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                                    <div className={`p-4 rounded-lg ${stat.color} text-white shadow-lg shadow-${stat.color}/30`}>
                                        <stat.icon size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                                        <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Branch Wise Breakdown */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h3 className="font-bold text-gray-800 mb-4">Branch-wise Quick Status</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 text-gray-500">
                                        <tr>
                                            <th className="px-4 py-3 rounded-tl-lg">Branch Name</th>
                                            <th className="px-4 py-3">Employees</th>
                                            <th className="px-4 py-3">Present Today</th>
                                            <th className="px-4 py-3">Pending Leaves</th>
                                            <th className="px-4 py-3 rounded-tr-lg">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {branches.map(branch => (
                                            <tr key={branch.id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 font-medium text-gray-800">{branch.name}</td>
                                                <td className="px-4 py-3">12</td> {/* Mock */}
                                                <td className="px-4 py-3 text-green-600 font-bold">10 (85%)</td>
                                                <td className="px-4 py-3 text-orange-500">2</td>
                                                <td className="px-4 py-3">
                                                    <button className="text-blue-600 text-xs font-bold hover:underline">Manage</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {view === 'EMPLOYEES' && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-full">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                    <input type="text" placeholder="Search employees..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20" />
                                </div>
                                <select 
                                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none"
                                    value={selectedBranch}
                                    onChange={(e) => setSelectedBranch(e.target.value)}
                                >
                                    <option value="All">All Branches</option>
                                    {branches.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
                                </select>
                            </div>
                            <button className="bg-srm-red text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                                <Plus size={16} /> Add Employee
                            </button>
                        </div>
                        
                        <div className="flex-1 overflow-y-auto p-4">
                            <div className="grid gap-4">
                                {filteredEmployees.map(emp => (
                                    <div key={emp.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600 text-lg">
                                                {emp.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-800">{emp.name} <span className="text-xs font-normal text-gray-500">({emp.id})</span></h4>
                                                <p className="text-xs text-gray-500">{emp.designation} • {emp.branch}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <div className="text-right">
                                                <p className="text-xs text-gray-400 uppercase font-bold">Status</p>
                                                <span className={`text-sm font-bold ${emp.status === 'Present' ? 'text-green-600' : 'text-red-500'}`}>{emp.status}</span>
                                            </div>
                                            <div className="text-right hidden md:block">
                                                <p className="text-xs text-gray-400 uppercase font-bold">Salary</p>
                                                <span className="text-sm font-bold text-gray-800">₹{emp.salary?.toLocaleString()}</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <button 
                                                    onClick={() => handleEditEmployee(emp)}
                                                    className="p-2 bg-white border border-gray-200 rounded-lg hover:text-blue-600 hover:border-blue-300 transition-colors" title="Edit Details"
                                                >
                                                    <Edit size={16} />
                                                </button>
                                                <button className="p-2 bg-white border border-gray-200 rounded-lg hover:text-red-600 hover:border-red-300 transition-colors" title="Deactivate">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {view === 'REQUESTS' && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="font-bold text-gray-800 mb-4 text-lg">Global Request Queue</h3>
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-gray-500">
                                <tr>
                                    <th className="px-4 py-3">Employee</th>
                                    <th className="px-4 py-3">Branch</th>
                                    <th className="px-4 py-3">Type</th>
                                    <th className="px-4 py-3">Details</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {mockRequests.map(req => (
                                    <tr key={req.id} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium text-gray-800">{req.employee}</td>
                                        <td className="px-4 py-3 text-gray-500">{req.branch}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${req.type === 'Advance Payment' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                                {req.type}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-gray-600">{req.amount ? `₹${req.amount} - ${req.reason}` : `${req.date} (${req.time || 'Full Day'})`}</td>
                                        <td className="px-4 py-3">
                                            <span className={`text-xs font-bold ${req.status === 'Pending' ? 'text-orange-500' : 'text-green-600'}`}>{req.status}</span>
                                        </td>
                                        <td className="px-4 py-3 flex gap-2">
                                            <button className="text-green-600 hover:bg-green-50 p-1 rounded"><CheckCircle size={18} /></button>
                                            <button className="text-red-600 hover:bg-red-50 p-1 rounded"><XCircle size={18} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Edit Employee Modal */}
            {isEditModalOpen && editingEmployee && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6 m-4 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6 border-b pb-4">
                            <h3 className="text-xl font-bold text-gray-800">Edit Employee Details</h3>
                            <button onClick={() => setIsEditModalOpen(false)}><X size={24} className="text-gray-400" /></button>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                                <input type="text" value={editingEmployee.name} className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500" 
                                    onChange={e => setEditingEmployee({...editingEmployee, name: e.target.value})} />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Designation</label>
                                <input type="text" value={editingEmployee.designation} className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500" 
                                    onChange={e => setEditingEmployee({...editingEmployee, designation: e.target.value})} />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Branch Assignment</label>
                                <select value={editingEmployee.branch} className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500 bg-white"
                                    onChange={e => setEditingEmployee({...editingEmployee, branch: e.target.value})}
                                >
                                    {branches.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Basic Salary</label>
                                <input type="number" value={editingEmployee.salary} className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500"
                                    onChange={e => setEditingEmployee({...editingEmployee, salary: parseInt(e.target.value)})} />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Join Date</label>
                                <input type="date" value={editingEmployee.joinDate} className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500"
                                    onChange={e => setEditingEmployee({...editingEmployee, joinDate: e.target.value})} />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Department</label>
                                <select value={editingEmployee.department || ''} className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500 bg-white"
                                    onChange={e => setEditingEmployee({...editingEmployee, department: e.target.value})}
                                >
                                    <option value="Sales">Sales</option>
                                    <option value="Production">Production</option>
                                    <option value="Logistics">Logistics</option>
                                    <option value="HR">HR</option>
                                    <option value="Accounts">Accounts</option>
                                </select>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-3 justify-end border-t pt-4">
                            <button onClick={() => setIsEditModalOpen(false)} className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
                            <button onClick={handleSaveEmployee} className="px-6 py-2 bg-srm-red text-white rounded-lg font-bold hover:bg-red-700 flex items-center gap-2">
                                <Save size={18} /> Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HumanResourcesAdmin;
