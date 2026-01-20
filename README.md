# Todo App with Docker

A simple Todo List application with login/logout functionality, containerized with Docker.

## Features

- ✅ User authentication (login/logout)
- ✅ Create, read, update, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Session management
- ✅ Dockerized for easy deployment
- ✅ No database required (uses in-memory storage)

## Dummy Users

The application comes with two pre-configured dummy users:

1. **Admin User**
   - Username: `admin`
   - Password: `admin123`

2. **Regular User**
   - Username: `user`
   - Password: `user123`

## Prerequisites

- Docker and Docker Compose installed on your system
- Git (for cloning the repository)

## Quick Start

### Using Docker Compose (Recommended)

1. Clone the repository:
```bash
git clone <your-repo-url>
cd docker-project
```

2. Build and run the application:
```bash
docker-compose up --build
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

### Using Docker Only

1. Build the Docker image:
```bash
docker build -t todo-app .
```

2. Run the container:
```bash
docker run -p 3000:3000 todo-app
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Development

If you want to run the application locally without Docker:

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Project Structure

```
docker-project/
├── server.js          # Express server and API endpoints
├── package.json       # Node.js dependencies
├── Dockerfile         # Docker image configuration
├── docker-compose.yml # Docker Compose configuration
├── .dockerignore      # Files to exclude from Docker build
├── .gitignore         # Files to exclude from Git
├── README.md          # This file
└── public/            # Frontend files
    ├── index.html     # Main HTML file
    ├── style.css      # Stylesheet
    └── app.js         # Frontend JavaScript
```

## API Endpoints

- `POST /api/login` - Login with username and password
- `POST /api/logout` - Logout current user
- `GET /api/session` - Check current session
- `GET /api/todos` - Get all todos for current user
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Deployment

### Deploy to Git

1. Initialize git repository (if not already):
```bash
git init
```

2. Add all files:
```bash
git add .
```

3. Commit:
```bash
git commit -m "Initial commit: Todo app with Docker"
```

4. Add remote repository:
```bash
git remote add origin <your-repo-url>
```

5. Push to repository:
```bash
git push -u origin main
```

### Deploy to Cloud Platforms

This Dockerized application can be easily deployed to:
- AWS ECS
- Google Cloud Run
- Azure Container Instances
- Heroku (with Docker support)
- DigitalOcean App Platform
- Any platform that supports Docker

## Notes

- The application uses in-memory storage, so todos will be lost when the container restarts
- For production use, consider adding a database (MongoDB, PostgreSQL, etc.)
- Session secret should be changed in production
- The application runs on port 3000 by default

## License

ISC
