import type { OpenAPIV3 } from "openapi-types";

export const openAPIDOCS: OpenAPIV3.Document = {
  openapi: "3.0.3",
  info: {
    title: "Hono CRUD API",
    version: "1.0.0",
    description: "This is a basic nodejs server to test the application",
    contact: {
      email: "n.a.",
    },
  },
  servers: [
    { url: "http://localhost:8000", description: "Local server for test" },
  ],
  tags: [
    {
      name: "items",
      description: "Items endpoint",
    },
    {
      name: "health",
      description: " Just a health endpoint for the load balancer",
    },
  ],
  paths: {
    "/items": {
      get: {
        tags: ["items"],
        summary: "List items",
        responses: {
          "200": {
            description: "List of items",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Item" },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["items"],
        summary: "Create item",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                required: ["name"],
                properties: {
                  name: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Created item",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Item" },
              },
            },
          },
        },
      },
    },

    "/items/{id}": {
      get: {
        tags: ["items"],
        summary: "Get item by id",
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          "200": {
            description: "Item",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Item" },
              },
            },
          },
          "404": { description: "Not Found" },
        },
      },

      put: {
        tags: ["items"],
        summary: "Update item",
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                required: ["name"],
                properties: {
                  name: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Updated item",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Item" },
              },
            },
          },
          "404": { description: "Not Found" },
        },
      },

      delete: {
        tags: ["items"],
        summary: "Delete item",
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          "204": { description: "Deleted" },
          "404": { description: "Not Found" },
        },
      },
    },
    "/health": {
      get: {
        tags: ["health"],
        responses: {
          200: {
            description: "Health status when everythinbg is ok",
          },
        },
      },
    },
  },

  components: {
    schemas: {
      Item: {
        type: "object",
        required: ["id", "name"],
        properties: {
          id: { type: "string" },
          name: { type: "string" },
        },
      },
    },
  },
};
