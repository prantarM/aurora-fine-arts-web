/* eslint-disable @typescript-eslint/no-require-imports */
"use strict";

if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = "production";
}

const http = require("http");
const next = require("next");

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME || "0.0.0.0";
const rawPort = process.env.PORT;
const parsedPort = rawPort ? Number(rawPort) : NaN;
const isNumericPort = Number.isInteger(parsedPort) && parsedPort > 0;
const listenTarget = isNumericPort ? parsedPort : rawPort || 3000;
const nextPort = isNumericPort ? parsedPort : 3000;

const app = next({
  dev,
  dir: __dirname,
  hostname,
  port: nextPort,
});

const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    const server = http.createServer(async (req, res) => {
      try {
        if (process.env.MAINTENANCE_MODE === "true") {
          const originalWriteHead = res.writeHead.bind(res);
          res.writeHead = function patchedWriteHead(statusCode, ...args) {
            if (res.getHeader("x-maintenance-status") === "503") {
              res.removeHeader("x-maintenance-status");
              if (statusCode === 200) {
                statusCode = 503;
                res.statusCode = 503;
              }
            }
            return originalWriteHead(statusCode, ...args);
          };
        }
        await handle(req, res);
      } catch (err) {
        console.error("[server.js] Error handling request:", req.url, err);
        if (!res.headersSent) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
          res.end("Internal Server Error");
        }
      }
    });

    server.keepAliveTimeout = 65000;
    server.headersTimeout = 66000;
    server.requestTimeout = 30000;

    let isShuttingDown = false;
    const shutdown = (signal) => {
      if (isShuttingDown) return;
      isShuttingDown = true;
      console.log(`[server.js] Received ${signal}, draining connections...`);

      const forceExitTimer = setTimeout(() => {
        console.warn("[server.js] Graceful shutdown timed out after 5000ms; forcing exit.");
        process.exit(0);
      }, 5000);
      forceExitTimer.unref();

      server.close(() => {
        clearTimeout(forceExitTimer);
        process.exit(0);
      });
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));

    server.on("error", (err) => {
      console.error("[server.js] HTTP server error:", err);
      process.exit(1);
    });

    const onListening = () => {
      const addr = server.address();
      const bind =
        typeof addr === "string"
          ? addr
          : addr
            ? `${addr.address}:${addr.port}`
            : String(listenTarget);
      console.log(
        `[server.js] Ready on ${bind} (NODE_ENV=${process.env.NODE_ENV}, dev=${dev})`
      );
    };

    if (typeof listenTarget === "number") {
      server.listen(listenTarget, hostname, onListening);
    } else {
      // Supports Phusion Passenger socket/pipe targets when PORT is non-numeric
      server.listen(listenTarget, onListening);
    }
  })
  .catch((err) => {
    console.error("[server.js] Failed to start Next.js server:", err);
    process.exit(1);
  });
