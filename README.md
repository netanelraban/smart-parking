# Smart Parking License Plate Tracker

## Project Description
A Smart Parking Management System that tracks vehicles entering and leaving a parking lot.

The system uses a microservices architecture with Docker Compose.

## Architecture

The project contains three services:

- **Web:** Nginx serves the frontend dashboard and forwards API requests.
- **API:** Node.js and Express provide REST API endpoints.
- **Database:** Redis stores vehicle information.

## Technologies
- Node.js
- Express
- Redis
- HTML, CSS, JavaScript
- Nginx
- Docker
- Docker Compose
- GitHub Actions

## Project Structure

```text
smart-parking/
├── api/
│   ├── Dockerfile
│   ├── app.js
│   ├── redis.js
│   └── package.json
├── web/
│   ├── Dockerfile
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── nginx.conf
├── .github/
│   └── workflows/
│       └── ci.yml
├── docker-compose.yml
├── README.md
└── AI_USAGE.md
```

## Running the Project

Requirements:
- Docker
- Docker Compose

Start all services:

```bash
docker compose up -d --build
```

Open the dashboard:

http://localhost:8080

Stop the services:

```bash
docker compose down
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | API health check |
| GET | /api/vehicles | Get all vehicles |
| POST | /api/entries | Register a vehicle |
| DELETE | /api/vehicles/:plate | Remove a vehicle |

## Data Persistence

Redis uses a named Docker volume called `redis_data`.

Vehicle data remains stored after containers are stopped and recreated, as long as the volume is not deleted.

## CI/CD

GitHub Actions automatically builds the API and Web Docker images on pushes and pull requests targeting the main branch.

## Team Members

Add the names of all team members here.

## Unique Feature

Describe the unique feature your team implemented here.