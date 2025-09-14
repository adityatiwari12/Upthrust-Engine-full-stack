# Upthrust Engine Backend

This is the backend service for Upthrust Engine, built with FastAPI and SQLite.

## Prerequisites

- Python 3.8+
- pip (Python package manager)

## Setup

1. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   .\venv\Scripts\activate  # On Windows
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Initialize the database:**
   ```bash
   python -m app.initial_data
   ```
   This will create an admin user with the following credentials:
   - Email: admin@example.com
   - Password: changethis

## Running the Server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Or on Windows, you can simply run:
```
start.bat
```

The API will be available at `http://localhost:8000`

## API Documentation

Once the server is running, you can access:

- **Interactive API docs (Swagger UI):** http://localhost:8000/docs
- **Alternative API docs (ReDoc):** http://localhost:8000/redoc

## Authentication

Most endpoints require authentication. To authenticate:

1. Make a POST request to `/api/v1/auth/login/access-token` with:
   ```json
   {
     "username": "admin@example.com",
     "password": "changethis"
   }
   ```
2. Use the returned `access_token` in the `Authorization` header:
   ```
   Authorization: Bearer <access_token>
   ```

## Environment Variables

Create a `.env` file in the `backend` directory to override default settings:

```env
SECRET_KEY=your-secret-key
FIRST_SUPERUSER_EMAIL=admin@example.com
FIRST_SUPERUSER_PASSWORD=changethis
```

## Project Structure

```
backend/
├── app/
│   ├── api/              # API routes
│   ├── core/             # Core functionality
│   ├── crud/             # Database operations
│   ├── db/               # Database models and session
│   ├── models/           # SQLAlchemy models
│   ├── schemas/          # Pydantic models
│   ├── services/         # Business logic
│   ├── initial_data.py   # Database initialization
│   └── main.py          # FastAPI application
├── tests/               # Test files
├── .env                 # Environment variables
├── requirements.txt     # Dependencies
└── start.bat           # Windows start script
```

## Testing

To run tests:

```bash
pytest
```

## Deployment

For production deployment, consider using:

- **Database:** PostgreSQL (update `SQLALCHEMY_DATABASE_URI`)
- **ASGI Server:** Uvicorn with Gunicorn
- **Process Manager:** Systemd, Supervisor, or PM2
- **Reverse Proxy:** Nginx or Apache
