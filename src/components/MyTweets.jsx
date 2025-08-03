"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { getYourPosts, likePost, updatePost, deletePost } from "@/apis/post";

export default function MyTweets() {
	const [posts, setPosts] = useState([]);
	const [editId, setEditId] = useState(null);
	const [editContent, setEditContent] = useState("");

	useEffect(() => {
		const loadPosts = async () => {
			try {
				const data = await getYourPosts();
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

	const handleDelete = async (id) => {
		try {
			await deletePost(id);
			setPosts((prev) => prev.filter((post) => post._id !== id));
		} catch (err) {
			console.error("Failed to delete tweet: ", err);
		}
	}

	const startEditing = (id, currentContent) => {
		setEditId(id);
		setEditContent(currentContent);
	}

	const handleEditSave = async () => {
		try {
			const updatedPost = await updatePost(editId, editContent);
			setPosts((prev) => 
				prev.map((post) => post._id === editId ? updatedPost : post)
			);
			setEditId(null);
			setEditContent("");
		} catch (err) {
			console.error("Failed to update tweet: ", err);
		}
	}

	const handleEditCancel = () => {
		setEditId(null);
		setEditContent("");
	}


	return(
		<div className="mt-10 flex flex-col md:min-w-1/2 min-w-2/3 gap-4 lg:max-w-1/2 md:max-w-2/3 md:px-0 px-4">
			{posts.map((post) => (
				<div key={post._id} className="bg-fuchsia-100 border-2 border-b-fuchsia-900 rounded-xl p-1">
					<div className="flex justify-between bg-fuchsia-300 rounded-md p-2">
						<strong>{post.user?.username || "Unknown"}</strong>
						<div className="flex w-50 justify-between ">
							<div className="flex w-10 justify-around items-center ">
								<p className="cursor-pointer" onClick={() => handleLikes(post._id)}>❤️</p>
								<small>{post.likes.length}</small>
							</div>
							<button onClick={() => startEditing(post._id, post.content)} className="text-md">Edit</button>
							<button onClick={() => handleDelete(post._id)}>Delete</button>
						</div>
					</div>

					{editId === post._id ? (
						<div className="m-4">
							<textarea 
								value={editContent}
								onChange={(e) => setEditContent(e.target.value)}
								placeholder="What's on your mind"
								className="resize-none h-32 w-full rounded-md p-3 border outline-0 focus:ring"
							></textarea>
							<div className="flex justify-between m-4">
								<button onClick={handleEditSave} className="bg-emerald-300 px-4 py-1 rounded-md hover:bg-emerald-600">Save</button>
								<button onClick={handleEditCancel} className="bg-red-400 px-4 py-1 rounded-md hover:bg-red-600">Cancel</button>
							</div>
						</div>
					) : (
						<p className="py-3">{post.content}</p>
					)}
					
					
				</div>
			))}
		</div>
	);
}