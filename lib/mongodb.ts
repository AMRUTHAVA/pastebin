import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

console.log("MONGODB_URI:", uri);

if (!uri) {
  throw new Error("❌ MONGODB_URI is missing");
}

const client = new MongoClient(uri);

const clientPromise = client.connect()
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    return client;
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err);
    throw err;
  });

export default clientPromise;
