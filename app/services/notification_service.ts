import Notification, { NotificationChannel, NotificationStatus } from '#models/notification';
import { DateTime } from 'luxon';

export type NotificationPayload = {
  userId: string;
  type: string;
  subject: string;
  message: string;
  meta?: Record<string, unknown>;
};

interface ChannelProvider {
  send(payload: NotificationPayload): Promise<void>;
}

class EmailProvider implements ChannelProvider {
  async send(_payload: NotificationPayload): Promise<void> {
    console.log('Sending email notification:', _payload);
    return;
  }
}

class WhatsAppProvider implements ChannelProvider {
  async send(_payload: NotificationPayload): Promise<void> {
    console.log('Sending WhatsApp notification:', _payload);
    return;
  }
}

class NotificationService {
  private readonly emailProvider: ChannelProvider = new EmailProvider();

  private readonly whatsAppProvider: ChannelProvider = new WhatsAppProvider();

  public async sendEmail(payload: NotificationPayload): Promise<void> {
    await this.sendWithPersistence(NotificationChannel.EMAIL, this.emailProvider, payload);
  }

  public async sendWhatsApp(payload: NotificationPayload): Promise<void> {
    await this.sendWithPersistence(NotificationChannel.WHATSAPP, this.whatsAppProvider, payload);
  }

  private async sendWithPersistence(
    channel: NotificationChannel,
    provider: ChannelProvider,
    payload: NotificationPayload,
  ): Promise<void> {
    const notification = await Notification.create({
      userId: payload.userId,
      channel,
      type: payload.type,
      subject: payload.subject,
      message: payload.message,
      status: NotificationStatus.PENDING,
      meta: payload.meta || {},
    });

    try {
      await provider.send(payload);
      notification.status = NotificationStatus.SENT;
      notification.sentAt = DateTime.now();
      await notification.save();
    } catch (error) {
      notification.status = NotificationStatus.FAILED;
      notification.meta = {
        ...notification.meta,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
      await notification.save();
      throw error;
    }
  }
}

export default new NotificationService();
