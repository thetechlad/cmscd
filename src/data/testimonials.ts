// Testimonial data lives in Strapi (see src/lib/strapi.ts + cmsBootstrap.ts).
// `testimonials` starts empty and is populated once at app boot via a live
// binding. The collection is intentionally empty until real client quotes
// (with permission to publish) exist — Testimonials.tsx renders nothing
// when this array is empty rather than showing placeholder content.
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
}

export let testimonials: Testimonial[] = [];

/** Called once by cmsBootstrap.ts after fetching from Strapi. */
export function _setTestimonials(list: Testimonial[]) {
  testimonials = list;
}
