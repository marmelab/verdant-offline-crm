import { TokenProvider, createVerdant } from "@verdant-web/server";
import { sqlShardStorage } from "@verdant-web/server/storage";
import {
  createHttpRouter,
  createNodeWebsocketHandler,
} from "@verdant-web/server/node";

// for the Hono server parts
import { Hono } from "hono";
import { cors } from "hono/cors";
import { serve } from "@hono/node-server";

const port = 3000;

if (!process.env.TOKEN_SECRET) {
  throw new Error("TOKEN_SECRET environment variable is required.");
}

// the "core" is a service API for interacting with libraries.
// you could plug this into your own HTTP or other kind of interface,
// but further on are some Hono-based tools to help get started.
const core = createVerdant({
  // SQLite databases for each library are stored in this directory
  storage: sqlShardStorage({
    databasesDirectory: "verdant-dbs",
  }),
  // implement .get to retrieve detailed profile information for sync users
  profiles: {
    get: async (userId) => {
      // you could fetch a profile record from a database here to augment
      // this profile with name, image, etc.
      // values will be cached, so don't worry too much about timing.
      return { id: userId };
    },
  },
  // required to validate sync access tokens generated from
  // your API
  tokenSecret: process.env.TOKEN_SECRET!,
  // optional logger
  log: (level, ...args) => console.log(level, ...args),
});

// our verdant router will be mounted to a subpath
// and handle all HTTP sync requests
const verdantRouter = createHttpRouter(core);

const tokenProvider = new TokenProvider({
  secret: process.env.TOKEN_SECRET!,
});

// this is "your" app -- Verdant lives in it,
// but you control the API.
const app = new Hono()
  .use(
    cors({
      origin: ["http://localhost:3000", "http://localhost:5173"],
      credentials: true,
    }),
  )
  .route("/verdant", verdantRouter)
  // issue sync tokens
  .get("/auth/:libraryId", async (ctx) => {
    // here you authenticate your user, authorize
    // their access to a particular library, and
    // issue a token.
    const library = ctx.req.param("libraryId");

    const user = ctx.req.query("userId") ?? "anonymous"; // your own session / auth logic here

    // remember to check that the user is allowed to sync
    // to this library

    const token = tokenProvider.getToken({
      libraryId: library,
      userId: user,
      // this subpath matches the verdantRouter mount
      syncEndpoint: `http://127.0.0.1:${port}/verdant`,
    });
    return ctx.json({
      accessToken: token,
    });
  });

const server = serve({
  fetch: app.fetch,
  port,
});

// handle websocket sync! must be done like this, not included
// in createHttpRouter!
const onUpgrade = createNodeWebsocketHandler(core);
server.addListener("upgrade", onUpgrade);

server.addListener("listening", () => {
  console.info(`🌿 Verdant Server listening on http://localhost:${port}`);
});
