require('dotenv').config();

const app = require('./src/app');
const connectDatabase = require('./src/config/database');
const PORT = process.env.PORT || 5000;
// 0.0.0.0 makes the API reachable from Expo Go over the local network.
const HOST = process.env.HOST || '0.0.0.0';

const startServer = async () => {
  try {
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
