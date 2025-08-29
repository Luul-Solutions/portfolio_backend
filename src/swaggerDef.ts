import swaggerJsdoc, { Options } from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Express } from "express";

const options: Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Profile API",
      version: "1.0.0",
      description: "API documentation for managing profiles",
    },
    servers: [
      { url: "http://localhost:4000" }, // ✅ backend port matches
    ],
    components: {
      schemas: {
        Profile: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            name: { type: "string", example: "Abdifetah Ali" },
            bio: { type: "string", example: "Frontend dev" },
            location: { type: "string", example: "Minneapolis, MN" },
            nationality: { type: "string", example: "Somali" },
            availability: { type: "string", example: "Full-time" },
            dateOfBirth: {
              type: "string",
              format: "date",
              example: "1996-05-10",
            },
          },
          required: ["name"],
        },
      },
    },
  },
  apis: ["./src/routes/**/*.ts", "./src/controllers/**/*.ts"],
};

const swaggerSpec = swaggerJsdoc(options);

export function setupSwagger(app: Express) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}
