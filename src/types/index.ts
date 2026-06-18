export interface Comment {
  id: string;
  userId: string;
  nickname: string;
  avatar: string;
  content: string;
  createdAt: string;
}

export interface Moment {
  id: string;
  userId: string;
  nickname: string;
  avatar: string;
  content: string;
  image: string;
  likes: number;
  isLiked: boolean;
  comments: Comment[];
  createdAt: string;
}
