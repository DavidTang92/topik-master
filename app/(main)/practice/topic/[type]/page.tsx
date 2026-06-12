import TopicClient from "./TopicClient";

export function generateStaticParams() {
  return [{ type: "listening" }, { type: "reading" }, { type: "writing" }];
}

export default function TopicPracticePage() {
  return <TopicClient />;
}
