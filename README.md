# LaunchPad – Internship Management Platform

LaunchPad is a MERN stack web application designed to help students discover internship opportunities, check their eligibility, and track their applications in one place.

## Features

- Student registration and student management.
- View available internship opportunities.
- Search and explore internships.
- Check eligibility based on branch, CGPA, and graduation year.
- Apply for eligible internships.
- Track application status.
- Update application status (Applied, Test, Interview, Selected, Rejected).
- MongoDB database integration.

## Technology Stack

- **Frontend:** React.js, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **API Testing:** Postman
- **Version Control:** Git and GitHub

## Project Structure

```text
LaunchPad/
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
├── .gitignore
└── README.md
```

## Application Workflow

1. Student information is stored in MongoDB.
2. Internship opportunities are displayed on the dashboard.
3. Students check eligibility for an internship.
4. Eligible students can submit applications.
5. Students can track and update their application status.

## Setup and Installation

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Harshada167/LaunchPad.git
cd LaunchPad
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your MongoDB connection string and the environment variables required by the backend configuration.

Start the backend:

```bash
node server.js
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Modules

| Module | Operations |
|---|---|
| Students | Register, view, update, delete |
| Internships | Create, view, update, delete |
| Eligibility | Check student eligibility |
| Applications | Apply, view, update status, delete |

## Testing

The following workflows were tested during development:

- Student registration and duplicate email validation.
- Retrieving student records.
- Creating and retrieving internship records.
- Eligibility checking using branch, CGPA, and graduation year.
- Submitting internship applications.
- Retrieving applications with internship details.
- Updating application status and verifying the updated status.

API requests were tested using Postman.

## Architecture

LaunchPad follows a basic MERN architecture:

- React frontend communicates with the backend through REST APIs.
- Express.js handles API requests.
- Node.js runs the server.
- Mongoose connects the backend to MongoDB Atlas.
- MongoDB stores student, internship, and application data.

## Current Limitations

- The application is currently configured for local development.
- A publicly hosted live demo is not yet available.
- Users need a valid MongoDB connection to run the backend.

## AI Development Tool Experience

The Code0 VS Code extension was installed during development. Provider authentication was not successfully completed, so no code-generation tasks are claimed as completed through Code0.

## Repository

GitHub: https://github.com/Harshada167/LaunchPad