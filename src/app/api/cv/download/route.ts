import { list } from '@vercel/blob';
import { NextResponse } from 'next/server';

export async function GET() {
    const { blobs } = await list({ prefix: 'cv/resume' });
    const cv = blobs[0];

    if (!cv) {
        return new NextResponse('No CV has been uploaded yet.', { status: 404 });
    }

    // Private blob — proxy through server using the token so no credentials leak to the client.
    const upstream = await fetch(cv.url, {
        headers: { Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}` },
    });

    if (!upstream.ok) {
        return new NextResponse('Failed to fetch CV.', { status: 502 });
    }

    return new NextResponse(upstream.body, {
        headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'attachment; filename="resume.pdf"',
            'Cache-Control': 'no-store',
        },
    });
}
