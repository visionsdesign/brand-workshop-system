// Testimonials and case studies for the package pages. Real clients only: add
// them here (with the client's permission) and they appear on the matching pages.
// A section stays hidden while it has nothing to show.
//
// `packages` takes package ids (e.g. 'web-business') or category ids (e.g. 'web');
// a category id shows the item on every package in that category.

export interface Testimonial {
  quote: string;
  name: string;
  /** e.g. "Managing Director, Example Ltd" */
  role: string;
  packages: string[];
}

export interface CaseStudy {
  client: string;
  title: string;
  summary: string;
  /** A headline result, e.g. "3x more enquiries in 6 months" */
  result?: string;
  /** Path under /public (e.g. /img/cases/example.jpg) or a full URL */
  image?: string;
  url?: string;
  packages: string[];
}

export const TESTIMONIALS: Testimonial[] = [];

export const CASE_STUDIES: CaseStudy[] = [];

const matches = (tags: string[], packageId: string, categoryId: string) =>
  tags.includes(packageId) || tags.includes(categoryId);

export const testimonialsFor = (packageId: string, categoryId: string) =>
  TESTIMONIALS.filter((t) => matches(t.packages, packageId, categoryId));

export const caseStudiesFor = (packageId: string, categoryId: string) =>
  CASE_STUDIES.filter((c) => matches(c.packages, packageId, categoryId));
