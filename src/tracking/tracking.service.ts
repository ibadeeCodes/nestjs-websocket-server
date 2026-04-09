import { Injectable } from '@nestjs/common';
import { LocationUpdatePayload } from './tracking.interfaces';

@Injectable()
export class TrackingService {
  // Store userId -> current location
  private readonly activeUsers = new Map<string, LocationUpdatePayload>();
  
  // Store socketId -> userId to handle disconnects securely and cleanly
  private readonly socketToUser = new Map<string, string>();

  updateUserLocation(socketId: string, payload: LocationUpdatePayload) {
    this.activeUsers.set(payload.userId, payload);
    this.socketToUser.set(socketId, payload.userId);
  }

  removeUserBySocket(socketId: string): string | undefined {
    const userId = this.socketToUser.get(socketId);
    if (userId) {
      this.activeUsers.delete(userId);
      this.socketToUser.delete(socketId);
      return userId;
    }
    return undefined;
  }

  getAllActiveLocations(): LocationUpdatePayload[] {
    return Array.from(this.activeUsers.values());
  }

  getActiveUsersCount(): number {
    return this.activeUsers.size;
  }
}
