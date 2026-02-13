'use client';

import { Player } from '@remotion/player';
import { ClipComposition } from '../remotion/ClipComposition';
import { likeClip, discardClip, updateInstructions } from '../app/actions';
import { ThumbsUp, ThumbsDown, Send } from 'lucide-react';
import { useState } from 'react';

// Clip interface matching Prisma result
interface Clip {
    id: string;
    videoId: string;
    startTime: number;
    endTime: number;
    instructions: string | null;
    video: {
        path: string;
    };
}

export function ClipCard({ clip }: { clip: Clip }) {
    const [editing, setEditing] = useState(false);
    const [instructions, setInstructions] = useState(clip.instructions || "");

    // Use API route to serve video file locally
    const videoUrl = `/api/video?path=${encodeURIComponent(clip.video.path)}`;

    const handleLike = () => likeClip(clip.id);
    const handleDiscard = () => discardClip(clip.id);

    const handleEdit = () => {
        updateInstructions(clip.id, instructions);
        setEditing(false);
    };

    return (
        <div className="flex flex-col items-center justify-center p-4 border border-gray-800 rounded-xl bg-gray-900 mb-8 max-w-sm mx-auto shadow-2xl shadow-purple-900/20">
            <div className="relative aspect-[9/16] w-full rounded-lg overflow-hidden border border-gray-700 bg-black">
                <Player
                    component={ClipComposition}
                    durationInFrames={Math.round((clip.endTime - clip.startTime) * 30)}
                    compositionWidth={1080}
                    compositionHeight={1920}
                    fps={30}
                    inputProps={{
                        videoSrc: videoUrl,
                        startTime: clip.startTime,
                        endTime: clip.endTime,
                        textOverlay: instructions || undefined,
                        skillType: 'typewriter', // Showcasing the skill
                    }}
                    controls
                    style={{
                        width: '100%',
                        height: '100%',
                    }}
                />
            </div>

            <div className="flex w-full justify-between items-center mt-4 px-2 gap-4">
                <button onClick={handleDiscard} className="p-3 bg-red-900/30 rounded-full hover:bg-red-800 hover:scale-110 transition active:scale-95 group">
                    <ThumbsDown size={24} className="text-red-400 group-hover:text-white" />
                </button>

                <div className="flex-1 relative">
                    {editing ? (
                        <div className="flex items-center gap-2 animate-fadeIn">
                            <input
                                value={instructions}
                                onChange={e => setInstructions(e.target.value)}
                                className="w-full bg-gray-800 text-xs p-2 rounded text-white border border-purple-500 focus:outline-none"
                                placeholder="Tell AI editor what to change..."
                                autoFocus
                                onKeyDown={e => e.key === 'Enter' && handleEdit()}
                            />
                            <button onClick={handleEdit} className="p-2 bg-purple-600 rounded-full hover:bg-purple-500">
                                <Send size={14} />
                            </button>
                        </div>
                    ) : (
                        <div
                            onClick={() => setEditing(true)}
                            className="bg-gray-800/50 p-2 rounded-lg cursor-pointer hover:bg-gray-800 transition border border-transparent hover:border-gray-700"
                        >
                            <p className="text-xs text-gray-300 text-center line-clamp-2">
                                {instructions || "Chat with AI Editor..."}
                            </p>
                        </div>
                    )}
                </div>

                <button onClick={handleLike} className="p-3 bg-green-900/30 rounded-full hover:bg-green-800 hover:scale-110 transition active:scale-95 group">
                    <ThumbsUp size={24} className="text-green-400 group-hover:text-white" />
                </button>
            </div>
        </div>
    );
}
