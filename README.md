Go + React Corporate Website Starter
This is a full-stack, containerized starter project for a modern corporate website. It features a Go (Golang) backend serving a REST API, a responsive React.js frontend, and a PostgreSQL database for data persistence.

The project is architected to be clean, scalable, and easy to deploy, providing a solid foundation for any corporate web presence. It includes a fully functional "Client Testimonials" section with a password-protected admin panel for CRUD (Create, Read, Update, Delete) operations.

Key Features
Modern Tech Stack: Built with Go for a high-performance backend and React for a dynamic, component-based frontend.

RESTful API: A clean, well-defined API for managing testimonials.

Admin Control Panel: A password-protected interface to add, edit, and delete client testimonials without touching the code.

Containerized Environment: The entire application stack (backend, frontend, database) is managed by Docker and Docker Compose, allowing you to run it with a single command.

Responsive Design: Styled with Tailwind CSS for a mobile-first, professional look that works on all devices.

Ready to Deploy: With a multi-stage Docker build process, the application is optimized and ready for deployment to any cloud host.

Tech Stack
Backend: Go, julienschmidt/httprouter, lib/pq (PostgreSQL Driver)

Frontend: React.js (with Vite), Tailwind CSS

Database: PostgreSQL

Containerization: Docker & Docker Compose

Getting Started
Prerequisites
Docker: Install Docker Desktop for your operating system. Docker Compose is included with modern versions.

Git: To clone the repository.

Installation & Setup
Clone the Repository:

git clone <your-repository-url>
cd <repository-name>

Run the Application:
Execute the following command from the root of the project directory. This will build the Docker images and start all the services.

docker compose up --build

Note: The first time you run this, it may take a few minutes to download the necessary base images and build the application containers.

Access the Website:
Once the build is complete and the containers are running, you can access your website:

Frontend Application: http://localhost:3000

Backend API Endpoint: http://localhost:8080/api/testimonials

How to Use the Admin Panel
Navigate to the website at http://localhost:3000.

Scroll down and click the "Enter Admin Mode" button.

When prompted, enter the password: admin

You can now create, edit, or delete testimonials directly from the web interface.

API Endpoints
The Go backend exposes the following REST API endpoints. Admin-protected routes require an X-API-Key header.

Method

Endpoint

Description

Protection

GET

/api/testimonials

Fetches all testimonials

Public

POST

/api/testimonials

Creates a new testimonial

Admin

PUT

/api/testimonials/:id

Updates an existing testimonial

Admin

DELETE

/api/testimonials/:id

Deletes a testimonial

Admin

This project provides a robust starting point. From here, you can easily add more pages, features, and custom branding to build out your complete corporate website.