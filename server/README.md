# Portfolio MERN Backend (Express + MongoDB)

This is the backend for a MERN portfolio.

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- cors
- nodemon

## Project Structure
- `config/db.js` - MongoDB connection
- `models/` - Mongoose models
- `controllers/` - MVC controllers
- `routes/` - Express routes
- `middleware/` - async handler + error handling

## Prerequisites
- Node.js installed
- MongoDB running locally OR MongoDB Atlas

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create/update environment variables:
   - Ensure `server/.env` exists (already included in this scaffold).

### `.env` variables
- `PORT` - server port (default: `5000`)
- `NODE_ENV` - environment (`development`/`production`)
- `MONGODB_URI` - your MongoDB connection string
- `CLIENT_ORIGIN` - your frontend origin (for CORS). Default: `http://localhost:5173`

Example `MONGODB_URI` values:
- Local: `mongodb://127.0.0.1:27017/portfolio`
- Atlas: `mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority`

## Run the server
Development:
```bash
npm run dev
```
Production:
```bash
npm start
```

Server URL:
- `http://localhost:5000`

## API Endpoints
All endpoints are under the base path: `http://localhost:5000/api`

### Projects (CRUD)
- `GET    /projects`
- `POST   /projects`
- `PUT    /projects/:id`
- `DELETE /projects/:id`

### Skills (CRUD)
- `GET    /skills`
- `POST   /skills`
- `PUT    /skills/:id`
- `DELETE /skills/:id`

### Education (CRUD)
- `GET    /education`
- `POST   /education`
- `PUT    /education/:id`
- `DELETE /education/:id`

### Experience (CRUD)
- `GET    /experiences`
- `POST   /experiences`
- `PUT    /experiences/:id`
- `DELETE /experiences/:id`

### Contact (POST only)
- `POST /contact`

## Postman Testing (example JSON)
In Postman:
- Method: set correct HTTP method
- URL: use `http://localhost:5000/api/...`
- Headers: `Content-Type: application/json`
- Body: raw -> JSON

### 1) Create Project (POST /api/projects)
```json
{
  "title": "Awesome Portfolio",
  "description": "A MERN portfolio demonstrating CRUD features.",
  "technologies": ["React", "Node", "Express", "MongoDB"],
  "githubLink": "https://github.com/your-username/repo",
  "liveLink": "https://your-live-site.com",
  "image": "https://your-cdn.com/images/project1.png",
  "order": 1
}
```

### 2) Create Skill (POST /api/skills)
```json
{
  "name": "JavaScript",
  "category": "Frontend",
  "icon": "https://your-cdn.com/icons/javascript.svg",
  "order": 1
}
```

### 3) Create Education (POST /api/education)
```json
{
  "college": "ABC University",
  "degree": "B.Tech",
  "branch": "Computer Science",
  "cgpa": "8.7",
  "startYear": 2019,
  "endYear": 2023
}
```

### 4) Create Experience (POST /api/experiences)
```json
{
  "company": "Tech Corp",
  "role": "Software Engineer",
  "duration": "1 year",
  "description": "Built features using React, Node, and MongoDB."
}
```

### 5) Send Contact Message (POST /api/contact)
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "subject": "Portfolio inquiry",
  "message": "Hi! I’d like to discuss a project with you."
}
```

## Notes
- PUT and DELETE require `/:id`.
  - Example: `PUT /api/projects/<projectId>`


