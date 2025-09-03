import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";

const app = new Elysia()
  .use(cors({ origin: ["http://localhost:5173"] }))
  .get("/health", () => ({ ok: true }))
  .get("/greet/:name", ({ params }) => ({ hello: params.name }));

app.listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);

export type App = typeof app