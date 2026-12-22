import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", ...projects.map(({ slug }) => "/projects/" + slug)].map((path) => ({
    url: profile.site + path,
  }));
}
