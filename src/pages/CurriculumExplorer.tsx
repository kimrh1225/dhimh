import { useState } from "react";
import { Icon } from "../components/Icon";
import { Badge } from "../components/LessonVisuals";
import { curriculumPartners, curriculumUnits, lessons } from "../data";
import type { Lesson } from "../types";

export default function CurriculumExplorer({
  onOpenLesson,
  onBack,
}: {
  onOpenLesson: (lesson: Lesson) => void;
  onBack: () => void;
}) {
  const [grade, setGrade] = useState("2학년");
  const [subject, setSubject] = useState("물리학");
  const [openUnit, setOpenUnit] = useState("역학과 에너지");
  const subjectUnits = curriculumUnits[subject] ?? curriculumUnits.물리학;
  const selectedUnit = subjectUnits.includes(openUnit) ? openUnit : subjectUnits[0];
  const partners = curriculumPartners[subject] ?? curriculumPartners.물리학;
  const resultLessons = [
    {
      lesson: lessons[0],
      title: `${selectedUnit}으로 탐구하는 자연의 원리`,
      description: `${subject}의 ${selectedUnit} 개념을 실험으로 확인하고 생활 속 현상과 연결합니다.`,
      pair: `${subject} × ${partners[0]}`,
      activity: "모둠 실험",
      tone: "indigo",
    },
    {
      lesson: lessons[1],
      title: `${selectedUnit} 데이터 분석 프로젝트`,
      description: `${selectedUnit} 관련 데이터를 수집하고 시각화해 근거를 바탕으로 설명합니다.`,
      pair: `${subject} × ${partners[1]}`,
      activity: "데이터 탐구",
      tone: "coral",
    },
    {
      lesson: lessons[2],
      title: `${selectedUnit} 융합 설계 수업`,
      description: `${subject}의 원리를 적용해 문제 해결을 위한 모둠별 산출물을 설계합니다.`,
      pair: `${subject} × ${partners[2]}`,
      activity: "제작 프로젝트",
      tone: "purple",
    },
  ];

  return (
    <div className="explorer-page">
      <div className="explorer-heading">
        <div className="explorer-heading-inner">
          <div>
            <button className="breadcrumb-home" onClick={onBack}>
              홈
            </button>
            <span>/</span>
            <b>교육과정별 탐색</b>
          </div>
          <h1>교육과정에서 융합의 실마리를 찾아보세요</h1>
          <p>
            현재 가르치는 학년과 단원을 선택하면 바로 활용할 수 있는 융합 수업안을 연결해 드립니다.
          </p>
        </div>
      </div>

      <div className="explorer-layout">
        <aside className="filter-sidebar">
          <div className="filter-title">
            <b>교육과정 필터</b>
            <button
              onClick={() => {
                setGrade("2학년");
                setSubject("물리학");
                setOpenUnit("역학과 에너지");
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
              {[
                ["수학", "function"],
                ["물리학", "atom"],
                ["화학", "flask"],
                ["생명과학", "leaf"],
                ["지구과학", "atom"],
                ["정보과학", "cpu"],
              ].map(([name, icon]) => (
                <button
                  className={subject === name ? "active" : ""}
                  onClick={() => {
                    setSubject(name);
                    setOpenUnit((curriculumUnits[name] ?? curriculumUnits.물리학)[0]);
                  }}
                  key={name}
                >
                  <Icon name={icon} size={17} />
                  {name}
                  {subject === name && <Icon name="check" size={14} />}
                </button>
              ))}
            </div>
          </div>
          <div className="sample-notice">
            <span>i</span>
            <p>
              예시 대단원은 <a href="https://ksa.hs.kr/Home/Sub/215" target="_blank" rel="noreferrer">KSA 교과 편제</a>와{" "}
              <a href="https://ncic.re.kr/?act=download&bfiNo=1&bwrId=1003" target="_blank" rel="noreferrer">NCIC 고등학교 교육과정</a>을 참고해 구성했어요.
              학교별 과목 및 학년 편성은 다를 수 있습니다.
            </p>
          </div>
        </aside>

        <section className="unit-panel">
          <div className="panel-heading">
            <div>
              <span>{grade}</span>
              <b>{subject}</b>
            </div>
            <em>총 {subjectUnits.length * 3}개 수업안</em>
          </div>
          <div className="curriculum-path">
            <span>{grade}</span>
            <Icon name="chevron" size={13} />
            <span>{subject}</span>
            <Icon name="chevron" size={13} />
            <b>{selectedUnit}</b>
          </div>
          <div className="unit-tree">
            {subjectUnits.map((unit) => (
              <div className={`unit-group ${selectedUnit === unit ? "open" : ""}`} key={unit}>
                <button
                  className="unit-button"
                  aria-pressed={selectedUnit === unit}
                  onClick={() => setOpenUnit(unit)}
                >
                  <span className="unit-chevron">
                    <Icon name="chevron" size={15} />
                  </span>
                  <span>
                    <b>{unit}</b>
                    <small>대단원</small>
                  </span>
                  <em>수업안 3개</em>
                </button>
                {selectedUnit === unit && (
                  <div className="unit-curriculum-results">
                    {resultLessons.map((item, index) => (
                      <article className="curriculum-plan-card" key={`${unit}-${item.title}`}>
                        <div className="plan-card-title">
                          <Badge subject={{ name: item.pair, tone: item.tone }} />
                          <span>{index === 0 ? "추천" : index === 1 ? "탐구" : "프로젝트"}</span>
                        </div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                        <div className="plan-card-bottom">
                          <span><Icon name="clock" size={13} /> {index === 1 ? "2차시" : "3차시"}</span>
                          <span><Icon name="users" size={13} /> {item.activity}</span>
                          <button onClick={() => onOpenLesson(item.lesson)}>
                            수업안 보기 <Icon name="chevron" size={14} />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

