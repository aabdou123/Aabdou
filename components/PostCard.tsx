
import React from 'react';

interface PostCardProps {
  post: any;
  navigate: (page: any) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, navigate }) => {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-4 flex items-center justify-between">
        <div 
          className="flex items-center space-x-reverse space-x-3 cursor-pointer"
          onClick={() => navigate('PROFILE')}
        >
          <img src={post.author.avatar} className="w-12 h-12 rounded-full border border-gray-200" alt={post.author.name} />
          <div>
            <h5 className="font-bold text-gray-900 flex items-center">
              {post.author.name}
              {post.author.verified && <span className="mr-1 text-blue-500 text-xs">✔️</span>}
            </h5>
            <p className="text-xs text-gray-500">{post.author.profession} • {post.author.location}</p>
            <p className="text-[10px] text-gray-400">{post.timestamp}</p>
          </div>
        </div>
        <button className="text-gray-400 hover:bg-gray-100 p-1 rounded-full">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>
      </div>

      <div className="px-4 pb-3">
        <p className="text-sm text-gray-800 leading-relaxed">{post.content}</p>
      </div>

      {post.images && post.images.length > 0 && (
        <div className="w-full h-80 bg-gray-100 overflow-hidden">
          <img src={post.images[0]} className="w-full h-full object-cover" alt="Post work" />
        </div>
      )}

      <div className="px-4 py-2 border-t flex justify-between items-center text-xs text-gray-500">
        <div className="flex items-center">
          <span className="bg-green-100 text-green-600 rounded-full p-1 ml-1">👍</span>
          <span>{post.likes} إعجاب</span>
        </div>
        <div>{post.comments} تعليق</div>
      </div>

      <div className="flex border-t">
        <button className="flex-1 py-3 flex justify-center items-center text-gray-600 hover:bg-gray-50 font-semibold transition-colors">
          <span className="ml-2 text-xl">👍</span> أعجبني
        </button>
        <button className="flex-1 py-3 flex justify-center items-center text-gray-600 hover:bg-gray-50 font-semibold transition-colors">
          <span className="ml-2 text-xl">💬</span> تعليق
        </button>
        <button className="flex-1 py-3 flex justify-center items-center text-gray-600 hover:bg-gray-50 font-semibold transition-colors">
          <span className="ml-2 text-xl">↗️</span> مشاركة
        </button>
      </div>
    </div>
  );
};

export default PostCard;
