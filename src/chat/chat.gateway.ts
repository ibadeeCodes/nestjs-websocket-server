import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Ack } from './ack.decorator';
import { Socket, Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class ChatGateway {
  @WebSocketServer() server: Server;

  @SubscribeMessage('message')
  handleMessage(client: any, payload: any): string {
    console.log('Socket hit', client.id)
    console.log(payload, 'payload')
    return 'Hello world!';
  }

  @SubscribeMessage('events')
  handleEvent(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: string,
    @Ack() ack: (response: { status: string; data: string }) => void,
  ) {
    // console.log('Socket hit', client.id)
    console.log(data, 'payload');

    // Broadcast to ALL connected clients
    this.server.emit('events', 'broadcasting to all clients...');

    ack({ status: 'received', data });
  }
}
