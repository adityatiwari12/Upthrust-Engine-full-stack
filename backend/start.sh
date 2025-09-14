#!/bin/bash

# Activate virtual environment if needed
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Initialize the database
python -m app.initial_data

# Start the FastAPI server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
