import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function ApplicationDetails({ auth, application }) {
    const { data, setData, patch, processing } = useForm({
        status: application.status,
        moderator_remarks: application.moderator_remarks || '',
        supervisor_remarks: application.supervisor_remarks || '',
        cost: application.cost || 0,
    });

    const isSupervisor = auth.user.role === 'supervisor' || auth.user.role === 'admin';
    const isModerator = auth.user.role === 'moderator' || auth.user.role === 'admin';

    const handleReview = (e) => {
        e.preventDefault();
        patch(route('admin.applications.review', application.id));
    };

    const handleApprove = (e) => {
        e.preventDefault();
        patch(route('admin.applications.approve', application.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-2xl text-gray-800 leading-tight uppercase italic">Process Order <span className="text-indigo-600 font-mono italic">#{application.id.toString().padStart(6, '0')}</span></h2>}
        >
            <Head title={`Staff - #${application.id}`} />

            <div className="py-12 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Application Data */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white shadow-2xl rounded-[40px] p-8 border border-gray-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8">
                                <span className="px-6 py-2 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                                    {application.service_type}
                                </span>
                            </div>

                            <h3 className="text-2xl font-black text-gray-900 mb-8 border-b pb-4 tracking-tighter">Application Blueprint</h3>

                            <div className="grid grid-cols-2 gap-8 mb-12">
                                <div className="p-4 bg-gray-50 rounded-3xl border border-gray-100">
                                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Submitter Identification</p>
                                    <p className="font-mono text-sm font-bold text-indigo-600">{application.clerk_user_id}</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-3xl border border-gray-100">
                                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Current Lifecycle Status</p>
                                    <p className="font-bold text-gray-900 uppercase tracking-tight">{application.status.replace('_', ' ')}</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Core Data Attributes</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {Object.entries(application.form_data).map(([key, value]) => (
                                        <div key={key} className="p-4 border border-gray-100 rounded-2xl hover:border-indigo-200 transition-colors bg-white shadow-sm">
                                            <p className="text-[10px] text-indigo-400 font-black uppercase mb-1">{key.replace('_', ' ')}</p>
                                            <p className="text-sm font-bold text-gray-800">{value}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-12">
                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-4">Evidence & Documentation</p>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {application.attachments.map(a => (
                                        <div key={a.id} className="p-4 bg-gray-50 rounded-3xl flex flex-col items-center justify-center gap-2 border border-gray-100 hover:bg-indigo-50 transition-colors group cursor-pointer">
                                            <span className="text-3xl group-hover:scale-110 transition-transform">📄</span>
                                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-tighter truncate w-full text-center">{a.file_name}</span>
                                        </div>
                                    ))}
                                    {application.attachments.length === 0 && <p className="text-gray-400 text-xs italic">No evidence attached.</p>}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Staff Controls */}
                    <div className="space-y-8">

                        {/* Moderator Control Node */}
                        <div className={`bg-white shadow-2xl rounded-[40px] p-8 border-t-8 border-yellow-400 relative overflow-hidden ${!isModerator ? 'opacity-50 grayscale' : ''}`}>
                            <div className="flex justify-between items-center mb-6">
                                <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest">Moderator Node</h4>
                                <span className="w-3 h-3 rounded-full bg-yellow-400 animate-pulse"></span>
                            </div>

                            <form onSubmit={handleReview} className="space-y-6">
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Process Action</label>
                                    <select
                                        value={data.status}
                                        disabled={!isModerator}
                                        onChange={e => setData('status', e.target.value)}
                                        className="w-full bg-gray-50 border-none rounded-2xl text-sm font-bold text-gray-800 focus:ring-2 focus:ring-yellow-400"
                                    >
                                        <option value="under_review">Under Review</option>
                                        <option value="pending_correction">Request Clarification</option>
                                        <option value="pending_approval">Escalate to Supervisor</option>
                                        <option value="rejected">Terminate Request</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Assessment Cost (MVR)</label>
                                    <input
                                        type="number"
                                        disabled={!isModerator}
                                        value={data.cost}
                                        onChange={e => setData('cost', e.target.value)}
                                        className="w-full bg-gray-50 border-none rounded-2xl text-sm font-bold text-gray-800 focus:ring-2 focus:ring-yellow-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Technical Remarks</label>
                                    <textarea
                                        disabled={!isModerator}
                                        value={data.moderator_remarks}
                                        onChange={e => setData('moderator_remarks', e.target.value)}
                                        className="w-full bg-gray-50 border-none rounded-2xl text-sm font-bold text-gray-800 focus:ring-2 focus:ring-yellow-400"
                                        rows="3"
                                        placeholder="Internal notes for supervisor..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing || !isModerator}
                                    className="w-full bg-yellow-400 text-white py-4 rounded-3xl font-black uppercase text-xs tracking-[0.2em] shadow-lg hover:shadow-yellow-100 transform active:scale-95 transition-all"
                                >
                                    Log Assessment
                                </button>
                            </form>
                        </div>

                        {/* Supervisor Approval Node */}
                        <div className={`bg-white shadow-2xl rounded-[40px] p-8 border-t-8 border-green-500 relative overflow-hidden ${!isSupervisor ? 'opacity-50 grayscale' : ''}`}>
                            <div className="flex justify-between items-center mb-6">
                                <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest">Supervisor Node</h4>
                                <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
                            </div>

                            <form onSubmit={handleApprove} className="space-y-6">
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Executive Decision</label>
                                    <select
                                        value={data.status}
                                        disabled={!isSupervisor}
                                        onChange={e => setData('status', e.target.value)}
                                        className="w-full bg-gray-50 border-none rounded-2xl text-sm font-bold text-gray-800 focus:ring-2 focus:ring-green-500"
                                    >
                                        <option value="pending_approval">Awaiting Decision</option>
                                        <option value="approved">Execute Approval</option>
                                        <option value="rejected">Execute Rejection</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Executive Remarks</label>
                                    <textarea
                                        disabled={!isSupervisor}
                                        value={data.supervisor_remarks}
                                        onChange={e => setData('supervisor_remarks', e.target.value)}
                                        className="w-full bg-gray-50 border-none rounded-2xl text-sm font-bold text-gray-800 focus:ring-2 focus:ring-green-500"
                                        rows="3"
                                        placeholder="Final decision rationale..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing || !isSupervisor || data.status === 'pending_approval'}
                                    className="w-full bg-green-600 text-white py-4 rounded-3xl font-black uppercase text-xs tracking-[0.2em] shadow-lg hover:shadow-green-100 transform active:scale-95 transition-all disabled:opacity-50"
                                >
                                    Authorize Decision
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
