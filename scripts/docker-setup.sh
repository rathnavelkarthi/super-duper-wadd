#!/bin/bash

# Dr. Senz Medical Platform - Docker Setup Script
# Automated setup for development and production

set -e

echo "🐳 Dr. Senz Medical Platform - Docker Setup"
echo "=========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
check_docker() {
    print_status "Checking Docker installation..."
    
    if command -v docker &> /dev/null; then
        DOCKER_VERSION=$(docker --version)
        print_success "Docker is installed: $DOCKER_VERSION"
    else
        print_error "Docker is not installed!"
        echo ""
        echo "Please install Docker Desktop:"
        echo "1. Go to https://www.docker.com/products/docker-desktop/"
        echo "2. Download Docker Desktop for Windows"
        echo "3. Run the installer as Administrator"
        echo "4. Restart your computer"
        echo "5. Run this script again"
        exit 1
    fi
}

# Check if Docker Compose is available
check_docker_compose() {
    print_status "Checking Docker Compose..."
    
    if command -v docker-compose &> /dev/null; then
        COMPOSE_VERSION=$(docker-compose --version)
        print_success "Docker Compose is available: $COMPOSE_VERSION"
    elif docker compose version &> /dev/null; then
        COMPOSE_VERSION=$(docker compose version)
        print_success "Docker Compose (plugin) is available: $COMPOSE_VERSION"
        export USE_DOCKER_COMPOSE_PLUGIN=true
    else
        print_error "Docker Compose is not available!"
        exit 1
    fi
}

# Create environment file if it doesn't exist
create_env_file() {
    print_status "Setting up environment file..."
    
    if [ ! -f .env ]; then
        if [ -f env.example ]; then
            cp env.example .env
            print_success "Created .env file from env.example"
            print_warning "Please update .env file with your actual values"
        else
            print_warning "No env.example found, creating basic .env file"
            cat > .env << EOF
# Dr. Senz Medical Platform Environment Variables
VITE_APP_NAME=Dr. Senz Medical Platform
VITE_APP_VERSION=1.0.0
VITE_APP_ENVIRONMENT=development
VITE_DATABASE_URL=postgresql://medical_dev_user:dev_password_123@localhost:5433/dr_senz_medical_dev
EOF
        fi
    else
        print_success ".env file already exists"
    fi
}

# Build Docker images
build_images() {
    print_status "Building Docker images..."
    
    if [ "$USE_DOCKER_COMPOSE_PLUGIN" = true ]; then
        docker compose build
    else
        docker-compose build
    fi
    
    print_success "Docker images built successfully"
}

# Start development environment
start_dev() {
    print_status "Starting development environment..."
    
    if [ "$USE_DOCKER_COMPOSE_PLUGIN" = true ]; then
        docker compose -f docker-compose.dev.yml up -d
    else
        docker-compose -f docker-compose.dev.yml up -d
    fi
    
    print_success "Development environment started"
    echo ""
    echo "🌐 Application URLs:"
    echo "  Frontend: http://localhost:3000"
    echo "  Database Admin: http://localhost:5050 (admin@drsenz.com / admin123)"
    echo "  Redis Admin: http://localhost:8081"
    echo ""
    echo "📊 Database Connection:"
    echo "  Host: localhost"
    echo "  Port: 5433"
    echo "  Database: dr_senz_medical_dev"
    echo "  Username: medical_dev_user"
    echo "  Password: dev_password_123"
}

# Start production environment
start_prod() {
    print_status "Starting production environment..."
    
    if [ "$USE_DOCKER_COMPOSE_PLUGIN" = true ]; then
        docker compose up -d
    else
        docker-compose up -d
    fi
    
    print_success "Production environment started"
    echo ""
    echo "🌐 Application URL: http://localhost:3000"
}

# Show logs
show_logs() {
    print_status "Showing application logs..."
    
    if [ "$USE_DOCKER_COMPOSE_PLUGIN" = true ]; then
        docker compose logs -f
    else
        docker-compose logs -f
    fi
}

# Stop containers
stop_containers() {
    print_status "Stopping containers..."
    
    if [ "$USE_DOCKER_COMPOSE_PLUGIN" = true ]; then
        docker compose down
        docker compose -f docker-compose.dev.yml down
    else
        docker-compose down
        docker-compose -f docker-compose.dev.yml down
    fi
    
    print_success "Containers stopped"
}

# Clean up
cleanup() {
    print_status "Cleaning up Docker resources..."
    
    docker system prune -f
    docker volume prune -f
    
    print_success "Cleanup completed"
}

# Main menu
show_menu() {
    echo ""
    echo "Choose an option:"
    echo "1) Start Development Environment"
    echo "2) Start Production Environment"
    echo "3) Show Logs"
    echo "4) Stop All Containers"
    echo "5) Cleanup Docker Resources"
    echo "6) Exit"
    echo ""
    read -p "Enter your choice (1-6): " choice
}

# Main execution
main() {
    check_docker
    check_docker_compose
    create_env_file
    
    while true; do
        show_menu
        case $choice in
            1)
                build_images
                start_dev
                ;;
            2)
                build_images
                start_prod
                ;;
            3)
                show_logs
                ;;
            4)
                stop_containers
                ;;
            5)
                cleanup
                ;;
            6)
                print_success "Goodbye! 👋"
                exit 0
                ;;
            *)
                print_error "Invalid option. Please choose 1-6."
                ;;
        esac
    done
}

# Run main function
main
