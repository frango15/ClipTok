
# ClipTok MVP

ClipTok is a Next.js application that uses AI to automate the creation of short-form content from long-form videos.

## Features

*   **Ingest Video**: Accepts a local file path (e.g., `C:\Videos\demo.mp4`).
*   **AI Analysis**: Uses Ollama (LLaVA model) to extract mood and keywords from video frames.
*   **Short Generation**: Creates a "clip" with start/end times and overlay instructions.
*   **Video Feed**: A TikTok-style vertical feed to view generated clips.
*   **Interaction**: Like, Dislike, and Chat with the AI editor to modify the clip (updates stored instructions).
*   **Remotion Player**: Renders the video with dynamic overlays (Typewriter effect driven by AI).

## Setup & Run

1.  **Prerequisites**:
    *   Node.js (v20+)
    *   Ollama running locally (`ollama serve`)
    *   LLaVA model pulled (`ollama pull llava`)

2.  **Start the App**:
    ```bash
    npm run dev
    ```

3.  **Usage**:
    *   Open `http://localhost:3000` in your browser.
    *   Enter the full absolute path to a local video file (e.g., `C:\Users\username\Videos\my_video.mp4`).
    *   Click **Create Shorts**.
    *   Wait for AI analysis (check terminal for logs if needed).
    *   You will be redirected to the **Feed** page.
    *   Scroll through clips, use the **Like/Dislike** buttons, or click the text overlay to **Chat/Edit**.

## Troubleshooting

*   **Ollama Connection**: Ensure Ollama is running on port `11434`.
*   **FFmpeg**: Ensure `ffmpeg` is installed and in your system PATH (the app uses `fluent-ffmpeg`).
*   **Video Path**: The app runs server-side locally, so it needs direct file system access to the video file path you provide.

## Tech Stack
*   Next.js (App Router)
*   Remotion (Video Rendering)
*   Prisma (SQLite Database)
*   Tailwind CSS (Styling)
*   Ollama (AI)
