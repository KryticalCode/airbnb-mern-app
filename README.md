# Database Applications - Assignment 4: Build a Web Database Application

This project is a web database application for managing and booking Airbnb-style property listings, using the 'sample' (listingsAndReviews) database provided by MongoDB. Users can view listings, filter by criteria, and make bookings, with backend data management handled by MongoDB.

Between the two implementations of **Embedded** and **Referenced**, I chose the 'Referenced' model for handling bookings, as it presented a more challenging and scalable option.

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** package manager
- **MongoDB Atlas account** with sample_airbnb dataset loaded

> 📋 **Need help setting up MongoDB Atlas?** See the detailed [Setup Guide](SETUP.md)

## Quick Start

1. **Configure Environment Variables**

   - In the `backend` folder, rename `.env.example` to `.env`
   - Add your MongoDB Atlas credentials (see [Setup Guide](SETUP.md) for details)

2. **Install and Start**

   ```sh
   npm run install-all
   npm start
   ```

3. **Open the Application**
   - Navigate to `http://localhost:3000` in your browser

## Features

- Display random listings on initial page load (no filters applied)
- Search and filter listings by location (required), property type, and bedrooms
- Book a property by specifying check-in and check-out dates and other necessary details
- Confirm and view booking details on a confirmation page
- Utilizes a 'referenced' model for the Booking feature, keeping data organised and efficient

## Pages

- **Homepage/Listings Page**: `localhost:3000/` - Displays available property listings with search and filter options.
- **Bookings Page**: `localhost:3000/bookings` - Form to capture booking details for a selected property.
- **Bookings Confirmation Page**: `localhost:3000/confirmation` - Display booking confirmation details.

## Technologies Used (MERN STACK)

- **Frontend**: React, HTML, CSS (Bootstrap), JavaScript
- **Backend**: Node.js, Express.js, MongoDB

## Server Setup

- **Backend Server**: Hosted on `localhost:3001` (Express, MongoDB)
- **Frontend Server**: Hosted on `localhost:3000`
- **Proxy**: A `"proxy": "http://localhost:3001"` setting in the frontend `package.json` file handles CORS and ensures frontend requests are correctly routed to the backend.

## Future Enhancements

- Additional CRUD operations and extended features
- Enhance styling (CSS)
- Implement more error-handling
- Code refactoring and TypeScript implementation
- Explore building and hosting the app on a service (e.g., Heroku, Vercel, or similar)
