const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));
app.use(session({
  secret: 'your-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

// Dummy users (in production, use a database)
const users = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123'
  },
  {
    id: 2,
    username: 'user',
    password: 'user123'
  }
];

// In-memory storage for todos (in production, use a database)
let todos = {};

// Helper function to check authentication
function requireAuth(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  }
  res.status(401).json({ error: 'Unauthorized' });
}

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  // Check if user exists in dummy users
  const user = users.find(u => u.username === username);
  
  if (user && user.password === password) {
    req.session.userId = user.id;
    req.session.username = user.username;
    
    // Initialize todos for user if not exists
    if (!todos[user.id]) {
      todos[user.id] = [];
    }
    
    res.json({ success: true, username: user.username });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Logout endpoint
app.post('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    res.json({ success: true });
  });
});

// Check session endpoint
app.get('/api/session', (req, res) => {
  if (req.session && req.session.userId) {
    res.json({ 
      authenticated: true, 
      username: req.session.username 
    });
  } else {
    res.json({ authenticated: false });
  }
});

// Get todos
app.get('/api/todos', requireAuth, (req, res) => {
  const userId = req.session.userId;
  res.json(todos[userId] || []);
});

// Create todo
app.post('/api/todos', requireAuth, (req, res) => {
  const userId = req.session.userId;
  const { text } = req.body;

  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Todo text is required' });
  }

  if (!todos[userId]) {
    todos[userId] = [];
  }

  const newTodo = {
    id: Date.now(),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };

  todos[userId].push(newTodo);
  res.json(newTodo);
});

// Update todo
app.put('/api/todos/:id', requireAuth, (req, res) => {
  const userId = req.session.userId;
  const { id } = req.params;
  const { text, completed } = req.body;

  if (!todos[userId]) {
    return res.status(404).json({ error: 'Todos not found' });
  }

  const todo = todos[userId].find(t => t.id === parseInt(id));
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  if (text !== undefined) {
    todo.text = text.trim();
  }
  if (completed !== undefined) {
    todo.completed = completed;
  }

  res.json(todo);
});

// Delete todo
app.delete('/api/todos/:id', requireAuth, (req, res) => {
  const userId = req.session.userId;
  const { id } = req.params;

  if (!todos[userId]) {
    return res.status(404).json({ error: 'Todos not found' });
  }

  const index = todos[userId].findIndex(t => t.id === parseInt(id));
  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  todos[userId].splice(index, 1);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
