// import Navbar from '@/components/Navbar';
// import AllTweets from '@/components/AllTweets';

// export default function Home() {
//   return (
//     <div>
//       <Navbar />
//       <div className='pt-[100px] flex justify-center'>
//         <AllTweets />
//       </div>
//     </div>
//   );
// }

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
      // If no token, redirect to signin page
      router.push('/signin');
    } else {
      // Optionally, you can verify token validity here (decode or ping server)
      setIsLoggedIn(true);
    }
  }, [router]);

  if (!isLoggedIn) {
    // You can return null or a loading state until auth is checked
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
