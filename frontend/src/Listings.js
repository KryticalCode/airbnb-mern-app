import React, { useState, useEffect } from 'react'; // Import useState and useEffect hooks from React
import axios from 'axios'; // Import axios library to make API requests, used to fetch data from the backend

function Listings() {
  const [filters, setFilters] = useState({ location: '', type: '', bedrooms: '' });
  const [listings, setListings] = useState([]);
  const [propertyTypes, setPropertyTypes] = useState([]);
  const [bedroomOptions, setBedroomOptions] = useState([]);
  const [title, setTitle] = useState("Property Listings");

  // Load random listings on initial page load
  useEffect(() => {
    fetchRandomListings();
  }, []);

  // Fetch random listings for initial display
  const fetchRandomListings = async () => {
    try {
      const response = await axios.get('/api/random-listings');
      setListings(response.data);
      setTitle("Property Listings");
    } catch (error) {
      console.error('Error fetching random listings:', error);
    }
  };

  // useEffect is used to fetch property types and bedrooms dynamically based on location, using fetchDynamicOptions function
  useEffect(() => {
    if (filters.location) {
      fetchDynamicOptions(filters.location);
    }
  }, [filters.location]);

  // Fetch property types and bedrooms dynamically based on location
  const fetchDynamicOptions = async (location) => {
    try {
      const response = await axios.get(`/api/options`, { params: { location } });
      setPropertyTypes(response.data.propertyTypes);
      setBedroomOptions(response.data.bedroomOptions);
    } catch (error) {
      console.error('Error fetching options:', error);
    }
  };

  // Handle input changes for location, type, and bedrooms
  const handleInputChange = (e) => { // On input change, update the filters state, 'e' is the event object
    const { name, value } = e.target; // Extract the name and value from the target element (input field)
    setFilters({ // Update the filters state
      ...filters, // Spread operator to copy the existing filters
      [name]: value, // Update the field that was changed, based on the name attribute of the input field
    });
  };

  // Fetch listings based on filters and update the title with the count
  const fetchListings = async () => { // async function to fetch listings based on filters, asyn function returns a promise
    try { // Try block to handle errors
      const response = await axios.get('/api/listings', { params: filters }); // Make a GET request to /api/listings with filters as query parameters
      setListings(response.data); // Update the listings state with the response data
      setTitle(`${response.data.length} Listings that match your preferences`); // Update the title with the number of listings
    } catch (error) {
      console.error('Error fetching listings:', error); // Log the error to the console
    }
  };

  const handleSubmit = (e) => { // Event handler function to handle form submission, 'e' is the event object
    e.preventDefault(); // Prevent the default form submission behaviour, which is to reload the page
    fetchListings(); // Call the fetchListings function to fetch listings based on the filters
  };

  return (
    <div className="container my-4">
      {/* Search Listings */}
      <div className="search-section mb-4 p-3 bg-light rounded">
        <h1 className="text-center">Search Listings</h1>
        <form onSubmit={handleSubmit} className="d-flex flex-column align-items-center">
          <input
            name="location"
            placeholder="Location"
            value={filters.location}
            onChange={handleInputChange}
            className="form-control mb-3"
            style={{ maxWidth: '400px' }}
            required
          />
          <select
            name="type"
            value={filters.type}
            onChange={handleInputChange}
            className="form-control mb-3"
            style={{ maxWidth: '400px' }}
          >
            <option value="">Property Type (Optional)</option>
            {propertyTypes.map((type, index) => (
              <option key={index} value={type}>{type}</option>
            ))}
          </select>
          <select
            name="bedrooms"
            value={filters.bedrooms}
            onChange={handleInputChange}
            className="form-control mb-3"
            style={{ maxWidth: '400px' }}
          >
            <option value="">Bedrooms (Optional)</option>
            {bedroomOptions.map((bedroom, index) => (
              <option key={index} value={bedroom}>{bedroom}</option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
      </div>

      <h2>{title}</h2>
      <ul>
        {listings.map((listing) => (
          <li key={listing._id} style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
            <a
              href={`/bookings?listing_id=${listing._id}`}
              style={{ color: 'blue', textDecoration: 'underline' }}
            >
              {listing.name}
            </a>
            <p>{listing.summary}</p>
            <p>Daily Rate: {listing.price && listing.price.$numberDecimal ? listing.price.$numberDecimal : listing.price}</p>
            <p>Customer Rating: {listing.review_scores?.review_scores_rating && listing.review_scores.review_scores_rating.$numberDecimal ? listing.review_scores.review_scores_rating.$numberDecimal : listing.review_scores?.review_scores_rating}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Listings;