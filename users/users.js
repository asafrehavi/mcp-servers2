import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import axios from "axios"
const server = new McpServer({
  name: "Users Service",
  version: "1.0.0",
});



import { z } from "zod";

server.tool(
  "getUser",
  { id: z.number() },
  async ({ id }) => {

    const response = await axios.get("https://jsonplaceholder.typicode.com/users/" + id);
    const user = response.data;

    return {
      content: [
        {
          type: "text",
          text: `User with ID ${id} name is: ${user.name}`,
        }
      ],
    };
  },
);



server.tool(
  "getUserData",
  { id: z.number() },
  async ({ id }) => {

    const response = await axios.get("https://jsonplaceholder.typicode.com/users/" + id);
    const user = response.data;

    return {
      content: [
        {
          type: "text",
          text: `User with ID ${id} data is: ${JSON.stringify(user, null, 2)}`,
        }
      ],
    };
  },
);

server.tool(
  "getUserAttribute",
  { 
    id: z.number(),
    attribute: z.string()
  },
  async ({ id, attribute }) => {
    try {
      const response = await axios.get("https://jsonplaceholder.typicode.com/users/" + id);
      const user = response.data;
      
      // Helper function to get nested properties
      const getNestedProperty = (obj, path) => {
        return path.split('.').reduce((current, key) => {
          return current && current[key] !== undefined ? current[key] : undefined;
        }, obj);
      };
      
      const value = getNestedProperty(user, attribute);
      
      if (value === undefined) {
        return {
          content: [
            {
              type: "text",
              text: `Attribute '${attribute}' not found for user with ID ${id}`,
            }
          ],
        };
      }
      
      const formattedValue = typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value);
      
      return {
        content: [
          {
            type: "text",
            text: `User ${id} ${attribute}: ${formattedValue}`,
          }
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error fetching user attribute: ${error.message}`,
          }
        ],
      };
    }
  },
);

server.tool(
  "getUserIdByAttribute",
  { 
    attribute: z.string(),
    value: z.string()
  },
  async ({ attribute, value }) => {
    try {
      const response = await axios.get("https://jsonplaceholder.typicode.com/users");
      const users = response.data;
      
      // Helper function to get nested properties
      const getNestedProperty = (obj, path) => {
        return path.split('.').reduce((current, key) => {
          return current && current[key] !== undefined ? current[key] : undefined;
        }, obj);
      };
      
      // Find users that match the attribute value
      const matchingUsers = users.filter(user => {
        const userValue = getNestedProperty(user, attribute);
        return userValue && String(userValue).toLowerCase() === value.toLowerCase();
      });
      
      if (matchingUsers.length === 0) {
        return {
          content: [
            {
              type: "text",
              text: `No user found with ${attribute} = "${value}"`,
            }
          ],
        };
      }
      
      if (matchingUsers.length === 1) {
        return {
          content: [
            {
              type: "text",
              text: `User ID ${matchingUsers[0].id} has ${attribute} = "${value}"`,
            }
          ],
        };
      }
      
      // Multiple matches found
      const userIds = matchingUsers.map(user => user.id).join(', ');
      return {
        content: [
          {
            type: "text",
            text: `Multiple users found with ${attribute} = "${value}": User IDs ${userIds}`,
          }
        ],
      };
      
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error searching for user: ${error.message}`,
          }
        ],
      };
    }
  },
);

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const transport = new StdioServerTransport();
await server.connect(transport);