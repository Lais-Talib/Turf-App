import React from 'react';
import BookingHistory from '../components/user/BookingHistory';
import { useAuth } from '../context/AuthContext';

const UserDashboard = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome, {user?.name}!</h1>
                    <p className="text-gray-600">{user?.email}</p>
                </div>

                <BookingHistory />
            </div>
        </div>
    );
};

export default UserDashboard;
