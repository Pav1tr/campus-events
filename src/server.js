// CampusEvents — process entry point.
import { createServer } from "./app.js";

const port = Number(process.env.PORT || 3000);
const server = createServer();

server.listen(port, () => {
  console.log(`CampusEvents listening on http://localhost:${port}`);
});
