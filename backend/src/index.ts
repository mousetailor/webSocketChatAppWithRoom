import { WebSocketServer, WebSocket } from "ws"

interface User {
  socket: WebSocket;
  room: string;
}

const wss = new WebSocketServer({ port: 8080 });
let allSocket: User[] = [];

wss.on("connection", function (socket) {

  socket.on("message", (message) => {
    const parsedMessage = JSON.parse(message as unknown as string);
    if (parsedMessage.type === "join") {
      allSocket.push({
        socket,
        room: parsedMessage.payload.roomId
      })
    }

    if (parsedMessage.type === "chat") {
      const currentUserRoom = allSocket.find((x) => x.socket == socket)?.room
      for (let i = 0; i < allSocket.length; i++) {
        if (allSocket[i]?.socket.room == currentUserRoom) {
          allSocket[i]?.socket.send(parsedMessage.payload1.message)
        }
      }
    }
  })

  socket.on("disconnect", () => {
    allSocket = allSocket.filter(x => x != socket);
  })
})
