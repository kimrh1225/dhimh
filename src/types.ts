import type { ReactNode } from "react";

export type LessonSubject = { name: string; tone: string };

export type Lesson = {
  id: number;
  title: string;
  description: string;
  subjects: LessonSubject[];
  grade: string;
  time: string;
  teacher: string;
  rating: string;
  saves: number;
  accent: string;
  visual: ReactNode;
};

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
