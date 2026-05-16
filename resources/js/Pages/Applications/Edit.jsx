import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Edit({ auth, application }) {
    const { data, setData, put, processing, errors } = useForm({
        form_data: application.form_data,
    });

    const updateFormData = (key, value) => {
        setData('form_data', { ...data.form_data, [key]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('applications.update', application.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-black text-2xl text-gray-800 uppercase italic">Correction Required <span className="text-orange-600 font-mono italic">#{application.id.toString().padStart(6, '0')}</span></h2>}
        >
            <Head title={`Edit Application #${application.id}`} />

            <div className="py-12 bg-gray-100 min-h-screen">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">

                    {/* Feedback Alert */}
                    <div className="mb-8 bg-orange-50 border-l-8 border-orange-500 p-8 rounded-3xl shadow-xl">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="text-4xl text-orange-500">💡</span>
                            <h3 className="text-xl font-black text-orange-900 uppercase tracking-tight">Reviewer Feedback</h3>
                        </div>
                        <p className="text-orange-800 font-bold italic leading-relaxed">"{application.moderator_remarks}"</p>
                    </div>

                    <div className="bg-white shadow-2xl rounded-[40px] p-10 border border-gray-100">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <h4 className="text-lg font-black text-gray-900 uppercase tracking-widest border-b pb-4">Revise Application Data</h4>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {Object.entries(application.form_data).map(([key, value]) => (
                                    <div key={key} className="space-y-2">
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">{key.replace('_', ' ')}</label>
                                        <input
                                            type="text"
                                            value={data.form_data[key] || ''}
                                            onChange={(e) => updateFormData(key, e.target.value)}
                                            className="w-full bg-gray-50 border-none rounded-2xl text-sm font-bold text-gray-800 focus:ring-2 focus:ring-indigo-500"
                                            required
                                        />
                                    </div>
                                ))}
                            </div>

                            <div className="pt-8 border-t flex justify-between items-center">
                                <p className="text-xs text-gray-400 font-bold italic">Resubmitting will set the status back to 'Submitted' for re-review.</p>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-10 py-4 bg-indigo-600 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] shadow-xl hover:shadow-indigo-200 transform active:scale-95 transition-all"
                                >
                                    {processing ? 'Processing...' : 'Confirm Revisions'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
