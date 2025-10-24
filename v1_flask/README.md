Vanilla + Flask-SocketIO chat

Quick start (Linux/macOS):

1) (Optional) create and activate a virtualenv:

```bash
python3 -m venv venv
source venv/bin/activate
```

2) Install Python dependencies:

```bash
pip install -r requirements.txt
```

3) Run the server:

```bash
python app.py
```

4) Open the app in a browser:

http://localhost:5000/

Notes
- The front-end is a single static HTML page that uses the socket.io client to connect.
- Default display name is "Yash"; change it in the Name field — it's persisted in localStorage.
- The server broadcasts messages to other connected clients (the sender shows its own message locally to keep the UI snappy).

Troubleshooting
- If you see import errors, ensure dependencies are installed into the active Python environment.
- For production deployments consider using a WSGI server and configuring an async worker like eventlet (Flask-SocketIO requires it for websockets).
