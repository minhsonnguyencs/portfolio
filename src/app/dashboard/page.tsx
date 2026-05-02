'use client';

import React, {useCallback, useEffect, useRef, useState, useTransition} from 'react';
import Image from 'next/image';
import {AlertCircle, CheckCircle, Code2, Download, FileText, FolderOpen, Loader2, LogOut, Upload} from 'lucide-react';
import {dashboardLogout} from '@/actions/auth/dashboardAuth';
import {getCurrentCV, uploadCV} from '@/actions/cv/cvActions';
import Link from "next/link";

type CVInfo = { url: string; uploadedAt: Date; size: number } | null;

function formatBytes(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function Dashboard() {
    const [cv, setCV] = useState<CVInfo>(null);
    const [loadingCV, setLoadingCV] = useState(true);
    const [dragOver, setDragOver] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
    const [uploading, startUpload] = useTransition();
    const [loggingOut, startLogout] = useTransition();
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        getCurrentCV().then(setCV).finally(() => setLoadingCV(false));
    }, []);

    const handleFile = useCallback((file: File) => {
        if (file.type !== 'application/pdf') {
            setStatus({type: 'error', message: 'Only PDF files are allowed.'});
            return;
        }
        setSelectedFile(file);
        setStatus(null);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(false);
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
    }, [handleFile]);

    const handleUpload = () => {
        if (!selectedFile) return;
        const fd = new FormData();
        fd.append('cv', selectedFile);

        startUpload(async () => {
            const result = await uploadCV(fd);
            if ('error' in result && result.error) {
                setStatus({type: 'error', message: result.error});
            } else {
                setStatus({type: 'success', message: 'CV uploaded successfully!'});
                setSelectedFile(null);
                const updated = await getCurrentCV();
                setCV(updated);
            }
        });
    };

    const handleLogout = () => {
        startLogout(async () => { await dashboardLogout(); });
    };

    return (
        <div className="min-h-screen bg-neutral-100 dark:bg-neutral-950 px-4 py-12">
            <div className="max-w-2xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href={"/"}>
                            <Image src="/images/icon.png" alt="logo" width={40} height={40} className="rounded-xl"/>
                        </Link>
                        <div>
                            <h1 className="text-lg font-bold text-black dark:text-white">Dashboard</h1>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">CV Management</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 border border-neutral-200 dark:border-neutral-700 hover:border-red-300 dark:hover:border-red-700 px-3 py-1.5 rounded-lg transition-all duration-150 disabled:opacity-50"
                    >
                        <LogOut className="w-3.5 h-3.5"/>
                        {loggingOut ? 'Signing out…' : 'Sign out'}
                    </button>
                </div>

                {/* Current CV */}
                <div className="p-6 bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-neutral-100 dark:border-neutral-800">
                    <h2 className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-widest mb-4">
                        Current CV
                    </h2>

                    {loadingCV ? (
                        <div className="flex items-center gap-2 text-neutral-400 text-sm">
                            <Loader2 className="w-4 h-4 animate-spin"/> Loading…
                        </div>
                    ) : cv ? (
                        <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/40 flex items-center justify-center flex-shrink-0">
                                    <FileText className="w-5 h-5 text-red-500"/>
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-black dark:text-white truncate">resume.pdf</p>
                                    <p className="text-xs text-neutral-400 mt-0.5">
                                        {formatBytes(cv.size)} · Uploaded {new Date(cv.uploadedAt).toLocaleDateString('en-GB', {
                                        day: 'numeric',
                                        month: 'short',
                                        year: 'numeric'
                                    })}
                                    </p>
                                </div>
                            </div>
                            <a
                                href="/api/cv/download"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-blue)] hover:text-blue-700 border border-[var(--brand-blue)]/40 hover:border-[var(--brand-blue)] px-3 py-1.5 rounded-lg transition-all duration-150 flex-shrink-0"
                            >
                                <Download className="w-3.5 h-3.5"/> Preview
                            </a>
                        </div>
                    ) : (
                        <p className="text-sm text-neutral-400">No CV uploaded yet.</p>
                    )}
                </div>

                {/* Upload */}
                <div className="p-6 bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-neutral-100 dark:border-neutral-800">
                    <h2 className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-widest mb-4">
                        {cv ? 'Replace CV' : 'Upload CV'}
                    </h2>

                    {/* Drop zone */}
                    <div
                        onDrop={handleDrop}
                        onDragOver={(e) => {
                            e.preventDefault();
                            setDragOver(true);
                        }}
                        onDragLeave={() => setDragOver(false)}
                        onClick={() => fileInputRef.current?.click()}
                        className={`relative flex flex-col items-center justify-center gap-3 py-12 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-200 ${
                            dragOver
                                ? 'border-[var(--brand-blue)] bg-blue-50 dark:bg-blue-950/20'
                                : selectedFile
                                    ? 'border-green-400 bg-green-50 dark:bg-green-950/20'
                                    : 'border-neutral-200 dark:border-neutral-700 hover:border-[var(--brand-blue)] hover:bg-neutral-50 dark:hover:bg-neutral-800'
                        }`}
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf,application/pdf"
                            className="hidden"
                            onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) handleFile(f);
                            }}
                        />

                        {selectedFile ? (
                            <>
                                <FileText className="w-8 h-8 text-green-500"/>
                                <div className="text-center">
                                    <p className="text-sm font-semibold text-black dark:text-white">{selectedFile.name}</p>
                                    <p className="text-xs text-neutral-400 mt-0.5">{formatBytes(selectedFile.size)}</p>
                                </div>
                                <p className="text-xs text-neutral-400">Click to change file</p>
                            </>
                        ) : (
                            <>
                                <Upload className="w-8 h-8 text-neutral-400"/>
                                <div className="text-center">
                                    <p className="text-sm font-semibold text-black dark:text-white">Drop your PDF here</p>
                                    <p className="text-xs text-neutral-400 mt-0.5">or click to browse · max 10 MB</p>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Status message */}
                    {status && (
                        <div className={`flex items-center gap-2 mt-4 p-3 rounded-xl text-sm ${
                            status.type === 'success'
                                ? 'bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400'
                                : 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400'
                        }`}>
                            {status.type === 'success'
                                ? <CheckCircle className="w-4 h-4 flex-shrink-0"/>
                                : <AlertCircle className="w-4 h-4 flex-shrink-0"/>
                            }
                            {status.message}
                        </div>
                    )}

                    {/* Upload button */}
                    <button
                        onClick={handleUpload}
                        disabled={!selectedFile || uploading}
                        className="mt-4 w-full py-2.5 rounded-xl bg-[var(--brand-blue)] hover:bg-blue-700 text-white font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        {uploading ? (
                            <><Loader2 className="w-4 h-4 animate-spin"/> Uploading…</>
                        ) : (
                            <><Upload className="w-4 h-4"/> Upload CV</>
                        )}
                    </button>
                </div>

                <p className="text-center text-xs text-neutral-400">
                    Visitors download your CV via <code className="font-mono bg-neutral-200 dark:bg-neutral-800 px-1 py-0.5 rounded">/api/cv/download</code>
                </p>

                {/* Web Dev Projects Management */}
                <div className="p-6 bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-neutral-100 dark:border-neutral-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-widest mb-1">
                                Web Dev Projects
                            </h2>
                            <p className="text-xs text-neutral-400">
                                Create, edit, and delete project cards shown on the Web Development page.
                            </p>
                        </div>
                        <Link
                            href="/dashboard/projects"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-blue)] hover:text-blue-700 border border-[var(--brand-blue)]/40 hover:border-[var(--brand-blue)] px-3 py-1.5 rounded-lg transition-all duration-150 flex-shrink-0 ml-4"
                        >
                            <FolderOpen className="w-3.5 h-3.5" /> Edit Projects
                        </Link>
                    </div>
                </div>

                {/* Data Science Projects Management */}
                <div className="p-6 bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-neutral-100 dark:border-neutral-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-widest mb-1">
                                Data Science Projects
                            </h2>
                            <p className="text-xs text-neutral-400">
                                Create, edit, and delete project cards shown on the Data Science page.
                            </p>
                        </div>
                        <Link
                            href="/dashboard/data-science-projects"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-blue)] hover:text-blue-700 border border-[var(--brand-blue)]/40 hover:border-[var(--brand-blue)] px-3 py-1.5 rounded-lg transition-all duration-150 flex-shrink-0 ml-4"
                        >
                            <FolderOpen className="w-3.5 h-3.5" /> Edit Projects
                        </Link>
                    </div>
                </div>

                {/* Skills Management */}
                <div className="p-6 bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-neutral-100 dark:border-neutral-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-widest mb-1">
                                Skills
                            </h2>
                            <p className="text-xs text-neutral-400">
                                Edit technology badges shown on General Skills, Web Development, and Data Science pages.
                            </p>
                        </div>
                        <Link
                            href="/dashboard/skills"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-blue)] hover:text-blue-700 border border-[var(--brand-blue)]/40 hover:border-[var(--brand-blue)] px-3 py-1.5 rounded-lg transition-all duration-150 flex-shrink-0 ml-4"
                        >
                            <Code2 className="w-3.5 h-3.5" /> Edit Skills
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
