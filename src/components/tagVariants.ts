export type TagVariant =
  | "three"
  | "websockets"
  | "react"
  | "redis"
  | "gray"
  | "html"
  | "css"
  | "javascript"
  | "node"
  | "next"
  | "kubernetes"
  | "postgresql"
  | "ogl"
  | "glsl"
  | "microservices"
  | "socketio"
  | "webrtc"
  | "oauth2"
  | "aws"
  | "java"
  | "multithreading"
  | "oop"
  | "express"
  | "automation"
  | "hrm";

export const tagLabels = {
  three: "Three.js",
  websockets: "WebSockets",
  react: "React",
  redis: "Redis",
  gray: "Gray",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  node: "Node.js",
  next: "Next.js",
  kubernetes: "Kubernetes",
  postgresql: "PostgreSQL",
  ogl: "OGL.js",
  glsl: "GLSL",
  microservices: "Microservices",
  socketio: "Socket.IO",
  webrtc: "WebRTC",
  oauth2: "OAuth2",
  aws: "AWS EC2",
  java: "Java Swing",
  multithreading: "Multithreading",
  oop: "OOP",
  express: "Express.js",
  automation: "Automation",
  hrm: "HRM System",
} as const satisfies Record<TagVariant, string>;
