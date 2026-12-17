# Energy Usage Tracker

A full-stack web application for tracking and analysing daily energy consumption per device or room.

- **Frontend:** React 18 (Vite), Bootstrap 5 (SCSS), Bootstrap Icons, Recharts
- **Backend:** Python, FastAPI, SQLAlchemy 2.0, Pydantic v2
- **Database:** SQLite (PostgreSQL-ready through SQLAlchemy)
- **Testing:** pytest

## Features

- Add energy readings (date, device/room, kWh) with validation on both frontend and backend
- Readings table with delete confirmation and "show more" pagination
- Bar chart of daily consumption with peak-day indicator
- Statistics: total kWh, daily average, estimated cost and number of readings
- Usage breakdown by device
- Filter everything by device
- Responsive layout for desktop, tablet and mobile

## Architecture

```
React (Vite, :5173)  --REST/JSON-->  FastAPI (:8000/api)  --SQLAlchemy-->  SQLite (energy.db)
```

The backend follows a layered structure:

- **Routes** handle HTTP requests and responses
- **Services** contain the business logic and database queries
- **Schemas** validate input and shape output (Pydantic)
- **Models** define the database tables (SQLAlchemy)

## Project structure

```
energy-usage-tracker/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── routes/
│   │   │   │   ├── devices.py
│   │   │   │   ├── health.py
│   │   │   │   ├── readings.py
│   │   │   │   └── stats.py
│   │   │   ├── deps.py
│   │   │   └── router.py
│   │   ├── core/
│   │   │   └── config.py
│   │   ├── db/
│   │   │   ├── base.py
│   │   │   ├── init_db.py
│   │   │   └── session.py
│   │   ├── models/
│   │   │   └── reading.py
│   │   ├── schemas/
│   │   │   ├── reading.py
│   │   │   └── stats.py
│   │   ├── services/
│   │   │   ├── reading_service.py
│   │   │   └── stats_service.py
│   │   └── main.py
│   ├── scripts/
│   │   └── seed.py
│   ├── tests/
│   │   ├── conftest.py
│   │   ├── test_readings.py
│   │   └── test_stats.py
│   ├── .env.example
│   ├── pyproject.toml
│   ├── requirements.txt
│   └── requirements-dev.txt
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── api/
│   │   │   ├── client.js
│   │   │   ├── readingsApi.js
│   │   │   └── statsApi.js
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── CardHeading.jsx
│   │   │   │   └── EmptyState.jsx
│   │   │   ├── dashboard/
│   │   │   │   ├── DeviceBreakdown.jsx
│   │   │   │   ├── DeviceFilter.jsx
│   │   │   │   ├── ReadingForm.jsx
│   │   │   │   ├── ReadingsTable.jsx
│   │   │   │   ├── StatsCards.jsx
│   │   │   │   └── UsageChart.jsx
│   │   │   └── layout/
│   │   │       ├── Footer.jsx
│   │   │       ├── Header.jsx
│   │   │       └── PageHeader.jsx
│   │   ├── config/
│   │   │   └── constants.js
│   │   ├── hooks/
│   │   │   └── useDashboardData.js
│   │   ├── styles/
│   │   │   ├── abstracts/
│   │   │   ├── components/
│   │   │   ├── layout/
│   │   │   ├── utilities/
│   │   │   └── main.scss
│   │   ├── utils/
│   │   │   └── format.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .editorconfig
├── .gitignore
├── LICENSE
└── README.md
```

## API endpoints

All endpoints are prefixed with `/api`.

| Method | Endpoint            | Description                               |
|--------|---------------------|-------------------------------------------|
| GET    | `/health`           | Health check                              |
| GET    | `/readings`         | List readings (optional `?device=`)       |
| POST   | `/readings`         | Add a reading                             |
| DELETE | `/readings/{id}`    | Delete a reading                          |
| GET    | `/devices`          | List of distinct devices                  |
| GET    | `/stats`            | Total, daily average, estimated cost      |
| GET    | `/stats/daily`      | Total consumption per day (for the chart) |

Interactive API documentation (Swagger UI) is available at http://localhost:8000/docs when the backend is running.

## Getting started

### Requirements

- Python 3.10+
- Node.js 18+

### 1. Backend

Create and activate a virtual environment:

```bash
cd backend
python -m venv venv
venv\Scripts\activate
```

On macOS / Linux, activate it with `source venv/bin/activate` instead.

Install the dependencies, add demo data (optional, 14 days of sample readings) and start the API:

```bash
pip install -r requirements-dev.txt
python -m scripts.seed
uvicorn app.main:app --reload
```

The API runs on http://localhost:8000.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

### 3. Tests

From the `backend` folder with the virtual environment activated:

```bash
pytest
```

The tests use an in-memory SQLite database, so they never touch `energy.db`.

## Configuration

Both apps work with default values. To change them, copy `.env.example` to `.env` in `backend/` or `frontend/` and adjust the values.

| Variable              | Location   | Default                                       |
|-----------------------|------------|-----------------------------------------------|
| `DATABASE_URL`        | backend    | `sqlite:///./energy.db`                       |
| `CORS_ORIGINS`        | backend    | `http://localhost:5173,http://127.0.0.1:5173` |
| `PRICE_PER_KWH`       | backend    | `0.08`                                        |
| `VITE_API_URL`        | frontend   | `http://localhost:8000`                       |
| `VITE_PRICE_PER_KWH`  | frontend   | `0.08`                                        |

## Switching to PostgreSQL

Install the driver and set the connection string in `backend/.env`:

```bash
pip install "psycopg[binary]"
```

```
DATABASE_URL=postgresql+psycopg://user:password@localhost:5432/energy_tracker
```

No code changes are needed.

## Possible improvements

- User authentication
- Docker Compose setup with PostgreSQL
- Export readings to CSV
- Monthly comparison charts
- Frontend tests with Vitest and React Testing Library
