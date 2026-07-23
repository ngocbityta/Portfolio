import cubewar0 from "../../../assets/images/projects/cubewar/cubewar-0.webp";
import cubewar1 from "../../../assets/images/projects/cubewar/cubewar-1.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "HUST SIMULATOR V2",
  theme: "dark",
  tags: ["microservices", "socketio", "kubernetes", "node"],
  videoBorder: false,
  description:
    "Developed a multiplayer real-time simulation system representing student life at Hanoi University of Science and Technology (HUST) as a digital twin environment.<br/><br/>Key Highlights:<br/>• Implemented real-time synchronization of players, world state, and events using Socket.IO with event-driven architecture.<br/>• Designed scalable client-server communication system supporting concurrent users and interactive gameplay.<br/>• Built with containerization, Kubernetes orchestration, recommendation systems, and full observability stack.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar0,
        alt: "Digital Twin Environment",
        caption: "Digital Twin Environment & Real-Time Sync",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar1,
        alt: "Interactive Gameplay",
        caption: "Multiplayer Interactive Gameplay",
      },
    },
  ],
} as const satisfies ProjectContent;
