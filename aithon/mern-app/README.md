# MERN Stack Application

This project is a full-stack application built using the MERN stack, which includes MongoDB, Express.js, React, and Node.js. 

## Project Structure

The project is organized into two main directories: `backend` and `frontend`.

### Backend

The backend is built with Node.js and Express.js. It handles API requests and interacts with the MongoDB database.

- **src/app.js**: Entry point of the backend application. Initializes the Express app, sets up middleware, and connects to the database.
- **src/controllers/index.js**: Contains the `IndexController` class with methods for handling various API endpoints.
- **src/models/index.js**: Exports Mongoose models that define the schema for the MongoDB collections.
- **src/routes/index.js**: Sets up the API routes for the application, linking them to the appropriate controller methods.
- **src/config/db.js**: Exports a function to establish a connection to the MongoDB database.
- **package.json**: Lists the dependencies and scripts for the backend application.
- **README.md**: Documentation for the backend part of the project.

### Frontend

The frontend is built with React. It provides the user interface for the application.

- **src/App.jsx**: Main component of the React application. Sets up routing and renders the main application layout.
- **src/components/index.jsx**: Exports various reusable components used throughout the application.
- **src/pages/Home.jsx**: Represents the home page of the application.
- **src/index.js**: Entry point of the frontend application. Renders the App component into the DOM.
- **package.json**: Lists the dependencies and scripts for the frontend application.
- **README.md**: Documentation for the frontend part of the project.

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the backend directory and install dependencies:
   ```
   cd backend
   npm install
   ```

3. Set up the database connection in `backend/src/config/db.js` with your MongoDB URI.

4. Start the backend server:
   ```
   npm start
   ```

5. Navigate to the frontend directory and install dependencies:
   ```
   cd ../frontend
   npm install
   ```

6. Start the frontend application:
   ```
   npm start
   ```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.