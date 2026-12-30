import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not configured");

const globalForMongo = globalThis as typeof globalThis & { mongoClientPromise?: Promise<MongoClient> };

function connect() {
  // Give up well before the host's request limit, so pages can still fall back to the default content.
  return globalForMongo.mongoClientPromise ??= new MongoClient(uri!, { serverSelectionTimeoutMS: 5000 }).connect().catch(error => {
    // Forget a failed attempt, or every later request would get the same error.
    globalForMongo.mongoClientPromise = undefined;
    throw error;
  });
}

export async function getDatabase() {
  const client = await connect();
  return client.db(process.env.MONGODB_DB || "portfolioCms");
}
