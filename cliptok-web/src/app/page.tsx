'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [filePath, setFilePath] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleIngest = async () => {
    if (!filePath) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ingest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filePath }),
      });
      if (res.ok) {
        router.push('/feed');
      } else {
        alert('Failed to ingest video');
      }
    } catch (e) {
      console.error(e);
      alert('Error ingesting video');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
      <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
        ClipTok AI
      </h1>

      <div className="w-full max-w-md space-y-4">
        <label className="block text-sm font-medium text-gray-300">
          Video File Path (Local)
        </label>
        <input
          type="text"
          value={filePath}
          onChange={(e) => setFilePath(e.target.value)}
          placeholder="C:\Videos\example.mp4"
          className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none text-white"
        />

        <button
          onClick={handleIngest}
          disabled={loading || !filePath}
          className={`w-full py-3 rounded-lg font-semibold text-lg transition-all ${loading
              ? 'bg-gray-700 cursor-not-allowed'
              : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 shadow-lg shadow-purple-500/30'
            }`}
        >
          {loading ? 'Analyzing with AI...' : 'Create Shorts'}
        </button>

        <p className="text-xs text-center text-gray-500 mt-4">
          Powered by Ollama (LLaVa) & Remotion
        </p>
      </div>
    </div>
  );
}
