import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        service_type: '',
        form_data: {},
        attachments: [],
    });

    const services = [
        {
            category: 'Public Works & Utilities',
            items: [
                { id: 'road_work', name: 'Road Work Permission (Digging, Maintenance)' },
                { id: 'utility_install', name: 'Utility Installation (Electric, Water, Gas, etc.)' },
            ]
        },
        {
            category: 'DNR Services',
            items: [
                { id: 'id_card', name: 'National ID Card (New, Renewal, Replacement)' },
                { id: 'certificates', name: 'Certificates (Birth, Death, Marriage, Divorce)' },
                { id: 'citizenship', name: 'Citizenship Services' },
            ]
        },
        {
            category: 'Other Requests',
            items: [
                { id: 'complaint', name: 'General Inquiries & Complaints' },
                { id: 'emergency', name: 'Special Requests & Emergency Services' },
            ]
        }
    ];

    const updateFormData = (key, value) => {
        setData('form_data', { ...data.form_data, [key]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('applications.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Submit New Application</h2>}
        >
            <Head title="New Application" />

            <div className="py-12 bg-gray-100 min-h-screen">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
                        <div className="mb-8 border-b pb-4">
                            <h3 className="text-2xl font-bold text-gray-900">Application Form</h3>
                            <p className="text-gray-500">Please provide the necessary information for your request.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="bg-indigo-50 p-6 rounded-xl">
                                <label className="block text-sm font-bold text-indigo-900 uppercase tracking-wider mb-2">Select Service Category</label>
                                <select
                                    value={data.service_type}
                                    onChange={(e) => {
                                        setData({ ...data, service_type: e.target.value, form_data: {} });
                                    }}
                                    className="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-lg"
                                    required
                                >
                                    <option value="">Select a service...</option>
                                    {services.map((cat) => (
                                        <optgroup key={cat.category} label={cat.category}>
                                            {cat.items.map(s => (
                                                <option key={s.id} value={s.id}>{s.name}</option>
                                            ))}
                                        </optgroup>
                                    ))}
                                </select>
                                {errors.service_type && <div className="text-red-500 text-xs mt-1">{errors.service_type}</div>}
                            </div>

                            {data.service_type && (
                                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                    <div className="sm:col-span-2">
                                        <h4 className="text-lg font-semibold text-gray-800 border-l-4 border-indigo-500 pl-3">General Information</h4>
                                    </div>

                                    <div className="sm:col-span-1">
                                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                        <input
                                            type="text"
                                            onChange={(e) => updateFormData('full_name', e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                            required
                                        />
                                    </div>

                                    <div className="sm:col-span-1">
                                        <label className="block text-sm font-medium text-gray-700">Contact Number</label>
                                        <input
                                            type="text"
                                            onChange={(e) => updateFormData('contact_number', e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                            required
                                        />
                                    </div>

                                    {/* Public Works Specific Fields */}
                                    {(data.service_type === 'road_work' || data.service_type === 'utility_install') && (
                                        <>
                                            <div className="sm:col-span-2 mt-4">
                                                <h4 className="text-lg font-semibold text-gray-800 border-l-4 border-orange-500 pl-3">Contractor & Safety Measures</h4>
                                            </div>
                                            <div className="sm:col-span-1">
                                                <label className="block text-sm font-medium text-gray-700">Contractor Name</label>
                                                <input
                                                    type="text"
                                                    onChange={(e) => updateFormData('contractor_name', e.target.value)}
                                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                                />
                                            </div>
                                            <div className="sm:col-span-1">
                                                <label className="block text-sm font-medium text-gray-700">License Number</label>
                                                <input
                                                    type="text"
                                                    onChange={(e) => updateFormData('license_number', e.target.value)}
                                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                                />
                                            </div>
                                            <div className="sm:col-span-2">
                                                <label className="block text-sm font-medium text-gray-700">Work Location / Road Name</label>
                                                <input
                                                    type="text"
                                                    onChange={(e) => updateFormData('location', e.target.value)}
                                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                                    required
                                                />
                                            </div>
                                            <div className="sm:col-span-2">
                                                <label className="block text-sm font-medium text-gray-700">Safety Measures Implemented</label>
                                                <textarea
                                                    rows="2"
                                                    onChange={(e) => updateFormData('safety_measures', e.target.value)}
                                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                                    placeholder="e.g. Barriers, Signage, Traffic Control"
                                                ></textarea>
                                            </div>
                                        </>
                                    )}

                                    {/* DNR Specific Fields */}
                                    {data.service_type === 'id_card' && (
                                        <>
                                            <div className="sm:col-span-2 mt-4">
                                                <h4 className="text-lg font-semibold text-gray-800 border-l-4 border-green-500 pl-3">ID Card Details</h4>
                                            </div>
                                            <div className="sm:col-span-1">
                                                <label className="block text-sm font-medium text-gray-700">Current ID Number (if renewal)</label>
                                                <input
                                                    type="text"
                                                    onChange={(e) => updateFormData('id_number', e.target.value)}
                                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                                />
                                            </div>
                                            <div className="sm:col-span-1">
                                                <label className="block text-sm font-medium text-gray-700">Request Type</label>
                                                <select
                                                    onChange={(e) => updateFormData('id_request_type', e.target.value)}
                                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                                >
                                                    <option value="new">New Issue</option>
                                                    <option value="renewal">Renewal</option>
                                                    <option value="replacement">Replacement (Lost/Damaged)</option>
                                                </select>
                                            </div>
                                        </>
                                    )}

                                    {data.service_type === 'certificates' && (
                                        <>
                                            <div className="sm:col-span-2 mt-4">
                                                <h4 className="text-lg font-semibold text-gray-800 border-l-4 border-green-500 pl-3">Certificate Information</h4>
                                            </div>
                                            <div className="sm:col-span-1">
                                                <label className="block text-sm font-medium text-gray-700">Certificate Type</label>
                                                <select
                                                    onChange={(e) => updateFormData('cert_type', e.target.value)}
                                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                                >
                                                    <option value="birth">Birth Certificate</option>
                                                    <option value="death">Death Certificate</option>
                                                    <option value="marriage">Marriage Certificate</option>
                                                    <option value="divorce">Divorce Certificate</option>
                                                </select>
                                            </div>
                                            <div className="sm:col-span-1">
                                                <label className="block text-sm font-medium text-gray-700">Date of Event</label>
                                                <input
                                                    type="date"
                                                    onChange={(e) => updateFormData('event_date', e.target.value)}
                                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                                />
                                            </div>
                                        </>
                                    )}

                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">Additional Remarks / Description</label>
                                        <textarea
                                            rows="4"
                                            onChange={(e) => updateFormData('description', e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                            required
                                        ></textarea>
                                    </div>

                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Required Attachments (PDF/Images)</label>
                                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center">
                                            <input
                                                type="file"
                                                multiple
                                                onChange={(e) => setData('attachments', Array.from(e.target.files))}
                                                className="hidden"
                                                id="file-upload"
                                            />
                                            <label htmlFor="file-upload" className="cursor-pointer bg-white px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
                                                Choose Files
                                            </label>
                                            <p className="mt-2 text-xs text-gray-500">
                                                {data.attachments.length > 0 ? `${data.attachments.length} files selected` : 'Max size 10MB per file'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="pt-8 border-t flex justify-end">
                                <button
                                    type="submit"
                                    disabled={processing || !data.service_type}
                                    className={`inline-flex items-center px-8 py-3 border border-transparent rounded-full shadow-lg text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:scale-105 ${processing ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {processing ? 'Submitting...' : 'Submit Application'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
