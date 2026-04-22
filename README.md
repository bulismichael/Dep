# Full-Stack Task Manager Deployment Project

This project demonstrates modern deployment practices using Node.js, Docker, Vercel/Netlify, PM2, Prisma, Nginx, and Certbot.

## Project Structure
- `packages/backend`: Node.js/Express API with Prisma ORM.
- `packages/frontend`: React (Vite) application.
- `docker-compose.yml`: Database orchestration (PostgreSQL).
- `ecosystem.config.js`: PM2 process management.
- `nginx/`: Nginx reverse proxy configuration.
- `.github/workflows/ci.yml`: Continuous Integration pipeline.

## Getting Started Locally
1. Install dependencies: `npm install`
2. Start the database: `docker-compose up -d`
3. Backend setup:
   - `cd packages/backend`
   - `npx prisma migrate dev --name init`
   - `npm run dev`
4. Frontend setup:
   - `cd packages/frontend`
   - `npm run dev`

## Deployment Instructions

### 1. Frontend (Vercel/Netlify)
- Connect your GitHub repository to Vercel or Netlify.
- Set the **Root Directory** to `packages/frontend`.
- Add the environment variable `VITE_API_URL` pointing to your deployed backend API.

### 2. Backend & Database (VPS)
- Clone the repository on your VPS.
- Start the PostgreSQL database: `docker-compose up -d`
- Install PM2: `npm install -g pm2`
- Build the backend: `npm run build --workspace=backend`
- Start the backend with PM2: `pm2 start ecosystem.config.js`
- Ensure PM2 restarts on reboot: `pm2 startup` and `pm2 save`.

### 3. Nginx & Certbot (SSL)
- Install Nginx: `sudo apt install nginx`
- Copy `nginx/nginx.conf` to `/etc/nginx/sites-available/task-api`.
- Create a symbolic link: `sudo ln -s /etc/nginx/sites-available/task-api /etc/nginx/sites-enabled/`.
- Test Nginx configuration: `sudo nginx -t`.
- Reload Nginx: `sudo systemctl reload nginx`.
- **Certbot (SSL)**:
  - Install Certbot: `sudo apt install certbot python3-certbot-nginx`
  - Obtain and install SSL: `sudo certbot --nginx -d api.yourdomain.com`

## Summary of Tools Used
- **Node.js**: Core runtime for both frontend and backend.
- **Docker**: Used to isolate and manage the PostgreSQL database.
- **Vercel/Netlify**: Serverless hosting for the static frontend.
- **PM2**: Ensures the backend API stays running and restarts automatically.
- **Prisma**: Modern ORM for database schema management and type-safe queries.
- **Nginx**: Acts as a reverse proxy, handling traffic routing on the VPS.
- **Certbot**: Automates the provisioning and renewal of SSL certificates.
