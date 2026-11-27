const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// CORS: the React app runs on another port (5173), so the browser blocks
// its requests unless the server says other origins are allowed.
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

let todos = [
  { id: 1, text: 'Buy groceries', completed: false },
  { id: 2, text: 'Walk the dog', completed: true },
  { id: 3, text: 'Read a book', completed: false }
];

let nextId = 4;

// Read all todos
app.get('/todos', (req, res) => {
  res.json(todos);
});



// Read one todo

app.get('/todos/:id', (req, res) => {
  const todo = todos.find((item) => item.id === Number(req.params.id));

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  res.json(todo);
});

// Create a todo
app.post('/todos', (req, res) => {
  const { text, completed = false } = req.body;

  if (!text || typeof text !== 'string') {
    return res.status(400).json({ message: 'Text is required' });
  }

  const todo = {
    id: nextId++,
    text: text.trim(),
    completed: Boolean(completed)
  };

  todos.push(todo);
  res.status(201).json(todo);
});

// Update a todo
app.put('/todos/:id', (req, res) => {
  const todo = todos.find((item) => item.id === Number(req.params.id));

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  const { text, completed } = req.body;

  if (text !== undefined) {
    if (typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ message: 'Text must be a non-empty string' });
    }
    todo.text = text.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ message: 'Completed must be a boolean' });
    }
    todo.completed = completed;
  }

  res.json(todo);
});

// Delete a todo
app.delete('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = todos.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  const deletedTodo = todos.splice(index, 1)[0];
  res.json(deletedTodo);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});