import streakon0 from "../../../assets/images/projects/streakon/streakon-0.webp";
import streakon1 from "../../../assets/images/projects/streakon/streakon-1.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "TELEHUB",
  theme: "dark",
  tags: ["react", "express", "websockets", "webrtc", "oauth2", "aws"],
  videoBorder: false,
  description:
    "Developed a real-time communication platform with WebSocket for instant messaging and WebRTC for peer-to-peer audio/video streaming.<br/><br/>Key Highlights:<br/>• Secured authentication implementation using OAuth2.<br/>• Production deployment on AWS EC2 using Nginx reverse proxy and SSL.<br/>• Achieved 10/10 in Web Technologies course (highest score in class).",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: streakon0,
        alt: "TeleHub Dashboard",
        caption: "Real-Time Chat & Media Platform",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: streakon1,
        alt: "WebRTC Video Call",
        caption: "Peer-to-Peer WebRTC Audio/Video Connection",
      },
    },
  ],
} as const satisfies ProjectContent;
