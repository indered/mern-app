import { useState, useEffect } from 'react';

export default function App() {
  const [serverHealth, setServerHealth] = useState<string>('Loading...');
  const [reactHealth, setReactHealth] = useState<string>('Healthy');
  const [jobStatus, setJobStatus] = useState<string>('');

  useEffect(() => {
    setReactHealth('Healthy');

    // Check server health
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setServerHealth(data.status || 'ok'))
      .catch((err) => {
        console.error('Server health check failed:', err);
        setServerHealth('Disconnected');
      });
  }, []);

  const handleCreateJob = async () => {
    try {
      const response = await fetch('/api/jobs/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: 'user@example.com',
          subject: 'Test Email',
          body: 'This is a test email job',
        }),
      });

      const data = await response.json();
      setJobStatus(`Job created: ${data.jobId}`);
    } catch (error) {
      setJobStatus('Failed to create job');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">MERN App</h1>
          <p className="text-gray-600 mb-8">
            Production-ready monorepo with MongoDB, Express, React, and Tailwind
          </p>

          <div className="space-y-6">
            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Health Status
              </h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">React App</span>
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      reactHealth === 'Healthy'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {reactHealth}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Express Server</span>
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      serverHealth === 'ok' || serverHealth === 'Healthy'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {serverHealth}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Job Queue Demo
              </h2>
              <button
                onClick={handleCreateJob}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
              >
                Create Email Job
              </button>
              {jobStatus && (
                <p className="mt-3 text-gray-700 text-sm">{jobStatus}</p>
              )}
            </div>

            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Getting Started
              </h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Frontend: React + Vite + TypeScript + Tailwind CSS</li>
                <li>Backend: Express + Mongoose + Bull Queue</li>
                <li>Database: MongoDB</li>
                <li>Task Queue: Bull + Redis</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>Check the terminal for job processing logs</p>
        </div>
      </div>
    </div>
  );
}
