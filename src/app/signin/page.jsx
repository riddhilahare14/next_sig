'use client';
import { useState } from 'react';
import Link from 'next/link';
import { loginUser } from '@/apis/auth';
import { useRouter } from 'next/navigation';

export default function SignIn() {
  const [form, setForm] = useState({
		email: '',
		password: ''
	});


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // api part
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log('Signin Data:', form);
    try {
        const response = await loginUser(form);
        console.log('Login Success: ', response);
        localStorage.setItem('token', response.token);
        router.push('/');
    } catch (err) {
        console.error('Login Failed:', err);
        setError('Invalid username or password');
    }
  };
  // ---

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
        {error && (
          <p className="text-red-600 text-sm mb-4 text-center">{error}</p>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-2 mb-6 border border-gray-300 rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded"
        >
          Sign In
        </button>

        <p className="mt-4 text-center text-sm">
          New here?{' '}
          <Link href="/signup" className="text-blue-600 hover:underline">
            Register now
          </Link>
        </p>
      </form>
    </div>
  );
}
