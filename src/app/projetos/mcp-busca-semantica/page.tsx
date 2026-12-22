import type { Metadata } from "next";
import { Background3D } from "@/components/Background3D";
import { Overlay } from "@/components/Overlay";
import { McpCaseStudy } from "@/components/case-study/McpCaseStudy";
import pt from "@/i18n/messages/pt.json";
import { baseOpenGraph, OG_IMAGE_PATH } from "@/lib/seo";

const TITLE = "Servidor MCP com busca semântica — Protótipo local";

const DESCRIPTION = pt["mcp.seo.description"];

export const metadata: Metadata = {
  title: pt["mcp.seo.title"],
  description: DESCRIPTION,
  // Spread for the same reason as the escuta… page: page metadata merges
  // shallowly and would drop the inherited image, siteName and locale.
  openGraph: {
    ...baseOpenGraph,
    title: TITLE,
    description: DESCRIPTION,
    url: "/projetos/mcp-busca-semantica",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
};

export default function McpCaseStudyPage() {
  return (
    <>
      <Background3D mode="soft" />
      <Overlay />
      <McpCaseStudy />
    </>
  );
}
