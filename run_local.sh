#!/bin/bash
cd backend
if [ ! -f .env ]; then
  echo "Create backend/.env from .env.example and fill AWS values"
  exit 1
fi
npm install
npm start
