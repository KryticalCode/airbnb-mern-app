# Setup Guide

## Pre-Config: MongoDB Atlas Setup

1. **Create a MongoDB Atlas Account**

   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas) and sign up for a free account
   - Choose the free tier (M0 Sandbox) when creating your cluster

2. **Create a Database Cluster**

   - After logging in, click "Create" to build a new cluster
   - Choose your preferred cloud provider and region
   - Keep the default cluster name or rename it as desired

3. **Load Sample Data**

   - Once your cluster is created, click "Browse Collections"
   - Click "Add My Own Data" if no collections exist, then "Load Sample Dataset"
   - Wait for the sample datasets to load (this includes the `sample_airbnb` database we need)

4. **Set Up Database Access**

   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Create a username and password (remember these for the .env file)
   - Grant "Read and write to any database" permissions

5. **Configure Network Access**

   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - For development, you can click "Allow Access from Anywhere" (0.0.0.0/0)
   - (For production, restrict to specific IP addresses)

6. **Get Connection String**

   - Go back to "Clusters" and click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (it will look like: `mongodb+srv://username:<password>@cluster-name.xxxxx.mongodb.net/`)

7. **Configure Environment Variables**
   - In the `backend` folder, rename `.env.example` to `.env`
   - Replace the placeholder values with your MongoDB Atlas credentials:
     - `DB_USERNAME`: Your database username
     - `DB_PASSWORD`: Your database password
     - `DB_CLUSTER`: Your cluster connection string (the part after @ and before /)

## How to Start the Application

1. **Navigate to the Root Directory**

   - Open your terminal and navigate to the root directory of the project

2. **Install All Dependencies**

   - Use this command to install all necessary packages for the project (root, backend, frontend):

   ```sh
   npm run install-all
   ```

   _This installs the required dependencies for all directories as defined in the **install-all** script in package.json._

3. **Start the Application**

   - Run the following command to start both servers concurrently:

   ```sh
   npm start
   ```

   _This starts both the backend and frontend servers at the same time. The 'concurrently' dependency is used to manage this process, as defined in the **start** script in package.json_

4. **Open the Application**
   - If a browser does not automatically open, enter the following URL:
   ```sh
   http://localhost:3000
   ```
