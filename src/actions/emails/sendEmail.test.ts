import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock Resend before importing the module under test
const mockSend = vi.fn();
vi.mock('resend', () => ({
    Resend: vi.fn().mockImplementation(() => ({
        emails: { send: mockSend },
    })),
}));

import { sendEmail } from './sendEmail';

const INITIAL_STATE = { error: null, success: false };

function makeFormData(fields: Record<string, string> = {}): FormData {
    const fd = new FormData();
    fd.set('firstname', fields.firstname ?? 'John');
    fd.set('lastname',  fields.lastname  ?? 'Doe');
    fd.set('email',     fields.email     ?? 'john@example.com');
    fd.set('message',   fields.message   ?? 'Hello, I would like to get in touch.');
    return fd;
}

describe('sendEmail', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        process.env.RESEND_API_KEY    = 're_test_key';
        process.env.ADMIN_EMAIL       = 'admin@example.com';
        process.env.RESEND_FROM_EMAIL = 'noreply@example.com';
        mockSend.mockResolvedValue({ data: { id: 'msg_123' }, error: null });
    });

    // ── Happy path ────────────────────────────────────────────────────────────

    it('returns success: true when Resend accepts the email', async () => {
        const result = await sendEmail(INITIAL_STATE, makeFormData());
        expect(result.success).toBe(true);
        expect(result.error).toBeNull();
    });

    it('calls resend.emails.send with correct recipient and subject', async () => {
        await sendEmail(INITIAL_STATE, makeFormData({ firstname: 'Jane', lastname: 'Smith' }));
        expect(mockSend).toHaveBeenCalledOnce();
        const call = mockSend.mock.calls[0][0];
        expect(call.to).toBe('admin@example.com');
        expect(call.subject).toBe('New message from Jane Smith');
    });

    it("sets replyTo to the submitter's email so admin can reply directly", async () => {
        await sendEmail(INITIAL_STATE, makeFormData({ email: 'sender@example.com' }));
        const call = mockSend.mock.calls[0][0];
        expect(call.replyTo).toBe('sender@example.com');
    });

    it('includes RESEND_FROM_EMAIL in the from field', async () => {
        await sendEmail(INITIAL_STATE, makeFormData());
        const call = mockSend.mock.calls[0][0];
        expect(call.from).toContain('noreply@example.com');
    });

    it('sends an HTML email body (not react component)', async () => {
        await sendEmail(INITIAL_STATE, makeFormData({ message: 'Test message' }));
        const call = mockSend.mock.calls[0][0];
        expect(typeof call.html).toBe('string');
        expect(call.html).toContain('Test message');
        expect(call.react).toBeUndefined();
    });

    it('HTML body escapes < > & in the message to prevent injection', async () => {
        await sendEmail(INITIAL_STATE, makeFormData({ message: '<script>alert("xss")</script>' }));
        const call = mockSend.mock.calls[0][0];
        expect(call.html).not.toContain('<script>');
        expect(call.html).toContain('&lt;script&gt;');
    });

    // ── Validation ────────────────────────────────────────────────────────────

    it('returns error when all fields are empty', async () => {
        const fd = makeFormData({ firstname: '', lastname: '', email: '', message: '' });
        const result = await sendEmail(INITIAL_STATE, fd);
        expect(result.success).toBe(false);
        expect(result.error).toBe('All fields are required.');
        expect(mockSend).not.toHaveBeenCalled();
    });

    it('returns error when name is missing but email and message are present', async () => {
        const fd = makeFormData({ firstname: '', lastname: '' });
        const result = await sendEmail(INITIAL_STATE, fd);
        expect(result.success).toBe(false);
        expect(result.error).toBe('All fields are required.');
    });

    it('returns error when message is missing', async () => {
        const fd = makeFormData({ message: '' });
        const result = await sendEmail(INITIAL_STATE, fd);
        expect(result.success).toBe(false);
        expect(result.error).toBe('All fields are required.');
    });

    it('returns error when email is missing', async () => {
        const fd = makeFormData({ email: '' });
        const result = await sendEmail(INITIAL_STATE, fd);
        expect(result.success).toBe(false);
        expect(result.error).toBe('All fields are required.');
    });

    // ── Resend failure ────────────────────────────────────────────────────────

    it('returns error and success: false when Resend throws', async () => {
        mockSend.mockRejectedValueOnce(new Error('Resend API unavailable'));
        const result = await sendEmail(INITIAL_STATE, makeFormData());
        expect(result.success).toBe(false);
        expect(result.error).toBe('Failed to send email. Please try again.');
    });

    it('does not leak internal error details to the caller', async () => {
        mockSend.mockRejectedValueOnce(new Error('Internal token expired'));
        const result = await sendEmail(INITIAL_STATE, makeFormData());
        expect(result.error).not.toContain('token');
        expect(result.error).not.toContain('Internal');
    });
});
