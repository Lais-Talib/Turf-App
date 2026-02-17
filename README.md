# Turf Booking System - MERN Stack

A production-ready turf booking application built with MongoDB, Express.js, React.js, and Node.js.

## Features

### User Features
- User registration and login with JWT authentication
- Browse available turfs with search and filter options
- View detailed turf information
- Book turfs by selecting date and time slots
- View booking history
- Cancel upcoming bookings
- Double booking prevention

### Admin Features
- Admin login with role-based access control
- Add, edit, and delete turfs
- Set available time slots and pricing
- View all bookings
- Approve or cancel bookings

## Tech Stack

**Frontend:**
- React.js
- React Router for navigation
- Axios for API calls
- Tailwind CSS for styling
- Context API for state management

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for input validation

## Project Structure

```
turf-booking-system/
├── backend/
│   ├── config/         # Database configuration
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Auth & error handling
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── utils/          # Validation utilities
│   ├── .env            # Environment variables
│   └── server.js       # Entry point
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/ # React components
    │   ├── context/    # Auth context
    │   ├── pages/      # Page components
    │   ├── services/   # API service
    │   └── App.js      # Main app component
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory with the following variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/turf-booking
# For MongoDB Atlas, use: mongodb+srv://username:password@cluster.mongodb.net/turf-booking
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

4. Start the backend server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```env
REACT_APP_API_URL=http://localhost:5000
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### MongoDB Setup

**Option 1: Local MongoDB**
- Install MongoDB from https://www.mongodb.com/try/download/community
- Start MongoDB service
- Use connection string: `mongodb://localhost:27017/turf-booking`

**Option 2: MongoDB Atlas (Cloud)**
- Create a free account at https://www.mongodb.com/cloud/atlas
- Create a new cluster
- Get your connection string
- Update `MONGODB_URI` in backend `.env` file

## Creating an Admin User

To create an admin user, you can either:

1. **Register normally and manually update the database:**
   - Register a new user through the UI
   - Connect to MongoDB and update the user's role:
   ```javascript
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "admin" } }
   )
   ```

2. **Use the registration API with role parameter:**
   - Send a POST request to `/api/auth/register` with:
   ```json
   {
     "name": "Admin User",
     "email": "admin@example.com",
     "password": "admin123",
     "role": "admin"
   }
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Turfs
- `GET /api/turfs` - Get all turfs (with optional filters)
- `GET /api/turfs/:id` - Get single turf
- `POST /api/turfs` - Create turf (admin only)
- `PUT /api/turfs/:id` - Update turf (admin only)
- `DELETE /api/turfs/:id` - Delete turf (admin only)

### Bookings
- `POST /api/bookings` - Create booking (protected)
- `GET /api/bookings/user` - Get user's bookings (protected)
- `GET /api/bookings` - Get all bookings (admin only)
- `PUT /api/bookings/:id/cancel` - Cancel booking (protected)
- `PUT /api/bookings/:id/status` - Update booking status (admin only)

## Key Features Implementation

### Double Booking Prevention
- Compound index on `(turf, date, timeSlot)` in Booking model
- Backend validation checks for existing bookings before creation

### Role-Based Access Control
- JWT tokens include user role
- Middleware checks user role for admin routes
- Frontend conditionally renders admin features

### Input Validation
- express-validator for backend validation
- Frontend form validation
- Mongoose schema validation

### Error Handling
- Global error handler middleware
- Consistent error response format
- User-friendly error messages

## Usage

1. **User Flow:**
   - Register/Login
   - Browse turfs
   - View turf details
   - Select date and time slot
   - Book turf
   - View bookings in dashboard
   - Cancel bookings if needed

2. **Admin Flow:**
   - Login as admin
   - Navigate to Admin Panel
   - Add/Edit/Delete turfs
   - View all bookings
   - Manage booking statuses

## Future Enhancements

- Payment integration (Stripe/Razorpay)
- Email notifications
- Real-time availability updates
- Image upload to cloud storage (Cloudinary/AWS S3)
- Reviews and ratings
- Advanced search with maps integration
- Mobile app version

## License

MIT

## Support

For issues or questions, please create an issue in the repository.
