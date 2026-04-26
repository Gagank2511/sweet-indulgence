const { PrismaClient } = require('@prisma/client');

// Single shared PrismaClient instance for the entire application.
// Instantiating PrismaClient once avoids exhausting the SQLite connection
// pool when multiple controllers are loaded simultaneously.
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
});

module.exports = prisma;
