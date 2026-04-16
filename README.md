# Stage 1 Personal API

A minimal REST API built with Node.js/Express, deployed on AWS EC2 with Nginx as a reverse proxy.

## Run Locally
```bash
npm install
node index.js
```

## Endpoints

| Endpoint | Method | Response |
|----------|--------|----------|
| `/` | GET | `{"message": "API is running"}` |
| `/health` | GET | `{"message": "healthy"}` |
| `/me` | GET | `{"name": "...", "email": "...", "github": "..."}` |

## Live URL
http://YOUR_PUBLIC_IP
