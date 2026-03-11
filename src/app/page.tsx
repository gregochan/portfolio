"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Terminal } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useScreenSize } from "@/components/hooks/use-screen-size";
import { PixelTrail } from "@/components/ui/pixel-trail";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";

export default function PortfolioPage() {
  const screenSize = useScreenSize();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#f4f4f4] flex flex-col">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-[100] px-4 md:px-12 flex flex-col md:flex-row justify-between md:items-center gap-4 transition-all duration-300 border-b ${isScrolled ? "py-4 bg-[#0a0a0a]/80 backdrop-blur-md border-[#333]/50" : "py-8 bg-transparent border-transparent"}`}>
        <h1 className="google-flex-title text-2xl md:text-3xl text-[#eeff05]">
          {siteConfig.name}
        </h1>
        <div className="flex gap-4 md:gap-6 text-xs md:text-sm tracking-tight text-[#f4f4f4] flex-wrap items-center">
          <Link href="/resume" className="text-[#eeff05] border border-[#eeff05] px-4 py-2 hover:bg-[#eeff05] hover:text-[#0a0a0a] transition-colors">
            VIEW RESUME
          </Link>
          <a href={siteConfig.social.linkedin} target="_blank" className="hover:text-[#eeff05] transition-colors hover:underline flex items-center h-full">LINKEDIN</a>
          <a href={`mailto:${siteConfig.social.email}`} className="hover:text-[#eeff05] transition-colors hover:underline">EMAIL</a>
        </div>
      </header>

      {/* Hero */}
      <section className="sticky top-0 h-screen flex items-center px-4 md:px-12 overflow-hidden border-b border-[#333]">
        <div className="absolute inset-0 z-0">
          <PixelTrail
            pixelSize={screenSize.lessThan("md") ? 48 : 80}
            fadeDuration={800}
            delay={0}
            pixelClassName="bg-[#eeff05]"
          />
        </div>
        {/* Glassmorphic Blur Overlay */}
        <div className="absolute inset-0 z-[1] backdrop-blur-[4px] bg-[#0a0a0a]/30 pointer-events-none"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-6xl relative z-10 pointer-events-none"
        >
          <h2 className="google-flex-title text-4xl sm:text-6xl md:text-7xl lg:text-[8rem] leading-[0.85] uppercase mb-8">
            Graphic & <br />
            Motion <br />
            <span className="text-[#eeff05]">Designer.</span>
          </h2>
          <p className="text-base md:text-xl max-w-2xl text-[#888] leading-relaxed">
            {siteConfig.description}
          </p>
        </motion.div>
      </section>

      {/* Zero-Click Project Feed */}
      <section className="relative z-10 bg-[#0a0a0a] border-t border-[#333] w-full">
        <div className="flex-1 w-full max-w-[1400px] mx-auto">
          {siteConfig.initialProjects.map((project, index) => (
            <div key={project.id} className="border-b border-[#333] py-20 px-4 md:px-12">

              {/* Project Header */}
              <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 gap-8">
                <div>
                  <span className="text-xs text-[#eeff05] block mb-4 border border-[#eeff05] px-2 py-1 w-max">
                    PROJECT NO. 0{index + 1}
                  </span>
                  <h3 className="google-flex-title text-3xl md:text-5xl lg:text-6xl text-[#f4f4f4] max-w-4xl tracking-tight">
                    {project.subtitle}
                  </h3>
                  <p className="text-[#888] text-xl md:text-2xl lg:text-3xl mt-2 max-w-3xl leading-snug">
                    {project.title}
                  </p>
                </div>
              </div>

              {/* Media Block - Giant and Unmissable */}
              <div className="w-full bg-[#111] border border-[#333] aspect-video md:aspect-[21/9] relative flex items-center justify-center overflow-hidden mb-12 group cursor-pointer">
                {project.media ? (
                  <Dialog>
                    <DialogTrigger render={<button type="button" className="w-full h-full block p-0 m-0 bg-transparent border-none outline-none focus:outline-none relative cursor-pointer" />}>
                      {project.media.includes('.mp4') || project.media.includes('.webm') ? (
                        <video src={project.media} autoPlay loop muted playsInline className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      ) : (
                        <img src={project.media} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      )}

                      {/* Interaction overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="border border-[#eeff05] text-[#eeff05] px-6 py-3 font-mono text-sm tracking-widest uppercase bg-black/50 backdrop-blur-sm">View Full Aspect</span>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-[90vw] w-[90vw] h-[90vh] sm:max-w-[90vw] sm:w-[90vw] bg-black border-none p-0 flex items-center justify-center overflow-hidden">
                      <DialogTitle className="sr-only">View Media</DialogTitle>
                      {project.media.includes('.mp4') || project.media.includes('.webm') ? (
                        <video src={project.media} autoPlay loop controls className="w-full h-full object-contain" />
                      ) : (
                        <img src={project.media} alt={project.title} className="w-full h-full object-contain" />
                      )}
                    </DialogContent>
                  </Dialog>
                ) : (
                  <div className="text-center p-6 flex flex-col items-center">
                    <Terminal className="w-12 h-12 text-[#333] mx-auto mb-4" />
                    <p className="text-sm uppercase text-[#555] tracking-widest">[ Media Placeholder ]</p>
                    <p className="text-xs text-[#444] mt-2">Replace in Admin Panel</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
                {/* Sidebar Info */}
                <div className="col-span-1 border-t border-[#333] pt-6">
                  <h4 className="text-[10px] text-[#666] uppercase tracking-widest mb-2">Role</h4>
                  <p className="text-sm text-[#f4f4f4] mb-8">{project.role}</p>

                  <h4 className="text-[10px] text-[#666] uppercase tracking-widest mb-2">Tech Stack / Tools</h4>
                  <div className="flex flex-col gap-2 mb-8">
                    {project.tags.map((tag: string) => (
                      <span key={tag} className="text-sm text-[#ccc]">
                        — {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Massive Project Context Text */}
                <div className="col-span-1 lg:col-span-2 border-t border-[#333] pt-6">
                  <h4 className="text-[10px] text-[#666] uppercase tracking-widest mb-4">Context</h4>
                  <p className="text-base md:text-lg leading-relaxed text-[#bbb] whitespace-pre-wrap max-w-3xl">
                    {project.description}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 md:px-12 py-12 flex flex-col md:flex-row justify-between items-center text-xs text-[#555] uppercase border-t border-[#333] gap-4">
        <p>© {new Date().getFullYear()} {siteConfig.name}</p>
      </footer>
    </main>
  );
}
