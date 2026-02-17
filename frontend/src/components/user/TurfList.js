import React, { useState, useEffect } from 'react';
import { turfAPI } from '../../services/api';
import TurfCard from './TurfCard';
import Toast from '../common/Toast';

const TurfList = () => {
    const [turfs, setTurfs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);
    const [filters, setFilters] = useState({
        location: '',
        minPrice: '',
        maxPrice: '',
    });

    useEffect(() => {
        fetchTurfs();
    }, []);

    const fetchTurfs = async (filterParams = {}) => {
        try {
            setLoading(true);
            const response = await turfAPI.getAll(filterParams);
            setTurfs(response.data);
        } catch (error) {
            setToast({ message: 'Failed to load turfs', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const applyFilters = () => {
        const filterParams = {};
        if (filters.location) filterParams.location = filters.location;
        if (filters.minPrice) filterParams.minPrice = filters.minPrice;
        if (filters.maxPrice) filterParams.maxPrice = filters.maxPrice;
        fetchTurfs(filterParams);
    };

    const clearFilters = () => {
        setFilters({ location: '', minPrice: '', maxPrice: '' });
        fetchTurfs();
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Browse Turfs</h1>

                {/* Filters */}
                <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                    <h2 className="text-lg font-semibold mb-4">Filters</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <input
                            type="text"
                            name="location"
                            placeholder="Location"
                            value={filters.location}
                            onChange={handleFilterChange}
                            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        <input
                            type="number"
                            name="minPrice"
                            placeholder="Min Price"
                            value={filters.minPrice}
                            onChange={handleFilterChange}
                            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        <input
                            type="number"
                            name="maxPrice"
                            placeholder="Max Price"
                            value={filters.maxPrice}
                            onChange={handleFilterChange}
                            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        <div className="flex gap-2">
                            <button
                                onClick={applyFilters}
                                className="flex-1 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md font-medium transition"
                            >
                                Apply
                            </button>
                            <button
                                onClick={clearFilters}
                                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-md font-medium transition"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                </div>

                {/* Turf Grid */}
                {turfs.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No turfs found. Try adjusting your filters.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {turfs.map((turf) => (
                            <TurfCard key={turf._id} turf={turf} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TurfList;
