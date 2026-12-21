// Public previews only. The matching Canva template URL stays on the server.
export function template(id, slug, name, industry, category, format, cover, second, third) {
  return {
    id, slug, name, industry, category, format,
    status: "preview",
    previews: [cover, second, third].map((detail, index) => ({
      file: index ? `preview-${index + 1}.webp` : "cover.webp",
      caption: index ? `Page ${index + 1}` : "Cover",
      alt: `${name} ${format} — ${detail || "page " + (index + 1)}`,
    })),
  };
}

// Display order for the catalog, filtered results and downloads.
export const featured = [
  template("hh36", "ground-crew-presentation", "Ground Crew", "Natural resources", "Recruitment", "Presentation", "Field worker in a hard hat"),
  template("hh40", "lithic-presentation", "Lithic", "Mining", "Mineral exploration", "Presentation", "Rock formations behind bold white lettering"),
  template("hh41", "isotope-black-cherry-presentation", "Isotope", "Energy", "Nuclear power", "Presentation", "Cooling towers against a burgundy sky"),
  template("hh11", "legacy", "Legacy", "Business", "Company history", "Presentation", "Historic industrial town at sunset", "Contents", "Company milestones"),
  template("hh21", "black-laurel-coal", "Black Laurel Coal", "Mining", "Three Shifts", "Annual report", "Shift times in orange, blue and cream", "Daily schedule", "Day shift"),
  template("hh10", "monolith", "Monolith", "Business", "Board briefing", "Presentation", "Concrete tower in black and white", "Board priorities", "Key figures"),
  template("hh43", "phase-shift-presentation", "Phase Shift", "Infrastructure", "Electricity", "Presentation", "Transmission lines at sunset"),
  template("hh31", "isotope-point-nuclear", "Isotope Point Nuclear", "Energy", "A planned refueling outage", "Annual report", "Radial countdown on purple", "Outage timeline", "Preparation milestones"),
];
