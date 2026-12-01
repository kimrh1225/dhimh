import { FractalVisual, MatrixVisual, WaveVisual } from "./components/LessonVisuals";
import lessonContent from "./lesson-content.json";
import type { Lesson, LessonAssessment, LessonConcept, LessonCurriculumLink, LessonObjective, LessonPlanStep, LessonResource } from "./types";

type RawLesson = {
  id: number;
  title: string;
  description: string;
  metadata: Record<string, string>;
  overview: string;
  objectives: string[];
  curriculum: LessonCurriculumLink[];
  concepts: string[];
  stages: LessonPlanStep[];
  resources: LessonResource[];
  assessmentIntro: string;
  assessment: LessonAssessment[];
  designNotes: string[];
};

const toneFor = (subject: string) => {
  if (/수학|정보/.test(subject)) return "blue";
  if (/화학|미술|윤리/.test(subject)) return "coral";
  if (/생명|사회|경제/.test(subject)) return "green";
  if (/물리|지구/.test(subject)) return "indigo";
  return "purple";
};

const iconFor = (lesson: Pick<RawLesson, "title" | "description">) => {
  const text = `${lesson.title} ${lesson.description}`;
  if (/태양|잎|생명|물고기|생태|감염|수면/.test(text)) return "leaf";
  if (/그림|평면|미술|표현/.test(text)) return "palette";
  if (/데이터|코드|시뮬레이션|재현/.test(text)) return "cpu";
  if (/행성|우주|파동|물리/.test(text)) return "atom";
  return "function";
};

const namedText = (value: string): { title: string; description: string } => {
  const separator = value.indexOf(":");
  return separator < 0
    ? { title: "", description: value }
    : { title: value.slice(0, separator).trim(), description: value.slice(separator + 1).trim() };
};

const visuals = [<WaveVisual key="wave" />, <MatrixVisual key="matrix" />, <FractalVisual key="fractal" />];

export const curriculumUnits: Record<string, string[]> = {
  수학: ["대수와 함수", "미적분", "기하와 벡터", "확률과 통계", "이산수학"],
  물리학: ["역학과 에너지", "전기와 자기", "파동과 빛", "현대 물리"],
  화학: ["물질의 구조와 결합", "화학 반응과 양적 관계", "화학 평형과 반응 속도", "산화·환원과 전기화학"],
  생명과학: ["세포와 에너지", "유전과 진화", "항상성과 생명 조절", "생태와 환경"],
  지구과학: ["지구의 구조와 변화", "대기와 해양", "천체와 우주", "기후 시스템"],
  정보과학: ["알고리즘과 문제 해결", "자료구조와 데이터", "인공지능과 기계학습", "컴퓨터 네트워크와 보안"],
};

const lessonBrowseCategories: Record<number, { subject: string; unit: string }[]> = {
  1: [
    { subject: "수학", unit: "이산수학" },
    { subject: "생명과학", unit: "세포와 에너지" },
  ],
  2: [
    { subject: "물리학", unit: "역학과 에너지" },
    { subject: "생명과학", unit: "세포와 에너지" },
    { subject: "수학", unit: "대수와 함수" },
  ],
  3: [
    { subject: "화학", unit: "산화·환원과 전기화학" },
    { subject: "물리학", unit: "현대 물리" },
    { subject: "생명과학", unit: "세포와 에너지" },
  ],
  4: [{ subject: "화학", unit: "화학 평형과 반응 속도" }],
  5: [
    { subject: "수학", unit: "미적분" },
    { subject: "생명과학", unit: "항상성과 생명 조절" },
  ],
  6: [
    { subject: "생명과학", unit: "항상성과 생명 조절" },
    { subject: "정보과학", unit: "자료구조와 데이터" },
  ],
  7: [
    { subject: "물리학", unit: "역학과 에너지" },
    { subject: "지구과학", unit: "천체와 우주" },
    { subject: "수학", unit: "대수와 함수" },
  ],
  8: [
    { subject: "화학", unit: "물질의 구조와 결합" },
    { subject: "생명과학", unit: "생태와 환경" },
  ],
  9: [
    { subject: "수학", unit: "확률과 통계" },
    { subject: "생명과학", unit: "항상성과 생명 조절" },
  ],
  10: [
    { subject: "수학", unit: "확률과 통계" },
    { subject: "정보과학", unit: "자료구조와 데이터" },
  ],
  11: [
    { subject: "수학", unit: "미적분" },
    { subject: "생명과학", unit: "생태와 환경" },
  ],
  12: [
    { subject: "수학", unit: "기하와 벡터" },
    { subject: "정보과학", unit: "알고리즘과 문제 해결" },
  ],
};

export const curriculumExplorerSubjects = ["수학", "물리학", "화학", "생명과학", "지구과학", "정보과학"];

export const isSTEMSubject = (name: string) =>
  /^(수학|물리학|화학|생명과학|지구과학|정보과학|정보)(?:$|[（(])/u.test(name);

export const lessons: Lesson[] = (lessonContent as RawLesson[]).map((item, index) => {
  const subjectNames = (item.metadata["교과 태그"] ?? "")
    .split(" · ")
    .map((name) => name.trim())
    .filter(Boolean);
  const [time, lessonType = ""] = (item.metadata["총 시간 · 유형"] ?? "").split(" · ");
  const [difficulty = "", participants = ""] = (item.metadata["난이도 · 권장 인원"] ?? "").split(" · ");
  const [preparationTime = ""] = (item.metadata["준비 시간 · 활동 자료"] ?? "").split(" · ");

  return {
    id: item.id,
    title: item.title,
    description: item.description,
    subjects: subjectNames.map((name) => ({ name, tone: toneFor(name) })),
    grade: item.metadata["대상"] ?? "",
    time: time ?? "",
    lessonType,
    difficulty,
    participants,
    preparationTime,
    browseCurriculum: lessonBrowseCategories[item.id] ?? [],
    accent: ["blue", "amber", "purple", "coral", "green", "teal"][index % 6],
    visual: visuals[index % visuals.length],
    overview: item.overview,
    objectives: item.objectives.map((objective): LessonObjective => namedText(objective)),
    curriculum: item.curriculum,
    concepts: item.concepts.map((concept): LessonConcept => namedText(concept)),
    stages: item.stages,
    resources: item.resources,
    assessmentIntro: item.assessmentIntro,
    assessment: item.assessment,
    designNotes: item.designNotes,
  };
});

const themeLessonIds = [1, 3, 4, 7, 9, 12];
export const themes = themeLessonIds
  .map((id) => lessons.find((lesson) => lesson.id === id))
  .filter((lesson): lesson is Lesson => Boolean(lesson))
  .map((lesson) => ({
    icon: iconFor(lesson),
    subjects: lesson.subjects.filter((subject) => isSTEMSubject(subject.name)).map((subject) => subject.name).join(" × "),
    title: lesson.title,
    searchTerm: lesson.title,
    count: 1,
    tone: lesson.subjects[0]?.tone ?? "indigo",
  }));

export const recentPlans = lessons.slice(0, 3).map((lesson) => ({
  lesson,
  title: lesson.title,
  pair: lesson.subjects.filter((subject) => isSTEMSubject(subject.name)).map((subject) => subject.name).join(" × "),
  tone: lesson.subjects[0]?.tone ?? "indigo",
}));

const iconBySubject: Record<string, string> = {
  수학: "function",
  물리학: "atom",
  화학: "flask",
  생명과학: "leaf",
  지구과학: "atom",
  정보과학: "cpu",
};

export const curricula = ["수학", "물리학", "화학", "생명과학", "정보과학"]
  .map((name) => {
    const lessonsForSubject = lessons.filter((lesson) =>
      lesson.browseCurriculum?.some((link) => link.subject === name),
    );
    const units = curriculumUnits[name];
    return {
      name,
      icon: iconBySubject[name] ?? "star",
      detail: units.slice(0, 3).join(" · "),
      count: lessonsForSubject.length,
      tone: toneFor(name),
    };
  });
