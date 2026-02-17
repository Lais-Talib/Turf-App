import React, { useState, useEffect } from 'react';
import { bookingAPI } from '../../services/api';
import Toast from '../common/Toast';

const BookingHistory = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);
    const [filter, setFilter] = useState('all'); // all, upcoming, past, cancelled

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await bookingAPI.getUserBookings();
            setBookings(response.data);
        } catch (error) {
            setToast({ message: 'Failed to load bookings', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const handleCancelBooking = async (bookingId) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) {
            return;
        }

        try {
            await bookingAPI.cancel(bookingId);
            setToast({ message: 'Booking cancelled successfully', type: 'success' });
            fetchBookings();
        } catch (error) {
            setToast({
                message: error.response?.data?.message || 'Failed to cancel booking',
                type: 'error',
            });
        }
    };

    const filterBookings = () => {
        const now = new Date();
        return bookings.filter((booking) => {
            const bookingDate = new Date(booking.date);

            if (filter === 'upcoming') {
                return bookingDate >= now && booking.status !== 'cancelled';
            } else if (filter === 'past') {
                return bookingDate < now;
            } else if (filter === 'cancelled') {
                return booking.status === 'cancelled';
            }
            return true;
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed':
                return 'bg-green-100 text-green-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    const filteredBookings = filterBookings();

    return (
        <div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">My Bookings</h2>

                {/* Filter Buttons */}
                <div className="flex gap-2 flex-wrap">
                    {['all', 'upcoming', 'past', 'cancelled'].map((filterType) => (
                        <button
                            key={filterType}
                            onClick={() => setFilter(filterType)}
                            className={`px-4 py-2 rounded-md font-medium transition ${filter === filterType
                                    ? 'bg-primary-600 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {filteredBookings.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg shadow">
                    <p className="text-gray-500 text-lg">No bookings found</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredBookings.map((booking) => (
                        <div key={booking._id} className="bg-white rounded-lg shadow-md p-6">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-start gap-4">
                                        {booking.turf?.images && booking.turf.images[0] && (
                                            <img
                                                src={booking.turf.images[0]}
                                                alt={booking.turf.name}
                                                className="w-24 h-24 object-cover rounded-md"
                                            />
                                        )}
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-900">
                                                {booking.turf?.name || 'Unknown Turf'}
                                            </h3>
                                            <p className="text-gray-600 mt-1">
                                                📍 {booking.turf?.location || 'Unknown Location'}
                                            </p>
                                            <p className="text-gray-700 mt-2">
                                                📅 {new Date(booking.date).toLocaleDateString()} | ⏰ {booking.timeSlot}
                                            </p>
                                            <p className="text-primary-600 font-semibold mt-2">
                                                ₹{booking.totalPrice}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                    </span>
                                    {booking.status !== 'cancelled' && new Date(booking.date) >= new Date() && (
                                        <button
                                            onClick={() => handleCancelBooking(booking._id)}
                                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition"
                                        >
                                            Cancel Booking
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BookingHistory;
