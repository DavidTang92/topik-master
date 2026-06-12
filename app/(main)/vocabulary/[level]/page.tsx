import VocabLevelClient from "./VocabLevelClient";

export function generateStaticParams() {
  return [1, 2, 3, 4, 5, 6].map((lv) => ({ level: String(lv) }));
}

export default function VocabLevelPage() {
  return <VocabLevelClient />;
}
