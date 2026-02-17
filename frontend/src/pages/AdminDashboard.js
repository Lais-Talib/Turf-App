import React, { useState } from 'react';
import TurfManagement from '../components/admin/TurfManagement';
import BookingManagement from '../components/admin/BookingManagement';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('turfs');

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

                {/* Tabs */}
                <div className="mb-6 border-b border-gray-200">
                    <nav className="-mb-px flex space-x-8">
                        <button
                            onClick={() => setActiveTab('turfs')}
                            className={`${activeTab === 'turfs'
                                    ? 'border-primary-600 text-primary-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition`}
                        >
                            Manage Turfs
                        </button>
                        <button
                            onClick={() => setActiveTab('bookings')}
                            className={`${activeTab === 'bookings'
                                    ? 'border-primary-600 text-primary-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition`}
                        >
                            Manage Bookings
                        </button>
                    </nav>
                </div>

                {/* Tab Content */}
                <div>
                    {activeTab === 'turfs' && <TurfManagement />}
                    {activeTab === 'bookings' && <BookingManagement />}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
