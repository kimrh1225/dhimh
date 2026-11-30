import { useState } from "react";
import { Icon } from "../components/Icon";
import { Badge } from "../components/LessonVisuals";
import type { Lesson } from "../types";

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
  return (
    <div className="detail-overlay" role="dialog" aria-modal="true" aria-label="수업안 상세">
      <div className="detail-page">
        <header className="detail-top">
          <button className="detail-brand" onClick={onClose}>
            <span className="brand-mark">
              <i />
              <i />
              <i />
            </span>
            융합교육
          </button>
          <button className="close-button" onClick={onClose}>
            <Icon name="x" size={22} /> 닫기
          </button>
        </header>
        <div className="detail-hero">
          <div className="detail-hero-content">
            <div className="badge-row">
              {lesson.subjects.map((subject) => (
                <Badge key={subject.name} subject={subject} />
              ))}
              <span className="lesson-level">{lesson.grade}</span>
            </div>
            <h1>{lesson.title}</h1>
            <p>{lesson.description}</p>
            <div className="detail-stats">
              <span>
                <Icon name="clock" size={17} />총 {lesson.time}
              </span>
              <span>
                <Icon name="users" size={17} />
                탐구·실험 중심
              </span>
              <span>
                <Icon name="star" size={17} className="star" />
                {lesson.rating} (32개 후기)
              </span>
            </div>
            <div className="detail-teacher">
              <span>{lesson.teacher.slice(0, 1)}</span>
              <div>
                <b>{lesson.teacher}</b>
                <small>영재학교 교사 · 수업안 14개</small>
              </div>
            </div>
          </div>
          <div className={`detail-art visual-${lesson.accent}`}>{lesson.visual}</div>
        </div>
        <nav className="detail-tabs">
          {["수업 개요", "차시별 구성", "활동 자료", "평가 방법", "교사 후기"].map((item) => (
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
                  <p>
                    학생들은 현의 진동에서 발생하는 소리를 직접 측정하고, 파형과 주파수의 수학적
                    관계를 분석합니다. 서로 다른 음이 어울리는 이유를 <b>파동의 중첩과 배음 구조</b>
                    로 설명하며 과학적 개념과 음악적 감각의 연결을 경험합니다.
                  </p>
                  <div className="objective-list">
                    <div>
                      <span>01</span>
                      <p>
                        <b>파동의 성질 이해</b>진폭, 진동수, 파장의 관계를 실제 소리 데이터로
                        설명한다.
                      </p>
                    </div>
                    <div>
                      <span>02</span>
                      <p>
                        <b>교과 간 개념 연결</b>주파수의 정수비와 음악적 협화음의 관계를 추론한다.
                      </p>
                    </div>
                    <div>
                      <span>03</span>
                      <p>
                        <b>창의적 산출물 제작</b>탐구 결과를 활용해 조화로운 화음 악기를 설계한다.
                      </p>
                    </div>
                  </div>
                </section>
                <section>
                  <h2>교육과정 연결</h2>
                  <div className="connection">
                    <div>
                      <Badge subject={{ name: "물리학", tone: "indigo" }} />
                      <b>파동과 정보 통신</b>
                      <small>파동의 표현 · 중첩과 간섭 · 소리의 특성</small>
                    </div>
                    <Icon name="plus" size={18} />
                    <div>
                      <Badge subject={{ name: "음악", tone: "coral" }} />
                      <b>음악 요소와 원리</b>
                      <small>음정과 화음 · 음색 · 창작과 표현</small>
                    </div>
                  </div>
                </section>
                <section>
                  <h2>융합 개념 이해</h2>
                  <p>
                    수업 전 선생님이 핵심 연결을 빠르게 살펴볼 수 있도록 과학과 음악 개념을 함께
                    정리했습니다.
                  </p>
                  <div className="concept-grid">
                    {[
                      [
                        "주파수와 파장",
                        "진동수가 높을수록 음높이가 높아지며, 같은 매질에서는 파장이 짧아집니다.",
                      ],
                      [
                        "소리의 파동",
                        "공기 입자의 압축과 팽창이 종파 형태로 전달되어 우리가 소리를 듣게 됩니다.",
                      ],
                      [
                        "공명",
                        "물체의 고유 진동수와 외부 진동수가 가까울 때 진폭이 크게 증가합니다.",
                      ],
                      [
                        "배음",
                        "기본음의 정수배 주파수들이 악기마다 다른 비율로 결합해 고유한 음색을 만듭니다.",
                      ],
                      [
                        "음정과 협화",
                        "두 음의 주파수 비가 단순한 정수비에 가까울수록 안정적인 화음으로 인식되기 쉽습니다.",
                      ],
                    ].map(([title, copy], index) => (
                      <article key={title}>
                        <span>{index + 1}</span>
                        <b>{title}</b>
                        <p>{copy}</p>
                      </article>
                    ))}
                  </div>
                  <div className="media-placeholder">
                    <Icon name="atom" size={24} />
                    <div>
                      <b>소리 파형 비교 시각 자료</b>
                      <small>예시 미디어 영역 · 실제 자료 연결 전 미리보기</small>
                    </div>
                  </div>
                </section>
              </>
            )}
            {tab === "차시별 구성" && (
              <section>
                <h2>50분 수업 흐름</h2>
                <div className="timeline">
                  <div>
                    <span>도입</span>
                    <article>
                      <small>5분 · 듣기와 질문 만들기</small>
                      <b>왜 어떤 음의 조합은 다르게 들릴까?</b>
                      <p>
                        대비되는 두 화음을 듣고 느낌의 차이를 기록한 뒤, 그 이유에 관한 탐구 질문을
                        만듭니다.
                      </p>
                    </article>
                  </div>
                  <div>
                    <span>개념</span>
                    <article>
                      <small>10분 · 핵심 개념 탐구</small>
                      <b>주파수와 배음을 음악적 음정에 연결하기</b>
                      <p>
                        소리의 파동, 주파수, 배음과 공명 개념을 확인하고 음정의 주파수 비와
                        연결합니다.
                      </p>
                    </article>
                  </div>
                  <div>
                    <span>탐구</span>
                    <article>
                      <small>25분 · 학생 주도 실험</small>
                      <b>주파수 비를 바꾸며 화음 패턴 비교하기</b>
                      <p>
                        모둠별로 음파 생성 도구를 사용해 여러 음을 조합하고 관찰 결과로 가설을
                        검토합니다.
                      </p>
                    </article>
                  </div>
                  <div>
                    <span>정리</span>
                    <article>
                      <small>10분 · 발표와 성찰</small>
                      <b>물리학은 음악을 어디까지 설명할 수 있을까?</b>
                      <p>
                        모둠별 발견을 공유하고, 음악적 지각을 물리적 설명만으로 해석할 때의 한계를
                        성찰합니다.
                      </p>
                    </article>
                  </div>
                </div>
              </section>
            )}
            {tab === "활동 자료" && (
              <section>
                <h2>수업에 바로 쓰는 활동 자료</h2>
                <div className="resource-list">
                  {[
                    "학생용 탐구 활동지.pdf",
                    "주파수 분석 실험 가이드.pdf",
                    "화음 악기 설계 템플릿.pptx",
                    "수업용 음원 샘플.zip",
                  ].map((file, i) => (
                    <button key={file} onClick={() => onNotify("자료 미리보기를 준비하고 있어요.")}>
                      <span>
                        <Icon name={i === 3 ? "copy" : "comment"} size={19} />
                      </span>
                      <div>
                        <b>{file}</b>
                        <small>{i === 3 ? "12.4 MB" : `${(i + 1) * 2}.1 MB`} · 수업 자료</small>
                      </div>
                      <em>미리보기</em>
                    </button>
                  ))}
                </div>
              </section>
            )}
            {tab === "평가 방법" && (
              <section>
                <h2>과정 중심 평가</h2>
                <p>
                  개념 이해뿐 아니라 탐구 과정에서의 협력, 근거 기반 추론, 창의적 적용을 함께
                  관찰합니다.
                </p>
                <div className="rubric">
                  <b>평가 요소</b>
                  <b>관찰 기준</b>
                  <span>과학적 이해</span>
                  <span>파동과 주파수의 관계를 정확하게 설명하는가?</span>
                  <span>자료 분석</span>
                  <span>측정 데이터를 근거로 화음의 특성을 추론하는가?</span>
                  <span>협력과 소통</span>
                  <span>모둠의 역할을 수행하고 발견을 명료하게 공유하는가?</span>
                </div>
              </section>
            )}
            {tab === "교사 후기" && (
              <section>
                <h2>이 수업을 활용한 선생님 후기</h2>
                <div className="review">
                  <span>민</span>
                  <div>
                    <b>
                      이민수 선생님 <em>★★★★★</em>
                    </b>
                    <small>물리 교사 · 2주 전</small>
                    <p>
                      학생들이 소리를 직접 측정하니 파동 개념을 훨씬 빠르게 이해했습니다. 음악
                      선생님과 협력 수업으로 확장하기에도 구성이 좋았어요.
                    </p>
                  </div>
                </div>
                <div className="review">
                  <span>유</span>
                  <div>
                    <b>
                      한유진 선생님 <em>★★★★★</em>
                    </b>
                    <small>음악 교사 · 1개월 전</small>
                    <p>
                      추상적인 음정 관계를 데이터로 확인하는 과정에서 학생들의 질문이 풍부하게
                      나왔습니다.
                    </p>
                  </div>
                </div>
              </section>
            )}
          </div>
          <aside className="detail-aside">
            <button className={`secondary-wide ${saved ? "saved" : ""}`} onClick={onSave}>
              <Icon name="bookmark" size={18} />
              {saved ? "보관함에 저장됨" : "내 보관함에 저장"}
            </button>
            <div className="aside-action-row">
              <button
                onClick={() => {
                  setTab("활동 자료");
                  onNotify("수업 자료 영역으로 이동했어요.");
                }}
              >
                <Icon name="comment" size={15} />
                수업 자료 보기
              </button>
              <button onClick={() => onNotify("공유 링크를 복사했어요.")}>
                <Icon name="arrow" size={15} />
                공유
              </button>
            </div>
            <div className="aside-info">
              <b>수업 준비 정보</b>
              <span>
                난이도 <em>중급</em>
              </span>
              <span>
                권장 인원 <em>16–20명</em>
              </span>
              <span>
                준비 시간 <em>약 30분</em>
              </span>
              <span>
                활동 자료 <em>4개</em>
              </span>
            </div>
            <p>이 수업안은 자유롭게 재구성할 수 있어요. 원작자 정보는 자동으로 표시됩니다.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}

