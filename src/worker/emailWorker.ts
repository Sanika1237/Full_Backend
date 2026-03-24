
import { Worker } from 'bullmq';

new Worker('emails', async job => {
  console.log('Sending email:', job.data);
}, { connection: { host: 'localhost', port: 6379 } });
