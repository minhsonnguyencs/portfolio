import { describe, it, expect, vi, beforeEach } from 'vitest';

const { mockList } = vi.hoisted(() => ({ mockList: vi.fn() }));
vi.mock('@vercel/blob', () => ({ list: mockList }));

// next/server is required by the route; polyfill Response in Node if needed
import { GET } from './route';

// ── helpers ──────────────────────────────────────────────────────────────────

function makeBlobEntry(url = 'https://blob.example.com/cv/resume.pdf') {
    return { url, uploadedAt: new Date(), size: 65_536 };
}

function mockUpstream(ok: boolean, body: BodyInit | null = new ReadableStream()) {
    return vi.spyOn(global, 'fetch').mockResolvedValueOnce(
        new Response(body, { status: ok ? 200 : 500 })
    );
}

// ── GET /api/cv/download ──────────────────────────────────────────────────────

describe('GET /api/cv/download', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.restoreAllMocks();
        process.env.BLOB_READ_WRITE_TOKEN = 'test-blob-token';
    });

    // ── 200 – successful download ─────────────────────────────────────────────

    it('returns 200 with Content-Type application/pdf', async () => {
        mockList.mockResolvedValue({ blobs: [makeBlobEntry()], hasMore: false });
        mockUpstream(true);

        const res = await GET();
        expect(res.status).toBe(200);
        expect(res.headers.get('Content-Type')).toBe('application/pdf');
    });

    it('sets Content-Disposition to attachment so browser downloads the file', async () => {
        mockList.mockResolvedValue({ blobs: [makeBlobEntry()], hasMore: false });
        mockUpstream(true);

        const res = await GET();
        expect(res.headers.get('Content-Disposition')).toBe('attachment; filename="resume.pdf"');
    });

    it('sets Cache-Control: no-store to prevent stale cached CVs', async () => {
        mockList.mockResolvedValue({ blobs: [makeBlobEntry()], hasMore: false });
        mockUpstream(true);

        const res = await GET();
        expect(res.headers.get('Cache-Control')).toBe('no-store');
    });

    it('fetches the private blob with the Authorization header', async () => {
        const blobUrl = 'https://blob.example.com/cv/resume.pdf';
        mockList.mockResolvedValue({ blobs: [makeBlobEntry(blobUrl)], hasMore: false });
        const spy = mockUpstream(true);

        await GET();
        expect(spy).toHaveBeenCalledOnce();
        expect(spy).toHaveBeenCalledWith(blobUrl, {
            headers: { Authorization: 'Bearer test-blob-token' },
        });
    });

    it('queries the blob store with prefix cv/resume', async () => {
        mockList.mockResolvedValue({ blobs: [makeBlobEntry()], hasMore: false });
        mockUpstream(true);

        await GET();
        expect(mockList).toHaveBeenCalledWith({ prefix: 'cv/resume' });
    });

    // ── 404 – no CV uploaded ──────────────────────────────────────────────────

    it('returns 404 when no CV has been uploaded', async () => {
        mockList.mockResolvedValue({ blobs: [], hasMore: false });

        const res = await GET();
        expect(res.status).toBe(404);
        const body = await res.text();
        expect(body).toMatch(/no cv/i);
    });

    it('does not call fetch when no CV is in the store', async () => {
        mockList.mockResolvedValue({ blobs: [], hasMore: false });
        const spy = vi.spyOn(global, 'fetch');

        await GET();
        expect(spy).not.toHaveBeenCalled();
    });

    // ── 502 – upstream blob fetch fails ──────────────────────────────────────

    it('returns 502 when the blob storage returns a non-OK response', async () => {
        mockList.mockResolvedValue({ blobs: [makeBlobEntry()], hasMore: false });
        mockUpstream(false);

        const res = await GET();
        expect(res.status).toBe(502);
    });

    it('returns a descriptive message on 502', async () => {
        mockList.mockResolvedValue({ blobs: [makeBlobEntry()], hasMore: false });
        mockUpstream(false);

        const res = await GET();
        const body = await res.text();
        expect(body).toMatch(/failed to fetch/i);
    });

    // ── uses first blob when multiple exist ──────────────────────────────────

    it('uses the first blob URL when the store contains multiple entries', async () => {
        const first  = makeBlobEntry('https://blob.example.com/cv/resume.pdf');
        const second = makeBlobEntry('https://blob.example.com/cv/resume-old.pdf');
        mockList.mockResolvedValue({ blobs: [first, second], hasMore: false });
        const spy = mockUpstream(true);

        await GET();
        expect(spy).toHaveBeenCalledWith(first.url, expect.any(Object));
    });
});
