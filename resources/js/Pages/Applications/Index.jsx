import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ auth, applications }) {
    const getStatusStyle = (status) => {
        switch (status) {
            case 'completed': return 'bg-gradient-to-r from-green-400 to-green-600 text-white shadow-green-100';
            case 'pending_correction': return 'bg-gradient-to-r from-orange-400 to-orange-600 text-white shadow-orange-100';
            case 'approved': return 'bg-gradient-to-r from-blue-400 to-blue-600 text-white shadow-blue-100';
            case 'rejected': return 'bg-gradient-to-r from-red-400 to-red-600 text-white shadow-red-100';
            default: return 'bg-gradient-to-r from-gray-400 to-gray-600 text-white shadow-gray-100';
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-bold text-2xl text-gray-800 leading-tight">My Portal Dashboard</h2>}
        >
            <Head title="Citizen Dashboard" />

            <div className="py-12 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    {/* Welcome Banner */}
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-3xl p-8 shadow-2xl text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-3xl font-black mb-2">Welcome back, Citizen!</h3>
                            <p className="text-indigo-100 max-w-xl">Access and manage all your government service applications in one place. Track status, make payments, and communicate with departments easily.</p>
                            <Link
                                href={route('applications.create')}
                                className="mt-6 inline-flex items-center px-6 py-3 bg-white text-indigo-700 rounded-xl font-bold hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            >
                                <span className="mr-2">➕</span> Apply for New Service
                            </Link>
                        </div>
                        <div className="absolute -right-20 -top-20 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
                        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-indigo-400 opacity-20 rounded-full blur-3xl"></div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border-b-4 border-indigo-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Total Requests</p>
                                    <p className="text-4xl font-black text-gray-900 mt-1">{applications.length}</p>
                                </div>
                                <div className="p-3 bg-indigo-50 rounded-xl text-2xl">📋</div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-sm border-b-4 border-orange-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Action Required</p>
                                    <p className="text-4xl font-black text-gray-900 mt-1">
                                        {applications.filter(a => a.status === 'pending_correction').length}
                                    </p>
                                </div>
                                <div className="p-3 bg-orange-50 rounded-xl text-2xl">⚠️</div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-sm border-b-4 border-green-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Completed</p>
                                    <p className="text-4xl font-black text-gray-900 mt-1">
                                        {applications.filter(a => a.status === 'completed').length}
                                    </p>
                                </div>
                                <div className="p-3 bg-green-50 rounded-xl text-2xl">✅</div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Applications Table */}
                    <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-gray-100">
                        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                            <h3 className="text-xl font-black text-gray-800">Your Applications</h3>
                            <button className="text-indigo-600 font-bold hover:underline">View History</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-100">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-8 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Ref ID</th>
                                        <th className="px-8 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Service Requested</th>
                                        <th className="px-8 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
                                        <th className="px-8 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Payment</th>
                                        <th className="px-8 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Date</th>
                                        <th className="px-8 py-4 text-right text-xs font-black text-gray-400 uppercase tracking-widest">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-50">
                                    {applications.map((app) => (
                                        <tr key={app.id} className="hover:bg-gray-50 transition-colors group">
                                            <td className="px-8 py-5 whitespace-nowrap text-sm font-mono text-indigo-600 font-bold">#{app.id.toString().padStart(6, '0')}</td>
                                            <td className="px-8 py-5 whitespace-nowrap">
                                                <div className="text-sm font-bold text-gray-900 capitalize">{app.service_type.replace('_', ' ')}</div>
                                                <div className="text-xs text-gray-400">Department: {app.service_type.includes('id_') ? 'DNR' : 'Public Works'}</div>
                                            </td>
                                            <td className="px-8 py-5 whitespace-nowrap">
                                                <span className={`px-4 py-1.5 inline-flex text-[10px] font-black uppercase tracking-widest rounded-full shadow-sm ${getStatusStyle(app.status)}`}>
                                                    {app.status.replace('_', ' ')}
                                                </span>
                                            </td>
                                            <td className="px-8 py-5 whitespace-nowrap">
                                                {app.is_paid ? (
                                                    <span className="text-green-600 text-sm font-bold flex items-center">
                                                        <span className="mr-1">💳</span> Settled
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-400 text-sm italic font-medium">Pending</span>
                                                )}
                                            </td>
                                            <td className="px-8 py-5 whitespace-nowrap text-sm text-gray-500 font-medium">{new Date(app.created_at).toLocaleDateString()}</td>
                                            <td className="px-8 py-5 whitespace-nowrap text-right text-sm font-bold">
                                                <div className="flex justify-end gap-3">
                                                    <Link
                                                        href={route('applications.show', app.id)}
                                                        className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-all transform group-hover:scale-105"
                                                    >
                                                        Manage
                                                    </Link>
                                                    {app.status === 'pending_correction' && (
                                                        <Link
                                                            href={route('applications.edit', app.id)}
                                                            className="px-4 py-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-600 hover:text-white transition-all shadow-sm"
                                                        >
                                                            Correct
                                                        </Link>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {applications.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="px-8 py-12 text-center">
                                                <div className="text-gray-300 text-5xl mb-4">📭</div>
                                                <p className="text-gray-500 font-bold">No active applications found.</p>
                                                <p className="text-gray-400 text-sm mt-1">Start by applying for a service above.</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
