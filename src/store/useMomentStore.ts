import { create } from 'zustand';
import momentsData from '../data/moments.json';
import type { Moment, Comment } from '../types';

interface MomentState {
  moments: Moment[];
  toggleLike: (momentId: string) => void;
  addComment: (momentId: string, content: string) => void;
}

export const useMomentStore = create<MomentState>((set) => ({
  moments: momentsData as Moment[],

  toggleLike: (momentId: string) =>
    set((state) => ({
      moments: state.moments.map((moment) =>
        moment.id === momentId
          ? {
              ...moment,
              isLiked: !moment.isLiked,
              likes: moment.isLiked ? moment.likes - 1 : moment.likes + 1,
            }
          : moment
      ),
    })),

  addComment: (momentId: string, content: string) =>
    set((state) => ({
      moments: state.moments.map((moment) =>
        moment.id === momentId
          ? {
              ...moment,
              comments: [
                ...moment.comments,
                {
                  id: `c${Date.now()}`,
                  userId: 'me',
                  nickname: '我',
                  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=me',
                  content,
                  createdAt: new Date().toISOString(),
                } as Comment,
              ],
            }
          : moment
      ),
    })),
}));
