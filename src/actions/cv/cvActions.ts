'use server';

import { put, list } from '@vercel/blob';

const CV_PATH = 'cv/resume.pdf';

export async function uploadCV(formData: FormData) {
    const file = formData.get('cv') as File;

    if (!file || file.size === 0) {
        return { error: 'No file provided' };
    }
    if (file.type !== 'application/pdf') {
        return { error: 'Only PDF files are allowed' };
    }
    if (file.size > 10 * 1024 * 1024) {
        return { error: 'File must be under 10 MB' };
    }

    const blob = await put(CV_PATH, file, {
        access: 'private',
        addRandomSuffix: false,
        allowOverwrite: true,
    });

    return { url: blob.url };
}

export async function getCurrentCV() {
    const { blobs } = await list({ prefix: 'cv/resume' });
    const cv = blobs[0] ?? null;
    return cv ? { url: cv.url, uploadedAt: cv.uploadedAt, size: cv.size } : null;
}
