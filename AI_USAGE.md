# AI Usage Documentation

## AI Tools Used
- ChatGPT

## Prompts Used

1. How to build a Node.js REST API for a smart parking system?
2. How to integrate Redis with Node.js?
3. How to configure Docker Compose with multiple services?
4. How to configure Nginx as a reverse proxy?
5. How to create Dockerfiles for Node.js and Nginx?
6. How to configure GitHub Actions to build Docker images?

## How AI Was Used

AI was used to:
- Understand Docker and Docker Compose configuration.
- Develop the initial Node.js API structure.
- Integrate Redis as the database.
- Build the frontend dashboard.
- Configure Nginx reverse proxy.
- Create a GitHub Actions CI workflow.

All generated code was reviewed and tested by the team.

## Example of an AI Error

AI initially suggested using `localhost` as the Redis hostname inside the API container.

This was incorrect because `localhost` inside a Docker container refers to that container itself.

We corrected the configuration to:

```text
redis://redis:6379
```

The hostname `redis` refers to the Redis service inside the Docker Compose network.

## Team Responsibility

The team reviewed the generated code, tested the configuration, and made corrections to ensure that the system worked correctly.