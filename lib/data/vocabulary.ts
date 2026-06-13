import { VocabWord } from "@/types";
import { LEVEL1 } from "./vocab/level1";
import { LEVEL2 } from "./vocab/level2";
import { LEVEL3 } from "./vocab/level3";
import { LEVEL4 } from "./vocab/level4";
import { LEVEL5 } from "./vocab/level5";
import { LEVEL6 } from "./vocab/level6";

// 分級單字庫：每級 100 個，共 600+ 個（TOPIK 1-6 級）
export const VOCABULARY: VocabWord[] = [
  ...LEVEL1,
  ...LEVEL2,
  ...LEVEL3,
  ...LEVEL4,
  ...LEVEL5,
  ...LEVEL6,
];

export function vocabByLevel(level: number): VocabWord[] {
  return VOCABULARY.filter((v) => v.level === level);
}

export function vocabById(id: string): VocabWord | undefined {
  return VOCABULARY.find((v) => v.id === id);
}
