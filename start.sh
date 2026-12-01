#!/bin/bash
export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"

echo "Starting all UniConnect services..."

# Module 2 backend (port 8080)
cd "/Users/I578503/UniConnect/university-timetabling-main/university-timetabling"
mvn spring-boot:run > /tmp/m2-backend.log 2>&1 &
echo "  Module 2 backend starting (port 8080)..."

# Module 3/4 backend (port 8081)
cd "/Users/I578503/UniConnect/UniConnect-Bus-Faculty (1)/UniConnect-Bus-Faculty/backend"
mvn spring-boot:run > /tmp/m34-backend.log 2>&1 &
echo "  Module 3/4 backend starting (port 8081)..."

echo "  Waiting 60s for backends to boot..."
sleep 60

# CampusFlow (port 3000)
cd "/Users/I578503/UniConnect/CampusFlow"
python3 -m http.server 3000 > /tmp/campusflow.log 2>&1 &
echo "  CampusFlow started (port 3000)"

# Module 2 frontend (port 3001)
cd "/Users/I578503/UniConnect/university-timetabling-main/university-timetabling-frontend-new"
npm start > /tmp/m2-frontend.log 2>&1 &
echo "  Module 2 frontend starting (port 3001)..."

# Module 3/4 frontend (port 5173)
cd "/Users/I578503/UniConnect/UniConnect-Bus-Faculty (1)/UniConnect-Bus-Faculty/frontend"
npm run dev > /tmp/m34-frontend.log 2>&1 &
echo "  Module 3/4 frontend starting (port 5173)..."

echo ""
echo "All services started! Opening browser in 30s..."
sleep 30
open http://localhost:3000
echo ""
echo "UniConnect is ready at http://localhost:3000"
