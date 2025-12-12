
import React from 'react';
import { Users, Clock, CalendarCheck, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

const HumanResourcesManager: React.FC = () => {
    return (
        <div className="h-full bg-gray-50 p-6 animate-in fade-in space-y-6">
            <div className="flex justify-between items-center mb-2">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Manager HR Portal</h2>
                    <p className="text-sm text-gray-500">Manage your team's attendance and requests</p>
                </div>
                <div className="flex gap-2">
                    <span className="bg-white px-4 py-2 rounded-lg border border-gray-200 text-sm font-bold text-gray-700">Main Branch</span>
                </div>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><Users size={20} /></div>
                        <span className="text-xs font-bold text-gray-400 uppercase">Today</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">22 / 24</h3>
                    <p className="text-xs text-gray-500 mt-1">Team Members Present</p>
                </div>
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><CalendarCheck size={20} /></div>
                        <span className="text-xs font-bold text-gray-400 uppercase">Pending</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">3</h3>
                    <p className="text-xs text-gray-500 mt-1">Leave Requests to Approve</p>
                </div>
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-red-100 text-red-600 rounded-lg"><AlertCircle size={20} /></div>
                        <span className="text-xs font-bold text-gray-400 uppercase">Alerts</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">2</h3>
                    <p className="text-xs text-gray-500 mt-1">Late Arrivals Today</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Team Attendance List */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-bold text-gray-800 mb-4">Team Attendance</h3>
                    <div className="space-y-3">
                        {[
                            { name: 'Rajesh Kumar', time: '09:00 AM', status: 'On Time', color: 'text-green-600 bg-green-50' },
                            { name: 'Priya S.', time: '09:15 AM', status: 'Late', color: 'text-orange-600 bg-orange-50' },
                            { name: 'Amit Singh', time: '-', status: 'Absent', color: 'text-red-600 bg-red-50' },
                            { name: 'Suresh M.', time: '08:55 AM', status: 'On Time', color: 'text-green-600 bg-green-50' },
                        ].map((emp, i) => (
                            <div key={i} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold text-xs text-gray-600">
                                        {emp.name.charAt(0)}
                                    </div>
                                    <span className="font-medium text-sm text-gray-700">{emp.name}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-xs font-mono text-gray-500">{emp.time}</span>
                                    <span className={`text-[10px] font-bold px-2 py-1 rounded ${emp.color}`}>{emp.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Approval Queue */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-bold text-gray-800 mb-4">Approval Queue</h3>
                    <div className="space-y-4">
                        {[
                            { req: 'Casual Leave', by: 'Amit Singh', date: 'Nov 20', reason: 'Personal Work' },
                            { req: 'Permission', by: 'Priya S.', date: 'Nov 18', reason: 'Doctor Visit (2 hrs)' },
                        ].map((item, i) => (
                            <div key={i} className="p-4 border border-gray-100 rounded-xl bg-gray-50">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h4 className="font-bold text-sm text-gray-800">{item.by}</h4>
                                        <p className="text-xs text-gray-500">{item.req} • {item.date}</p>
                                    </div>
                                    <span className="bg-orange-100 text-orange-700 text-[10px] font-bold px-2 py-1 rounded">Pending</span>
                                </div>
                                <p className="text-xs text-gray-600 italic mb-3">"{item.reason}"</p>
                                <div className="flex gap-2 justify-end">
                                    <button className="flex-1 bg-white border border-gray-300 text-gray-600 py-1.5 rounded-lg text-xs font-bold hover:bg-gray-100">Reject</button>
                                    <button className="flex-1 bg-srm-red text-white py-1.5 rounded-lg text-xs font-bold hover:bg-red-700">Approve</button>
                                </div>
                            </div>
                        ))}
                        {/* Empty State */}
                        <div className="p-4 border border-dashed border-gray-200 rounded-xl text-center">
                            <p className="text-xs text-gray-400">No more pending requests</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HumanResourcesManager;
