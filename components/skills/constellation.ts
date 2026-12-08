// Where each skill sits (in % of the constellation box) and which stars connect.
// Move a star by changing its x / y. Add a line by adding a pair to `edges`.
export const positions: Record<string, { x: number; y: number }> = {
  HTML5: { x: 12, y: 32 },
  CSS: { x: 24, y: 60 },
  PHP: { x: 14, y: 84 },
  Python: { x: 36, y: 86 },
  "Mantine UI": { x: 58, y: 80 },
  SQLite: { x: 82, y: 86 },
  Git: { x: 84, y: 56 },
  GitHub: { x: 88, y: 28 },
  "Next.js": { x: 68, y: 18 },
  "Tailwind CSS": { x: 40, y: 22 },
  React: { x: 52, y: 52 },
};

export const edges: [string, string][] = [
  ["HTML5", "CSS"],
  ["CSS", "Tailwind CSS"],
  ["Tailwind CSS", "Next.js"],
  ["Tailwind CSS", "React"],
  ["React", "Next.js"],
  ["React", "Mantine UI"],
  ["Next.js", "GitHub"],
  ["GitHub", "Git"],
  ["Git", "React"],
  ["Git", "SQLite"],
  ["SQLite", "Mantine UI"],
  ["Mantine UI", "Python"],
  ["Python", "PHP"],
  ["PHP", "CSS"],
];
