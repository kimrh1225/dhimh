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

            {step === 0 && (
              <div className="editor-fields">
                <EditorField form={form} update={update}
                  className="wide"
                  label="수업 제목 *"
                  field="title"
                  placeholder="예: 소리의 파동과 음악의 화음"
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

