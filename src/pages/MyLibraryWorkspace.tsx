import { useState } from "react";
import { Icon } from "../components/Icon";
import { Badge } from "../components/LessonVisuals";
import { lessons } from "../data";
import type { LibraryEntry, Lesson, LessonDraft } from "../types";

export default function MyLibraryWorkspace({
  activeTab,
  onTabChange,
  savedLessons,
  entries,
  onOpenLesson,
  onEditLesson,
  onRemoveSaved,
  onRemoveEntry,
  onBack,
}: {
  activeTab: string;
  onTabChange: (tab: string) => void;
  savedLessons: Lesson[];
  entries: LibraryEntry[];
  onOpenLesson: (lesson: Lesson) => void;
  onEditLesson: (lesson: Lesson, draft?: LessonDraft) => void;
  onRemoveSaved: (id: number) => void;
  onRemoveEntry: (id: string) => void;
  onBack: () => void;
}) {
  const tabs = ["저장한 수업안", "내가 만든 수업안", "임시 저장"];
  const [query, setQuery] = useState("");
  const [previewId, setPreviewId] = useState<string | null>(null);
  const currentItems =
    activeTab === tabs[0]
      ? savedLessons.map((lesson) => ({
          id: `saved-${lesson.id}`,
          lesson,
          edited: "최근 저장",
          status: "공개 수업안",
          saved: true,
            draft: undefined,
        }))
      : entries
          .filter((entry) => entry.kind === activeTab)
          .map((entry) => ({
            id: entry.id,
            lesson: entry.lesson,
            edited: entry.edited,
            status: entry.status,
            saved: false,
            draft: entry.draft,
          }));
  const filteredItems = currentItems.filter(({ lesson }) =>
    `${lesson.title} ${lesson.subjects.map((subject) => subject.name).join(" ")} ${lesson.grade}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  return (
    <div className="library-page">
      <div className="library-heading">
        <div className="library-heading-inner">
          <div className="library-breadcrumb">
            <button className="breadcrumb-home" onClick={onBack}>홈</button>
            <span>/</span>
            <b>내 보관함</b>
          </div>
          <div className="library-title-row">
            <div>
              <span className="kicker purple">TEACHER WORKSPACE</span>
              <h1>내 보관함</h1>
              <p>저장하고 만든 수업안을 한곳에서 정리하고 이어서 작업하세요.</p>
            </div>
            <div className="library-total">
              <Icon name="bookmark" size={17} />
              <span><b>{savedLessons.length + entries.length}</b>개의 수업안</span>
            </div>
          </div>
        </div>
      </div>
      <div className="library-content">
        <div className="library-toolbar">
          <div className="library-tabs" role="tablist" aria-label="보관함 유형">
            {tabs.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                className={activeTab === tab ? "active" : ""}
                onClick={() => {
                  onTabChange(tab);
                  setQuery("");
                  setPreviewId(null);
                }}
              >
                {tab}
                <span>
                  {tab === tabs[0]
                    ? savedLessons.length
                    : entries.filter((entry) => entry.kind === tab).length}
                </span>
              </button>
            ))}
          </div>
          <label className="library-search">
            <Icon name="search" size={17} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="수업안 검색"
              aria-label="보관함에서 수업안 검색"
            />
          </label>
        </div>
        {filteredItems.length ? (
          <div className="library-list">
            {filteredItems.map(({ id, lesson, edited, status, saved: isSaved, draft }) => (
              <article className="library-card" key={id}>
                <div className={`library-art visual-${lesson.accent}`}>{lesson.visual}</div>
                <div className="library-card-main">
                  <div className="library-card-topline">
                    <div className="badge-row">
                      {lesson.subjects.map((subject) => <Badge key={subject.name} subject={subject} />)}
                    </div>
                    <span className={`publication-status ${status === "공개" || status === "공개 수업안" ? "published" : "draft"}`}>
                      <i />{status}
                    </span>
                  </div>
                  <h2>{lesson.title}</h2>
                  <p>{lesson.description}</p>
                  <div className="library-meta">
                    <span>{lesson.grade}</span><i />
                    <span>수정 {edited}</span>
                  </div>
                  {previewId === id && (
                    <div className="library-inline-preview">
                      <b>미리보기</b>
                      <span>{lesson.description}</span>
                      <span>{"수업 시간 " + lesson.time + (lesson.lessonType ? " · " + lesson.lessonType : "")}</span>
                    </div>
                  )}
                  <div className="library-actions">
                    <button className="library-open" onClick={() => onOpenLesson(lesson)}>열기</button>
                    <button onClick={() => onEditLesson(lesson, draft)}>편집</button>
                    <button onClick={() => setPreviewId(previewId === id ? null : id)}>
                      {previewId === id ? "미리보기 닫기" : "미리보기"}
                    </button>
                    <button
                      className="library-remove"
                      onClick={() => isSaved ? onRemoveSaved(lesson.id) : onRemoveEntry(id)}
                    >삭제</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="library-empty">
            <span><Icon name="bookmark" size={24} /></span>
            <h2>{query ? "검색 결과가 없어요" : "아직 수업안이 없어요"}</h2>
            <p>{query ? "다른 검색어를 입력해 보세요." : "수업안을 저장하거나 새로 만들어 보관함을 채워보세요."}</p>
            {activeTab === tabs[0] && !query && (
              <button onClick={onBack}>수업안 둘러보기</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

