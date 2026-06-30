import app from '@adonisjs/core/services/app';
import QueueService from '#services/queue_service';

// Start consumers once the app is fully ready and close them on shutdown.
app.ready(async () => {
  if (app.getEnvironment() !== 'web') {
    return;
  }
  await QueueService.startQueue();
});

app.terminating(async () => {
  if (app.getEnvironment() !== 'web') {
    return;
  }
  await QueueService.stopQueue();
});
