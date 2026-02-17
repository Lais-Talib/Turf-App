import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
                        Book Your Perfect <span className="text-primary-600">Turf</span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        Find and book the best sports turfs in your area. Easy, fast, and hassle-free booking experience.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link
                            to="/turfs"
                            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition shadow-lg hover:shadow-xl"
                        >
                            Browse Turfs
                        </Link>
                        {!user && (
                            <Link
                                to="/register"
                                className="bg-white hover:bg-gray-50 text-primary-600 border-2 border-primary-600 px-8 py-3 rounded-lg text-lg font-semibold transition shadow-lg hover:shadow-xl"
                            >
                                Get Started
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                    Why Choose TurfBook?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                        <div className="text-4xl mb-4">⚡</div>
                        <h3 className="text-xl font-semibold mb-2">Instant Booking</h3>
                        <p className="text-gray-600">
                            Book your favorite turf in seconds with our streamlined booking process.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                        <div className="text-4xl mb-4">🏟️</div>
                        <h3 className="text-xl font-semibold mb-2">Wide Selection</h3>
                        <p className="text-gray-600">
                            Choose from a variety of turfs with different amenities and locations.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                        <div className="text-4xl mb-4">💰</div>
                        <h3 className="text-xl font-semibold mb-2">Best Prices</h3>
                        <p className="text-gray-600">
                            Transparent pricing with no hidden fees. Pay only for what you book.
                        </p>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-primary-600 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">
                        Ready to Book Your Turf?
                    </h2>
                    <p className="text-xl text-primary-100 mb-8">
                        Join thousands of satisfied customers who trust TurfBook for their sports needs.
                    </p>
                    <Link
                        to="/turfs"
                        className="bg-white hover:bg-gray-100 text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold transition inline-block shadow-lg hover:shadow-xl"
                    >
                        Explore Turfs Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
