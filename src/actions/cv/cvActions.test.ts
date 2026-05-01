import { describe, it, expect, vi, beforeEach } from 'vitest';

// vi.hoisted runs before the vi.mock() factory is hoisted, so the refs are valid
const { mockPut, mockList } = vi.hoisted(() => ({
    mockPut:  vi.fn(),
    mockList: vi.fn(),
}));
vi.mock('@vercel/blob', () => ({ put: mockPut, list: mockList }));

import { uploadCV, getCurrentCV } from './cvActions';

// ── helpers ──────────────────────────────────────────────────────────────────

function makePdfFile(sizeBytes = 1024): File {
    return new File([new Uint8Array(sizeBytes)], 'resume.pdf', { type: 'application/pdf' });
}

function makeFormData(file?: File): FormData {
    const fd = new FormData();
    if (file) fd.set('cv', file);
    return fd;
}

function makeBlobEntry(overrides: Partial<{ url: string; uploadedAt: Date; size: number }> = {}) {
    return {
        url:        overrides.url        ?? 'https://blob.example.com/cv/resume.pdf',
        uploadedAt: overrides.uploadedAt ?? new Date('2024-06-01T12:00:00Z'),
        size:       overrides.size       ?? 98_304,
    };
}

// ── uploadCV ─────────────────────────────────────────────────────────────────

describe('uploadCV', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mockPut.mockResolvedValue({ url: 'https://blob.example.com/cv/resume.pdf' });
    });

    it('uploads a valid PDF and returns its blob URL', async () => {
        const result = await uploadCV(makeFormData(makePdfFile()));
        expect(result).toEqual({ url: 'https://blob.example.com/cv/resume.pdf' });
    });

    it('calls put() with the fixed CV path and allowOverwrite: true', async () => {
        const file = makePdfFile();
        await uploadCV(makeFormData(file));
        expect(mockPut).toHaveBeenCalledOnce();
        expect(mockPut).toHaveBeenCalledWith('cv/resume.pdf', file, {
            access: 'private',
            addRandomSuffix: false,
            allowOverwrite: true,
        });
    });

    it('overwrites an existing CV without error', async () => {
        await uploadCV(makeFormData(makePdfFile()));
        await uploadCV(makeFormData(makePdfFile(2048)));
        expect(mockPut).toHaveBeenCalledTimes(2);
    });

    // ── validation ────────────────────────────────────────────────────────────

    it('returns error when no file field is present', async () => {
        const result = await uploadCV(makeFormData());
        expect(result).toEqual({ error: 'No file provided' });
        expect(mockPut).not.toHaveBeenCalled();
    });

    it('returns error when file is empty (0 bytes)', async () => {
        const empty = new File([], 'empty.pdf', { type: 'application/pdf' });
        const result = await uploadCV(makeFormData(empty));
        expect(result).toEqual({ error: 'No file provided' });
        expect(mockPut).not.toHaveBeenCalled();
    });

    it('returns error when file is not a PDF', async () => {
        const docx = new File([new Uint8Array(512)], 'resume.docx', {
            type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        });
        const result = await uploadCV(makeFormData(docx));
        expect(result).toEqual({ error: 'Only PDF files are allowed' });
        expect(mockPut).not.toHaveBeenCalled();
    });

    it('returns error when file exceeds 10 MB', async () => {
        const big = new File([new Uint8Array(11 * 1024 * 1024)], 'huge.pdf', { type: 'application/pdf' });
        const result = await uploadCV(makeFormData(big));
        expect(result).toEqual({ error: 'File must be under 10 MB' });
        expect(mockPut).not.toHaveBeenCalled();
    });

    it('accepts a file of exactly 10 MB', async () => {
        const exactly10MB = new File([new Uint8Array(10 * 1024 * 1024)], 'max.pdf', { type: 'application/pdf' });
        const result = await uploadCV(makeFormData(exactly10MB));
        expect(result).toEqual({ url: 'https://blob.example.com/cv/resume.pdf' });
    });
});

// ── getCurrentCV ──────────────────────────────────────────────────────────────

describe('getCurrentCV', () => {
    beforeEach(() => vi.clearAllMocks());

    it('returns URL, uploadedAt, and size when a CV exists', async () => {
        const entry = makeBlobEntry();
        mockList.mockResolvedValue({ blobs: [entry], hasMore: false });

        const result = await getCurrentCV();
        expect(result).toEqual({
            url:        entry.url,
            uploadedAt: entry.uploadedAt,
            size:       entry.size,
        });
    });

    it('queries list() with the correct prefix', async () => {
        mockList.mockResolvedValue({ blobs: [], hasMore: false });
        await getCurrentCV();
        expect(mockList).toHaveBeenCalledWith({ prefix: 'cv/resume' });
    });

    it('returns null when no CV has been uploaded', async () => {
        mockList.mockResolvedValue({ blobs: [], hasMore: false });
        const result = await getCurrentCV();
        expect(result).toBeNull();
    });

    it('returns only the first blob when multiple entries exist', async () => {
        const first  = makeBlobEntry({ url: 'https://blob.example.com/cv/resume.pdf',   size: 1000 });
        const second = makeBlobEntry({ url: 'https://blob.example.com/cv/resume-old.pdf', size: 2000 });
        mockList.mockResolvedValue({ blobs: [first, second], hasMore: false });

        const result = await getCurrentCV();
        expect(result?.url).toBe(first.url);
        expect(result?.size).toBe(first.size);
    });
});
