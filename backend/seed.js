import mongoose from "mongoose";
import dotenv from "dotenv";
import Todo from "./src/models/todo.js";

dotenv.config();

async function seedData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    // Clear old data
    await Todo.deleteMany({});
    console.log("🗑️ Old todos deleted");

    // Insert sample todos
    const todos = [
      { title: "Learn MERN", completed: false },
      { title: "Build a Todo App", completed: false },
      { title: "Celebrate progress 🎉", completed: true }
    ];

    await Todo.insertMany(todos);
    console.log("✅ Sample todos inserted");

    // Close connection
    mongoose.connection.close();
    console.log("🔒 Connection closed");
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    mongoose.connection.close();
  }
}

seedData();
