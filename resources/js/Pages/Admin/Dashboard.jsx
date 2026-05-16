import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ auth, applications }) {
    const stats = [
        { name: 'Pending Review', count: applications.filter(a => a.status === 'submitted').length, icon: '📥', color: 'from-blue-400 to-blue-600' },
        { name: 'Under Processing', count: applications.filter(a => a.status === 'under_review').length, icon: '⚙️', color: 'from-orange-400 to-orange-600' },
        { name: 'Awaiting Approval', count: applications.filter(a => a.status === 'pending_approval').length, icon: '⏳', color: 'from-purple-400 to-purple-600' },
        { name: 'Completed Today', count: applications.filter(a => a.status === 'completed').length, icon: '✨', color: 'from-green-400 to-green-600' },
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-2xl text-gray-800 leading-tight tracking-tight uppercase">Control Center <span className="text-indigo-600 text-sm align-middle ml-2">Staff Access</span></h2>}
        >
            <Head title="Staff Dashboard" />

            <div className="py-12 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    {/* Hero Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {stats.map((stat) => (
                            <div key={stat.name} className="relative bg-white rounded-3xl p-6 shadow-xl border border-gray-100 overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 rounded-bl-[100px] transition-all group-hover:scale-110`}></div>
                                <div className="relative z-10">
                                    <div className="text-2xl mb-2">{stat.icon}</div>
                                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{stat.name}</p>
                                    <p className="text-4xl font-black text-gray-900 mt-2 tracking-tighter">{stat.count}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Applications Queue */}
                    <div className="bg-white shadow-2xl rounded-[40px] overflow-hidden border border-gray-100">
                        <div className="p-8 bg-white border-b border-gray-50 flex justify-between items-center">
                            <div>
                                <h3 className="text-2xl font-black text-gray-900 tracking-tight italic">Operations Queue</h3>
                                <p className="text-gray-400 text-sm font-medium">Real-time application processing pipeline</p>
                            </div>
                            <div className="flex gap-2">
                                <button className="px-4 py-2 bg-gray-100 rounded-full text-xs font-black uppercase tracking-widest text-gray-600 hover:bg-gray-200 transition">Filter</button>
                                <button className="px-4 py-2 bg-indigo-600 rounded-full text-xs font-black uppercase tracking-widest text-white hover:bg-indigo-700 shadow-lg transition">Export CSV</button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full">
                                <thead className="bg-gray-50/50">
                                    <tr>
                                        <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Application ID</th>
                                        <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Service Stream</th>
                                        <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Current Lifecycle</th>
                                        <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Priority</th>
                                        <th className="px-8 py-5 text-right text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Execution</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {applications.map((app) => (
                                        <tr key={app.id} className="group hover:bg-indigo-50/30 transition-colors">
                                            <td className="px-8 py-6 whitespace-nowrap">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-2xl bg-indigo-100 flex items-center justify-center font-black text-indigo-600 shadow-inner">
                                                        {app.id}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-black text-gray-900 uppercase">USR_{app.clerk_user_id.slice(-6)}</div>
                                                        <div className="text-[10px] text-gray-400 font-bold">{new Date(app.created_at).toLocaleString()}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                                                    <span className="text-sm font-bold text-gray-700 capitalize">{app.service_type.replace('_', ' ')}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 whitespace-nowrap">
                                                <div className="flex flex-col">
                                                    <span className="text-xs font-black uppercase tracking-wider text-indigo-600 mb-1">{app.status.replace('_', ' ')}</span>
                                                    <div className="w-32 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                                        <div className={`h-full ${app.status === 'completed' ? 'w-full bg-green-500' : 'w-1/2 bg-indigo-500 animate-pulse'}`}></div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 whitespace-nowrap">
                                                <span className="px-3 py-1 bg-rose-50 text-rose-600 text-[10px] font-black uppercase rounded-lg border border-rose-100">Standard</span>
                                            </td>
                                            <td className="px-8 py-6 whitespace-nowrap text-right">
                                                <Link
                                                    href={route('admin.applications.show', app.id)}
                                                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-white border-2 border-indigo-600 text-indigo-600 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all transform active:scale-95 shadow-md hover:shadow-indigo-200"
                                                >
                                                    Handle Process
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
