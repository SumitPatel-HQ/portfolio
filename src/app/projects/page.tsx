import { PROJECTS } from "@/data/projects.data";
import { fetchImagesForProject } from "@/lib/imagekit-server";
import { buildProjectsCollectionGraph, serializeJsonLd } from "@/lib/jsonld";
import { ProjectsPageClient, ProjectWithImages } from "./ProjectsPageClient";
import { MobileProjectsPage } from "@/components/mobile/projects/MobileProjectsPage";
import { OG_IMAGES, buildOgMetadata, buildTwitterMetadata } from "@/lib/seo";

const _PROJECTS_OG = {
  title: "Sumit Patel | Projects",
  description: "Explore projects built by Sumit Patel, showcasing AI applications, full-stack development, and real-world engineering solutions.",
  path: "/projects",
  image: OG_IMAGES.default,
} as const;

export const metadata = {
  title: _PROJECTS_OG.title,
  description: _PROJECTS_OG.description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: buildOgMetadata(_PROJECTS_OG ),
  twitter: buildTwitterMetadata(_PROJECTS_OG),
};

// Revalidate this static page every hour (3600 seconds) so it occasionally picks up code/data changes
export const revalidate = 3600;

export default async function ProjectsPage() {
  const collectionGraph = buildProjectsCollectionGraph(PROJECTS);
  // Fetch all images for all projects at build time (Next.js will cache these)
  const projectsWithImages: ProjectWithImages[] = await Promise.all(
    PROJECTS.map(async (project) => {
      const images = await fetchImagesForProject(project.imageFolder);
      return {
        ...project,
        imageUrls: images.map((img) => img.url),
      };
    })
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionGraph) }} />
      {projectsWithImages.length > 0 && (
        <div className="hidden md:block">
          <ProjectsPageClient projects={projectsWithImages} />
        </div>
      )}
      <div className="block md:hidden">
        <MobileProjectsPage projects={projectsWithImages} />
      </div>
    </>
  );
}
