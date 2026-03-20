// app/register/page.tsx
'use client'
import { createUser } from './../action';
import { useState } from 'react';

export default function RegisterPage() {
  const [msg, setMsg] = useState('');

  async function handleSubmit(formData: FormData) {
    const result = await createUser(formData);
    if (result.error) setMsg(result.error);
    else setMsg("User created successfully!");
  }

  return (
    <div className="p-8">
      <form action={handleSubmit} className="flex flex-col gap-4 w-64">
        <input name="name" type="text" placeholder="Name" className="border p-2" required />
        <input name="email" type="email" placeholder="Email" className="border p-2" required />
        <input name="password" type="password" placeholder="Password" className="border p-2" required />
        <button type="submit" className="bg-black text-white p-2 rounded">Sign Up</button>
      </form>
      {msg && <p className="mt-4">{msg}</p>}
    </div>
  );
}