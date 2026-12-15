/**
 * Derived display fields for a project (see the "projects" schema in
 * content.js). Shared by the feature and compact project cards.
 */
export const projectText = (project) => {
  const points = Array.isArray(project.details) ? project.details : [project.details];
  return {
    summary: project.summary ?? points[0],
    highlights: project.highlights ?? [],
    details: points,
  };
};

/** Meta line parts: "2025", "Backend / DevOps", "Solo project". */
export const projectMeta = (project) => [project.period.display, project.role, project.context].filter(Boolean);
