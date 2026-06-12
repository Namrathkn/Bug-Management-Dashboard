# Bug Management Dashboard

A full-stack production-ready application for managing software bugs, featuring a responsive Angular dashboard and a robust .NET 8 Web API.

## Tech Stack

- **Backend**: ASP.NET Core 8 Web API
- **Frontend**: Angular 19/20 (Latest)
- **Database**: MySQL 8.0+
- **ORM**: Entity Framework Core with Pomelo MySQL Provider
- **Logging**: Serilog (Console & File)
- **Documentation**: Swagger / OpenAPI
- **UI Framework**: Bootstrap 5

## Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js](https://nodejs.org/) (v22.22+ or v24.15+)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/)

## Setup Instructions

### 1. Database Setup

1. Open your MySQL client (e.g., MySQL Workbench or Command Line).
2. Execute the provided `BugManagementDB.sql` script located in the root directory.
   ```sql
   -- This will create the database and table
   SOURCE BugManagementDB.sql;
   ```
3. Update the connection string in `BugManagement.API/appsettings.json` if your MySQL password or user is different.
   Default: `server=localhost;port=3306;database=BugManagementDB;user=root;password=root@123;`

### 2. Backend Setup

1. Open a terminal in the `BugManagement.API` directory.
2. Run the application:
   ```bash
   dotnet run
   ```
3. The API will be available at `https://localhost:7111` or `http://localhost:5156`.
4. Open Swagger UI at `https://localhost:7111/swagger`.

### 3. Frontend Setup

1. Open a terminal in the `bug-management-ui` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update the `apiUrl` in `src/app/services/bug.service.ts` if the backend port is different from `7111`.
4. Start the development server:
   ```bash
   npm start
   ```
5. Open your browser at `http://localhost:4200`.

## Project Structure

### Backend (`BugManagement.API`)
- `Controllers/`: API Endpoints for Bugs and Dashboard.
- `Services/`: Business logic and EF Core interaction.
- `Models/`: Database entities and DTOs.
- `Data/`: DBContext and EF configuration.
- `Middleware/`: Global exception handling.

### Frontend (`bug-management-ui`)
- `src/app/components/`: Dashboard, List, and Form components.
- `src/app/services/`: API communication service.
- `src/app/models/`: TypeScript interfaces.

## Features

- **Responsive Dashboard**: Visual summary of bug statuses.
- **Full CRUD**: Create, Read, Update, and Delete bugs.
- **Validation**: Client-side (Angular Reactive Forms) and Server-side validation.
- **Global Error Handling**: Consistent JSON error responses for all exceptions.
- **Structured Logging**: Requests and errors logged to console and rotating daily files.
