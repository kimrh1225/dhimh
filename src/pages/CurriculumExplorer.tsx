import { useState } from "react";
import { Icon } from "../components/Icon";
import { Badge } from "../components/LessonVisuals";
import { curriculumExplorerSubjects, curriculumUnits, isSTEMSubject, lessons } from "../data";
import type { Lesson } from "../types";

const subjectIcons: Record<string, string> = {
  수학: "function",
  물리학: "atom",
  화학: "flask",
  생명과학: "leaf",
  지구과학: "atom",
  정보과학: "cpu",
};

const defaultSubject = curriculumExplorerSubjects.includes("수학")
  ? "수학"
  : curriculumExplorerSubjects[0] ?? "";

const lessonIncludesGrade = (lesson: Lesson, grade: string) => {
  const levels = Array.from(lesson.grade.matchAll(/[1-3]/g), (match) => match[0]);
  return levels.includes(grade.slice(0, 1));
};

export default function CurriculumExplorer({
  onOpenLesson,
  onBack,
}: {
  onOpenLesson: (lesson: Lesson) => void;
  onBack: () => void;
}) {
  const [grade, setGrade] = useState("1학년");
  const [subject, setSubject] = useState(defaultSubject);
  const [openUnit, setOpenUnit] = useState(curriculumUnits[defaultSubject]?.[0] ?? "");
  const subjectUnits = curriculumUnits[subject] ?? [];
  const selectedUnit = subjectUnits.includes(openUnit) ? openUnit : subjectUnits[0] ?? "";
  const lessonsForSubject = lessons.filter(
    (lesson) => lessonIncludesGrade(lesson, grade) && lesson.browseCurriculum?.some((link) => link.subject === subject),
  );
  const lessonsForUnit = lessonsForSubject.filter(
    (lesson) => lesson.browseCurriculum?.some((link) => link.subject === subject && link.unit === selectedUnit),
  );

  return (
    <div className="explorer-page">
      <div className="explorer-heading">
        <div className="explorer-heading-inner">
          <div>
            <button className="breadcrumb-home" onClick={onBack}>홈</button>
            <span>/</span>
            <b>교육과정별 탐색</b>
          </div>
          <h1>교육과정에서 융합의 실마리를 찾아보세요</h1>
          <p>영재학교 이과 교과와 기존 대단원 구성에 맞춰 수업안을 찾아볼 수 있습니다.</p>
        </div>
      </div>

      <div className="explorer-layout">
        <aside className="filter-sidebar">
          <div className="filter-title">
            <b>교육과정 필터</b>
            <button
              onClick={() => {
                setGrade("1학년");
                setSubject(defaultSubject);
                setOpenUnit(curriculumUnits[defaultSubject]?.[0] ?? "");
              }}
            >
              초기화
            </button>
          </div>
          <div className="filter-group">
            <label>학년</label>
            <div className="segmented">
              {["1학년", "2학년", "3학년"].map((item) => (
                <button
                  className={grade === item ? "active" : ""}
                  onClick={() => setGrade(item)}
                  key={item}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <label>과목</label>
            <div className="subject-options">
              {curriculumExplorerSubjects.map((name) => (
                <button
                  className={subject === name ? "active" : ""}
                  onClick={() => {
                    setSubject(name);
                    setOpenUnit(curriculumUnits[name]?.[0] ?? "");
                  }}
                  key={name}
                >
                  <Icon name={subjectIcons[name] ?? "star"} size={17} />
                  {name}
                  {subject === name && <Icon name="check" size={14} />}
                </button>
              ))}
            </div>
          </div>
          <div className="sample-notice">
            <span>i</span>
            <p>기존 이과 교과와 대단원 구성을 유지하고, 문서의 수업안을 가장 가까운 대단원에 연결했습니다. 사회·예술·윤리 등은 각 수업안 상세에서 확인할 수 있습니다.</p>
          </div>
        </aside>

        <section className="unit-panel">
          <div className="panel-heading">
            <div><span>{grade}</span><b>{subject}</b></div>
            <em>총 {lessonsForSubject.length}개 수업안</em>
          </div>
          <div className="curriculum-path">
            <span>{grade}</span>
            <Icon name="chevron" size={13} />
            <span>{subject}</span>
            {selectedUnit && (
              <>
                <Icon name="chevron" size={13} />
                <b>{selectedUnit}</b>
              </>
            )}
          </div>
          {subjectUnits.length ? (
            <div className="unit-tree">
              {subjectUnits.map((unit) => {
                const unitLessons = lessonsForSubject.filter(
                  (lesson) => lesson.browseCurriculum?.some((link) => link.subject === subject && link.unit === unit),
                );
                const isOpen = selectedUnit === unit;
                return (
                  <div className={"unit-group " + (isOpen ? "open" : "")} key={unit}>
                    <button
                      className="unit-button"
                      aria-pressed={isOpen}
                      onClick={() => setOpenUnit(unit)}
                    >
                      <span className="unit-chevron"><Icon name="chevron" size={15} /></span>
                      <span><b>{unit}</b><small>문서 수록 단원</small></span>
                      <em>수업안 {unitLessons.length}개</em>
                    </button>
                    {isOpen && (
                      <div className="unit-curriculum-results">
                        {lessonsForUnit.length ? lessonsForUnit.map((lesson) => (
                          <article className="curriculum-plan-card" key={lesson.id}>
                            <div className="plan-card-title">
                              {lesson.subjects.filter((item) => isSTEMSubject(item.name)).map((item) => <Badge key={item.name} subject={item} />)}
                              <span>{lesson.grade}</span>
                            </div>
                            <h3>{lesson.title}</h3>
                            <p>{lesson.description}</p>
                            <div className="plan-card-bottom">
                              <span><Icon name="clock" size={13} />{lesson.time}</span>
                              <span><Icon name="users" size={13} />{lesson.lessonType}</span>
                              <button onClick={() => onOpenLesson(lesson)}>
                                수업안 보기 <Icon name="chevron" size={14} />
                              </button>
                            </div>
                          </article>
                        )) : (
                          <div className="library-empty curriculum-empty">
                            <h2>해당 학년·단원의 예시가 아직 없습니다</h2>
                            <p>문서에 포함된 실제 수업안만 표시하고 있습니다.</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="library-empty curriculum-empty">
              <h2>등록된 교육과정 단원이 없습니다</h2>
              <p>문서에 단원 정보가 있는 교과만 표시하고 있습니다.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
