import { queues } from '../queue.js';

export function startWorkers() {
  // Email queue worker
  queues.email.process(async (job) => {
    const { to, subject, body } = job.data;

    console.log(`Processing email job ${job.id} to ${to}`);

    // Simulate email sending
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log(`Email sent to ${to}`);
    return { success: true, emailId: `email_${job.id}` };
  });

  // Tasks queue worker
  queues.tasks.process(async (job) => {
    console.log(`Processing task ${job.id}:`, job.data);

    // Simulate task processing
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log(`Task ${job.id} completed`);
    return { success: true, result: job.data };
  });
}
