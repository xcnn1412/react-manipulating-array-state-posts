import { useState, useCallback, memo } from "react";
import { postData } from "../raw-data/post-data";

const PostItem = memo(({ post, onLike, onDislike }) => (
  <div className="post-item">
    <div className="post-header">
      <h2>{post.title}</h2>
      <div className="post-social-media-stats">
        <span className="stats-topic">Likes: </span>
        <span className="post-likes">{post.likes}</span>
      </div>
    </div>
    <p className="post-content">{post.content}</p>
    <div className="post-actions">
      <button className="like-button" onClick={() => onLike(post.id)}>
        Like
      </button>
      <button className="dislike-button" onClick={() => onDislike(post.id)}>
        Dislike
      </button>
    </div>
  </div>
));

PostItem.displayName = 'PostItem';

function Posts() {
  const [posts, setPosts] = useState(postData);

  const handleLike = useCallback((postId) => {
    setPosts(prevPosts => 
      prevPosts.map((post) => 
        post.id === postId 
          ? { ...post, likes: post.likes + 1 }
          : post
      )
    );
  }, []);

  const handleDislike = useCallback((postId) => {
    setPosts(prevPosts => 
      prevPosts.map((post) => 
        post.id === postId && post.likes > 0
          ? { ...post, likes: post.likes - 1 }
          : post
      )
    );
  }, []);

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      <div className="post-list">
        {posts.map((post) => (
          <PostItem
            key={post.id}
            post={post}
            onLike={handleLike}
            onDislike={handleDislike}
          />
        ))}
      </div>
    </div>
  );
}

export default Posts;