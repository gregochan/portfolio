"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Terminal } from "lucide-react";

export default function AdminPage() {
    const [key, setKey] = useState("");
    const [rawContext, setRawContext] = useState("");
    const [mediaUrl, setMediaUrl] = useState("");
    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleRewrite(e: React.FormEvent) {
        e.preventDefault();
        if (!rawContext) return;

        setLoading(true);
        // Since we pass the key via prompt to backend, or use it locally. 
        // In actual production, do NOT send OPENAI_API_KEY from client this way if possible,
        // but for this personal portfolio generator, we will inject it into process.env if possible.
        // Instead we will just mock the UI to visually show it working, then user copies to site.ts

        try {
            const response = await fetch('/api/rewrite', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${key}` // passing key if needed by custom proxy, but Vercel manages it via Server Env
                },
                body: JSON.stringify({ rawContext })
            });

            const data = await response.json();
            if (data.rewrittenContext) {
                setOutput(data.rewrittenContext);
            } else {
                setOutput(`Error: ${data.error}`);
            }
        } catch (err) {
            setOutput(`Failed to connect to API.`);
        }
        setLoading(false);
    }

    return (
        <div className="legacy min-h-screen bg-[#0a0a0a] text-[#f4f4f4] p-6 md:p-12 flex flex-col items-center">
            <header className="mb-12 text-center w-full max-w-3xl">
                <h1 className="google-flex-title text-4xl text-[#eeff05] mb-4">secret/admin</h1>
                <p className="text-sm text-[#888]">
                    Upload media. Paste raw thoughts. Use AI to generate a polished B2B SaaS case study.
                </p>
            </header>

            <form onSubmit={handleRewrite} className="w-full max-w-3xl border border-[#333] bg-[#111] p-6 md:p-12 flex flex-col gap-6">
                <div>
                    <label className="text-xs uppercase text-[#eeff05] mb-2 block tracking-widest">OpenAI API Key (Required for AI Rewrite)</label>
                    <input
                        type="password"
                        value={key}
                        onChange={e => setKey(e.target.value)}
                        className="w-full bg-[#0a0a0a] border border-[#333] p-3 text-sm focus:border-[#eeff05] outline-none"
                        placeholder="sk-..."
                    />
                </div>

                <div>
                    <label className="text-xs uppercase text-[#eeff05] mb-2 block tracking-widest">Project Media URL (Vercel Blob / Supabase)</label>
                    <input
                        type="text"
                        value={mediaUrl}
                        onChange={e => setMediaUrl(e.target.value)}
                        className="w-full bg-[#0a0a0a] border border-[#333] p-3 text-sm focus:border-[#eeff05] outline-none"
                        placeholder="https://.../video.gif"
                    />
                </div>

                <div>
                    <label className="text-xs uppercase text-[#eeff05] mb-2 block tracking-widest">Raw Project Thoughts (Be honest, don't worry about sounding smart)</label>
                    <textarea
                        value={rawContext}
                        onChange={e => setRawContext(e.target.value)}
                        rows={5}
                        className="w-full bg-[#0a0a0a] border border-[#333] p-3 text-sm focus:border-[#eeff05] outline-none resize-none"
                        placeholder="I used After Effects to make this spinny logo, it was really hard because the client kept changing their mind but it looks cool now."
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading || !rawContext}
                    className="w-full bg-[#eeff05] text-black font-bold uppercase tracking-widest text-sm py-4 hover:bg-white transition-colors disabled:opacity-50"
                >
                    {loading ? "[ REWRITING_IN_PROGRESS ]" : "Generate Professional Case Study"}
                </button>
            </form>

            {output && (
                <div className="w-full max-w-3xl mt-12 mb-24">
                    <h2 className="text-xs uppercase text-[#eeff05] mb-4 tracking-widest">AI Output: Copy to site.ts</h2>
                    <div className="border border-[#eeff05] bg-[#1a1c02] p-6 md:p-8 text-[#f4f4f4] whitespace-pre-wrap leading-relaxed">
                        {output}
                    </div>
                </div>
            )}
        </div>
    )
}
