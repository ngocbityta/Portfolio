import thumbnailCubeWar from "../../../assets/thumbnails/cubewar.webp";
import thumbnailQuibbo from "../../../assets/thumbnails/quibbo.webp";
import thumbnailSharkie from "../../../assets/thumbnails/sharkie.webp";
import thumbnailStreakon from "../../../assets/thumbnails/streakon.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "HUST Simulator V2",
    slug: "hust-simulator-v2",
    thumbnail: thumbnailCubeWar,
    description: "Multiplayer real-time digital twin system",
  },
  {
    title: "TeleHub",
    slug: "telehub",
    thumbnail: thumbnailStreakon,
    description: "Real-time WebSocket & WebRTC platform",
  },
  {
    title: "HUST Simulator V1",
    slug: "hust-simulator",
    thumbnail: thumbnailQuibbo,
    description: "Single-player student simulation game",
  },
  {
    title: "MMENU Platform",
    slug: "mmenu",
    thumbnail: thumbnailSharkie,
    description: "Restaurant management & HRM solution",
  },
] as const satisfies ProjectPreview[];
