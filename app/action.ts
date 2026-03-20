// app/actions.ts
'use server'
import clientPromise from '@/lib/mongo';
import { User } from '@/types/user';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

// Schema for validation
const UserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function createUser(formData: FormData) {
  // 1. Extract and Validate
  const rawData = Object.fromEntries(formData.entries());
  const validatedFields = UserSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return { error: "Invalid fields provided." };
  }

  const { name, email, password } = validatedFields.data;

  try {
    const client = await clientPromise;
    const db = client.db("my_app_db");
    
    // 2. Check for existing user
    const existingUser = await db.collection<User>("users").findOne({ email });
    if (existingUser) return { error: "User already exists." };

    // 3. Hash and Insert
    const passwordHash = await bcrypt.hash(password, 10);
    
    await db.collection<User>("users").insertOne({
      name,
      email,
      passwordHash,
      createdAt: new Date(),
    });

    return { success: true };
  } catch (e) {
    return { error: "Database connection failed." };
  }
}