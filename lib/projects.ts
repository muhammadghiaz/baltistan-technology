export type Project = {
  title: string;
  category: string; // one of the service titles
  summary: string;
  year?: string;
};

// Add completed projects here and they will appear on the Projects page.
// Example:
// { title: "Solar feasibility study", category: "Engineering & Energy", summary: "Short one-line summary.", year: "2026" }
export const projects: Project[] = [];
