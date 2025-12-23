# Deploying FlatMate Finder to Render

This project is configured for easy deployment on **Render** using a "Blueprint".

## Prerequisites
- A [GitHub account](https://github.com/) with this repository pushed.
- A [Render account](https://render.com/).
- Your **Neon Database URL** (the same one used in local `.env`).

## Steps to Deploy

### 1. Connect to Render
1. Log in to your Render Dashboard.
2. Click **New +** and select **Blueprint**.
3. Connect your GitHub account and select the `flatemate` repository.

### 2. Configure Blueprint
Render will automatically detect the `render.yaml` file and propose two services:
1. **flatmate-finder-backend** (Web Service)
2. **flatmate-finder-frontend** (Static Site)

### 3. Set Environment Variables
You will be prompted to provide values for environment variables that are marked as `sync: false` in `render.yaml`.
- **DATABASE_URL**: Paste your Neon PostgreSQL Connection String here.
  - Example: `postgresql://neondb_owner:npg_x...`

### 4. Deploy
- Click **Apply** or **Create Resources**.
- Render will start building both the backend and frontend.
- **Wait for Build**: This may take a few minutes.

## Important Notes
- **VITE_API_URL**: The frontend automatically gets the backend URL via the Blueprint configuration. You don't need to set this manually.
- **Allowed Origins**: The backend is configured to allow `*` (all origins) initially. For production security, updates `ALLOWED_ORIGINS` in the backend service settings on Render to only allow your frontend URL (e.g., `https://flatmate-finder-frontend.onrender.com`).

## Troubleshooting
- **Build Failures**: Check the "Logs" tab in Render for the failing service.
- **Database Errors**: Ensure your Neon DB URL is correct and accessible (SSL mode is enabled by default in the URL).
