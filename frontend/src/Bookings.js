import React, { useState } from 'react'; // Import the React library
import { useSearchParams, useNavigate } from 'react-router-dom'; // Import useSearchParams and useNavigate hooks
import AlertModal from './AlertModal'; // Import the custom alert modal component

// Define the Bookings component
function Bookings() {
  const [searchParams] = useSearchParams(); // Extract the URL query string using the useSearchParams hook
  const listingId = searchParams.get('listing_id'); // Extract listing_id from the URL query string
  const navigate = useNavigate(); // Hook for navigation

  // State to hold the form data for booking (fields)
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    name: '',
    email: '',
    mobile: '',
    postalAddress: '',
    residentialAddress: '',
  });

  // State for managing the alert modal
  const [modalMessage, setModalMessage] = useState(''); // Message to display in the modal
  const [showModal, setShowModal] = useState(false); // Controls whether the modal is shown

  const handleModalClose = () => setShowModal(false); // Function to close the modal

  // Function to show custom alert modal with a message
  const showAlert = (message) => {
    setModalMessage(message);
    setShowModal(true);
  };

  // Handle Form input changes (when user types in the form fields)
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Helper function to validate the date format
  const isValidDate = (dateString) => {
    const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
    return dateRegex.test(dateString);
  };

  // Helper function to convert DD/MM/YYYY to YYYY-MM-DD format
  const formatDateToISO = (dateString) => {
    return dateString.split('/').reverse().join('-');  // Converts "DD/MM/YYYY" to "YYYY-MM-DD", so it can be parsed by Date object in JavaScript when submitting the form to MongoDB
  };

  // Revamped handleSubmit, now with validation checks and error handling for client-side form validation
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { checkIn, checkOut, name, email, mobile, postalAddress, residentialAddress } = formData;

    // Convert dates to YYYY-MM-DD for consistency before sending to backend (MongoDB date format)
    const formattedCheckIn = formatDateToISO(checkIn);
    const formattedCheckOut = formatDateToISO(checkOut);

    // Validation for date format
    if (!isValidDate(checkIn) || !isValidDate(checkOut)) {
      showAlert("Please enter valid dates in DD/MM/YYYY format."); // instead of alert("Please enter valid dates in DD/MM/YYYY format."); which is a native JavaScript alert
      return;
    }

    // Parse check-in and check-out dates
    const checkInDate = new Date(formattedCheckIn); // Using formattedCheckIn in ISO format
    const checkOutDate = new Date(formattedCheckOut); // Using formattedCheckOut in ISO format

    // Get today's date without time component
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if check-in date is today or in the future
    if (checkInDate < today) {
      showAlert("Check-in date must be today or a future date.");
      return;
    }

    // Check if check-out date is after check-in date
    if (checkOutDate <= checkInDate) {
      showAlert("Check-out date must be after check-in date.");
      return;
    }

    // Validate mobile number format
    const mobileRegex = /^04\d{2} \d{3} \d{3}$/;
    if (!mobileRegex.test(mobile)) {
      showAlert("Please enter a valid mobile number in the format 04xx xxx xxx.");
      return;
    }

    // Ensure required fields are filled
    if (!name || !email || !postalAddress || !residentialAddress) {
      showAlert("Please fill in all mandatory fields.");
      return;
    }

    // Prepare booking data after validation
    const bookingData = {
      listingId,
      checkIn: formattedCheckIn,      // Use ISO formatted function check-in date
      checkOut: formattedCheckOut,     // Use ISO formatted function check-out date
      name,
      email,
      mobile,
      postalAddress,
      residentialAddress,
    };

    // Submit form if validation passes
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();
      if (result.success) {
        // Redirect to confirmation page with the booking ID
        navigate(`/confirmation?bookingId=${result.bookingId}`);
      } else {
        showAlert('Booking has failed: ' + result.message);
      }
    } catch (error) {
      console.error('Error submitting the booking:', error);
      showAlert('An error occurred. Please try again later.');
    }
  };

  return (
    <div className="container my-4">
      <h2 className="d-flex justify-content-center">Let's book the property</h2>
      <h4 className="mt-4">Booking Details</h4>

      <form onSubmit={handleSubmit}>
        {/* Check-in and Check-out fields */}
        <div className="form-group mt-3">
          <label>Check In:</label>
          <input
            type="text"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleInputChange}
            className="form-control"
            placeholder="Enter check-in date (dd/mm/yyyy)"
            required
          />
        </div>

        <div className="form-group mt-3">
          <label>Check Out:</label>
          <input
            type="text"
            name="checkOut"
            value={formData.checkOut}
            onChange={handleInputChange}
            className="form-control"
            placeholder="Enter check-out date (dd/mm/yyyy)"
            required
          />
        </div>

        <h4 className="mt-4">Your Details</h4>

        {/* Personal Details Fields */}
        <div className="form-group mt-4">
          <label>Your Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="form-control"
            placeholder="Please enter your name (mandatory)"
            required
          />
        </div>

        <div className="form-group mt-3">
          <label>Email Address:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="form-control"
            placeholder="Please enter your email address (mandatory)"
            required
          />
        </div>

        <div className="form-group mt-3">
          <label>Mobile Number:</label>
          <input
            type="text"
            name="mobile"
            value={formData.mobile}
            onChange={handleInputChange}
            className="form-control"
            placeholder="Please enter your mobile number (04xx xxx xxx) (mandatory)"
            required
          />
        </div>

        <div className="form-group mt-3">
          <label>Postal Address:</label>
          <input
            type="text"
            name="postalAddress"
            value={formData.postalAddress}
            onChange={handleInputChange}
            className="form-control"
            placeholder="Please provide your postal address"
            required
          />
        </div>

        <div className="form-group mt-3">
          <label>Residential Address:</label>
          <input
            type="text"
            name="residentialAddress"
            value={formData.residentialAddress}
            onChange={handleInputChange}
            className="form-control"
            placeholder="Please provide your residential address (cannot be a post box address)"
            required
          />
        </div>

        {/* Submit Button */}
        <div className="text-center mt-4">
          <button type="submit" className="btn btn-primary">Book Now</button>
        </div>
      </form>

      {/* Custom Alert Modal for displaying messages */}
      <AlertModal
        show={showModal}
        handleClose={handleModalClose}
        message={modalMessage}
      />
    </div>
  );
}

export default Bookings;
