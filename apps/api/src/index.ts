import express from 'express';

export const app = express();

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

if (process.env.NODE_ENV !== 'test') {
  const port = process.env.PORT ?? 3001;
  app.listen(port, () => {
    console.log(`api listening on http://localhost:${port}`);
  });
}
