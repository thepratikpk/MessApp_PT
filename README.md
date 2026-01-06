# Mess Management System

## Project Overview
The Mess Management System is a comprehensive, multi-tenant SaaS solution designed to streamline the operations of mess and catering services. It provides a robust platform for owners to manage customer subscriptions, track daily meal consumption, and analyze financial performance in real-time. The system is architected to ensure strict data isolation between tenants, allowing multiple mess owners to utilize the platform securely and independently.

## System Architecture

The application follows a modern client-server architecture:

- **Backend**: A RESTful API built with **FastAPI** (Python), leveraging asynchronous programming for high performance. It handles business logic, authentication, and database interactions.
- **Frontend**: A cross-platform mobile and web application developed using **React Native** and **Expo**. It communicates with the backend via secure HTTP requests.
- **Database**: **PostgreSQL** serve as the persistent storage layer, managed via **SQLAlchemy** ORM for structured and efficient data access.

## Key Features

### Multi-Tenancy
- **Data Isolation**: Strict logical separation of data ensures that customers and financial records are accessible only to their respective owners.
- **Scalability**: Designed to support multiple business units simultaneously without data leakage.

### Authentication and Security
- **Secure Identity Management**: Implementation of OAuth2 with Password Flow.
- **JWT Authorization**: JSON Web Tokens are used for stateless, secure API authentication.
- **Password Hashing**: Industry-standard bcrypt hashing (via Passlib) protects user credentials.

### Customer Management
- **Subscription Tracking**: Detailed management of customer plans (Lunch, Dinner, or Both).
- **Status Monitoring**: Real-time tracking of active versus inactive customers.
- **Search and Filter**: customized searching capability for efficient customer lookup.

### Dashboard and Analytics
- **Real-Time Statistics**: Live updates on daily meal counts and active subscriptions.
- **Financial Overview**: Monthly revenue calculation and expense tracking (Mock data currently implemented for analytics demonstration).
- **Visualizations**: Interactive charts for revenue trends and meal distribution.

### Automated Communications
- **WhatsApp Integration**: Webhook endpoints compatible with the Meta Graph API to handle incoming messages and automated responses.
- **Menu Management**: Automated dissemination of daily menus to subscribed customers.

## Technical Stack

### Backend
- **Language**: Python 3.8+
- **Framework**: FastAPI
- **Data ORM**: SQLAlchemy (AsyncIO)
- **Database Driver**: asyncpg / aiosqlite
- **Security**: Python-Jose, Passlib

### Frontend
- **Framework**: React Native / Expo
- **Language**: TypeScript
- **UI Components**: React Native Paper
- **State Management**: React Context API
- **Networking**: Fetch API with Bearer Token authentication

## Installation and Setup

### Backend Configuration

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Create a virtual environment:**
    ```bash
    python -m venv venv
    ```

3.  **Activate the virtual environment:**
    - Windows: `.\venv\Scripts\activate`
    - Unix/MacOS: `source venv/bin/activate`

4.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

5.  **Environment Configuration:**
    Ensure a `.env` file is present in the `backend` directory with valid database credentials and secret keys.

6.  **Run the Server:**
    Execute the following command from the project root:
    ```bash
    python -m backend.main
    ```
    The API documentation will be available at `http://localhost:8000/docs`.

### Frontend Configuration

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Launch the Application:**
    ```bash
    npx expo start
    ```
    Select the target platform (Web, Android, or iOS) from the Expo CLI options.

## Deployment
The backend is container-ready and can be deployed to any platform supporting Python (e.g., AWS, Google Cloud, Heroku). The frontend can be built as standalone binaries (APK/IPA) or deployed as a progressive web app (PWA).

## Contact
For technical inquiries or support, please refer to the project maintainers.
