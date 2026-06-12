import { EXAMS } from "@/lib/data/exams";
import ExamClient from "./ExamClient";

export function generateStaticParams() {
  return EXAMS.map((e) => ({ id: e.id }));
}

export default function ExamPage() {
  return <ExamClient />;
}
