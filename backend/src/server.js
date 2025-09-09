import express from 'express'; // A web framework for node.js that helps you create API easily.
import mongoose from 'mongoose'; // A library to interact with MongoDB. It help define schemas and models.
import cors from 'cors'; // A Miidleware to allow cross-origin requests.(so that frontend can access backend)
import dotenv from 'dotenv'; // Lets you load environment variables from a .env file (like database connection string,API Keys etc.)

import todoRoutes from './routes/todoRoutes.js'; // your custom route file where you define API endpoints(Like GET,POST,DELETE,PUT)

dotenv.config(); // Load environment variables from .env file into process.env

const app = express(); // Create an Express application so we can define routes and middleware.
 
// Middleware setup
app.use(cors()); // Allow request from frontend (React), without this browser will block request.
app.use(express.json()); // Lets express automatically parse JSON data from request body.

app.use('/api/todos', todoRoutes); // All routes inside todoRoutes will be prefixed with /api/todos

// Connect to MongoDB using Mongoose
mongoose.connect(process.env.MONGO_URI) //  Connect to MongoDB using connection string from .env file
.then(( )=>{ // If connection is successful, start the server
    console.log('Connected to MongoDB'); // Log success message
    app.listen(5000, ()=>console.log('Server is running on port 5000')); // Start server on port 5000
})
.catch(err => console.error('Could not connect to MongoDB...', err));// If connection fails, log the error



