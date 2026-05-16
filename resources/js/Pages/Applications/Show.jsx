import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Show({ auth, application }) {
    const { post, processing } = useForm();

    const handlePay = (e) => {
        e.preventDefault();
        post(route('applications.pay', application.id));
    };

    const getStatusTheme = (status) => {
        switch (status) {
            case 'completed': return { bg: 'bg-green-500', text: 'text-green-500', light: 'bg-green-50', border: 'border-green-100' };
            case 'pending_correction': return { bg: 'bg-orange-500', text: 'text-orange-500', light: 'bg-orange-50', border: 'border-orange-100' };
            case 'approved': return { bg: 'bg-blue-500', text: 'text-blue-500', light: 'bg-blue-50', border: 'border-blue-100' };
            case 'rejected': return { bg: 'bg-red-500', text: 'text-red-500', light: 'bg-red-50', border: 'border-red-100' };
            default: return { bg: 'bg-indigo-500', text: 'text-indigo-500', light: 'bg-indigo-50', border: 'border-indigo-100' };
        }
    };

    const theme = getStatusTheme(application.status);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-2xl text-gray-800 uppercase tracking-tight">Case File <span className="text-indigo-600">#{application.id.toString().padStart(6, '0')}</span></h2>}
        >
            <Head title={`Application #${application.id}`} />

            <div className="py-12 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">

                    {/* Header Card */}
                    <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100 mb-8">
                        <div className="md:flex">
                            <div className={`md:w-1/3 ${theme.bg} p-12 text-white flex flex-col justify-center`}>
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80 mb-2">Current Status</p>
                                <h3 className="text-4xl font-black uppercase italic tracking-tighter leading-none mb-6">{application.status.replace('_', ' ')}</h3>
                                <div className="h-1 w-12 bg-white/30 rounded-full"></div>
                                <p className="mt-6 text-sm font-bold opacity-90">Last updated: {new Date(application.updated_at).toLocaleDateString()}</p>
                            </div>
                            <div className="md:w-2/3 p-12 bg-white flex flex-col justify-center">
                                <div className="grid grid-cols-2 gap-8">
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Service Stream</p>
                                        <p className="text-2xl font-black text-gray-900 capitalize leading-none">{application.service_type.replace('_', ' ')}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Submission Date</p>
                                        <p className="text-xl font-bold text-gray-700">{new Date(application.created_at).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Data Column */}
                        <div className="lg:col-span-2 space-y-8">
                            <div className="bg-white rounded-[40px] p-10 shadow-xl border border-gray-100">
                                <h4 className="text-lg font-black text-gray-900 uppercase tracking-widest mb-8 border-b pb-4">Detailed Attributes</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {Object.entries(application.form_data).map(([key, value]) => (
                                        <div key={key} className={`${theme.light} ${theme.border} border p-6 rounded-3xl`}>
                                            <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${theme.text}`}>{key.replace('_', ' ')}</p>
                                            <p className="text-gray-900 font-bold">{value}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-12">
                                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Attached Documentation</h4>
                                    <div className="flex flex-wrap gap-4">
                                        {application.attachments.map((file) => (
                                            <div key={file.id} className="group cursor-pointer">
                                                <div className="w-24 h-24 bg-gray-50 rounded-3xl border border-gray-100 flex items-center justify-center text-3xl group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-all">
                                                    📄
                                                </div>
                                                <p className="mt-2 text-[10px] font-black text-gray-400 uppercase text-center truncate w-24 px-2">{file.file_name}</p>
                                            </div>
                                        ))}
                                        {application.attachments.length === 0 && <p className="text-gray-400 text-sm italic font-medium">No files uploaded.</p>}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment & Feedback Column */}
                        <div className="space-y-8">
                            {/* Billing Node */}
                            <div className="bg-white rounded-[40px] p-10 shadow-xl border border-gray-100 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600 opacity-5 rounded-bl-[100px]"></div>
                                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 relative z-10">Financial Node</h4>

                                <div className="mb-8">
                                    <p className="text-5xl font-black text-gray-900 tracking-tighter">{application.cost} <span className="text-lg text-gray-400 align-top mt-2 ml-1">MVR</span></p>
                                    <p className="text-xs font-bold text-gray-400 mt-2 italic">Standard service fee applied</p>
                                </div>

                                {application.status === 'approved' && !application.is_paid && (
                                    <button
                                        onClick={handlePay}
                                        disabled={processing}
                                        className="w-full bg-indigo-600 text-white py-5 rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] shadow-xl hover:shadow-indigo-200 transform active:scale-95 transition-all"
                                    >
                                        {processing ? 'Connecting Gateway...' : 'Initialize Payment'}
                                    </button>
                                )}

                                {application.is_paid && (
                                    <div className="flex items-center gap-3 bg-green-50 text-green-600 p-4 rounded-3xl border border-green-100">
                                        <span className="text-2xl">💳</span>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-black uppercase">Transaction Settled</span>
                                            <span className="text-[10px] font-bold opacity-70">Ref: SIM-92837482</span>
                                        </div>
                                    </div>
                                )}

                                {!application.is_paid && application.status !== 'approved' && (
                                    <div className="bg-gray-50 text-gray-400 p-6 rounded-3xl text-center border border-dashed border-gray-200">
                                        <p className="text-[10px] font-black uppercase tracking-widest">Payment Node Locked</p>
                                        <p className="text-[10px] mt-1 font-medium italic">Available after final approval</p>
                                    </div>
                                )}
                            </div>

                            {/* Communication Node */}
                            {(application.moderator_remarks || application.supervisor_remarks) && (
                                <div className="bg-white rounded-[40px] p-10 shadow-xl border border-gray-100">
                                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Department Intel</h4>
                                    <div className="space-y-6">
                                        {application.moderator_remarks && (
                                            <div className="relative pl-6 border-l-2 border-yellow-400">
                                                <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest mb-1">Technical Review</p>
                                                <p className="text-sm font-bold text-gray-700 leading-relaxed italic">"{application.moderator_remarks}"</p>
                                            </div>
                                        )}
                                        {application.supervisor_remarks && (
                                            <div className="relative pl-6 border-l-2 border-green-500">
                                                <p className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-1">Executive Decision</p>
                                                <p className="text-sm font-bold text-gray-700 leading-relaxed italic">"{application.supervisor_remarks}"</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
