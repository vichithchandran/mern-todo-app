import mongoose from "mongoose"; // A library to interact with MongoDB. It help define schemas and models.

const todoSchema = new mongoose.Schema({ // Define the structure of a Todo document in MongoDB
    title :{type: String , required:true}, // Title of the todo item, it is a required string
    completed :{type:Boolean , default:false} // Completed status of the todo item, it is a boolean and defaults to false
},{timestamps:true}) // Automatically add createdAt and updatedAt timestamps to each document

export default mongoose.model('Todo',todoSchema) // Create a Mongoose model named 'Todo' using the defined schema and export it for use in other parts of the application.