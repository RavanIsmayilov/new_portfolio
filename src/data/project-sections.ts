export const projectSections = ['overview', 'problem', 'solution', 'details'] as const;

export type ProjectSectionId = (typeof projectSections)[number];
