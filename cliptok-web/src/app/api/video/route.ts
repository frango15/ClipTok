import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import { ReadableOptions } from 'stream';

export async function GET(req: NextRequest) {
    const videoPath = req.nextUrl.searchParams.get('path');

    if (!videoPath || !fs.existsSync(videoPath)) {
        return new NextResponse('File not found', { status: 404 });
    }

    const stat = fs.statSync(videoPath);
    const fileSize = stat.size;
    const range = req.headers.get('range');

    if (range) {
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
        const chunksize = (end - start) + 1;

        // Create read stream
        const fileStream = fs.createReadStream(videoPath, { start, end });

        // Proper headers for partial content
        const headers = new Headers();
        headers.set('Content-Range', `bytes ${start}-${end}/${fileSize}`);
        headers.set('Accept-Ranges', 'bytes');
        headers.set('Content-Length', chunksize.toString());
        headers.set('Content-Type', 'video/mp4');

        // Return response with stream
        // @ts-ignore: Next.js supports Node streams in response body in Node runtime
        return new NextResponse(fileStream, { status: 206, headers });
    } else {
        const headers = new Headers();
        headers.set('Content-Length', fileSize.toString());
        headers.set('Content-Type', 'video/mp4');

        const fileStream = fs.createReadStream(videoPath);
        // @ts-ignore
        return new NextResponse(fileStream, { status: 200, headers });
    }
}
