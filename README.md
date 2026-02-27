# Full-Stack Docker Application

This project is a full-stack web application using React for the frontend, Node.js with Bun for the backend, and MySQL for the database, all orchestrated with Docker Compose.

## Project Structure

```
dock_test/
├── .gitignore          # Git ignore configuration
├── docker-compose.yml  # Defines and configures the multi-container setup
├── README.md           # This file
├── backend/            # Contains the backend service (Node.js/Bun/Express)
│   ├── Dockerfile      # Docker instructions for the backend
│   ├── index.ts        # Main application entry point
│   ├── db.ts           # Database connection logic
│   └── package.json    # Backend dependencies
└── frontend/           # Contains the frontend service (React/Vite)
    ├── Dockerfile      # Docker instructions for the frontend
    ├── index.html      # Main HTML file
    ├── src/            # React source code
    └── package.json    # Frontend dependencies
```

## Prerequisites

Before you begin, ensure you have the following installed on your system:
- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/) (usually included with Docker Desktop)

## Getting Started

The primary method for running this project is using Docker Compose, which handles building the images and running the containers for all services.

1.  **Clone the repository:**
    ```sh
    git clone <repository-url>
    cd dock_test
    ```

2.  **Build and run the services:**
    This command will build the Docker images for the frontend and backend and start all services (`frontend`, `backend`, `db`) in detached mode.
    ```sh
    docker-compose up --build -d
    ```

## Available Services

Once the containers are running, the services will be accessible at the following locations:

-   **Frontend (React App):** [http://localhost:5173](http://localhost:5173)
-   **Backend (API):** [http://localhost:3000](http://localhost:3000)
-   **Database (MySQL):** Accessible on port `3307` from your host machine.

To stop all the services, run:
```sh
docker-compose down
```

## Local Development (Without Docker)

You can also run the frontend and backend services directly on your local machine for development.

### Backend

1.  **Navigate to the backend directory:**
    ```sh
    cd backend
    ```

2.  **Install dependencies:**
    (Requires [Bun](https://bun.sh/) to be installed)
    ```sh
    bun install
    ```

3.  **Run the development server:**
    The backend will start on `http://localhost:3000`.
    ```sh
    bun run index.ts
    ```

### Frontend

1.  **Navigate to the frontend directory:**
    ```sh
    cd frontend
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Run the development server:**
    The frontend will start on `http://localhost:5173`.
    ```sh
    npm run dev
    ```
