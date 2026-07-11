require('dotenv').config();

const app = require('./src/app');
const connectDatabase = require('./src/config/database');
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0';

const validateEnvironment = () => {
  const required = ['MONGO_URI', 'JWT_SECRET'];
  const missing = required.filter((name) => !process.env[name]);
  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};

const startServer = async () => {
  try {
    validateEnvironment();
    await connectDatabase();
    app.listen(PORT, HOST, () => {
      console.log(`Server is running on http://${HOST}:${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();
