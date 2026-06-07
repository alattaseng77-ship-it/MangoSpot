# Aljawhara Net - Modern Frontend

This is a modern React-based frontend for the Aljawhara Net Radius Management System.

## Features
- Real-time monitoring of MikroTik CPU and Traffic.
- Active Hotspot user tracking.
- System resource monitoring (CPU, RAM, Disk).
- Modern, responsive UI built with Tailwind CSS and Lucide icons.

## Setup & Development

1. **Install dependencies:**
   ```bash
   cd app
   npm install
   ```

2. **Development mode:**
   ```bash
   npm run dev
   ```
   The dev server includes a proxy to `http://localhost:80` for backend API calls.

3. **Production build:**
   ```bash
   npm run build
   ```
   This will generate a `dist` directory. For production, these files should be served by your web server (e.g., Apache or Nginx).

## Integration
The frontend communicates with the PHP backend located in the root directory via the `/api/` and `/login` endpoints.
