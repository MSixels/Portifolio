import type { Metadata } from "next";
import { Background3D } from "@/components/Background3D";
import { Overlay } from "@/components/Overlay";
import { McpCaseStudy } from "@/components/case-study/McpCaseStudy";
import { baseOpenGraph, OG_IMAGE_PATH } from "@/lib/seo";

const TITLE = "Servidor MCP com busca semântica — Protótipo local";

const DESCRIPTION =
  "Protótipo local, com dados fictícios: um servidor MCP em Go que deixa uma IA consultar agenda e palestras com Postgres (RLS), pgvector e BGE-M3 rodando no próprio PC.";

export const metadata: Metadata = {
  title: "Servidor MCP com busca semântica | Matheus Sixel",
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
