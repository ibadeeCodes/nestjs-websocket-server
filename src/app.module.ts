import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChatGateway } from './chat/chat.gateway';
import { TrackingModule } from './tracking/tracking.module';

@Module({
  imports: [TrackingModule],
  controllers: [AppController],
  providers: [AppService, ChatGateway],
})
export class AppModule {}
