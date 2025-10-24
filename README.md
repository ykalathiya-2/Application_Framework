Application Frameworks — Chat apps

This workspace contains two minimal, independent chat applications demonstrating different stacks:

- `v1_flask` — Vanilla HTML/JS client + Flask server using Flask-SocketIO (default port 5000)
- `v2_react_express` — React (served via CDN in a static HTML) + Express server using socket.io (default port 3000)

Each app shows a simple chat UI where messages are broadcast to other connected clients. The front-ends add messages optimistically and display the sender name and timestamp. Both default to the name "Yash" when first opened.

Pick the folder you want to run and follow the included README for that version.
