import sharkie0 from "../../../assets/images/projects/sharkie/sharkie-0.webp";
import sharkie1 from "../../../assets/images/projects/sharkie/sharkie-1.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "MMENU PLATFORM & AUTOMATION",
  theme: "dark",
  tags: ["node", "automation", "hrm", "postgresql"],
  videoBorder: false,
  description:
    "Engineered core software solutions as Software Engineer Intern at MMENU (Sep 2024 – Sep 2025), maintaining a restaurant management platform serving 200+ restaurants across Japan, Thailand, and Vietnam.<br/><br/>Key Highlights:<br/>• Designed and developed an HRM application adopted by 10 restaurant businesses in Thailand, supporting employee management, attendance tracking, shift scheduling, and payroll workflows.<br/>• Built and deployed internal workflow automation solutions used by over 100 employees, streamlining daily task reporting, assignment tracking, and team collaboration processes.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: sharkie0,
        alt: "MMENU HRM Platform",
        caption: "Restaurant Management & HRM Application",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sharkie1,
        alt: "Workflow Automation",
        caption: "Internal Task Automation System",
      },
    },
  ],
} as const satisfies ProjectContent;
