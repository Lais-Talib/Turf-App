import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { turfAPI, bookingAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Toast from '../common/Toast';

const TurfDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [turf, setTurf] = useState(null);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);
    const [bookingData, setBookingData] = useState({
        date: '',
        timeSlot: '',
    });
    const [bookingLoading, setBookingLoading] = useState(false);

    useEffect(() => {
        fetchTurfDetails();
    }, [id]);

    const fetchTurfDetails = async () => {
        try {
            const response = await turfAPI.getById(id);
            setTurf(response.data);
        } catch (error) {
            setToast({ message: 'Failed to load turf details', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const handleBooking = async (e) => {
        e.preventDefault();

        if (!user) {
            setToast({ message: 'Please login to book a turf', type: 'error' });
            setTimeout(() => navigate('/login'), 2000);
            return;
        }

        setBookingLoading(true);

        try {
            await bookingAPI.create({
                turf: id,
                date: bookingData.date,
                timeSlot: bookingData.timeSlot,
            });

            setToast({ message: 'Booking successful!', type: 'success' });
            setTimeout(() => navigate('/dashboard'), 2000);
        } catch (error) {
            setToast({
                message: error.response?.data?.message || 'Booking failed',
                type: 'error',
            });
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (!turf) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500 text-lg">Turf not found</p>
            </div>
        );
    }

    const defaultImage = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iIzIyYzU1ZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjQ4IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPvCfj5/vuI8gVHVyZjwvdGV4dD48L3N2Zz4=';

    const getTomorrowDate = () => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return tomorrow.toISOString().split('T')[0];
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <button
                    onClick={() => navigate('/turfs')}
                    className="mb-6 text-primary-600 hover:text-primary-700 flex items-center gap-2"
                >
                    ← Back to Turfs
                </button>

                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Image Section */}
                        <div className="h-96 lg:h-auto">
                            <img
                                src={turf.images && turf.images[0] ? turf.images[0] : defaultImage}
                                alt={turf.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Details Section */}
                        <div className="p-8">
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">{turf.name}</h1>
                            <p className="text-gray-600 mb-4 flex items-center text-lg">
                                <span className="mr-2">📍</span>
                                {turf.location}
                            </p>
                            <p className="text-gray-700 mb-6">{turf.description}</p>

                            <div className="mb-6">
                                <h3 className="text-xl font-semibold mb-3">Amenities</h3>
                                <div className="flex flex-wrap gap-2">
                                    {turf.amenities && turf.amenities.length > 0 ? (
                                        turf.amenities.map((amenity, index) => (
                                            <span
                                                key={index}
                                                className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm"
                                            >
                                                {amenity}
                                            </span>
                                        ))
                                    ) : (
                                        <p className="text-gray-500">No amenities listed</p>
                                    )}
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-primary-600">
                                    ₹{turf.pricePerHour}
                                    <span className="text-lg text-gray-500">/hour</span>
                                </h3>
                            </div>

                            {/* Booking Form */}
                            <div className="border-t pt-6">
                                <h3 className="text-xl font-semibold mb-4">Book This Turf</h3>
                                <form onSubmit={handleBooking} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Select Date
                                        </label>
                                        <input
                                            type="date"
                                            required
                                            min={getTomorrowDate()}
                                            value={bookingData.date}
                                            onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Select Time Slot
                                        </label>
                                        <select
                                            required
                                            value={bookingData.timeSlot}
                                            onChange={(e) => setBookingData({ ...bookingData, timeSlot: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                                        >
                                            <option value="">Choose a time slot</option>
                                            {turf.availableTimeSlots && turf.availableTimeSlots.length > 0 ? (
                                                turf.availableTimeSlots.map((slot, index) => (
                                                    <option key={index} value={slot}>
                                                        {slot}
                                                    </option>
                                                ))
                                            ) : (
                                                <>
                                                    <option value="09:00-10:00">09:00 - 10:00</option>
                                                    <option value="10:00-11:00">10:00 - 11:00</option>
                                                    <option value="11:00-12:00">11:00 - 12:00</option>
                                                    <option value="14:00-15:00">14:00 - 15:00</option>
                                                    <option value="15:00-16:00">15:00 - 16:00</option>
                                                    <option value="16:00-17:00">16:00 - 17:00</option>
                                                    <option value="17:00-18:00">17:00 - 18:00</option>
                                                    <option value="18:00-19:00">18:00 - 19:00</option>
                                                </>
                                            )}
                                        </select>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={bookingLoading}
                                        className="w-full bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-md font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {bookingLoading ? 'Booking...' : 'Book Now'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TurfDetails;
