import app from './app';
import { env } from './config/env';
import { MongoDatabase } from './data/mongodb/mongo-database';

async function main() {
  await MongoDatabase.connect({
    dbName: env.DB_NAME,
    mongoUrl: env.MONGODB_URI,
  });

  app.listen(env.PORT, () => {
    console.log(`🚀 Server running on port ${env.PORT}`);
  });
}

main().catch((err) => {
  console.error('💥 Fatal error during startup:', err);
  process.exit(1);
});