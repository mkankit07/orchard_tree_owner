import ConsumerProcess from '#queues/consumer_process';
import TestProducer from '#queues/test_producer';
const consumers = [ConsumerProcess];
const producers = [TestProducer];

class QueueService {
  async startQueue(): Promise<void> {
    await Promise.all(consumers.map((c) => c.connect()));
  }

  async stopQueue(): Promise<void> {
    await Promise.all([...consumers.map((c) => c.disconnect()), ...producers.map((p) => p.disconnect())]);
  }
}

export default new QueueService();
