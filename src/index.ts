import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { swaggerUI } from "@hono/swagger-ui";
import { openAPIDOCS } from "./docs";
import { loadEnvFile } from "process";
loadEnvFile('.env');
type Item = { id: string; name: string };
const db: Record<string, Item> = {};

const app = new Hono();

app.get("/items", (c) => c.json(Object.values(db)));

app.get("/items/:id", (c) => {
  const id = c.req.param("id");
  const item = db[id];
  if (!item) return c.notFound();
  return c.json(item);
});

app.post("/items", async (c) => {
  const body = await c.req.json();
  const id = crypto.randomUUID();
  const item = { id, name: body.name };
  db[id] = item;
  return c.json(item, 201);
});

app.put("/items/:id", async (c) => {
  const id = c.req.param("id");
  if (!db[id]) return c.notFound();
  const body = await c.req.json();
  db[id].name = body.name;
  return c.json(db[id]);
});

app.delete("/items/:id", (c) => {
  const id = c.req.param("id");
  if (!db[id]) return c.notFound();
  delete db[id];
  return c.body(null, 204);
});

export default app;

app.get("/ui", swaggerUI({ url: "/doc" }));

app.get("/doc", (c) => c.json(openAPIDOCS));

app.get('/health',(c)=>c.body(null,200))

const serverPort = process.env.PORT ? Number(process.env.PORT) : 8001;
const server = serve(
  {
    port: serverPort,
    fetch: app.fetch,
  },
  () => {
    console.log("Listening on port", serverPort);
  }
);

process.on("SIGINT", () => {
  server.close();
  process.exit(0);
});
process.on("SIGTERM", () => {
  server.close((err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    process.exit(0);
  });
});
