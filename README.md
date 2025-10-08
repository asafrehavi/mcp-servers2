# MCP Servers: Users and Tasks

This project contains two MCP (Model Context Protocol) servers: `UsersMCP` and `TasksMCP`. These servers interact with the JSONPlaceholder API to manage user and task data.

## Servers Overview

### 1. UsersMCP
- **File**: `users/users.js`
- **Purpose**: Manages user-related operations.
- **Tools**:
  - `getUser`: Fetches the name of a user by their ID.
  - `getUserData`: Fetches all data for a user by their ID.
  - `getUserAttribute`: Fetches a specific attribute (e.g., `email`, `address.city`) for a user by their ID.
  - `getUserIdByAttribute`: Finds a user ID by matching a specific attribute value (e.g., `email`, `username`).

### 2. TasksMCP
- **File**: `tasks/tasks.js`
- **Purpose**: Manages task-related operations.
- **Tools**:
  - `getUserTasks`: Fetches all tasks for a specific user by their ID.
  - `getTaskById`: Fetches details of a specific task by its ID.
  - `getAllTasks`: Fetches a summary of all tasks, grouped by user.

## How to Run

1. **Install Dependencies**:
   - Navigate to the `users` and `tasks` directories and run:
     ```bash
     npm install
     ```

2. **Start the Servers**:
   - Add the servers to your `mcp.json` configuration file (already included).
   - Start the MCP servers using the appropriate commands.

3. **Example Commands**:
   - Fetch user data:
     ```bash
     node users/users.js --tool getUserData --id 1
     ```
   - Fetch tasks for a user:
     ```bash
     node tasks/tasks.js --tool getUserTasks --userId 1
     ```

## JSONPlaceholder API

This project uses the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) as a mock data source for users and tasks.

- **Users Endpoint**: `https://jsonplaceholder.typicode.com/users`
- **Tasks Endpoint**: `https://jsonplaceholder.typicode.com/todos`

## Notes
- Ensure the `mcp.json` file is correctly configured to include both servers.
- Use the tools provided by each server to interact with the data efficiently.

## License
This project is licensed under the MIT License.