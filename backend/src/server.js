const app = require('./app');

const PORT = process.env.PORT || 5001;

app.listen(PORT, () =>
  console.log(`🍰 Sweet Indulgence API running on http://localhost:${PORT}`)
);
