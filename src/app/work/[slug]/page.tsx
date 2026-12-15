import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, site } from "@/config/portfolio";
import { caseStudies } from "@/config/case-studies";
import { CaseStudy } from "@/components/site/case-study";

export function generateStaticParams() {
  return projects.filter((p) => caseStudies[p.slug]).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  const cs = caseStudies[slug];
  if (!p || !cs) return {};
  return {
    title: `${p.name}, ${p.category} — ${site.name}`,
    description: cs.intro,
    openGraph: { images: [cs.hero.src] },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!projects.some((p) => p.slug === slug) || !caseStudies[slug]) notFound();
  return <CaseStudy slug={slug} />;
}
