import React, { useState } from 'react';
import './Post.css';

const Post = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);
  const [bookmarked, setBookmarked] = useState(false);

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
  };

  return (
    <article className="post">
      <div className="post-header">
        <div className="user-info">
          <img 
            src={post.profileImage} 
            alt={post.username} 
            className="profile-image"
          />
          <span className="username">{post.username}</span>
        </div>
        <div className="more-options">⋯</div>
      </div>
      
      <div className="post-image-container">
        <img 
          src={post.image} 
          alt="Post" 
          className="post-image"
        />
      </div>
      
      <div className="post-actions">
        <div className="action-buttons">
          <button 
            className={`action-btn ${liked ? 'liked' : ''}`}
            onClick={handleLike}
          >
            {liked ? '❤️' : '🤍'}
          </button>
          <button className="action-btn">💬</button>
          <button className="action-btn">📤</button>
        </div>
        <button 
          className={`action-btn bookmark ${bookmarked ? 'bookmarked' : ''}`}
          onClick={handleBookmark}
        >
          {bookmarked ? '🔖' : '📑'}
        </button>
      </div>
      
      <div className="post-content">
        <div className="likes-count">
          <strong>{likes.toLocaleString()}개</strong>
        </div>
        <div className="caption">
          <span className="username">{post.username}</span>
          <span className="caption-text">{post.caption}</span>
        </div>
        <div className="comments">
          <button className="view-comments">
            댓글 {post.comments}개 모두 보기
          </button>
        </div>
        <div className="post-time">{post.timeAgo}</div>
      </div>
      
      <div className="add-comment">
        <input 
          type="text" 
          placeholder="댓글 달기..." 
          className="comment-input"
        />
        <button className="post-comment">게시</button>
      </div>
    </article>
  );
};

export default Post;
