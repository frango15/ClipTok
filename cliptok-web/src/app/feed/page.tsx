import { getPendingClips } from '../actions';
import { ClipCard } from '../../components/ClipCard';

export default async function FeedPage() {
    const clips = await getPendingClips();

    return (
        <div className="min-h-screen bg-black text-white p-4 pb-24">
            <header className="fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-md z-50 p-4 border-b border-gray-800">
                <h1 className="text-xl font-bold text-center bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
                    For You
                </h1>
            </header>

            <div className="mt-20 max-w-md mx-auto space-y-12">
                {clips.length === 0 ? (
                    <div className="text-center mt-32 space-y-4">
                        <div className="text-6xl animate-bounce">🎬</div>
                        <h2 className="text-xl font-semibold text-gray-300">No clips yet</h2>
                        <p className="text-gray-500">Go back and upload some videos!</p>
                        <a href="/" className="inline-block px-6 py-2 bg-purple-600 rounded-full hover:bg-purple-500 transition">
                            Create Clips
                        </a>
                    </div>
                ) : (
                    clips.map(clip => (
                        <ClipCard key={clip.id} clip={clip as any} />
                    ))
                )}
            </div>
        </div>
    );
}
