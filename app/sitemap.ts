import type { MetadataRoute } from "next";
import { execSync } from "node:child_process";

import { getProjects } from "@/content/projects";

function getGitLastModified(filePath: string): Date {
  try {
    const output = execSync(`git log -1 --format=%ci -- "${filePath}"`, {
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return output ? new Date(output) : new Date();
  } catch {
    return new Date();
  }
}

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://armansyahhakim.com");

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getProjects();

  const projectUrls = projects.map((project) => {
    const contentFile = `content/projects/${project.slug}.ts`;
    return {
      url: `${siteUrl}/projects/${project.slug}`,
      lastModified: getGitLastModified(contentFile),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    };
  });

  const homeLastModified = getGitLastModified("app/(home)/page.tsx");

  return [
    {
      url: `${siteUrl}/`,
      lastModified: homeLastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/projects`,
      lastModified: homeLastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/articles`,
      lastModified: homeLastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...projectUrls,
  ];
}
