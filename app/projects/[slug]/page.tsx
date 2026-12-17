import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/data/projects";
import { ProjectCase } from "@/components/project/ProjectCase";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    return { title: "Case study not found" };
  }

  const title = `${study.name} case study`;
  const url = `/projects/${study.slug}`;

  return {
    title,
    description: study.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description: study.seoDescription,
      siteName: "Hassan Ahmed Hassan — Portfolio",
      locale: "en_US",
      images: [
        {
          url: study.portfolio.home,
          width: study.portfolio.homeWidth,
          height: study.portfolio.homeHeight,
          alt: study.portfolio.homeAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: study.seoDescription,
      images: [study.portfolio.home],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) notFound();

  return <ProjectCase study={study} />;
}
