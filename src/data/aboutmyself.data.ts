import { getProfileImageUrl } from "@/lib/imagekit";

export type AboutMe = {
   Name: string;
   image: string;
   /** Canonical machine-readable job title used for JSON-LD. Not shown in UI. */
   jobTitle: string;
   tag: string;
   tagLine: string;
   headLine1: string;
   headLine2: string;
   Buidling: string;
   Exploring: string;
   EducationDetail: {
      degree: string;
      field: string;
      shortLabel: string;
      status: string;
      statusShort: string;
      college: string;
      collegeShort: string;
      /** Official college website URL for JSON-LD EducationalOrganization. Not shown in UI. */
      collegeUrl: string;
      university: string;
      /** Official university website URL for JSON-LD EducationalOrganization. Not shown in UI. */
      universityUrl: string;
      country: string;
   }[];
   ProjectNum: string;
   Available: string;
   Skills: string[];

}

export const AboutMe: AboutMe = {

   Name: "Sumit Patel",
   image: getProfileImageUrl("image.jpg"),
   jobTitle: "AI Engineer and Full-Stack Developer",
   tag: "AI ENGINEER × FULL-STACK DEV",
   tagLine: "AI engineer by major. Full-stack developer by necessity. Builder by choice.",
   headLine1: "I build scalable web systems.",
   headLine2: "Full Stack Developer focused on performance, clean architecture, and real-world usability.",
   Buidling: "Real-time voice dictation for Windows",
   Exploring: "Andriod Development / AI/ML",
   ProjectNum: "5",
   Available: "Available for work",
   Skills: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "Node.js",
      "Express.js",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "MongoDB",
      "SQLite",
      "Firebase",
      "Clerk",
      "Recharts",
      "OpenAI",
      "Gemini",
      "LangChain",
      "n8n",
      "Stripe",
      "Docker",
      "Git",
      "GitHub"
   ],
   EducationDetail: [
      {
         degree: "B.E",
         field: "Artificial Intelligence & Data Science",
         shortLabel: "B.E AI & DS",
         status: "Currently Pursuing",
         statusShort: "Current pursuing",
         college: "Vidyavardhini College of Engineering and Technology",
         collegeShort: "VCET",
         collegeUrl: "https://vcet.edu.in",
         university: "University of Mumbai",
         universityUrl: "https://mu.ac.in",
         country: "India",
      }
   ]
}

const [education] = AboutMe.EducationDetail;
export const currentEducationProgram = `${education.degree} in ${education.field}`;
export const currentEducationSummary = `${currentEducationProgram} (${education.status.toLowerCase()})`;
