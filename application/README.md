# Parking Space Marketplace

Welcome to the **Parking Space Marketplace** repository! This project is a full-stack web application designed to help users find, book, and list parking spaces with ease.

---

## Table of Contents

- [Parking Space Marketplace](#parking-space-marketplace)
  - [Table of Contents](#table-of-contents)
  - [Overview](#overview)
  - [Features](#features)
  - [Installation](#installation)
    - [Prerequisites](#prerequisites)
    - [Backend Setup](#backend-setup)
    - [Frontend Setup](#frontend-setup)
    - [Database Setup](#database-setup)
    - [Running the Application](#running-the-application)
  - [Usage](#usage)
  - [Configuration](#configuration)
  - [Folder Structure](#folder-structure)
  - [Contributing](#contributing)
  - [License](#license)
  - [Credits](#credits)

---

## Overview

Parking Space Marketplace is a platform where users can:

- List their available parking spaces for rent.
- Search for and book parking spaces.
- Manage bookings, payments, and support requests.
- Communicate with other users via messaging.

The project is built with a Next.js frontend and a Django backend, using PostgreSQL for data storage and Docker for deployment.

---

## Features

- User dashboard for renters and owners
- Secure authentication and role-based access
- Real-time messaging and notifications
- Support ticket and roadside assistance system
- Responsive design for desktop and mobile
- Admin panel for managing users and listings

---

## Installation

### Prerequisites

- Node.js (v18+)
- Python 3.10+
- Docker & Docker Compose
- PostgreSQL

### Backend Setup

```bash
cd application/backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
# or use poetry
poetry install
```

### Frontend Setup

```bash
cd application/frontend
npm install
```

### Database Setup

```bash
# Create a .env file in the backend directory based on .env.example
cp .env.example .env

# Update the .env file with your PostgreSQL credentials

# Run the following commands to set up the database
docker-compose up -d db
docker-compose exec web python manage.py migrate
docker-compose exec web python manage.py loaddata initial_data
```

### Running the Application

```bash
# Start the backend server
cd application/backend
docker-compose up

# In a new terminal, start the frontend development server
cd application/frontend
npm run dev
```

---

## Usage

1. **Register** for an account as a parking space owner or renter.
2. **List** your parking space with details like location, price, and availability.
3. **Search** for parking spaces based on your preferences.
4. **Book** a parking space and make payments securely.
5. **Manage** your bookings and communicate with other users.

---

## Configuration

- Environment variables are stored in the `.env` file in the backend directory.
- Frontend configuration can be found in `application/frontend/next.config.js`.

---

## Folder Structure

```
Parking-Space-Marketplace/
├── application/
│   ├── backend/
│   │   ├── manage.py
│   │   ├── requirements.txt
│   │   ├── Dockerfile
│   │   └── ...
│   └── frontend/
│       ├── package.json
│       ├── next.config.js
│       └── ...
├── docker-compose.yml
└── README.md
```

---

## Contributing

We welcome contributions from everyone! Please read our [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to this project.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Credits

- **Next.js** - The React Framework for Production
- **Django** - The Web framework for perfectionists with deadlines
- **PostgreSQL** - The world's most advanced open source relational database
- **Docker** - An open platform for developing, shipping, and running applications

---

**Heads Up!** 🚀 Welcome to the epicenter of our project’s awesomeness! The files in this folder are the building blocks
of something amazing, so treat them with care. And remember, with great power comes great responsibility—if you’re
making changes, make sure they’re worthy of the superhero status you now hold. ⚡️

Oh, and if you see a file doing something unique… it’s not a bug, it’s a feature! 😉
