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

              // Server-side sync to Google Sheet webhook
              const webhookUrl = process.env.VITE_ASSESSMENT_SHEET_WEBHOOK_URL || process.env.ASSESSMENT_SHEET_WEBHOOK_URL;
              if (webhookUrl && payload.lead && payload.report) {
                try {
                  const { formatAssessmentRow } = await import('./src/services/googleSheetsService.js');
                  const rowData = formatAssessmentRow(payload.lead, payload.report);
                  fetch(webhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(rowData)
                  }).then(r => console.log('[Vite Server] Synced assessment to Google Sheets webhook:', r.status))
                    .catch(e => console.warn('[Vite Server] Sheet webhook sync error:', e.message));
                } catch (sheetSyncErr) {
                  console.warn('[Vite Server] Sheet format error:', sheetSyncErr.message);
                }
              }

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
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react/') || id.includes('react-dom/')) {
              return 'vendor-react';
            }
            if (id.includes('framer-motion')) {
              return 'vendor-framer';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-lucide';
            }
            if (id.includes('firebase')) {
              return 'vendor-firebase';
            }
          }
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
})