import fs from "node:fs";
import path from "node:path";
import { site } from "@/data/content";

/** Drop your CV at public/resume.pdf and every resume button becomes a download. */
export function getResume() {
  const exists = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
  return exists
    ? { href: "/resume.pdf", label: "Download Resume", download: "Mahalakshmi-Manohar-Resume.pdf" }
    : { href: `mailto:${site.email}?subject=${encodeURIComponent("Resume request")}`, label: "Request Resume", download: undefined };
}
export type Resume = ReturnType<typeof getResume>;
