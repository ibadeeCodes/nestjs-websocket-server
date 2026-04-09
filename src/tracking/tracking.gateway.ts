import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { TrackingService } from './tracking.service';
import type { LocationUpdatePayload } from './tracking.interfaces';

@WebSocketGateway({
  cors: {
    origin: ["http://localhost:5173", "https://94a8-2400-adc3-13b-5d00-fd4e-640b-f2b6-b60a.ngrok-free.app/"],
    methods: ["GET", "POST"]
  }
})
export class TrackingGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private readonly trackingService: TrackingService) { }

  handleConnection(client: Socket) {
    // 5. When a new client connects: Send all current active users' locations (initial state)
    const initialLocations = this.trackingService.getAllActiveLocations();
    client.emit('initialLocations', initialLocations);
  }

  handleDisconnect(client: Socket) {
    // 6. Handle client disconnect gracefully
    const disconnectedUserId = this.trackingService.removeUserBySocket(client.id);

    // Broadcast removing a specific user
    if (disconnectedUserId) {
      this.server.emit('userDisconnected', { userId: disconnectedUserId });
    }
  }

  @SubscribeMessage('locationUpdate')
  handleLocationUpdate(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: LocationUpdatePayload,
  ) {
    // 4. Update the in-memory store
    this.trackingService.updateUserLocation(client.id, payload);

    // Broadcast the updated location to all connected clients
    this.server.emit('locationBroadcast', payload);
  }
}
