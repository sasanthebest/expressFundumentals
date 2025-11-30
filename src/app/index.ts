import express from "express";
import { createServer } from "http";
import routes from "./routes";
// import cors from "cors";
const app = express();
const server = createServer(app);
app.use(express.json());
app.use(routes);

// app.use(
//   cors({
//     origin: "*",

//   }),
// );

const HTTP_PORT_FOR_DEV = 3001;

server.listen(HTTP_PORT_FOR_DEV, () => {
  console.log(
    `HTTP server is running on http://localhost:${HTTP_PORT_FOR_DEV} in DEV MODE`
  );
});
