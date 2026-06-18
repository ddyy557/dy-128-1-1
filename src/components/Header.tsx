import { ChevronLeft, Camera } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-gray-100">
      <div className="flex items-center justify-between h-12 px-4">
        <button className="p-1 -ml-1 text-gray-600 hover:text-gray-900 transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold text-gray-800">朋友圈</h1>
        <button className="p-1 -mr-1 text-gray-600 hover:text-gray-900 transition-colors">
          <Camera className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
