// app/actions/login.ts
'use server'
import clientPromise from '@/lib/mongo';
import { User } from '@/types/user';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

export async function loginUser(formData: FormData) {
  const validatedFields = LoginSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return { error: "Invalid email or password format." };
  }

  const { email, password } = validatedFields.data;

  try {
    const client = await clientPromise;
    const db = client.db("my_app_db");

    // 1. Find user
    const user = await db.collection<User>("users").findOne({ email });
    
    if (!user) {
      return { error: "Invalid email or password." };
    }

    // 2. Check Password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return { error: "Invalid email or password." };
    }

    // 3. Success! 
    // In a real app, you would set a cookie/session here.
    return { success: true, name: user.name };
    
  } catch (error) {
    return { error: "Something went wrong. Please try again." };
  }
}