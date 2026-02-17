import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">🏟️ TurfBook</h3>
                        <p className="text-gray-400">
                            Your one-stop solution for booking sports turfs easily and efficiently.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="/turfs" className="hover:text-white transition">Browse Turfs</a></li>
                            <li><a href="/dashboard" className="hover:text-white transition">My Bookings</a></li>
                            <li><a href="/about" className="hover:text-white transition">About Us</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contact</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>Email: info@turfbook.com</li>
                            <li>Phone: +1 234 567 8900</li>
                            <li>Address: 123 Sports St, City</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; 2024 TurfBook. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
