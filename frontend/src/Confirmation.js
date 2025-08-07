import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

function Confirmation() {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('bookingId');
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState(null);

  // Function to format date to DD/MM/YYYY
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB'); // 'en-GB' for DD/MM/YYYY format
  };

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        console.log('Fetching booking with ID:', bookingId); // Debug 
        const response = await fetch(`/api/bookings/${bookingId}`);
        const result = await response.json();

        if (result.success) {
          setBooking(result.booking);
        } else {
          setError('Booking not found');
          console.error('Error: Booking not found'); // Log to console
        }
      } catch (error) {
        setError('Failed to fetch booking details');
        console.error('Error fetching booking details:', error); // Log error
      }
    };

    if (bookingId) { // Only fetch if bookingId is present
      fetchBookingDetails();
    } else {
      setError('No booking ID found in URL');
    }
  }, [bookingId]);

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!booking) {
    return <div>Loading booking details...</div>;
  }

  return (
    <div className="container my-5">
      <h2 className="text-center pb-4">Booking Confirmation</h2>
      <div className="card p-4 shadow-sm">
        <h5 className="text-secondary">Booking ID: {booking.booking_id}</h5>

        <h3 className="pt-3">Client Information</h3>
        <p><strong>Name:</strong> {booking.client_info?.name || 'N/A'}</p>
        <p><strong>Email:</strong> {booking.client_info?.email || 'N/A'}</p>

        <h3 className="pt-3">Listing Information</h3>
        <p><strong>Property Name:</strong> {booking.listing_info?.name || 'N/A'}</p>
        <p><strong>Price:</strong> ${booking.listing_info?.price?.$numberDecimal || 'N/A'}</p>
        <p><strong>Address:</strong> {booking.listing_info?.address?.street}, {booking.listing_info?.address?.suburb}</p>
        <p><strong>Arrival Date:</strong> {formatDate(booking.arrival_date)}</p>
        <p><strong>Departure Date:</strong> {formatDate(booking.departure_date)}</p>

        <div className="text-center pt-4">
          <button onClick={() => window.location.href = '/'} className="btn btn-primary">Return to Homepage</button>
        </div>
      </div>
    </div>
  );
}

export default Confirmation;
