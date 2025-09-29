import React from 'react';
import Post from './Post';
import './Feed.css';

const Feed = () => {
  // 샘플 데이터 생성
  const posts = [
    {
      id: 1,
      username: 'john_doe',
      profileImage: '/images/man.png',
      image: '/images/img01.png',
      caption: '오늘의 아름다운 일상 ✨ #일상 #좋은하루',
      likes: 1247,
      comments: 89,
      timeAgo: '2시간 전'
    },
    {
      id: 2,
      username: 'jane_smith',
      profileImage: '/images/woman.png',
      image: '/images/img02.jpg',
      caption: '맛있는 브런치와 함께하는 주말 ☕️ #브런치 #주말',
      likes: 892,
      comments: 45,
      timeAgo: '4시간 전'
    },
    {
      id: 3,
      username: 'travel_lover',
      profileImage: '/images/man.png',
      image: '/images/img03.jpg',
      caption: '새로운 여행지에서의 추억 🌍 #여행 #추억',
      likes: 2156,
      comments: 156,
      timeAgo: '6시간 전'
    },
    {
      id: 4,
      username: 'foodie_girl',
      profileImage: '/images/woman.png',
      image: '/images/img04.png',
      caption: '홈메이드 케이크 만들기 🍰 #베이킹 #홈메이드',
      likes: 743,
      comments: 67,
      timeAgo: '8시간 전'
    },
    {
      id: 5,
      username: 'nature_photographer',
      profileImage: '/images/man.png',
      image: '/images/img05.jpg',
      caption: '일출을 맞으며... 🌅 #일출 #자연 #사진',
      likes: 3421,
      comments: 234,
      timeAgo: '12시간 전'
    },
    {
      id: 6,
      username: 'fitness_enthusiast',
      profileImage: '/images/woman.png',
      image: '/images/img06.jpg',
      caption: '오늘의 운동 완료! 💪 #운동 #건강 #피트니스',
      likes: 1567,
      comments: 98,
      timeAgo: '1일 전'
    },
    {
      id: 7,
      username: 'art_lover',
      profileImage: '/images/man.png',
      image: '/images/img07.jpg',
      caption: '미술관에서 발견한 아름다운 작품 🎨 #미술 #예술',
      likes: 987,
      comments: 76,
      timeAgo: '1일 전'
    },
    {
      id: 8,
      username: 'coffee_addict',
      profileImage: '/images/woman.png',
      image: '/images/img08.jpg',
      caption: '완벽한 라떼아트 ☕️ #커피 #라떼아트 #카페',
      likes: 1234,
      comments: 89,
      timeAgo: '2일 전'
    },
    {
      id: 9,
      username: 'book_worm',
      profileImage: '/images/man.png',
      image: '/images/img09.jpg',
      caption: '새로운 책과 함께하는 조용한 오후 📚 #독서 #책',
      likes: 678,
      comments: 45,
      timeAgo: '2일 전'
    },
    {
      id: 10,
      username: 'pet_lover',
      profileImage: '/images/woman.png',
      image: '/images/img10.jpg',
      caption: '우리 강아지의 귀여운 모습 🐕 #강아지 #반려동물',
      likes: 2890,
      comments: 187,
      timeAgo: '3일 전'
    }
  ];

  return (
    <div className="feed">
      <div className="stories">
        <div className="story">
          <div className="story-avatar your-story">
            <div className="add-story">+</div>
          </div>
          <span className="story-username">내 스토리</span>
        </div>
        {posts.slice(0, 5).map((post, index) => (
          <div key={`story-${index}`} className="story">
            <div className="story-avatar">
              <img src={post.profileImage} alt={post.username} />
            </div>
            <span className="story-username">{post.username}</span>
          </div>
        ))}
      </div>
      
      <div className="posts">
        {posts.map(post => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Feed;
