import { Header } from '@/components/Header';
import { MomentCard } from '@/components/MomentCard';
import { useMomentStore } from '@/store/useMomentStore';

export default function Home() {
  const { moments, toggleLike, addComment } = useMomentStore();

  const sortedMoments = [...moments].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-xl mx-auto px-4 py-4 space-y-4">
        {sortedMoments.map((moment, index) => (
          <div
            key={moment.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'both' }}
          >
            <MomentCard
              moment={moment}
              onToggleLike={toggleLike}
              onAddComment={addComment}
            />
          </div>
        ))}
      </main>

      <div className="h-8" />
    </div>
  );
}
