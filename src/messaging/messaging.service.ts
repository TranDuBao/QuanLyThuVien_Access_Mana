import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ChannelWrapper, connect } from 'amqp-connection-manager';

@Injectable()
export class MessagingService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(MessagingService.name);
  private channel?: ChannelWrapper;
  private isConnected = false;

  async onModuleInit() {
    const rabbitUrl = process.env.RABBITMQ_URL;
    if (!rabbitUrl) {
      this.logger.warn('RABBITMQ_URL chưa được cấu hình, bỏ qua messaging.');
      return;
    }

    try {
      const connection = connect([rabbitUrl]);
      this.channel = connection.createChannel({
        setup: async (channel) => {
          await channel.assertExchange(
            process.env.RABBITMQ_EXCHANGE || 'library_exchange',
            'topic',
            { durable: true },
          );
        },
      });
      this.isConnected = true;
      this.logger.log('RabbitMQ đã sẵn sàng.');
    } catch (error) {
      this.logger.warn(`Không kết nối RabbitMQ: ${(error as Error).message}`);
    }
  }

  async publish(routingKey: string, payload: unknown) {
    if (!this.channel || !this.isConnected) {
      return;
    }

    try {
      await this.channel.publish(
        process.env.RABBITMQ_EXCHANGE || 'library_exchange',
        routingKey,
        Buffer.from(JSON.stringify(payload)),
        {},
      );
    } catch (error) {
      this.logger.warn(`Publish thất bại [${routingKey}]: ${(error as Error).message}`);
    }
  }

  async onModuleDestroy() {
    try {
      await this.channel?.close();
    } catch {
      // Ignore shutdown errors.
    }
  }
}
