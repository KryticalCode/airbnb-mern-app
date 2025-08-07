const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const bodyParser = require("body-parser"); // Add body-parser back
const cors = require("cors");
const { v4: uuidv4 } = require("uuid"); // Import uuid for unique ID generation
require("dotenv").config(); // Load environment variables from .env file

const app = express();
// Set the server to use the port from environment variables if available (when wanting to use a hosting service),
// otherwise default to 3001 for backend server
const PORT = process.env.PORT || 3001;

// Middleware
app.use(bodyParser.json()); // Parse JSON request bodies
app.use(bodyParser.urlencoded({ extended: true })); // Parse URL-encoded request bodies
app.use(cors()); // Enable cross-origin requests

// MongoDB credentials and connection setup
const username = encodeURIComponent(process.env.DB_USERNAME);
const password = encodeURIComponent(process.env.DB_PASSWORD);
const cluster = process.env.DB_CLUSTER;
const authSource = process.env.DB_AUTH_SOURCE;
const authMechanism = process.env.DB_AUTH_MECHANISM;
// .env file incoporated, with the contents parameters being parsed into the url string, for security purposes
const url = `mongodb+srv://${username}:${password}@${cluster}/sample_airbnb?authSource=${authSource}&authMechanism=${authMechanism}`;
const client = new MongoClient(url);

// Connect to MongoDB once and keep it open
async function connectToDatabase() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
}
connectToDatabase();

// Database reference
const db = client.db("sample_airbnb");
const listingsAndReviews = db.collection("listingsAndReviews");

// ------------------------------- CRUD ---------------------------------

// READ: Fetch random listings from database on initial page load
// Endpoint to fetch random listings
app.get("/api/random-listings", async (req, res) => {
  try {
    const listings = await listingsAndReviews
      .aggregate([{ $sample: { size: 10 } }])
      .toArray();
    res.json(listings);
  } catch (error) {
    console.error("Error fetching random listings:", error);
    res.status(500).send("Internal Server Error");
  }
});

// READ: Fetch all listings with optional filters for location, property type, and bedrooms
// Get all listings with optional filters for location, property type, and bedrooms
app.get("/api/listings", async (req, res) => {
  try {
    const { location, type, bedrooms } = req.query;
    const filter = {};

    // Apply filters based on query parameters
    if (location) filter["address.market"] = location;
    if (type) filter["property_type"] = type;
    if (bedrooms) filter["bedrooms"] = parseInt(bedrooms);
    // Old listings that limit the number of results to 10
    // const listings = await listingsAndReviews.find(filter).limit(10).toArray();
    const listings = await listingsAndReviews.find(filter).toArray();

    res.json(listings);
  } catch (error) {
    console.error("Error fetching the listings:", error);
    res.status(500).send("Internal Server Error");
  }
});

// READ: Fetch dynamic options for property types and bedrooms based on location
// Endpoint to get dynamic options for property types and bedrooms based on location
app.get("/api/options", async (req, res) => {
  const { location } = req.query;

  try {
    const propertyTypes = await listingsAndReviews.distinct("property_type", {
      "address.market": location,
    });
    const bedroomOptions = await listingsAndReviews.distinct("bedrooms", {
      "address.market": location,
    });

    res.json({
      propertyTypes,
      bedroomOptions: bedroomOptions.sort((a, b) => a - b),
    });
  } catch (error) {
    console.error("Error fetching options:", error);
    res.status(500).send("Internal Server Error");
  }
});

// CREATE: Add new booking post request to create a booking - Referenced Model
app.post("/api/bookings", async (req, res) => {
  try {
    // Extract booking details from the json request body
    const {
      checkIn,
      checkOut,
      name,
      email,
      mobile,
      postalAddress,
      residentialAddress,
      listingId,
    } = req.body;
    // Generate a unique booking_id using uuidv4 (like using ObjectId in MongoDB)
    const booking_id = uuidv4();
    console.log("Generated booking_id:", booking_id);

    const newClient = await db.collection("clients").insertOne({
      name,
      email,
      daytime_phone: mobile,
      mobile,
      postal_address: postalAddress,
      residential_address: residentialAddress,
    });

    const clientId = newClient.insertedId;

    // Convert checkIn and checkOut to Date objects before storing
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    await db.collection("bookings").insertOne({
      booking_id,
      listing_id: listingId,
      client_id: clientId,
      arrival_date: checkInDate, // Store as Date type to MongoDB
      departure_date: checkOutDate, // Store as Date type to MongoDB
      deposit_paid: null,
      balance_due: null,
      balance_due_date: null,
      number_of_guests: null,
      guests: [],
    });

    res.json({
      success: true,
      bookingId: booking_id,
    });
  } catch (error) {
    console.error("Error creating the booking:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

// READ: Fetch booking details by bookingId (confirmation page)
app.get("/api/bookings/:bookingId", async (req, res) => {
  try {
    const { bookingId } = req.params;

    // Query by booking_id (string)
    const booking = await db
      .collection("bookings")
      .findOne({ booking_id: bookingId });

    if (!booking) {
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });
    }

    // Populate client info and listing info
    const client = await db
      .collection("clients")
      .findOne({ _id: booking.client_id });
    const listing = await db
      .collection("listingsAndReviews")
      .findOne({ _id: booking.listing_id });

    booking.client_info = client
      ? { name: client.name, email: client.email }
      : {};
    booking.listing_info = listing
      ? { name: listing.name, price: listing.price, address: listing.address }
      : {};

    res.json({ success: true, booking });
  } catch (error) {
    console.error("Error fetching booking:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

// -------------------------------------------------------------------------------

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
