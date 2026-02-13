import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import ollama from '@/lib/ollama';
import ffmpeg from 'fluent-ffmpeg';
import fs from 'fs';
import path from 'path';
import { promisify } from 'util';

const mkdir = promisify(fs.mkdir);

export async function POST(req: Request) {
    try {
        const { filePath } = await req.json();

        if (!fs.existsSync(filePath)) {
            return NextResponse.json({ error: 'File not found' }, { status: 404 });
        }

        // 1. Get metadata
        const metadata = await new Promise<ffmpeg.FfprobeData>((resolve, reject) => {
            ffmpeg.ffprobe(filePath, (err, data) => {
                if (err) reject(err);
                else resolve(data);
            });
        });

        const duration = metadata.format.duration || 0;

        // Create Video record first to get ID
        const video = await prisma.video.create({
            data: {
                path: filePath,
                duration: duration,
            }
        });

        // 2. Extract frames
        const framesDir = path.join(process.cwd(), 'public', 'frames', video.id);
        if (!fs.existsSync(framesDir)) {
            await mkdir(framesDir, { recursive: true });
        }

        // Take 3 frames (start, middle, near end)
        const timestamps = [
            Math.min(5, duration / 2),
            Math.min(duration / 2, 30),
            Math.min(duration - 5, 60)
        ].filter(t => t > 0).map(t => Math.floor(t));

        // Ensure extracted frames naming follows fluent-ffmpeg pattern
        // screenshot method will save them.

        await new Promise((resolve, reject) => {
            ffmpeg(filePath)
                .on('end', resolve)
                .on('error', reject)
                .screenshots({
                    count: timestamps.length,
                    timestamps: timestamps.map(t => `${t}`),
                    filename: 'frame-%i.jpg',
                    folder: framesDir,
                    size: '320x?'
                });
        });

        const frameFiles = fs.readdirSync(framesDir).filter(f => f.endsWith('.jpg'));

        // 3. Analyze with Ollama
        let analysis = "Analysis unavailable";
        try {
            const images = frameFiles.map(f => fs.readFileSync(path.join(framesDir, f)));

            const response = await ollama.generate({
                model: 'llava',
                prompt: 'Describe these frames and suggest a mood and keywords for a short video edit.',
                images: images // generic Message 'images' prop
            });
            analysis = response.response;
        } catch (e: any) {
            console.error("Ollama error:", e);
            analysis = `Ollama analysis failed: ${e.message}. Ensure 'llava' model is pulled.`;
        }

        // Update Video with analysis and frames
        await prisma.video.update({
            where: { id: video.id },
            data: {
                analysis: analysis,
                frames: JSON.stringify(frameFiles.map(f => `/frames/${video.id}/${f}`))
            }
        });

        // 4. Create initial Clip
        const clip = await prisma.clip.create({
            data: {
                videoId: video.id,
                startTime: 0,
                endTime: Math.min(30, duration),
                status: 'PENDING',
                instructions: analysis
            }
        });

        return NextResponse.json({ video, clip });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
