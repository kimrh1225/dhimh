import type { ReactNode } from "react";

export type LessonSubject = { name: string; tone: string };

export type Lesson = {
  id: number;
  title: string;
  description: string;
  subjects: LessonSubject[];
  grade: string;
  time: string;
  teacher?: string;
  rating?: string;
  saves?: number;
  accent: string;
  visual: ReactNode;
  lessonType?: string;
  difficulty?: string;
  participants?: string;
  preparationTime?: string;
  overview?: string;
  objectives?: LessonObjective[];
  curriculum?: LessonCurriculumLink[];
  browseCurriculum?: { subject: string; unit: string }[];
  concepts?: LessonConcept[];
  stages?: LessonPlanStep[];
  resources?: LessonResource[];
  assessmentIntro?: string;
  assessment?: LessonAssessment[];
  designNotes?: string[];
};

export type LessonObjective = { title: string; description: string };
export type LessonCurriculumLink = { subject: string; unit: string; content: string };
export type LessonConcept = { title: string; description: string };
export type LessonPlanStep = {
  stage: string;
  activity: string;
  question: string;
  description: string;
};
export type LessonAssessment = { criterion: string; description: string };

export type LibraryEntry = {
  id: string;
  lesson: Lesson;
  kind: string;
  edited: string;
  status: string;
  draft?: LessonDraft;
};

export type LessonSubjectDetail = {
  id: string;
  name: string;
  unit: string;
  concept: string;
};

export type LessonStage = {
  name: string;
  time: string;
  teacher: string;
  student: string;
  materials: string;
  note: string;
};

export type LessonResourceKind = "활동지" | "데이터셋" | "코드" | "시뮬레이션" | "참고문헌" | "기타";

export type LessonResource = {
  id: string;
  kind: LessonResourceKind;
  title: string;
  description: string;
  url: string;
  code?: string;
  file?: File;
};

export type LessonDraft = {
  form: LessonEditorForm;
  stages: LessonStage[];
};

export type LessonEditorForm = {
  title: string;
  grade: string;
  subjects: LessonSubjectDetail[];
  duration: string;
  type: string;
  intro: string;
  connection: string;
  objectives: string;
  prerequisite: string;
  activityName: string;
  activityPurpose: string;
  procedure: string;
  question: string;
  output: string;
  extension: string;
  supportStrategies: string;
  safetyNotes: string;
  ethicsNotes: string;
  resources: LessonResource[];
  assessment: string;
  criteria: string;
  notes: string;
  tags: string;
};
