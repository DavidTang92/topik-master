import { GRAMMAR } from "@/lib/data/grammar";
import GrammarDetailClient from "./GrammarDetailClient";

export function generateStaticParams() {
  return GRAMMAR.map((g) => ({ id: g.id }));
}

export default function GrammarDetailPage() {
  return <GrammarDetailClient />;
}
