import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Express TypeScript API',
      version: '1.0.0',
      description: 'API documentation for Express TypeScript project',
    },
    servers: [
      {
        url: '/api/v1',
      },
    ],
  },
  apis: ['./src/routes/*.ts', './src/models/*.ts', './src/controllers/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);


export function setupSwagger(app: Express) {
  // Mount Swagger UI for v1
  app.use('/api/v1/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  // For future versions, you can add more here
  // Example:
  // app.use('/api/v2/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecV2));
}
