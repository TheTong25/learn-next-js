// app/lib/db-queries.ts
import clientPromise from '@/lib/mongo';
import { User } from '@/types/user';

export async function getUsers() {
  try {
    const client = await clientPromise;
    const db = client.db("my_app_db");

    // Fetch users and convert to a plain array
    const users = await db
      .collection<User>("users")
      .find({})
      .sort({ createdAt: -1 }) // Newest first
      .toArray();

    return users;
  } catch (e) {
    console.error("Failed to fetch users:", e);
    return [];
  }
}// Add this to your db-queries.ts
export async function getUserByEmail(email: string) {
  const client = await clientPromise;
  const db = client.db("my_app_db");

  return await db.collection<User>("users").findOne({ email });
}