import quibbo0 from "../../../assets/images/projects/quibbo/quibbo-0.webp";
import quibbo1 from "../../../assets/images/projects/quibbo/quibbo-1.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "HUST SIMULATOR (V1)",
  theme: "dark",
  tags: ["java", "multithreading", "oop"],
  videoBorder: false,
  live: "https://www.youtube.com/watch?v=LLT-qKo6b88&t=158s",
  description:
    "Built a single-player simulation game representing the life of a Hanoi University of Science and Technology (HUST) student, following a structured storyline with decision-based progression.<br/><br/>Key Highlights:<br/>• Developed using Java Swing, custom multithreaded game engine loop, and OOP principles.<br/>• Achieved 9.7/10 (highest score in class) in the Object-Oriented Programming course.<br/>• Demo video available on YouTube.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo0,
        alt: "HUST Simulator Gameplay",
        caption: "Storyline & Decision Progression",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo1,
        alt: "Student Interface",
        caption: "Java Swing Multithreaded UI",
      },
    },
  ],
} as const satisfies ProjectContent;
