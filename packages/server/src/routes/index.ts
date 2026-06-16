import { Express } from 'express';
import { queues } from '../queue.js';

export function setupRoutes(app: Express) {
  // Sample endpoint to create a job
  app.post('/api/jobs/email', async (req, res) => {
    try {
      const { to, subject, body } = req.body;

      const job = await queues.email.add(
        { to, subject, body },
        { attempts: 3, backoff: { type: 'exponential', delay: 2000 } }
      );

      res.json({ jobId: job.id, status: 'queued' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to queue job' });
    }
  });

  // Get job status
  app.get('/api/jobs/:jobId', async (req, res) => {
    try {
      const job = await queues.tasks.getJob(req.params.jobId);

      if (!job) {
        return res.status(404).json({ error: 'Job not found' });
      }

      const state = await job.getState();
      const progress = job.progress();

      res.json({ jobId: job.id, state, progress });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get job' });
    }
  });
}
