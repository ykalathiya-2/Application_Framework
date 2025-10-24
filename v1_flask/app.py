from flask import Flask
from flask_socketio import SocketIO, send

app = Flask(__name__, static_folder='static', static_url_path='/')
app.config['SECRET_KEY'] = 'dev'
socketio = SocketIO(app, cors_allowed_origins='*')

@app.route('/')
def index():
    return app.send_static_file('index.html')

@socketio.on('message')
def handle_message(msg):
    # Broadcast the incoming message to all connected clients
    # broadcast to others only — the sender already shows the message locally
    send(msg, broadcast=True, include_self=False)

if __name__ == '__main__':
    # Use eventlet for production-like async server
    socketio.run(app, host='0.0.0.0', port=5000)
