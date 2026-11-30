import { useState } from "react";
import { Icon } from "../components/Icon";
import { Badge, WaveVisual } from "../components/LessonVisuals";
import type {
  Lesson,
  LessonDraft,
  LessonEditorForm,
  LessonResource,
  LessonResourceKind,
  LessonStage,
} from "../types";

const editorSteps = [
  { title: "기본 정보", short: "수업의 기본 내용을 입력해요" },
  { title: "융합 개념 및 학습 목표", short: "교과 간 연결을 설계해요" },
  { title: "교수학습과정안", short: "50분 수업 흐름을 구성해요" },
  { title: "학생 활동 및 자료", short: "활동 자료와 출처를 정리해요" },
  { title: "차별화·안전·윤리", short: "다양한 학습자와 운영 유의점을 살펴요" },
  { title: "평가 및 공유 설정", short: "평가 기준과 공개 범위를 정해요" },
];

type EditorStringField = {
  [Key in keyof LessonEditorForm]: LessonEditorForm[Key] extends string ? Key : never;
}[keyof LessonEditorForm];

const stageRecommendations: LessonStage[][] = [
  [
    { name: "도입", time: "5분", teacher: "주제와 관련된 짧은 사례를 제시하고 관찰할 점을 안내합니다.", student: "사례를 살펴보고 알고 있는 내용과 궁금한 점을 나눕니다.", materials: "도입 자료, 기록지", note: "학생의 사전 경험을 존중하고 정답을 먼저 제시하지 않습니다." },
    { name: "개념 탐구", time: "10분", teacher: "핵심 개념을 설명하고 간단한 예시로 이해를 돕습니다.", student: "예시를 분석하고 개념을 자신의 말로 정리합니다.", materials: "개념 요약 자료", note: "핵심 용어를 확인하고 어려운 용어는 풀어서 설명합니다." },
    { name: "모둠 탐구", time: "25분", teacher: "모둠별 탐구를 안내하고 관찰과 추론을 돕는 질문을 합니다.", student: "역할을 나누어 자료를 살펴보고 근거와 결과를 기록합니다.", materials: "탐구 자료, 필기 도구", note: "모든 학생이 역할을 맡고 참여할 수 있도록 살핍니다." },
    { name: "정리 및 성찰", time: "10분", teacher: "모둠 결과를 공유하게 하고 핵심 내용을 정리합니다.", student: "결과를 발표하고 새롭게 알게 된 점이나 남은 질문을 씁니다.", materials: "공유 화면 또는 발표 자료", note: "결과뿐 아니라 탐구 과정과 근거도 함께 돌아봅니다." },
  ],
  [
    { name: "문제 제시", time: "5분", teacher: "수업 주제와 연결되는 생활 속 문제 상황을 제시합니다.", student: "문제 상황에서 해결해야 할 점을 찾아 질문을 만듭니다.", materials: "문제 상황 자료", note: "특정 배경지식이 없어도 문제를 이해할 수 있도록 안내합니다." },
    { name: "탐구 계획", time: "10분", teacher: "탐구 절차와 자료 활용 방법을 안내합니다.", student: "모둠별로 역할과 해결 절차를 정합니다.", materials: "탐구 계획서", note: "계획이 지나치게 복잡해지지 않도록 범위를 조정합니다." },
    { name: "해결 활동", time: "25분", teacher: "필요한 자료를 제공하고 중간 점검 질문을 합니다.", student: "자료를 분석해 해결안을 만들고 근거를 정리합니다.", materials: "활동 자료, 모둠 기록지", note: "서로 다른 해결안이 나올 수 있음을 열어 둡니다." },
    { name: "공유 및 피드백", time: "10분", teacher: "모둠 발표와 동료 피드백을 진행합니다.", student: "해결안과 근거를 공유하고 피드백을 반영합니다.", materials: "발표 자료, 피드백 카드", note: "사람이 아닌 아이디어와 근거에 초점을 두도록 합니다." },
  ],
  [
    { name: "질문 열기", time: "5분", teacher: "주제에 대한 열린 질문을 제시합니다.", student: "개인 생각을 간단히 적고 서로 다른 관점을 확인합니다.", materials: "질문 카드", note: "다양한 관점이 안전하게 표현되도록 대화 규칙을 세웁니다." },
    { name: "자료 살펴보기", time: "10분", teacher: "비교할 자료와 출처를 안내합니다.", student: "자료의 핵심 정보와 관점을 표시합니다.", materials: "읽기 자료, 표시 도구", note: "자료의 출처와 사실·의견의 차이를 확인합니다." },
    { name: "근거 토론", time: "25분", teacher: "주장을 뒷받침하는 근거를 묻고 토론을 돕습니다.", student: "주장과 근거를 연결해 의견을 나누고 반론을 검토합니다.", materials: "토론 기록지", note: "발언 기회가 고르게 돌아가도록 조정합니다." },
    { name: "개별 정리", time: "10분", teacher: "토론의 쟁점을 요약하고 성찰을 안내합니다.", student: "자신의 생각이 어떻게 달라졌는지 근거와 함께 기록합니다.", materials: "성찰 기록지", note: "의견 변화 자체를 정답이나 오답으로 평가하지 않습니다." },
  ],
];

const activityRecommendations = [
  {
    activityName: "관찰하고 개념 찾기",
    activityPurpose: "구체적인 사례에서 공통된 특징을 찾아 핵심 개념과 연결합니다.",
    procedure: "사례 관찰 → 개인별 특징 기록 → 모둠별 비교 → 공통점과 차이 정리",
    question: "관찰한 사례들에서 공통으로 나타나는 특징은 무엇인가요?",
    output: "관찰 기록과 핵심 개념 설명",
    extension: "조건이 다른 사례를 추가해 같은 설명이 적용되는지 비교합니다.",
    resource: { kind: "활동지" as const, title: "관찰 및 개념 정리 활동지", description: "관찰한 내용, 공통점, 핵심 개념을 기록하는 활동지 예시입니다." },
  },
  {
    activityName: "자료로 문제 해결하기",
    activityPurpose: "자료를 분석해 문제에 대한 해결안을 근거와 함께 제안합니다.",
    procedure: "문제 확인 → 자료에서 근거 찾기 → 모둠별 해결안 작성 → 근거 점검 및 보완",
    question: "자료의 어떤 근거가 제안한 해결안을 가장 잘 뒷받침하나요?",
    output: "근거를 포함한 모둠별 해결안",
    extension: "조건이나 관점이 달라졌을 때 해결안이 어떻게 바뀌는지 비교합니다.",
    resource: { kind: "데이터셋" as const, title: "탐구용 자료 묶음", description: "핵심 정보를 확인하고 해결안의 근거를 찾기 위한 자료 예시입니다." },
  },
  {
    activityName: "모둠별 설명 모델 만들기",
    activityPurpose: "탐구 결과를 정리해 다른 사람이 이해할 수 있는 설명 모델로 표현합니다.",
    procedure: "결과 정리 → 핵심 관계 선택 → 설명 모델 제작 → 동료 검토 후 수정",
    question: "우리의 설명 모델은 결과를 얼마나 잘 설명하며, 어떤 한계가 있나요?",
    output: "설명 모델과 근거를 담은 짧은 발표",
    extension: "새로운 사례에 모델을 적용하고 설명이 어려운 부분을 개선합니다.",
    resource: { kind: "참고문헌" as const, title: "추가 탐구 참고 자료", description: "수업 주제와 관련된 배경 지식 및 후속 탐구 자료 예시입니다." },
  },
];

function EditorField({
  form,
  update,
  label,
  field,
  placeholder,
  multiline = false,
  hint,
  className = "",
}: {
  form: LessonEditorForm;
  update: (field: EditorStringField, value: string) => void;
  label: string;
  field: EditorStringField;
  placeholder?: string;
  multiline?: boolean;
  hint?: string;
  className?: string;
}) {
  return (
    <label className={`editor-field ${multiline ? "wide" : ""} ${className}`}>
      <span>{label}</span>
      {multiline ? (
        <textarea
          value={form[field]}
          onChange={(event) => update(field, event.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <input
          value={form[field]}
          onChange={(event) => update(field, event.target.value)}
          placeholder={placeholder}
        />
      )}
      {hint && <small>{hint}</small>}
    </label>
  );
}

export default function LessonEditor({
  initialLesson,
  initialDraft,
  onSaveDraft,
  onClose,
  onNotify,
}: {
  initialLesson?: Lesson;
  initialDraft?: LessonDraft;
  onSaveDraft: (draft: LessonDraft, existingId?: string) => string;
  onClose: () => void;
  onNotify: (message: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");
  const [savedDraftId, setSavedDraftId] = useState<string | undefined>();
  const [form, setForm] = useState<LessonEditorForm>(() => {
    const sourceGrade = initialDraft?.form.grade ?? initialLesson?.grade ?? "1학년";
    const grade = sourceGrade.includes("3") ? "3학년" : sourceGrade.includes("2") ? "2학년" : "1학년";
    return initialDraft?.form ? { ...initialDraft.form, grade } : ({
    title: initialLesson?.title ?? "",
    grade,
    subjects: initialLesson?.subjects.length
      ? initialLesson.subjects.map((subject, index) => ({
          id: `subject-${index}`,
          name: subject.name,
          unit: "",
          concept: "",
        }))
      : [
          { id: "subject-1", name: "", unit: "", concept: "" },
          { id: "subject-2", name: "", unit: "", concept: "" },
        ],
    duration: "50분",
    type: "탐구·실험 중심",
    intro: "",
    connection: "",
    objectives: "",
    prerequisite: "",
    activityName: "",
    activityPurpose: "",
    procedure: "",
    question: "",
    output: "",
    extension: "",
    supportStrategies: "",
    safetyNotes: "",
    ethicsNotes: "",
    resources: [],
    assessment: "",
    criteria: "",
    notes: "",
    tags: initialLesson?.subjects.map((subject) => subject.name).join(", ") ?? "",
    });
  });
  const [stages, setStages] = useState<LessonStage[]>(() => initialDraft?.stages ?? [
    { name: "도입", time: "5분", teacher: "", student: "", materials: "", note: "" },
    { name: "개념 탐구", time: "10분", teacher: "", student: "", materials: "", note: "" },
    { name: "학생 주도 탐구", time: "25분", teacher: "", student: "", materials: "", note: "" },
    { name: "정리 및 성찰", time: "10분", teacher: "", student: "", materials: "", note: "" },
  ]);

  const update = (key: EditorStringField, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));
  const updateSubject = (id: string, key: "name" | "unit" | "concept", value: string) =>
    setForm((current) => ({
      ...current,
      subjects: current.subjects.map((subject) =>
        subject.id === id ? { ...subject, [key]: value } : subject,
      ),
    }));
  const updateResource = (id: string, key: "title" | "description" | "url", value: string) =>
    setForm((current) => ({
      ...current,
      resources: current.resources.map((resource) =>
        resource.id === id ? { ...resource, [key]: value } : resource,
      ),
    }));
  const addResource = () =>
    setForm((current) => ({
      ...current,
      resources: [
        ...current.resources,
        { id: `resource-${Date.now()}`, kind: "활동지", title: "", description: "", url: "" },
      ],
    }));
  const recommendCurrentStep = () => {
    const requiredFields = [
      form.title,
      form.grade,
      form.duration,
      form.type,
      form.intro,
      form.connection,
      form.objectives,
      form.prerequisite,
      ...form.subjects.flatMap((subject) => [subject.name, subject.unit, subject.concept]),
    ];
    if (!requiredFields.every((value) => value.trim())) {
      window.alert(
        "AI 추천을 받으려면 Step 1과 Step 2의 모든 입력란을 먼저 채워 주세요. 선수학습 요소가 없다면 '해당 없음'이라고 적어 주세요.",
      );
      return;
    }

    if (step === 2) {
      const recommendation = stageRecommendations[Math.floor(Math.random() * stageRecommendations.length)];
      if (!stages.length) {
        setStages(recommendation);
        onNotify("수업 단계 예시를 추가했어요. 수업에 맞게 수정해 주세요.");
        return;
      }
      const stageFields: (keyof LessonStage)[] = ["name", "time", "teacher", "student", "materials", "note"];
      const hasEmptyFields = stages.some((stage) => stageFields.some((key) => !stage[key].trim()));
      if (!hasEmptyFields) {
        onNotify("추천을 넣을 빈 입력란이 없어요.");
        return;
      }
      setStages((current) => current.map((stage, index) => {
        const suggestion = recommendation[index % recommendation.length];
        return {
          name: stage.name.trim() ? stage.name : suggestion.name,
          time: stage.time.trim() ? stage.time : suggestion.time,
          teacher: stage.teacher.trim() ? stage.teacher : suggestion.teacher,
          student: stage.student.trim() ? stage.student : suggestion.student,
          materials: stage.materials.trim() ? stage.materials : suggestion.materials,
          note: stage.note.trim() ? stage.note : suggestion.note,
        };
      }));
      onNotify("빈 입력란에 추천 예시를 채웠어요. 수업에 맞게 다듬어 주세요.");
      return;
    }

    const recommendation = activityRecommendations[Math.floor(Math.random() * activityRecommendations.length)];
    const activityKeys = ["activityName", "activityPurpose", "procedure", "question", "output", "extension"] as const;
    const hasEmptyActivity = activityKeys.some((key) => !form[key].trim());
    const hasEmptyResource = form.resources.some((resource) => !resource.title.trim() || !resource.description.trim());
    if (!hasEmptyActivity && form.resources.length > 0 && !hasEmptyResource) {
      onNotify("추천을 넣을 빈 입력란이 없어요.");
      return;
    }
    setForm((current) => ({
      ...current,
      activityName: current.activityName.trim() ? current.activityName : recommendation.activityName,
      activityPurpose: current.activityPurpose.trim() ? current.activityPurpose : recommendation.activityPurpose,
      procedure: current.procedure.trim() ? current.procedure : recommendation.procedure,
      question: current.question.trim() ? current.question : recommendation.question,
      output: current.output.trim() ? current.output : recommendation.output,
      extension: current.extension.trim() ? current.extension : recommendation.extension,
      resources: current.resources.length
        ? current.resources.map((resource) => ({
            ...resource,
            title: resource.title.trim() ? resource.title : recommendation.resource.title,
            description: resource.description.trim() ? resource.description : recommendation.resource.description,
          }))
        : [{ ...recommendation.resource, id: `resource-${Date.now()}`, url: "" }],
    }));
    onNotify("빈 입력란에 추천 예시를 채웠어요. 수업에 맞게 다듬어 주세요.");
  };
  const next = () => {
    if (step === 0 && !form.title.trim()) {
      setError("수업 제목은 꼭 입력해 주세요.");
      return;
    }
    setError("");
    if (step < editorSteps.length - 1) setStep(step + 1);
  };
  const updateStage = (index: number, key: string, value: string) =>
    setStages((current) =>
      current.map((item, itemIndex) => (itemIndex === index ? { ...item, [key]: value } : item)),
    );
  const moveStage = (index: number, direction: number) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= stages.length) return;
    setStages((current) => {
      const copy = [...current];
      [copy[index], copy[nextIndex]] = [copy[nextIndex], copy[index]];
      return copy;
    });
  };

  return (
    <div className="editor-overlay" role="dialog" aria-modal="true" aria-label="수업안 만들기">
      <header className="editor-top">
        <button className="detail-brand" onClick={onClose}>
          <span className="brand-mark">
            <i />
            <i />
            <i />
          </span>
          수업안 만들기
        </button>
        <div className="editor-top-actions">
          <span>마지막 저장 방금 전</span>
          <button
            className="editor-ghost"
            onClick={() => setSavedDraftId(onSaveDraft({ form, stages }, savedDraftId))}
          >
            임시 저장
          </button>
          <button className="editor-preview-button" onClick={() => setPreview(!preview)}>
            <Icon name="search" size={15} />
            {preview ? "편집으로 돌아가기" : "미리보기"}
          </button>
          <button className="close-button" onClick={onClose} aria-label="편집기 닫기">
            <Icon name="x" size={21} />
          </button>
        </div>
      </header>

      <div className="editor-progress">
        {editorSteps.map((item, index) => (
          <button
            className={`${index === step ? "active" : ""} ${index < step ? "complete" : ""}`}
            onClick={() => setStep(index)}
            key={item.title}
          >
            <span>{index < step ? <Icon name="check" size={13} /> : index + 1}</span>
            <div>
              <small>STEP {index + 1}</small>
              <b>{item.title}</b>
            </div>
            {index < editorSteps.length - 1 && <i />}
          </button>
        ))}
      </div>

      <div className={`editor-workspace ${preview ? "preview-mode" : ""}`}>
        {!preview && (
          <main className="editor-form">
            <div className="editor-form-heading">
              <span>STEP {step + 1}</span>
              <h1>{editorSteps[step].title}</h1>
              <p>{editorSteps[step].short}. 작성 내용은 언제든 수정할 수 있어요.</p>
            </div>
            {(step === 2 || step === 3) && (
              <div className="ai-recommend-row">
                <span>Step 1·2의 필수 입력을 확인한 뒤 예시 중 하나를 적용해요.</span>
                <button type="button" className="ai-recommend-button" onClick={recommendCurrentStep}>
                  <Icon name="star" size={15} /> AI 추천
                </button>
              </div>
            )}

            {step === 0 && (
              <div className="editor-fields">
                <EditorField form={form} update={update}
                  className="wide"
                  label="수업 제목 *"
                  field="title"
                  placeholder="예: 해바라기는 왜 137.5°를 고를까?"
                />
                <label className="editor-field">
                  <span>대상 학년</span>
                  <select value={form.grade} onChange={(event) => update("grade", event.target.value)}>
                    {["1학년", "2학년", "3학년"].map((grade) => <option key={grade}>{grade}</option>)}
                  </select>
                </label>
                <EditorField form={form} update={update} label="예상 수업 시간" field="duration" />
                <div className="subject-entry-list wide">
                  <div className="repeatable-heading">
                    <div>
                      <b>융합 교과와 교육과정</b>
                      <small>교과별 단원과 핵심 개념을 각각 입력해 주세요.</small>
                    </div>
                    <button
                      type="button"
                      className="repeatable-add"
                      onClick={() => setForm((current) => ({
                        ...current,
                        subjects: [...current.subjects, {
                          id: `subject-${Date.now()}`,
                          name: "",
                          unit: "",
                          concept: "",
                        }],
                      }))}
                    >
                      <Icon name="plus" size={15} /> 교과 추가
                    </button>
                  </div>
                  {form.subjects.map((subject, index) => (
                    <article className="subject-entry" key={subject.id}>
                      <div className="subject-entry-title">
                        <b>교과 {index + 1}</b>
                        {form.subjects.length > 1 && (
                          <button
                            type="button"
                            aria-label={`교과 ${index + 1} 삭제`}
                            onClick={() => setForm((current) => ({
                              ...current,
                              subjects: current.subjects.filter((item) => item.id !== subject.id),
                            }))}
                          >삭제</button>
                        )}
                      </div>
                      <div className="subject-entry-fields">
                        <label className="editor-field">
                          <span>교과명</span>
                          <input value={subject.name} onChange={(event) => updateSubject(subject.id, "name", event.target.value)} placeholder="예: 물리학" />
                        </label>
                        <label className="editor-field">
                          <span>교육과정 단원</span>
                          <input value={subject.unit} onChange={(event) => updateSubject(subject.id, "unit", event.target.value)} placeholder="예: 역학과 에너지" />
                        </label>
                        <label className="editor-field wide">
                          <span>핵심 개념·이 수업에서의 기여</span>
                          <textarea value={subject.concept} onChange={(event) => updateSubject(subject.id, "concept", event.target.value)} placeholder="이 교과의 개념과 방법이 수업에 어떻게 기여하는지 적어 주세요." />
                        </label>
                      </div>
                    </article>
                  ))}
                </div>
                <EditorField form={form} update={update} className="wide"
                  label="수업 유형" field="type" />
                <EditorField form={form} update={update}
                  label="수업 소개"
                  field="intro"
                  multiline
                  placeholder="선생님들이 수업의 핵심을 빠르게 이해할 수 있도록 소개해 주세요."
                  hint="수업의 교육적 의미와 학생들이 경험할 활동을 함께 적어보세요."
                />
              </div>
            )}
            {step === 1 && (
              <div className="editor-fields">
                <EditorField form={form} update={update}
                  label="교과 간 연결 설명"
                  field="connection"
                  multiline
                  placeholder="각 교과의 개념과 방법이 수업 안에서 어떻게 연결되어 하나의 탐구로 이어지는지 설명해 주세요."
                />
                <EditorField form={form} update={update}
                  label="학습 목표"
                  field="objectives"
                  multiline
                  placeholder={
                    "학생은 주파수와 음높이의 관계를 설명할 수 있다.\n학생은 배음과 공명 현상으로 악기의 소리를 분석할 수 있다."
                  }
                />
                <EditorField form={form} update={update}
                  label="선수학습 요소"
                  field="prerequisite"
                  multiline
                  placeholder="수업 전 학생들이 알고 있어야 할 개념을 적어주세요."
                />
              </div>
            )}
            {step === 2 && (
              <div className="stage-editor">
                <div className="stage-summary">
                  <b>수업 단계 {stages.length}개</b>
                  <span>
                    총{" "}
                    {stages.reduce((total, item) => total + Number.parseInt(item.time || "0"), 0)}분
                  </span>
                </div>
                {stages.map((stage, index) => (
                  <article className="stage-form" key={`${stage.name}-${index}`}>
                    <div className="stage-form-head">
                      <span>{index + 1}</span>
                      <input
                        value={stage.name}
                        aria-label="단계명"
                        onChange={(event) => updateStage(index, "name", event.target.value)}
                      />
                      <input
                        className="stage-time"
                        value={stage.time}
                        aria-label="소요 시간"
                        onChange={(event) => updateStage(index, "time", event.target.value)}
                      />
                      <button onClick={() => moveStage(index, -1)} aria-label="위로 이동">
                        ↑
                      </button>
                      <button onClick={() => moveStage(index, 1)} aria-label="아래로 이동">
                        ↓
                      </button>
                      <button
                        onClick={() =>
                          setStages((current) =>
                            current.filter((_, itemIndex) => itemIndex !== index),
                          )
                        }
                        aria-label="단계 삭제"
                      >
                        <Icon name="x" size={15} />
                      </button>
                    </div>
                    <div className="stage-fields">
                      {[
                        ["teacher", "교사 활동"],
                        ["student", "학생 활동"],
                        ["materials", "준비물"],
                        ["note", "지도 시 유의사항"],
                      ].map(([key, label]) => (
                        <label key={key}>
                          <span>{label}</span>
                          <textarea
                            value={stage[key as keyof typeof stage]}
                            onChange={(event) => updateStage(index, key, event.target.value)}
                            placeholder={`${label}을 입력해 주세요.`}
                          />
                        </label>
                      ))}
                    </div>
                  </article>
                ))}
                <button
                  className="add-stage"
                  onClick={() =>
                    setStages((current) => [
                      ...current,
                      {
                        name: "새 단계",
                        time: "5분",
                        teacher: "",
                        student: "",
                        materials: "",
                        note: "",
                      },
                    ])
                  }
                >
                  <Icon name="plus" size={16} /> 수업 단계 추가
                </button>
              </div>
            )}
            {step === 3 && (
              <div className="editor-fields">
                <EditorField form={form} update={update}
                  label="활동명"
                  field="activityName"
                  placeholder="예: 화음을 눈으로 관찰하기"
                />
                <EditorField form={form} update={update} label="활동 목적" field="activityPurpose" />
                <EditorField form={form} update={update} label="활동 절차" field="procedure" multiline />
                <EditorField form={form} update={update} label="탐구 질문" field="question" multiline />
                <EditorField form={form} update={update} label="예상 결과물" field="output" multiline />
                <EditorField form={form} update={update}
                  label="심화 활동"
                  field="extension"
                  multiline
                  placeholder="서로 다른 악기의 배음 구조를 분석하고, 음색 차이를 설명하는 모델을 설계해보세요."
                />
                <section className="resource-list-editor wide">
                  <div className="repeatable-heading">
                    <div>
                      <b>활동 자료와 참고 출처</b>
                      <small>자료 종류별로 제목, 설명, 링크를 추가할 수 있어요.</small>
                    </div>
                    <button type="button" className="repeatable-add" onClick={addResource}>
                      <Icon name="plus" size={15} /> 자료 추가
                    </button>
                  </div>
                  {form.resources.map((resource, index) => (
                    <article className="resource-entry" key={resource.id}>
                      <div className="resource-entry-heading">
                        <b>자료 {index + 1}</b>
                        <button
                          type="button"
                          aria-label={`자료 ${index + 1} 삭제`}
                          onClick={() => setForm((current) => ({
                            ...current,
                            resources: current.resources.filter((item) => item.id !== resource.id),
                          }))}
                        >삭제</button>
                      </div>
                      <div className="resource-entry-fields">
                        <label className="editor-field">
                          <span>자료 유형</span>
                          <select
                            value={resource.kind}
                            onChange={(event) => setForm((current) => ({
                              ...current,
                              resources: current.resources.map((item) => item.id === resource.id
                                ? { ...item, kind: event.target.value as LessonResourceKind }
                                : item),
                            }))}
                          >
                            {["활동지", "데이터셋", "코드", "시뮬레이션", "참고문헌", "기타"].map((kind) => (
                              <option key={kind} value={kind}>{kind}</option>
                            ))}
                          </select>
                        </label>
                        <label className="editor-field">
                          <span>자료 제목</span>
                          <input value={resource.title} onChange={(event) => updateResource(resource.id, "title", event.target.value)} placeholder="예: 학생용 탐구 활동지" />
                        </label>
                        <label className="editor-field wide">
                          <span>설명·출처·링크</span>
                          <textarea value={resource.description} onChange={(event) => updateResource(resource.id, "description", event.target.value)} placeholder="자료의 활용 방법과 출처를 적어 주세요." />
                        </label>
                        <label className="editor-field wide">
                          <span>웹 주소</span>
                          <input type="url" value={resource.url} onChange={(event) => updateResource(resource.id, "url", event.target.value)} placeholder="https:// 또는 파일 공유 링크" />
                        </label>
                        <label className="editor-field wide resource-file-field">
                          <span>파일 첨부</span>
                          <input
                            type="file"
                            onChange={(event) => {
                              const file = event.target.files?.[0];
                              if (file) {
                                setForm((current) => ({
                                  ...current,
                                  resources: current.resources.map((item) => item.id === resource.id
                                    ? { ...item, file }
                                    : item),
                                }));
                              }
                            }}
                          />
                          {resource.file && <small>첨부됨: {resource.file.name}</small>}
                        </label>
                      </div>
                    </article>
                  ))}
                  {!form.resources.length && <p className="resource-empty">아직 추가한 자료가 없어요. 활동지, 데이터셋, 코드, 시뮬레이션, 참고문헌을 등록해 보세요.</p>}
                </section>
              </div>
            )}
            {step === 4 && (
              <div className="editor-fields">
                <EditorField
                  form={form}
                  update={update}
                  label="차별화·학습 지원 전략"
                  field="supportStrategies"
                  multiline
                  placeholder="예: 개념 정리가 필요한 학생에게는 분석 그래프와 단계별 안내를 제공하고, 빠른 학생은 다른 데이터를 비교하게 합니다."
                  hint="선수학습 수준, 접근성, 대체 자료, 심화 과제 등 학생별 지원을 적어 주세요."
                />
                <EditorField
                  form={form}
                  update={update}
                  label="안전 유의사항"
                  field="safetyNotes"
                  multiline
                  placeholder="실험 도구, 시료, 현장 활동, 디지털 기기 사용 시 필요한 안전 안내를 적어 주세요."
                />
                <EditorField
                  form={form}
                  update={update}
                  label="윤리·개인정보 고려"
                  field="ethicsNotes"
                  multiline
                  placeholder="학생 데이터 익명화와 자율 참여, 민감한 주제의 토론 원칙, 자료 인용 기준 등을 적어 주세요."
                />
              </div>
            )}
            {step === 5 && (
              <div className="editor-fields">
                <EditorField form={form} update={update}
                  label="평가 방법"
                  field="assessment"
                  multiline
                  placeholder="관찰 평가, 모둠 산출물 평가, 자기 성찰 등"
                />
                <EditorField form={form} update={update}
                  label="평가 기준"
                  field="criteria"
                  multiline
                  placeholder="추론, 탐구, 창의성, 융합적 이해를 중심으로 작성해 주세요."
                />
                <EditorField form={form} update={update} label="교사 참고사항" field="notes" multiline />
                <EditorField form={form} update={update} label="태그" field="tags" hint="쉼표로 구분해 주세요." />
                <div className="publish-check">
                  <span>
                    <Icon name="check" size={16} />
                  </span>
                  <div>
                    <b>게시 전 확인</b>
                    <p>학생 개인정보나 저작권이 있는 자료가 포함되지 않았는지 확인해 주세요.</p>
                  </div>
                </div>
              </div>
            )}
            {error && <div className="editor-error">{error}</div>}
            <div className="editor-navigation">
              <button
                className="editor-back"
                disabled={step === 0}
                onClick={() => setStep(Math.max(0, step - 1))}
              >
                이전
              </button>
              {step < editorSteps.length - 1 ? (
                <button className="editor-next" onClick={next}>
                  다음 단계 <Icon name="arrow" size={16} />
                </button>
              ) : (
                <button
                  className="editor-next"
                  onClick={() => {
                    onNotify("수업안이 성공적으로 게시되었어요.");
                    onClose();
                  }}
                >
                  수업안 게시하기
                </button>
              )}
            </div>
          </main>
        )}

        <aside className={`editor-live-preview ${preview ? "full" : ""}`}>
          <div className="preview-label">
            <span>LIVE PREVIEW</span>
            <em>수업안 미리보기</em>
          </div>
          <div className="preview-card">
            <div className="preview-visual">
              <WaveVisual />
            </div>
            <div className="badge-row">
              {form.subjects.filter((subject) => subject.name.trim()).map((subject, index) => (
                <Badge
                  key={subject.id}
                  subject={{ name: subject.name, tone: ["indigo", "coral", "teal", "amber", "purple"][index % 5] }}
                />
              ))}
            </div>
            <h2>{form.title || "수업 제목을 입력해 주세요"}</h2>
            <p>{form.intro || "작성한 수업 소개가 이곳에 표시됩니다."}</p>
            <div className="preview-meta">
              <span>
                <Icon name="users" size={14} />
                {form.grade}
              </span>
              <span>
                <Icon name="clock" size={14} />
                {form.duration}
              </span>
              <span>
                <Icon name="atom" size={14} />
                {form.type}
              </span>
            </div>
            <hr />
            <b>수업 흐름</b>
            <div className="preview-stages">
              {stages.map((item, index) => (
                <div key={`${item.name}-${index}`}>
                  <span>{index + 1}</span>
                  <b>{item.name}</b>
                  <em>{item.time}</em>
                </div>
              ))}
            </div>
            <div className="preview-tip">
              <Icon name="check" size={15} />
              오른쪽 미리보기는 입력과 동시에 업데이트됩니다.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

