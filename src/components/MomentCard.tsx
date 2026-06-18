import { useState } from 'react';
import { Heart, MessageCircle, MoreHorizontal } from 'lucide-react';
import type { Moment } from '../types';
import { formatTime } from '../utils/time';
import { CommentSection } from './CommentSection';

interface MomentCardProps {
  moment: Moment;
  onToggleLike: (id: string) => void;
  onAddComment: (id: string, content: string) => void;
}

export function MomentCard({ moment, onToggleLike, onAddComment }: MomentCardProps) {
  const [showComments, setShowComments] = useState(false);

  const handleLikeClick = () => {
    onToggleLike(moment.id);
  };

  const handleCommentClick = () => {
    setShowComments(!showComments);
  };

  const handleAddComment = (content: string) => {
    onAddComment(moment.id, content);
  };

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <img
              src={moment.avatar}
              alt={moment.nickname}
              className="w-11 h-11 rounded-full bg-gray-100 ring-2 ring-white shadow-sm"
            />
            <div>
              <h3 className="font-semibold text-gray-800 text-sm">
                {moment.nickname}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                {formatTime(moment.createdAt)}
              </p>
            </div>
          </div>
          <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-3 text-gray-700 text-sm leading-relaxed">
          {moment.content}
        </p>
      </div>

      <div className="mx-4 mb-4">
        <div className="relative rounded-xl overflow-hidden bg-gray-50 aspect-[4/3]">
          <img
            src={moment.image}
            alt="动态配图"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="flex items-center justify-between py-2 border-t border-gray-50">
          <div className="flex items-center gap-6">
            <button
              onClick={handleLikeClick}
              className="flex items-center gap-1.5 group"
            >
              <Heart
                className={`w-5 h-5 transition-all duration-300 ${
                  moment.isLiked
                    ? 'fill-red-500 text-red-500 scale-110'
                    : 'text-gray-400 group-hover:text-red-400'
                }`}
              />
              <span
                className={`text-sm font-medium transition-colors ${
                  moment.isLiked ? 'text-red-500' : 'text-gray-500'
                }`}
              >
                {moment.likes}
              </span>
            </button>

            <button
              onClick={handleCommentClick}
              className={`flex items-center gap-1.5 group transition-colors ${
                showComments ? 'text-orange-500' : 'text-gray-500'
              }`}
            >
              <MessageCircle
                className={`w-5 h-5 transition-colors ${
                  showComments
                    ? 'text-orange-500'
                    : 'text-gray-400 group-hover:text-orange-400'
                }`}
              />
              <span className="text-sm font-medium">
                {moment.comments.length}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-1">
            {moment.likes > 0 && (
              <div className="flex -space-x-1.5">
                {moment.comments.slice(0, 2).map((comment, idx) => (
                  <img
                    key={idx}
                    src={comment.avatar}
                    alt=""
                    className="w-5 h-5 rounded-full ring-1.5 ring-white bg-gray-100"
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {showComments && (
          <div className="animate-fade-in">
            <CommentSection
              comments={moment.comments}
              onAddComment={handleAddComment}
            />
          </div>
        )}
      </div>
    </article>
  );
}
