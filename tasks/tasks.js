import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import axios from "axios";
import { z } from "zod";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "Tasks Service",
  version: "1.0.0",
});

server.tool(
  "getUserTasks",
  { userId: z.number() },
  async ({ userId }) => {
    try {
      const response = await axios.get(`https://jsonplaceholder.typicode.com/todos?userId=${userId}`, { timeout: 5000 });
      const tasks = response.data;

      if (tasks.length === 0) {
        return {
          content: [
            {
              type: "text",
              text: `No tasks found for user with ID ${userId}`,
            }
          ],
        };
      }

      // Format tasks with status
      const formattedTasks = tasks.map(task => ({
        id: task.id,
        title: task.title,
        completed: task.completed,
        status: task.completed ? "✅ Completed" : "⏳ Pending"
      }));

      const completedCount = tasks.filter(task => task.completed).length;
      const pendingCount = tasks.length - completedCount;

      const tasksList = formattedTasks.map(task => 
        `${task.status} [${task.id}] ${task.title}`
      ).join('\n');

      return {
        content: [
          {
            type: "text",
            text: `Tasks for User ${userId}:
Total: ${tasks.length} tasks
Completed: ${completedCount} | Pending: ${pendingCount}

${tasksList}`,
          }
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error fetching tasks: ${error.message}`,
          }
        ],
      };
    }
  },
);

server.tool(
  "getTaskById",
  { taskId: z.number() },
  async ({ taskId }) => {
    try {
      const response = await axios.get(`https://jsonplaceholder.typicode.com/todos/${taskId}`, { timeout: 5000 });
      const task = response.data;

      return {
        content: [
          {
            type: "text",
            text: `Task Details:
ID: ${task.id}
User ID: ${task.userId}
Title: ${task.title}
Status: ${task.completed ? "✅ Completed" : "⏳ Pending"}`,
          }
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error fetching task: ${error.message}`,
          }
        ],
      };
    }
  },
);

server.tool(
  "getAllTasks",
  {},
  async () => {
    try {
      const response = await axios.get("https://jsonplaceholder.typicode.com/todos", { timeout: 5000 });
      const tasks = response.data;

      const completedCount = tasks.filter(task => task.completed).length;
      const pendingCount = tasks.length - completedCount;

      // Group tasks by user
      const tasksByUser = tasks.reduce((acc, task) => {
        if (!acc[task.userId]) {
          acc[task.userId] = [];
        }
        acc[task.userId].push(task);
        return acc;
      }, {});

      const userSummary = Object.entries(tasksByUser).map(([userId, userTasks]) => {
        const completed = userTasks.filter(task => task.completed).length;
        const pending = userTasks.length - completed;
        return `User ${userId}: ${userTasks.length} tasks (${completed} completed, ${pending} pending)`;
      }).join('\n');

      return {
        content: [
          {
            type: "text",
            text: `All Tasks Summary:
Total Tasks: ${tasks.length}
Completed: ${completedCount} | Pending: ${pendingCount}

Tasks by User:
${userSummary}`,
          }
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error fetching all tasks: ${error.message}`,
          }
        ],
      };
    }
  },
);

const transport = new StdioServerTransport();
await server.connect(transport);