"use client";
import { useEffect, useState } from "react";
// import { getAll, likeTweet } from "@/services/tweets.service";
import { getAllPosts, likePost } from '@/apis/post';

export default function AllTweets() {
  // const initialTweets = [
  //   {
  //     author: "Riddhi",
  //     content: "Small steps every day lead to big changes.",
  //     likes: 5
  //   },
  //   {
  //     author: "Manas",
  //     content: "Code. Debug. Learn. Repeat.",
  //     likes: 7
  //   },
  //   {
  //     author: "Madhura",
  //     content: "Art speaks where words are unable to explain.",
  //     likes: 6
  //   },
  // ];
	// const [tweets, setTweets] = useState(initialTweets);
	// const handleLikes = (index) => {
	// 	setTweets((prev) =>
	// 		prev.map((t, i) =>
	// 			i === index ? {...t, likes: t.likes + 1} : t
	// 		)
	// 	);
	// };

	const [posts, setPosts] = useState([]);
	useEffect(() => {
		const loadPosts = async () => {
			try {
				const data = await getAllPosts();
				setPosts(data);
			} catch (err) {
				console.error("Failed to load tweets: ", err);
			}
		};
		loadPosts();
	}, []);

	const handleLikes = async (id) => {
		try {
			const updatedPost = await likePost(id);
			setPosts((prev) => 
				prev.map((post) => 
					post._id === id ? updatedPost : post
				)
			);
		} catch (err) {
			console.error("Failed to like tweet: ", err);
		}
	};


	return(
		<div className="mt-10 flex flex-col md:min-w-1/2 min-w-2/3 gap-4 lg:max-w-1/2 md:max-w-2/3 md:px-0 px-4">
			{posts.map((post) => (
				<div key={post._id} className="bg-fuchsia-100 border-2 border-b-fuchsia-900 rounded-xl p-1">
					<div className="flex justify-between bg-fuchsia-300 rounded-md p-2">
						<strong>{post.user?.username || "Unknown"}</strong>
						<div className="flex w-10 justify-around items-center">
							<p className="cursor-pointer"
								onClick={() => handleLikes(post._id)}
							>
								❤️
							</p>
							<small>{post.likes.length}</small>
						</div>
					</div>
					<p className="py-3">{post.content}</p>
					
				</div>
			))}
		</div>
	);
}