import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

/**
 * Custom Vite Middleware Plugin to handle real-time assessment Gmail dispatch
 */
function assessmentEmailApiPlugin() {
  return {
    name: 'assessment-email-api-plugin',
    configureServer(server) {
      server.middlewares.use('/api/dispatch-assessment-email', async (req, res) => {
        if (req.method === 'POST') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', async () => {
            try {
              const payload = JSON.parse(body || '{}');
              const { dispatchDualAssessmentEmails } = await import('./scripts/dispatchGmailMessage.js');
              const result = await dispatchDualAssessmentEmails(payload);
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, result }));
            } catch (err) {
              console.error('[API Error in assessment dispatch]:', err);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: err.message }));
            }
          });
        } else {
          res.statusCode = 405;
          res.end('Method Not Allowed');
        }
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), assessmentEmailApiPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})