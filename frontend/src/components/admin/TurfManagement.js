import React, { useState, useEffect } from 'react';
import { turfAPI } from '../../services/api';
import Toast from '../common/Toast';

const TurfManagement = () => {
    const [turfs, setTurfs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [editingTurf, setEditingTurf] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        description: '',
        pricePerHour: '',
        amenities: '',
        availableTimeSlots: '',
    });

    useEffect(() => {
        fetchTurfs();
    }, []);

    const fetchTurfs = async () => {
        try {
            const response = await turfAPI.getAll();
            setTurfs(response.data);
        } catch (error) {
            setToast({ message: 'Failed to load turfs', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (turf) => {
        setEditingTurf(turf);
        setFormData({
            name: turf.name,
            location: turf.location,
            description: turf.description,
            pricePerHour: turf.pricePerHour,
            amenities: turf.amenities?.join(', ') || '',
            availableTimeSlots: turf.availableTimeSlots?.join(', ') || '',
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this turf?')) {
            return;
        }

        try {
            await turfAPI.delete(id);
            setToast({ message: 'Turf deleted successfully', type: 'success' });
            fetchTurfs();
        } catch (error) {
            setToast({ message: 'Failed to delete turf', type: 'error' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
            ...formData,
            amenities: formData.amenities.split(',').map((a) => a.trim()).filter(Boolean),
            availableTimeSlots: formData.availableTimeSlots.split(',').map((s) => s.trim()).filter(Boolean),
        };

        try {
            if (editingTurf) {
                await turfAPI.update(editingTurf._id, data);
                setToast({ message: 'Turf updated successfully', type: 'success' });
            } else {
                await turfAPI.create(data);
                setToast({ message: 'Turf created successfully', type: 'success' });
            }
            setShowForm(false);
            setEditingTurf(null);
            setFormData({
                name: '',
                location: '',
                description: '',
                pricePerHour: '',
                amenities: '',
                availableTimeSlots: '',
            });
            fetchTurfs();
        } catch (error) {
            setToast({ message: error.response?.data?.message || 'Operation failed', type: 'error' });
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Manage Turfs</h2>
                <button
                    onClick={() => {
                        setShowForm(!showForm);
                        setEditingTurf(null);
                        setFormData({
                            name: '',
                            location: '',
                            description: '',
                            pricePerHour: '',
                            amenities: '',
                            availableTimeSlots: '',
                        });
                    }}
                    className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md font-medium transition"
                >
                    {showForm ? 'Cancel' : 'Add New Turf'}
                </button>
            </div>

            {showForm && (
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <h3 className="text-xl font-semibold mb-4">
                        {editingTurf ? 'Edit Turf' : 'Add New Turf'}
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea
                                required
                                rows="3"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Price Per Hour (₹)</label>
                            <input
                                type="number"
                                required
                                min="0"
                                value={formData.pricePerHour}
                                onChange={(e) => setFormData({ ...formData, pricePerHour: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Amenities (comma-separated)
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., Parking, Washroom, Drinking Water"
                                value={formData.amenities}
                                onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Available Time Slots (comma-separated)
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., 09:00-10:00, 10:00-11:00, 14:00-15:00"
                                value={formData.availableTimeSlots}
                                onChange={(e) => setFormData({ ...formData, availableTimeSlots: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md font-medium transition"
                        >
                            {editingTurf ? 'Update Turf' : 'Create Turf'}
                        </button>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Name
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Location
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Price/Hour
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {turfs.map((turf) => (
                            <tr key={turf._id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{turf.name}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-500">{turf.location}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-900">₹{turf.pricePerHour}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span
                                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${turf.isActive
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-red-100 text-red-800'
                                            }`}
                                    >
                                        {turf.isActive ? 'Active' : 'Inactive'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <button
                                        onClick={() => handleEdit(turf)}
                                        className="text-primary-600 hover:text-primary-900 mr-4"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(turf._id)}
                                        className="text-red-600 hover:text-red-900"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TurfManagement;
