import express from 'express'; // A web framework for node.js that helps you create API easily.
import Todo from '../models/todo.js'; // Import the Todo model to interact with the todos collection in MongoDB.

const router = express.Router(); // Create a new router object to define routes for todo-related operations.

// get all todos
router.get("/", async (req, res) => { // Define a GET route at the root path ("/") to fetch all todo items
    const todos = await Todo.find(); // Use the Todo model to fetch all todo documents from the MongoDB collection
    res.json(todos); // Send the fetched todos as a JSON response to the client
});


// add a new todo
router.post("/", async(req,res)=>{ // Define a POST route at the root path ("/") to add a new todo item
    const newTodo = new Todo({
        title:req.body.title,
        completed :false,
    }); // Create a new instance of the Todo model using the data sent in the request body
    newTodo.save(); // Save the new todo document to the MongoDB collection
    res.json(newTodo); // Send the newly created todo as a JSON response to the client
})

// update a todo
router.put("/:id", async (req, res) => { // Define a PUT route at the path "/:id" to update an existing todo item by its ID
    const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true }); // Find the todo by ID and update it with the data from the request body. The { new: true } option returns the updated document.
    res.json(updated); // Send the updated todo as a JSON response to the client
});

// delete a todo
router.delete("/:id" , async(req,res)=>{ // Define a DELETE route at the path "/:id" to delete a todo item by its ID
   await Todo.findByIdAndDelete(req.params.id); // Find the todo by ID and delete it from the MongoDB collection
    res.json({message: "Todo deleted"}); // Send a confirmation message as a JSON response to the client
})

export default router; // Export the router object so it can be used in other parts of the application, such as in server.js to handle requests to /api/todos.