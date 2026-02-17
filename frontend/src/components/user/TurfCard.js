import React from 'react';
import { Link } from 'react-router-dom';

const TurfCard = ({ turf }) => {
    const defaultImage = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iIzIyYzU1ZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjI0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPvCfj5/vuI8gVHVyZjwvdGV4dD48L3N2Zz4=';

    return (
        <Link to={`/turfs/${turf._id}`} className="block">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 overflow-hidden">
                    <img
                        src={turf.images && turf.images[0] ? turf.images[0] : defaultImage}
                        alt={turf.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                </div>
                <div className="p-4">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{turf.name}</h3>
                    <p className="text-gray-600 mb-2 flex items-center">
                        <span className="mr-2">📍</span>
                        {turf.location}
                    </p>
                    <p className="text-gray-700 text-sm mb-3 line-clamp-2">{turf.description}</p>
                    <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-primary-600">
                            ₹{turf.pricePerHour}
                            <span className="text-sm text-gray-500">/hour</span>
                        </span>
                        <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium transition">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default TurfCard;
