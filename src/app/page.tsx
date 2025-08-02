import Navbar from '@/components/Navbar';
import AllTweets from '@/components/AllTweets';

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className='pt-[100px] flex justify-center'>
        <AllTweets />
      </div>
    </div>
  );
}
