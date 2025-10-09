"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import AllTweets from '@/components/AllTweets';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      router.push('/signin');
    } else {
      setIsLoggedIn(true);
    }
  }, [router]);

  if (!isLoggedIn) {
    return <p className="text-center mt-20">Checking authentication...</p>;
  }

  return (
    <div>
      <Navbar />
      <div className="pt-[100px] flex justify-center">
        <AllTweets />
      </div>
    </div>
  );
}
