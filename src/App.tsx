import { useMemo, useState } from "react";
import { Icon } from "./components/Icon";
import { WaveVisual } from "./components/LessonVisuals";
import { lessons } from "./data";
import CurriculumExplorer from "./pages/CurriculumExplorer";
import HomePage from "./pages/HomePage";
import LessonDetail from "./pages/LessonDetail";
import LessonEditor from "./pages/LessonEditor";
import MyLibraryWorkspace from "./pages/MyLibraryWorkspace";
import type { Lesson, LibraryEntry, LessonDraft } from "./types";

function App() {
  const [activeNav, setActiveNav] = useState("홈");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [editingDraft, setEditingDraft] = useState<LessonDraft | undefined>();
  const [saved, setSaved] = useState<number[]>([]);
  const [libraryTab, setLibraryTab] = useState("저장한 수업안");
  const [libraryEntries, setLibraryEntries] = useState<LibraryEntry[]>([]);
  const [toast, setToast] = useState("");

  const searchResults = useMemo(() => {
    if (!query.trim()) return lessons;
    const term = query.trim().toLocaleLowerCase();
    return lessons.filter((lesson) => {
      const searchableText = [
        lesson.title,
        lesson.description,
        lesson.overview,
        lesson.grade,
        lesson.lessonType,
        lesson.subjects.map((subject) => subject.name).join(" "),
        lesson.browseCurriculum?.map((item) => item.subject + " " + item.unit).join(" "),
        lesson.curriculum?.map((item) => `${item.subject} ${item.unit} ${item.content}`).join(" "),
        lesson.concepts?.map((item) => `${item.title} ${item.description}`).join(" "),
        lesson.objectives?.map((item) => `${item.title} ${item.description}`).join(" "),
        lesson.stages?.map((item) => `${item.activity} ${item.question} ${item.description}`).join(" "),
        lesson.resources?.map((item) => `${item.title} ${item.description}`).join(" "),
        lesson.designNotes?.join(" "),
      ].filter(Boolean).join(" ").toLocaleLowerCase();
      return searchableText.includes(term);
    });
  }, [query]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const toggleSave = (id: number) => {
    const isRemoving = saved.includes(id);
    setSaved((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
    if (!isRemoving) setLibraryTab("저장한 수업안");
    notify(isRemoving ? "보관함에서 삭제했어요." : "저장한 수업안 탭에 저장했어요.");
  };

  const saveDraft = (draft: LessonDraft, existingId?: string) => {
    const id = existingId ?? `draft-${Date.now()}`;
    const timestamp = Date.now();
    const form = draft.form;
    const subjects = form.subjects.filter((subject) => subject.name.trim());
    const lesson: Lesson = {
      id: timestamp,
      title: form.title.trim() || "제목 없는 임시 저장",
      description:
        form.intro.trim() || `${subjects.map((subject) => subject.name).join(" × ") || "융합 교과"} 수업안 작성 중`,
      subjects: subjects.map((subject, index) => ({
        name: subject.name,
        tone: ["indigo", "coral", "teal", "amber", "purple"][index % 5],
      })),
      grade: form.grade,
      time: form.duration,
      teacher: "서지윤 선생님",
      rating: "—",
      saves: 0,
      accent: "blue",
      visual: <WaveVisual />,
    };
    setLibraryEntries((current) => {
      const entry = { id, lesson, kind: "임시 저장", edited: "방금", status: "임시 저장", draft };
      return existingId
        ? current.map((item) => (item.id === existingId ? entry : item))
        : [...current, entry];
    });
    setLibraryTab("임시 저장");
    notify("내 보관함의 임시 저장 탭에 저장했어요.");
    return id;
  };

  const goHomeSection = (name: string) => {
    setActiveNav(name);
    if (name === "교육과정별 탐색" || name === "내 보관함") return;
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 0);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="nav-wrap">
          <button className="brand" onClick={() => goHomeSection("홈")} aria-label="융합교육 홈">
            <span className="brand-mark"><i /><i /><i /></span>
            <span>융합교육 <b>Courseware</b></span>
          </button>
          <nav aria-label="주요 메뉴">
            {["홈", "교육과정별 탐색", "내 보관함"].map((item) => (
              <button
                key={item}
                className={activeNav === item ? "active" : ""}
                onClick={() => goHomeSection(item)}
              >
                {item}
              </button>
            ))}
          </nav>
          <div className="nav-actions">
            <button className="icon-button notification" aria-label="알림">
              <Icon name="bell" size={19} /><span />
            </button>
            <button
              className="create-button"
              onClick={() => {
                setEditingLesson(null);
                setEditingDraft(undefined);
                setEditorOpen(true);
              }}
            >
              <Icon name="plus" size={18} />수업안 만들기
            </button>
            <button className="profile" aria-label="교사 프로필">
              <span>서</span>
              <div><b>서지윤</b><small>물리 교사</small></div>
              <span className="profile-caret">⌄</span>
            </button>
          </div>
        </div>
      </header>

      {activeNav === "홈" && (
        <HomePage
          query={query}
          setQuery={setQuery}
          searchOpen={searchOpen}
          setSearchOpen={setSearchOpen}
          searchResults={searchResults}
          onOpenLesson={setSelectedLesson}
          onOpenCurriculum={() => goHomeSection("교육과정별 탐색")}
          onOpenEditor={() => {
            setEditingLesson(null);
            setEditingDraft(undefined);
            setEditorOpen(true);
          }}
        />
      )}
      {activeNav === "교육과정별 탐색" && (
        <CurriculumExplorer
          onOpenLesson={setSelectedLesson}
          onBack={() => goHomeSection("홈")}
        />
      )}
      {activeNav === "내 보관함" && (
        <MyLibraryWorkspace
          activeTab={libraryTab}
          onTabChange={setLibraryTab}
          savedLessons={lessons.filter((lesson) => saved.includes(lesson.id))}
          entries={libraryEntries}
          onOpenLesson={setSelectedLesson}
          onEditLesson={(lesson, draft) => {
            setEditingLesson(lesson);
            setEditingDraft(draft);
            setEditorOpen(true);
          }}
          onRemoveSaved={(id) => {
            setSaved((current) => current.filter((item) => item !== id));
            notify("보관함에서 삭제했어요.");
          }}
          onRemoveEntry={(id) => {
            setLibraryEntries((current) => current.filter((entry) => entry.id !== id));
            notify("수업안을 보관함에서 삭제했어요.");
          }}
          onBack={() => goHomeSection("홈")}
        />
      )}
      {editorOpen && (
        <LessonEditor
          initialLesson={editingLesson ?? undefined}
          initialDraft={editingDraft}
          onSaveDraft={saveDraft}
          onClose={() => setEditorOpen(false)}
          onNotify={notify}
        />
      )}
      {selectedLesson && (
        <LessonDetail
          lesson={selectedLesson}
          saved={saved.includes(selectedLesson.id)}
          onSave={() => toggleSave(selectedLesson.id)}
          onClose={() => setSelectedLesson(null)}
          onNotify={notify}
        />
      )}
      {toast && (
        <div className="toast">
          <span><Icon name="check" size={16} /></span>
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
