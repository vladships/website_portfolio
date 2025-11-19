#!/bin/bash

# Vlad Portfolio - One-Click Deploy Script
# Supports both Vercel and local hosting

set -e

echo "========================================="
echo "  Vlad Portfolio Deployment Script"
echo "========================================="
echo ""

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_info() {
    echo -e "${YELLOW}ℹ $1${NC}"
}

# Check if required commands exist
command -v node >/dev/null 2>&1 || { print_error "Node.js is required but not installed. Aborting."; exit 1; }
command -v python3 >/dev/null 2>&1 || { print_error "Python 3 is required but not installed. Aborting."; exit 1; }

print_success "Required dependencies found"

# Ask user for deployment type
echo ""
echo "Select deployment type:"
echo "1) Local Development"
echo "2) Production Build (for Vercel or other hosting)"
echo "3) Full Local Production Setup"
echo ""
read -p "Enter choice [1-3]: " choice

case $choice in
    1)
        print_info "Starting local development environment..."
        echo ""

        # Install backend dependencies
        print_info "Installing backend dependencies..."
        cd backend
        if [ ! -d "venv" ]; then
            python3 -m venv venv
        fi
        source venv/bin/activate
        pip install -r requirements.txt
        print_success "Backend dependencies installed"

        # Install frontend dependencies
        print_info "Installing frontend dependencies..."
        cd ../frontend
        npm install
        print_success "Frontend dependencies installed"

        # Create .env file if it doesn't exist
        if [ ! -f ".env" ]; then
            echo "VITE_API_URL=http://localhost:8000" > .env
            print_success "Created frontend .env file"
        fi

        echo ""
        print_success "Setup complete!"
        echo ""
        print_info "Starting development servers..."
        echo ""
        print_info "Backend will run on: http://localhost:8000"
        print_info "Frontend will run on: http://localhost:3000"
        echo ""

        # Start both servers
        cd ../backend
        source venv/bin/activate
        python main.py &
        BACKEND_PID=$!

        cd ../frontend
        npm run dev &
        FRONTEND_PID=$!

        echo ""
        print_success "Development servers started!"
        print_info "Press Ctrl+C to stop both servers"
        echo ""

        # Wait for user interrupt
        trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
        wait
        ;;

    2)
        print_info "Building for production (Vercel)..."
        echo ""

        # Build frontend
        print_info "Installing frontend dependencies..."
        cd frontend
        npm install
        print_success "Dependencies installed"

        print_info "Building frontend..."
        npm run build
        print_success "Frontend build complete"

        echo ""
        print_success "Production build ready!"
        print_info "Frontend build is in: frontend/dist"
        echo ""
        print_info "To deploy to Vercel:"
        echo "  1. Install Vercel CLI: npm i -g vercel"
        echo "  2. Run: vercel"
        echo "  3. Follow the prompts"
        echo ""
        print_info "Note: You'll need to deploy the backend separately or use a serverless function"
        ;;

    3)
        print_info "Setting up full local production environment..."
        echo ""

        # Install backend dependencies
        print_info "Installing backend dependencies..."
        cd backend
        if [ ! -d "venv" ]; then
            python3 -m venv venv
        fi
        source venv/bin/activate
        pip install -r requirements.txt
        print_success "Backend dependencies installed"

        # Install and build frontend
        print_info "Installing and building frontend..."
        cd ../frontend
        npm install

        # Create production .env
        echo "VITE_API_URL=http://localhost:8000" > .env

        npm run build
        print_success "Frontend built"

        # Install serve for serving the frontend
        npm install -g serve

        echo ""
        print_success "Production setup complete!"
        echo ""
        print_info "Starting production servers..."
        echo ""

        # Start backend
        cd ../backend
        source venv/bin/activate
        python main.py &
        BACKEND_PID=$!

        # Start frontend with serve
        cd ../frontend
        serve -s dist -l 3000 &
        FRONTEND_PID=$!

        echo ""
        print_success "Production servers started!"
        print_info "Backend: http://localhost:8000"
        print_info "Frontend: http://localhost:3000"
        print_info "Press Ctrl+C to stop both servers"
        echo ""

        # Wait for user interrupt
        trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
        wait
        ;;

    *)
        print_error "Invalid choice. Exiting."
        exit 1
        ;;
esac
