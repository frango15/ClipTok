import React from 'react';
import {
    AbsoluteFill,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';

/*
 * Highlight a word in a sentence with a spring-animated wipe effect.
 */

const COLOR_TEXT = '#ffffff';
const COLOR_HIGHLIGHT = '#ffeb3b'; // Yellow highlight
const FONT_SIZE = 72;
const FONT_WEIGHT = 700;
const HIGHLIGHT_START_FRAME = 30;
const HIGHLIGHT_WIPE_DURATION = 18;

const Highlight: React.FC<{
    word: string;
    color: string;
    delay: number;
    durationInFrames: number;
}> = ({ word, color, delay, durationInFrames }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const highlightProgress = spring({
        fps,
        frame,
        config: { damping: 200 },
        delay,
        durationInFrames,
    });
    const scaleX = Math.max(0, Math.min(1, highlightProgress));

    return (
        <span style={{ position: 'relative', display: 'inline-block' }}>
            <span
                style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: '50%',
                    height: '1.05em',
                    transform: `translateY(-50%) scaleX(${scaleX})`,
                    transformOrigin: 'left center',
                    backgroundColor: color,
                    borderRadius: '0.18em',
                    zIndex: 0,
                }}
            />
            <span style={{ position: 'relative', zIndex: 1, color: '#000' }}>{word}</span>
        </span>
    );
};

export const WordHighlight: React.FC<{ text: string }> = ({ text }) => {
    // Naively highlight the last word or a specific word? 
    // For MVP, let's highlight the longest word.
    const words = text.split(' ');
    const longestWord = words.reduce((a, b) => a.length > b.length ? a : b, '');

    const highlightIndex = text.indexOf(longestWord);
    const hasHighlight = highlightIndex >= 0;
    const preText = hasHighlight ? text.slice(0, highlightIndex) : text;
    const postText = hasHighlight
        ? text.slice(highlightIndex + longestWord.length)
        : '';

    return (
        <AbsoluteFill
            style={{
                backgroundColor: 'rgba(0,0,0,0.6)',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'sans-serif',
                padding: 40
            }}
        >
            <div
                style={{
                    color: COLOR_TEXT,
                    fontSize: FONT_SIZE,
                    fontWeight: FONT_WEIGHT,
                    textAlign: 'center',
                }}
            >
                {hasHighlight ? (
                    <>
                        <span>{preText}</span>
                        <Highlight
                            word={longestWord}
                            color={COLOR_HIGHLIGHT}
                            delay={HIGHLIGHT_START_FRAME}
                            durationInFrames={HIGHLIGHT_WIPE_DURATION}
                        />
                        <span>{postText}</span>
                    </>
                ) : (
                    <span>{text}</span>
                )}
            </div>
        </AbsoluteFill>
    );
};
