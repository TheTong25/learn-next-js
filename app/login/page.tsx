// app/login/page.tsx
'use client'
import { useState } from 'react';
import { loginUser } from '../actions/login';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function clientAction(formData: FormData) {
    setLoading(true);
    setError(null);

    const result = await loginUser(formData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      // Redirect to dashboard on success
      router.push('/');
    }
  }

  return (
    <div className="flex flex-col items-center p-12">
      <h1 className="text-2xl font-bold mb-6">Login to Your Account</h1>
      
      <form action={clientAction} className="flex flex-col gap-4 w-80">
        <input 
          name="email" 
          type="email" 
          placeholder="Email Address" 
          className="border p-2 rounded text-black" 
          required 
        />
        <input 
          name="password" 
          type="password" 
          placeholder="Password" 
          className="border p-2 rounded text-black" 
          required 
        />
        
        <button 
          type="submit" 
          disabled={loading}
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Checking...' : 'Login'}
        </button>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
      </form>
    </div>
  );
}