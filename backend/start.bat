@echo off
REM Install dependencies
pip install -r requirements.txt

REM Initialize the database
python -m app.initial_data

REM Start the FastAPI server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
