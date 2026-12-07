"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowLeft, Download } from "lucide-react";

export default function ResumePage() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <main className="legacy min-h-screen bg-[#0a0a0a] text-[#f4f4f4] flex flex-col font-sans">
            <style dangerouslySetInnerHTML={{
                __html: `
                @media print {
                    @page { margin: 0.75in; }
                    body, main, div, section { background-color: white !important; color: black !important; }
                    * { color: black !important; border-color: #ccc !important; }
                    header, footer, button, .print-hidden { display: none !important; }
                    h1, h2, h3, h4, span, p, li, strong { color: black !important; }
                    .border-l-2 { border-left-color: black !important; }
                    section { break-inside: avoid; page-break-inside: avoid; }
                    main { padding-top: 0 !important; }
                    .pt-32, .md\\:pt-48 { padding-top: 0 !important; }
                }
            `}} />
            {/* Header */}
            <header className={`fixed top-0 left-0 right-0 z-[100] px-4 md:px-12 flex flex-col md:flex-row justify-between md:items-center gap-4 transition-all duration-300 border-b ${isScrolled ? "py-4 bg-[#0a0a0a]/80 backdrop-blur-md border-[#333]/50" : "py-8 bg-[#0a0a0a] border-transparent"}`}>
                <Link href="/" className="google-flex-title text-2xl md:text-3xl text-[#eeff05] hover:opacity-80 transition-opacity flex items-center gap-2">
                    <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" /> {siteConfig.name}
                </Link>
                <div className="flex gap-4 md:gap-6 text-xs md:text-sm tracking-tight text-[#f4f4f4] flex-wrap items-center">
                    <button onClick={() => window.print()} className="text-[#eeff05] border border-[#eeff05] px-4 py-2 hover:bg-[#eeff05] hover:text-[#0a0a0a] transition-colors flex items-center gap-2 cursor-pointer">
                        DOWNLOAD PDF <Download className="w-4 h-4" />
                    </button>
                    <a href={siteConfig.social.linkedin} target="_blank" className="hover:text-[#eeff05] transition-colors hover:underline">LINKEDIN</a>
                    <a href={`mailto:${siteConfig.social.email}`} className="hover:text-[#eeff05] transition-colors hover:underline">EMAIL</a>
                </div>
            </header>

            {/* Content */}
            <div className="flex-1 w-full max-w-4xl mx-auto pt-32 md:pt-48 px-4 md:px-8 pb-32">
                <div className="mb-16">
                    <h1 className="google-flex-title text-5xl md:text-7xl lg:text-[6rem] uppercase leading-[0.85] text-[#f4f4f4] mb-6">
                        Gregory <span className="text-[#eeff05]">Chan</span>
                    </h1>
                    <div className="text-[#888] text-sm md:text-base flex flex-col sm:flex-row gap-2 sm:gap-6 border-l-2 border-[#eeff05] pl-4">
                        <span>Vancouver, BC</span>
                        <a href="mailto:hello@gregorychan.info" className="hover:text-[#eeff05] transition-colors">hello@gregorychan.info</a>
                        <a href="https://linkedin.com/in/gregochan" className="hover:text-[#eeff05] transition-colors">linkedin.com/in/gregochan</a>
                    </div>
                </div>

                <section className="mb-16">
                    <h2 className="text-sm text-[#eeff05] uppercase tracking-widest border-b border-[#333] pb-4 mb-8">Professional Summary</h2>
                    <p className="text-[#bbb] text-base md:text-lg leading-relaxed font-light" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Senior Graphic Designer with over 8 years of experience crafting compelling visual narratives, motion graphics,
                        and scalable design systems for enterprise and B2B SaaS environments. Resourceful and hands-on, with a proven
                        track record of owning the end-to-end creative process across digital, print, animated, and interactive mediums.
                        Deeply experienced in translating complex ideas into polished, user-centric assets using industry staples
                        (Illustrator, InDesign, After Effects, Blender) while championing new AI technologies to accelerate production.
                        Passionate about cross-functional collaboration, establishing scalable templates to empower marketing teams, and
                        elevating brand execution.
                    </p>
                </section>

                <section className="mb-16">
                    <h2 className="text-sm text-[#eeff05] uppercase tracking-widest border-b border-[#333] pb-4 mb-8">Core Competencies</h2>
                    <div className="flex flex-wrap gap-3">
                        {[
                            "Digital & Graphic Design", "Motion Graphics & Animation", "Scalable Design Systems",
                            "UI/UX Design Limitations", "Cross-Functional Collaboration", "AI-Enhanced Creative Production",
                            "Video & Layout Production", "Front-End & Prototyping", "B2B & Enterprise Brand Strategy"
                        ].map((skill) => (
                            <span key={skill} className="px-3 py-1 border border-[#333] text-[#aaa] text-sm bg-[#111]">{skill}</span>
                        ))}
                    </div>
                </section>

                <section className="mb-16">
                    <h2 className="text-sm text-[#eeff05] uppercase tracking-widest border-b border-[#333] pb-4 mb-8">Experience</h2>

                    <div className="mb-12 group">
                        <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                            <h3 className="text-xl md:text-2xl text-[#f4f4f4] google-flex-title">Senior Graphic Designer / Creative Design Lead</h3>
                            <span className="text-[#666] text-sm font-mono mt-1 md:mt-0">Jun 2022 – Present | Vancouver, BC</span>
                        </div>
                        <div className="text-[#eeff05] text-sm mb-6 uppercase tracking-widest">M Moser Associates</div>
                        <ul className="space-y-4 text-[#bbb] text-base md:text-lg font-light list-disc pl-5 marker:text-[#333]">
                            <li>Led the creative process for enterprise clients, producing consistently innovative digital assets, brand narratives, and motion graphics that visually aligned with strategic transformation goals.</li>
                            <li>Developed visual approaches, templates, and scalable tools to enable global cross-functional product and strategy teams to self-serve at scale, maintaining cohesive brand execution.</li>
                            <li>Created sophisticated, polished motion graphics and 3D animations using After Effects and Blender to amplify marketing messaging into compelling designs.</li>
                            <li>Partnered closely with engineers, researchers, and stakeholders to design clear digital experiences across web, app, and SaaS workflows, ensuring UX constraints and best practices in front-end development are met.</li>
                        </ul>
                    </div>

                    <div className="mb-12 group">
                        <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                            <h3 className="text-xl md:text-2xl text-[#f4f4f4] google-flex-title">Graphic Designer / Experience Design Lead</h3>
                            <span className="text-[#666] text-sm font-mono mt-1 md:mt-0">Jun 2021 – Jun 2022 | Hong Kong</span>
                        </div>
                        <div className="text-[#eeff05] text-sm mb-6 uppercase tracking-widest">M Moser Associates</div>
                        <ul className="space-y-4 text-[#bbb] text-base md:text-lg font-light list-disc pl-5 marker:text-[#333]">
                            <li>Partnered with UX and visual designers to co-create robust design systems, maintaining documentation to ensure scalable reuse of digital assets and UI components.</li>
                            <li>Translated dense, technical enterprise concepts into visually engaging and actionable digital narratives for client-facing platforms and campaigns.</li>
                            <li>Established unified voice, messaging, and visual frameworks applied across multi-channel B2B marketing deliverables using Adobe Creative Suite (Illustrator, InDesign, Photoshop).</li>
                        </ul>
                    </div>

                    <div className="mb-12 group">
                        <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                            <h3 className="text-xl md:text-2xl text-[#f4f4f4] google-flex-title">Graphic Designer / Production Assistant</h3>
                            <span className="text-[#666] text-sm font-mono mt-1 md:mt-0">Jun 2019 – Jun 2021 | Hong Kong</span>
                        </div>
                        <div className="text-[#eeff05] text-sm mb-6 uppercase tracking-widest">M Moser Associates</div>
                        <ul className="space-y-4 text-[#bbb] text-base md:text-lg font-light list-disc pl-5 marker:text-[#333]">
                            <li>Produced professional digital and print assets, supporting global corporate communications through editorial design, data visualization, and compelling proposal layouts.</li>
                            <li>Managed and expanded content libraries and brand templates, maintaining precision, accuracy, and brand cohesion.</li>
                            <li>Executed iterative design updates for presentations, landing pages, and digital deliverables.</li>
                        </ul>
                    </div>

                    <div className="mb-12 group">
                        <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                            <h3 className="text-xl md:text-2xl text-[#f4f4f4] google-flex-title">Freelance Senior Graphic & Motion Designer</h3>
                            <span className="text-[#666] text-sm font-mono mt-1 md:mt-0">2017 – Present</span>
                        </div>
                        <div className="text-[#eeff05] text-sm mb-6 uppercase tracking-widest">Self-Employed</div>
                        <ul className="space-y-4 text-[#bbb] text-base md:text-lg font-light list-disc pl-5 marker:text-[#333]">
                            <li><strong className="text-[#f4f4f4]">Creative AI Pipelines:</strong> Built AI-driven generative design pipelines using ComfyUI to rapidly prototype product narratives, storyboards, and visual assets.</li>
                            <li><strong className="text-[#f4f4f4]">nForms:</strong> Prototyped and designed a conversational AI platform, executing front-end integration and UX design with LangFlow to create dynamic digital experiences.</li>
                        </ul>
                    </div>
                </section>

                <section className="mb-16">
                    <h2 className="text-sm text-[#eeff05] uppercase tracking-widest border-b border-[#333] pb-4 mb-8">Technical Skills</h2>
                    <ul className="space-y-4 text-[#bbb] text-base md:text-lg font-light">
                        <li><strong className="text-[#f4f4f4] uppercase text-sm tracking-widest mr-4">Design Tools:</strong> Adobe Creative Cloud (After Effects, Illustrator, InDesign, Photoshop), Figma, Blender (3D Animation)</li>
                        <li><strong className="text-[#f4f4f4] uppercase text-sm tracking-widest mr-4">Web & Innovation:</strong> Frontend Development (CSS/HTML/React), AI Generative Tools (ComfyUI, OpenAI, LangFlow), Supabase</li>
                        <li><strong className="text-[#f4f4f4] uppercase text-sm tracking-widest mr-4">Languages:</strong> English (Fluent), Cantonese (Fluent), Mandarin (Fluent), German (Conversational)</li>
                    </ul>
                </section>

                <section className="mb-16">
                    <h2 className="text-sm text-[#eeff05] uppercase tracking-widest border-b border-[#333] pb-4 mb-8">Education</h2>
                    <div className="flex flex-col gap-6">
                        <div>
                            <h3 className="text-xl text-[#f4f4f4] mb-1">Bachelor of Fine Arts in Graphic Design</h3>
                            <p className="text-[#888]">ArtCenter College of Design — Pasadena, CA (2013 &ndash; 2017)</p>
                        </div>
                        <div>
                            <h3 className="text-xl text-[#f4f4f4] mb-1">Humanities Studies</h3>
                            <p className="text-[#888]">Foothill College — Los Altos Hills, CA (2011 &ndash; 2013)</p>
                        </div>
                    </div>
                </section>
            </div>

            {/* Footer */}
            <footer className="px-4 md:px-12 py-12 flex flex-col md:flex-row justify-between items-center text-xs text-[#555] uppercase border-t border-[#333] gap-4 mt-auto">
                <p>© {new Date().getFullYear()} {siteConfig.name}</p>
            </footer>
        </main>
    );
}
