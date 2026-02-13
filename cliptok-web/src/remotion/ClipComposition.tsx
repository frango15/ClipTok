import React from 'react';
import { AbsoluteFill, Video, useVideoConfig } from 'remotion';
import { Typewriter } from './skills/Typewriter';
import { WordHighlight } from './skills/WordHighlight';
import { BarChart } from './skills/BarChart';

export type SkillType = 'typewriter' | 'wordHighlight' | 'barChart' | 'none';

export interface ClipCompositionProps {
    videoSrc: string;
    startTime: number; // in seconds
    endTime: number; // in seconds
    textOverlay?: string;
    skillType?: SkillType;
}

export const ClipComposition: React.FC<ClipCompositionProps> = ({
    videoSrc,
    startTime = 0,
    endTime = 10,
    textOverlay = '',
    skillType = 'none'
}) => {
    const { fps } = useVideoConfig();

    // Calculate frames for trimming
    const startFrame = Math.round(startTime * fps);
    const endFrame = Math.round(endTime * fps);

    return (
        <AbsoluteFill style={{ backgroundColor: 'black' }}>
            {videoSrc ? (
                <Video
                    src={videoSrc}
                    startFrom={startFrame}
                    endAt={endFrame}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover' // TikTok style full screen
                    }}
                // Ensure the video loops if shorter than composition? 
                // Usually we want the composition to match the clip length.
                />
            ) : (
                <div className="flex items-center justify-center w-full h-full text-white text-2xl">
                    No Video Source
                </div>
            )}

            {skillType === 'typewriter' && textOverlay && (
                <AbsoluteFill style={{ zIndex: 10 }}>
                    <Typewriter text={textOverlay} />
                </AbsoluteFill>
            )}

            {skillType === 'wordHighlight' && textOverlay && (
                <AbsoluteFill style={{ zIndex: 10 }}>
                    <WordHighlight text={textOverlay} />
                </AbsoluteFill>
            )}

            {skillType === 'barChart' && (
                <AbsoluteFill style={{ zIndex: 10, alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '80%', height: '50%' }}>
                        <BarChart />
                    </div>
                </AbsoluteFill>
            )}
        </AbsoluteFill>
    );
};
