import React from 'react';
import { Composition } from 'remotion';
import { ClipComposition, ClipCompositionProps } from './ClipComposition';

export const RemotionRoot: React.FC = () => {
    return (
        <>
            <Composition
                id="Clip"
                component={ClipComposition}
                durationInFrames={30 * 10} // default 10s
                fps={30}
                width={1080}
                height={1920}
                defaultProps={{
                    videoSrc: '',
                    startTime: 0,
                    endTime: 10,
                    textOverlay: 'Hello ClipTok',
                    skillType: 'typewriter' as const,
                }}
            />
        </>
    );
};
