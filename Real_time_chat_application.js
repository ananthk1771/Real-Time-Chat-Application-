
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*", 
        methods: ["GET", "POST"]
    }
});
app.use(express.static('public'));
io.on('connection', (socket) => {
   
    console.log(`A user connected: ${socket.id}`);

    
    socket.on('chat message', (msg) => {
        console.log(`Message received: ${msg}`);

     
        io.emit('chat message', msg);
    });

   
    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});




const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log('Open this URL in multiple browser tabs to test the chat!');
});