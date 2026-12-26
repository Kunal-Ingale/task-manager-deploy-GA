# Taskboard • MERN deployment lab

A single Express process serves the compiled React UI and /api routes. Mongoose stores tasks in MongoDB. The UI shows the latest 100 tasks and a version label to help you verify each release.

## Run locally
Use Node.js 24 with npm. Run these commands from the folder containing package.json.

1. Run `npm ci` to install dependencies from the lockfile.
2. Run `npm test`. These five HTTP tests use a stand-in for the database and need no MongoDB server.
3. Run `npm run build` to compile React into dist/. Repeat after changing the frontend.
4. Start a local MongoDB server on port 27017. If yours is elsewhere, copy .env.example to .env and edit MONGO_URI. Never commit .env or put the connection string in React.
5. Run `npm start`. Open http://localhost:5000/api/health and http://localhost:5000 in your browser.

Expect HTTP 200 and ready=true when connected. HTTP 503 means the API is reachable but the database is unavailable. The server retries the initial connection. If the homepage returns 404, check that dist/index.html exists and you started from the project root.

## Practice
- Add a task, complete it, restart Node and refresh. Does it persist?
- Change APP_VERSION in .env and restart Node. Did the badge change?
- Decide which files are needed to build the UI and which are needed to run the service.
- Decide how a container should locate MongoDB. What does 127.0.0.1 mean inside that container?
- Design a pipeline that prevents a broken change from reaching EC2. How would you identify and restore a previous working image?

This is a private lab with no authentication. Use dummy data. Keep access limited to yourself and keep MongoDB private. The Docker and workflow files are intentionally left for you to write.
