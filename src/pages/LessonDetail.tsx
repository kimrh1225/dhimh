import { Fragment, useState } from "react";
import { Icon } from "../components/Icon";
import { Badge } from "../components/LessonVisuals";
import type { Lesson } from "../types";

const designNoteParts = (note: string) => {
  const separator = note.indexOf(":");
  return separator < 0
    ? { title: "설계 메모", description: note }
    : { title: note.slice(0, separator).trim(), description: note.slice(separator + 1).trim() };
};

export default function LessonDetail({
  lesson,
  saved,
  onSave,
  onClose,
  onNotify,
}: {
  lesson: Lesson;
  saved: boolean;
  onSave: () => void;
  onClose: () => void;
  onNotify: (message: string) => void;
}) {
  const [tab, setTab] = useState("수업 개요");
  const tabs = ["수업 개요", "차시별 구성", "활동 자료", "평가 방법", "IB 설계 노트"];
  const resources = lesson.resources ?? [];

  return (
    <div className="detail-overlay" role="dialog" aria-modal="true" aria-label="수업안 상세">
      <div className="detail-page">
        <header className="detail-top">
          <button className="detail-brand" onClick={onClose}>
            <span className="brand-mark"><i /><i /><i /></span>
            융합교육
          </button>
          <button className="close-button" onClick={onClose}>
            <Icon name="x" size={22} /> 닫기
          </button>
        </header>

        <div className="detail-hero">
          <div className="detail-hero-content">
            <div className="badge-row">
              {lesson.subjects.map((subject) => <Badge key={subject.name} subject={subject} />)}
              <span className="lesson-level">{lesson.grade}</span>
            </div>
            <h1>{lesson.title}</h1>
            <p>{lesson.description}</p>
            <div className="detail-stats">
              <span><Icon name="clock" size={17} />총 {lesson.time}</span>
              {lesson.lessonType && <span><Icon name="atom" size={17} />{lesson.lessonType}</span>}
              {lesson.difficulty && <span><Icon name="star" size={17} />난이도 {lesson.difficulty}</span>}
            </div>
          </div>
          <div className={"detail-art visual-" + lesson.accent}>{lesson.visual}</div>
        </div>

        <nav className="detail-tabs">
          {tabs.map((item) => (
            <button
              className={tab === item ? "active" : ""}
              onClick={() => setTab(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="detail-content">
          <div className="detail-main">
            {tab === "수업 개요" && (
              <>
                <section>
                  <h2>수업에서 무엇을 배우나요?</h2>
                  <p>{lesson.overview || lesson.description}</p>
                  {lesson.objectives?.length ? (
                    <div className="objective-list">
                      {lesson.objectives.map((objective, index) => (
                        <div key={objective.title + index}>
                          <span>{String(index + 1).padStart(2, "0")}</span>
                          <p><b>{objective.title}</b>{objective.description}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </section>

                {!!lesson.curriculum?.length && (
                  <section>
                    <h2>교육과정 연결</h2>
                    <div className="lesson-curriculum-list">
                      {lesson.curriculum.map((item, index) => (
                        <article key={item.subject + item.unit + index}>
                          <Badge subject={{ name: item.subject, tone: lesson.subjects.find((subject) => subject.name === item.subject)?.tone ?? "indigo" }} />
                          <div>
                            <b>{item.unit}</b>
                            <p>{item.content}</p>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                )}

                {!!lesson.concepts?.length && (
                  <section>
                    <h2>융합 개념 이해</h2>
                    <div className="concept-grid">
                      {lesson.concepts.map((concept, index) => (
                        <article key={concept.title + index}>
                          <span>{index + 1}</span>
                          <b>{concept.title}</b>
                          <p>{concept.description}</p>
                        </article>
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}

            {tab === "차시별 구성" && (
              <section>
                <h2>{lesson.time} 수업 흐름</h2>
                {lesson.stages?.length ? (
                  <div className="timeline">
                    {lesson.stages.map((stage, index) => (
                      <div key={stage.stage + index}>
                        <span>{stage.stage}</span>
                        <article>
                          <small>{stage.activity}</small>
                          <b>{stage.question}</b>
                          <p>{stage.description}</p>
                        </article>
                      </div>
                    ))}
                  </div>
                ) : <p>등록된 수업 단계가 없습니다.</p>}
              </section>
            )}

            {tab === "활동 자료" && (
              <section>
                <h2>활동 자료와 참고 출처</h2>
                {resources.length ? (
                  <div className="lesson-resource-list">
                    {resources.map((resource) => (
                      <article key={resource.id}>
                        <span><Icon name={resource.kind === "코드" ? "cpu" : resource.kind === "시뮬레이션" ? "function" : "copy"} size={19} /></span>
                        <div>
                          <small>{resource.kind}</small>
                          <b>{resource.title}</b>
                          <p>{resource.description}</p>
                          {resource.code && <pre>{resource.code}</pre>}
                          {resource.url && <a href={resource.url} target="_blank" rel="noreferrer">자료 열기</a>}
                        </div>
                      </article>
                    ))}
                  </div>
                ) : <p>등록된 자료가 없습니다.</p>}
              </section>
            )}

            {tab === "평가 방법" && (
              <section>
                <h2>과정 중심 평가</h2>
                {lesson.assessmentIntro && <p>{lesson.assessmentIntro}</p>}
                {lesson.assessment?.length ? (
                  <div className="rubric">
                    <b>평가 요소</b>
                    <b>관찰 기준</b>
                    {lesson.assessment.map((item, index) => (
                      <Fragment key={item.criterion + index}>
                        <span>{item.criterion}</span>
                        <span>{item.description}</span>
                      </Fragment>
                    ))}
                  </div>
                ) : <p>등록된 평가 기준이 없습니다.</p>}
              </section>
            )}

            {tab === "IB 설계 노트" && (
              <section>
                <h2>IB 설계 노트</h2>
                {lesson.designNotes?.length ? (
                  <div className="lesson-design-notes">
                    {lesson.designNotes.map((note, index) => {
                      const parts = designNoteParts(note);
                      return (
                        <article key={parts.title + index}>
                          <b>{parts.title}</b>
                          <p>{parts.description}</p>
                        </article>
                      );
                    })}
                  </div>
                ) : <p>등록된 IB 설계 노트가 없습니다.</p>}
              </section>
            )}
          </div>

          <aside className="detail-aside">
            <button className={"secondary-wide " + (saved ? "saved" : "")} onClick={onSave}>
              <Icon name="bookmark" size={18} />
              {saved ? "보관함에 저장됨" : "내 보관함에 저장"}
            </button>
            <div className="aside-action-row">
              <button onClick={() => setTab("활동 자료")}>
                <Icon name="copy" size={15} />활동 자료
              </button>
              <button onClick={() => onNotify("수업안 공유 기능은 준비 중이에요.")}>
                <Icon name="arrow" size={15} />공유
              </button>
            </div>
            <div className="aside-info">
              <b>수업 준비 정보</b>
              {lesson.difficulty && <span>난이도 <em>{lesson.difficulty}</em></span>}
              {lesson.participants && <span>권장 인원 <em>{lesson.participants}</em></span>}
              {lesson.preparationTime && <span>준비 시간 <em>{lesson.preparationTime}</em></span>}
              <span>활동 자료 <em>{resources.length}개</em></span>
            </div>
            <p>교과와 학년별 교육과정에 맞춰 재구성할 수 있는 문서 기반 예시 수업안입니다.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
