"use client";
import { useState } from "react";

export default function AllTweets() {
  const initialTweets = [
    {
      username: "Riddhi",
      content: "Small steps every day lead to big changes.",
      likes: 5
    },
    {
      username: "Manas",
      content: "Code. Debug. Learn. Repeat.",
      likes: 7
    },
    {
      username: "Madhura",
      content: "Art speaks where words are unable to explain.",
      likes: 6
    },
  ];
	const [tweets, setTweets] = useState(initialTweets);
	const handleLikes = (index) => {
		setTweets((prev) =>
			prev.map((t, i) =>
				i === index ? {...t, likes: t.likes + 1} : t
			)
		);
	};

	return(
		<div className="flex flex-col w-max gap-4">
			{tweets.map((tweet, idx) => (
				<div key={idx} className="bg-fuchsia-100 border-2 border-b-fuchsia-900 rounded-xl p-1">
					<div className="flex justify-between bg-fuchsia-300 rounded-md p-2">
						<strong>{tweet.username}</strong>
						<div className="flex w-10 justify-around items-center">
							<p className="cursor-pointer"
								onClick={() => handleLikes(idx)}
							>
								❤️
							</p>
							<small>{tweet.likes}</small>
						</div>
					</div>
					<p className="py-3">{tweet.content}</p>
					
				</div>
			))}
		</div>
	);
}