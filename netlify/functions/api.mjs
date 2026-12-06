import serverless from "serverless-http";
import { resolve } from "node:path";
import { createApp } from "../../backend/server.mjs";

const application = createApp({
  ...process.env,
  API_ONLY: "0",
  CONTENT_HTML_PATH: process.env.CONTENT_HTML_PATH || resolve(process.cwd(), "backend", "灵感岛.html"),
});

export const handler = serverless(application, {
  basePath: "/.netlify/functions/api",
});

export const config = {
  path: ["/", "/api/*", "/healthz"],
};
export default handler;
