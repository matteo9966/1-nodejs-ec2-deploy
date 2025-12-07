```
npm install
npm run dev
```

```
open http://localhost:3001
```

# since we want to ship only the build, ill use @vercel/ncc to bundleyou 



you can add autogeneration with zod


import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { swaggerUI } from "@hono/swagger-ui";
import { createRoute, z } from '@hono/zod-openapi'

const app = new Hono();

// Define your routes with OpenAPI metadata
const getRoot = createRoute({
  method: 'get',
  path: '/',
  responses: {
    200: {
      content: {
        'text/plain': {
          schema: z.string()
        }
      },
      description: 'Welcome message'
    }
  }
})

const getCatImage = createRoute({
  method: 'get',
  path: '/cat/{text}',
  parameters: [
    {
      name: 'text',
      in: 'path',
      required: true,
      schema: z.string()
    }
  ],
  responses: {
    200: {
      content: {
        'image/jpeg': {
          schema: z.any()
        }
      },
      description: 'Cat image with text'
    }
  }
})

app.openapi(getRoot, (c) => c.text('Hello Hono!'))
app.openapi(getCatImage, async (c) => {
  // ...existing code for cat endpoint...
})

// The OpenAPI documentation will be automatically generated
app.doc('/doc', {
  openapi: '3.0.0',
  info: {
    title: 'Cat Image API',
    version: '1.0.0'
  }
})

app.get('/ui', swaggerUI({ url: '/doc' }))

Generate and Export Spec: You would run a build step that generates your OpenAPI spec file (e.g., openapi.json) from your Hono routes and saves it to a file, rather than serving it dynamically.

Serve UI Separately: Deploy the official Swagger UI static assets (from the swagger-ui-dist package) on a separate static web server, configured to fetch your exported openapi.json file.