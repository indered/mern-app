import Queue from 'bull';
import { createClient } from 'redis';

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

export const queues = {
  email: new Queue('email', redisUrl),
  tasks: new Queue('tasks', redisUrl),
};

export async function setupQueues() {
  // Test Redis connection
  const redis = createClient({ url: redisUrl });
  try {
    await redis.connect();
    await redis.ping();
    await redis.disconnect();
  } catch (error) {
    console.error('Redis connection failed:', error);
    throw error;
  }

  // Setup queue event listeners
  Object.entries(queues).forEach(([name, queue]) => {
    queue.on('error', (error) => {
      console.error(`Queue ${name} error:`, error);
    });

    queue.on('failed', (job, error) => {
      console.error(`Job ${job.id} in queue ${name} failed:`, error.message);
    });
  });
}

export default queues;
