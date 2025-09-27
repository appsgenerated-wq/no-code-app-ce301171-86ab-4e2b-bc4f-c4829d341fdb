# MonkeyTracker - A Manifest Application

This is a full-stack React application built with Manifest as the backend. It allows researchers to track and manage information about monkeys.

## Features

- **User Authentication**: Researchers can sign up and log in to their accounts.
- **Monkey Management**: Create, Read, Update, and Delete monkey profiles.
- **Ownership**: Monkeys are associated with the researcher who created them.
- **Role-Based Access**: Simple access control for users and admins.
- **Automatic Admin Panel**: A complete admin interface is available for managing all data.

## Getting Started

### Prerequisites

- Node.js
- npm or yarn

### Installation

1.  **Clone the repository**

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the application:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## Backend (Manifest)

The backend is defined in `manifest.yml` and includes two main entities:

-   `User`: Represents a researcher or admin, with authentication enabled.
-   `Monkey`: Represents a monkey with properties like name, species, date of birth, bio, and photo. Each monkey is linked to a researcher.

### Accessing the Admin Panel

The Manifest backend automatically generates a powerful admin panel.

-   **URL**: Accessible via the 'Admin Panel' button on the landing page.
-   **Default Admin**: `admin@manifest.build`
-   **Password**: `admin`

From the admin panel, you can manage users, monkeys, and all other data directly.

## Frontend (React)

The frontend is built with React and Vite, using Tailwind CSS for styling.

-   `src/App.jsx`: The main component that handles state management and routing.
-   `src/screens/LandingPage.jsx`: The public-facing landing page.
-   `src/screens/DashboardPage.jsx`: The private dashboard for logged-in researchers.

All interactions with the backend are handled exclusively through the `@mnfst/sdk`.