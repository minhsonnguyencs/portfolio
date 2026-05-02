import { describe, it, expect, vi, beforeEach } from "vitest";

// Hoist mocks so factories can reference them
const { mockPut, mockList, mockWriteFile, mockRevalidatePath, mockCookiesGet } = vi.hoisted(() => ({
    mockPut: vi.fn(),
    mockList: vi.fn(),
    mockWriteFile: vi.fn(),
    mockRevalidatePath: vi.fn(),
    mockCookiesGet: vi.fn(),
}));

vi.mock("@vercel/blob", () => ({ put: mockPut, list: mockList }));
vi.mock("fs/promises", () => ({ writeFile: mockWriteFile }));
vi.mock("next/cache", () => ({ revalidatePath: mockRevalidatePath }));
vi.mock("next/headers", () => ({
    cookies: vi.fn(() => Promise.resolve({ get: mockCookiesGet })),
}));

import {
    saveProjectsData,
    saveDataScienceProjectsData,
    getProjectsForEditor,
    getDataScienceProjectsForEditor,
} from "./projectsActions";
import type { Project } from "@/types/projects";

// ── helpers ───────────────────────────────────────────────────────────────────

function makeProject(overrides: Partial<Project> = {}): Project {
    return {
        id: 1,
        title: "Test Project",
        description: "A test project.",
        tech: ["NextJS", "TypeScript"],
        github: "https://github.com/example/test",
        live: "#",
        ...overrides,
    };
}

function authorizeSession() {
    process.env.DASHBOARD_SESSION_TOKEN = "secret";
    mockCookiesGet.mockReturnValue({ value: "secret" });
}

function deauthorizeSession() {
    process.env.DASHBOARD_SESSION_TOKEN = "secret";
    mockCookiesGet.mockReturnValue(undefined); // no cookie
}

// ── saveProjectsData (web-dev) ────────────────────────────────────────────────

describe("saveProjectsData", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mockWriteFile.mockResolvedValue(undefined);
        mockPut.mockResolvedValue({ url: "https://blob.example.com/projects/projects.json" });
    });

    // ── auth ──────────────────────────────────────────────────────────────────

    it("returns Unauthorized when no session cookie is present", async () => {
        deauthorizeSession();
        const result = await saveProjectsData([makeProject()]);
        expect(result).toEqual({ error: "Unauthorized" });
        expect(mockWriteFile).not.toHaveBeenCalled();
        expect(mockPut).not.toHaveBeenCalled();
    });

    it("returns Unauthorized when session token does not match", async () => {
        process.env.DASHBOARD_SESSION_TOKEN = "secret";
        mockCookiesGet.mockReturnValue({ value: "wrong-token" });
        const result = await saveProjectsData([makeProject()]);
        expect(result).toEqual({ error: "Unauthorized" });
    });

    // ── create ────────────────────────────────────────────────────────────────

    it("saves a newly created project (dev mode — writes to local file)", async () => {
        authorizeSession();
        const newProject = makeProject({ id: 99, title: "Brand New Project" });
        const result = await saveProjectsData([newProject]);
        expect(result).toEqual({ success: true });
        expect(mockWriteFile).toHaveBeenCalledOnce();
        const [, written] = mockWriteFile.mock.calls[0] as [string, string, string];
        const parsed: Project[] = JSON.parse(written);
        expect(parsed).toHaveLength(1);
        expect(parsed[0].title).toBe("Brand New Project");
    });

    it("persists multiple created projects in order", async () => {
        authorizeSession();
        const projects = [
            makeProject({ id: 1, title: "Alpha" }),
            makeProject({ id: 2, title: "Beta" }),
            makeProject({ id: 3, title: "Gamma" }),
        ];
        await saveProjectsData(projects);
        const [, written] = mockWriteFile.mock.calls[0] as [string, string, string];
        const parsed: Project[] = JSON.parse(written);
        expect(parsed.map((p) => p.title)).toEqual(["Alpha", "Beta", "Gamma"]);
    });

    // ── edit ──────────────────────────────────────────────────────────────────

    it("saves an edited project (title change)", async () => {
        authorizeSession();
        const edited = makeProject({ id: 1, title: "Updated Title" });
        const result = await saveProjectsData([edited]);
        expect(result).toEqual({ success: true });
        const [, written] = mockWriteFile.mock.calls[0] as [string, string, string];
        const parsed: Project[] = JSON.parse(written);
        expect(parsed[0].title).toBe("Updated Title");
    });

    it("saves an edited project (tech stack change)", async () => {
        authorizeSession();
        const edited = makeProject({ tech: ["Python", "FastAPI", "PostgreSQL"] });
        await saveProjectsData([edited]);
        const [, written] = mockWriteFile.mock.calls[0] as [string, string, string];
        const parsed: Project[] = JSON.parse(written);
        expect(parsed[0].tech).toEqual(["Python", "FastAPI", "PostgreSQL"]);
    });

    it("saves an edited project (live URL added)", async () => {
        authorizeSession();
        const edited = makeProject({ live: "https://example.com/demo" });
        await saveProjectsData([edited]);
        const [, written] = mockWriteFile.mock.calls[0] as [string, string, string];
        const parsed: Project[] = JSON.parse(written);
        expect(parsed[0].live).toBe("https://example.com/demo");
    });

    // ── delete ────────────────────────────────────────────────────────────────

    it("removes a deleted project (empty array)", async () => {
        authorizeSession();
        const result = await saveProjectsData([]);
        expect(result).toEqual({ success: true });
        const [, written] = mockWriteFile.mock.calls[0] as [string, string, string];
        expect(JSON.parse(written)).toEqual([]);
    });

    it("removes one project from a multi-project list", async () => {
        authorizeSession();
        const remaining = [
            makeProject({ id: 1, title: "Keep" }),
            makeProject({ id: 3, title: "Also Keep" }),
        ];
        await saveProjectsData(remaining);
        const [, written] = mockWriteFile.mock.calls[0] as [string, string, string];
        const parsed: Project[] = JSON.parse(written);
        expect(parsed).toHaveLength(2);
        expect(parsed.map((p) => p.id)).toEqual([1, 3]);
    });

    // ── revalidation ──────────────────────────────────────────────────────────

    it("revalidates the web development path after save", async () => {
        authorizeSession();
        await saveProjectsData([makeProject()]);
        expect(mockRevalidatePath).toHaveBeenCalledWith("/services/web-development");
        expect(mockRevalidatePath).not.toHaveBeenCalledWith("/services/data-science");
    });

    // ── file errors ───────────────────────────────────────────────────────────

    it("returns error when writeFile throws", async () => {
        authorizeSession();
        mockWriteFile.mockRejectedValue(new Error("EACCES: permission denied"));
        const result = await saveProjectsData([makeProject()]);
        expect(result).toMatchObject({ error: expect.stringContaining("EACCES") });
    });
});

// ── saveDataScienceProjectsData ───────────────────────────────────────────────

describe("saveDataScienceProjectsData", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mockWriteFile.mockResolvedValue(undefined);
    });

    it("returns Unauthorized when session is missing", async () => {
        deauthorizeSession();
        const result = await saveDataScienceProjectsData([makeProject()]);
        expect(result).toEqual({ error: "Unauthorized" });
    });

    // ── create ────────────────────────────────────────────────────────────────

    it("creates a new data-science project", async () => {
        authorizeSession();
        const dsProject = makeProject({ id: 10, title: "Sentiment Analysis", tech: ["Python", "BERT"] });
        const result = await saveDataScienceProjectsData([dsProject]);
        expect(result).toEqual({ success: true });
        const [, written] = mockWriteFile.mock.calls[0] as [string, string, string];
        const parsed: Project[] = JSON.parse(written);
        expect(parsed[0].title).toBe("Sentiment Analysis");
        expect(parsed[0].tech).toContain("BERT");
    });

    // ── edit ──────────────────────────────────────────────────────────────────

    it("edits description of a data-science project", async () => {
        authorizeSession();
        const edited = makeProject({ description: "Updated NLP pipeline description." });
        await saveDataScienceProjectsData([edited]);
        const [, written] = mockWriteFile.mock.calls[0] as [string, string, string];
        const parsed: Project[] = JSON.parse(written);
        expect(parsed[0].description).toBe("Updated NLP pipeline description.");
    });

    // ── delete ────────────────────────────────────────────────────────────────

    it("deletes all data-science projects (empty save)", async () => {
        authorizeSession();
        const result = await saveDataScienceProjectsData([]);
        expect(result).toEqual({ success: true });
        const [, written] = mockWriteFile.mock.calls[0] as [string, string, string];
        expect(JSON.parse(written)).toEqual([]);
    });

    // ── isolation ─────────────────────────────────────────────────────────────

    it("writes to the data-science JSON file, not the web-dev file", async () => {
        authorizeSession();
        await saveDataScienceProjectsData([makeProject()]);
        const [filePath] = mockWriteFile.mock.calls[0] as [string, string, string];
        expect(filePath).toContain("data-science-projects.json");
        // must not be the bare web-dev projects.json (path ends with separator + "projects.json")
        expect(filePath).not.toMatch(/[/\\]projects\.json$/);
    });

    it("revalidates only the data-science path", async () => {
        authorizeSession();
        await saveDataScienceProjectsData([makeProject()]);
        expect(mockRevalidatePath).toHaveBeenCalledWith("/services/data-science");
        expect(mockRevalidatePath).not.toHaveBeenCalledWith("/services/web-development");
    });
});

// ── getProjectsForEditor / getDataScienceProjectsForEditor ────────────────────

describe("getProjectsForEditor", () => {
    it("returns an array of projects", async () => {
        const result = await getProjectsForEditor();
        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
    });

    it("each project has required fields", async () => {
        const result = await getProjectsForEditor();
        for (const p of result) {
            expect(typeof p.id).toBe("number");
            expect(typeof p.title).toBe("string");
            expect(typeof p.description).toBe("string");
            expect(Array.isArray(p.tech)).toBe(true);
            expect(typeof p.github).toBe("string");
            expect(typeof p.live).toBe("string");
        }
    });
});

describe("getDataScienceProjectsForEditor", () => {
    it("returns an array of data-science projects", async () => {
        const result = await getDataScienceProjectsForEditor();
        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
    });

    it("each project has required fields", async () => {
        const result = await getDataScienceProjectsForEditor();
        for (const p of result) {
            expect(typeof p.id).toBe("number");
            expect(typeof p.title).toBe("string");
            expect(Array.isArray(p.tech)).toBe(true);
        }
    });
});
