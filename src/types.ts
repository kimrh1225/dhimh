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
};

export type LessonDraft = {
  title: string;
  grade: string;
  primary: string;
  secondary: string;
  duration: string;
  intro: string;
  unit: string;
};

export type LessonEditorForm = {
  title: string;
  grade: string;
  primary: string;
  secondary: string;
  unit: string;
  duration: string;
  type: string;
  intro: string;
  primaryConcept: string;
  secondaryConcept: string;
  connection: string;
  objectives: string;
  prerequisite: string;
  activityName: string;
  activityPurpose: string;
  procedure: string;
  question: string;
  output: string;
  extension: string;
  assessment: string;
  criteria: string;
  notes: string;
  visibility: string;
  tags: string;
};
