export const social = [
  { url: "mailto:tranmanhkhai2004@gmail.com", name: "mail" },
  { url: "https://github.com/dlexo09", name: "github" },
  { url: "https://www.linkedin.com/in/dlexo09/", name: "linkedin" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
