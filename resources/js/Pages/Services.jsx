import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Services({ auth }) {
    const categories = [
        {
            name: 'Public Works & Utilities',
            icon: '🏗️',
            services: [
                { name: 'Road Work Permission', price: '500.00 MVR', time: '3-5 Days', reqs: ['Contractor License', 'Site Plan', 'Safety Plan'] },
                { name: 'Utility Installation', price: 'Varies', time: '7-14 Days', reqs: ['Proof of Ownership', 'Technical Specs'] },
            ]
        },
        {
            name: 'DNR Services',
            icon: '🆔',
            services: [
                { name: 'New ID Card', price: '150.00 MVR', time: '2 Days', reqs: ['Birth Certificate', 'Current Photo'] },
                { name: 'ID Card Renewal', price: '100.00 MVR', time: '24 Hours', reqs: ['Old ID Card'] },
                { name: 'Official Certificates', price: '50.00 MVR', time: 'Immediate', reqs: ['Proof of Event'] },
            ]
        },
        {
            name: 'Emergency & Special',
            icon: '🚨',
            services: [
                { name: 'Emergency Services', price: 'Free', time: 'Instant', reqs: ['Nature of Emergency'] },
                { name: 'General Inquiries', price: 'Free', time: '24 Hours', reqs: ['None'] },
            ]
        }
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-2xl text-gray-800 uppercase tracking-tight">Service Directory</h2>}
        >
            <Head title="Services" />

            <div className="py-12 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-12">

                    <div className="text-center max-w-2xl mx-auto">
                        <h3 className="text-4xl font-black text-gray-900 tracking-tighter mb-4 italic underline decoration-indigo-500 underline-offset-8">Information Portal</h3>
                        <p className="text-gray-500 font-bold uppercase text-xs tracking-widest leading-relaxed">Comprehensive guide to available government services, processing times, and associated costs.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {categories.map((cat) => (
                            <div key={cat.name} className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100 flex flex-col h-full">
                                <div className="p-8 bg-indigo-600 text-white flex justify-between items-center">
                                    <h4 className="text-xl font-black uppercase tracking-tighter">{cat.name}</h4>
                                    <span className="text-3xl">{cat.icon}</span>
                                </div>
                                <div className="p-8 space-y-8 flex-grow">
                                    {cat.services.map(s => (
                                        <div key={s.name} className="group">
                                            <div className="flex justify-between items-start mb-2">
                                                <h5 className="font-black text-gray-800 text-lg group-hover:text-indigo-600 transition-colors">{s.name}</h5>
                                                <span className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-black uppercase rounded-lg border border-green-100">{s.price}</span>
                                            </div>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 italic">Est. Processing: {s.time}</p>
                                            <div className="flex flex-wrap gap-2">
                                                {s.reqs.map(r => (
                                                    <span key={r} className="bg-gray-50 text-gray-500 text-[9px] font-bold px-2 py-1 rounded-md border border-gray-100 uppercase">{r}</span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-8 bg-gray-50">
                                    <Link
                                        href={route('applications.create')}
                                        className="block w-full bg-white border-2 border-indigo-600 text-indigo-600 py-4 rounded-3xl text-center text-xs font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all transform active:scale-95 shadow-md"
                                    >
                                        Initialize Application
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-[40px] p-12 text-white shadow-2xl relative overflow-hidden">
                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div>
                                <h4 className="text-3xl font-black italic tracking-tighter mb-4">Need further assistance?</h4>
                                <p className="text-gray-400 font-bold leading-relaxed mb-8">Our support team is available 24/7 for technical inquiries regarding the portal or specific service requirements.</p>
                                <div className="flex gap-4">
                                    <button className="px-8 py-3 bg-white text-gray-900 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-indigo-50 transition-all">Support Line</button>
                                    <button className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-indigo-700 transition-all shadow-lg">Email Desk</button>
                                </div>
                            </div>
                            <div className="hidden md:block text-9xl text-right opacity-20 italic font-black">SUPPORT</div>
                        </div>
                        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
