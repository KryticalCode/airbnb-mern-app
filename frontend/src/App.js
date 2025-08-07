import React from 'react'; // Import the React library
import { Routes, Route } from 'react-router-dom'; // Import the Routes and Route components
import Bookings from './Bookings'; // Import the Bookings.js component
import Listings from './Listings'; // Import the Listings.js component
import Confirmation from './Confirmation'; // Import the Confirmation.js component

// Main App component
function App() { 
  return (
    /* Header and Routes (used for multiple pages / routes) */
    // The Routes component is used to define the different routes in the application
    <div>
      {/* Header */}
      <div className="bg-primary text-white text-center p-3">
        <h1 className="mb-0">MongoDB Web Database Application</h1>
      </div>

      {/* Define Routes */}
      <Routes>
        <Route path="/" element={<Listings />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </div>
  );
}

export default App;