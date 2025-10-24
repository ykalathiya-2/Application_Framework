React + Express + socket.io chat

Quick start:

```bash
cd v2_react_express
npm install
npm start
```

Open the app at:

http://localhost:3000/

Notes
- This project serves a tiny React UI via CDN (no build/tooling required). It's intended for demo and learning purposes.
- Default display name is "Yash" — change it in the Name field and it will be saved in localStorage.
- The server uses `socket.io` and broadcasts messages to other clients. The client app performs an optimistic local append so the UI feels immediate.

Troubleshooting
- If `npm start` fails with port-in-use errors, stop other services on port 3000 or set `PORT` env var before starting: `PORT=4000 npm start`.
- To add a proper React developer workflow, replace the static `public/index.html` with a Create React App / Vite project and bundle the client.
