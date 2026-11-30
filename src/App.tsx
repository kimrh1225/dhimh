import { useMemo, useState, type ReactNode } from "react";

type Lesson = {
  id: number;
  title: string;
  description: string;
  subjects: { name: string; tone: string }[];
  grade: string;
  time: string;
  teacher: string;
  rating: string;
  saves: number;
  accent: string;
  visual: ReactNode;
};

type LibraryEntry = {
  id: string;
  lesson: Lesson;
  kind: string;
  edited: string;
  status: string;
};

type LessonDraft = {
  title: string;
  grade: string;
  primary: string;
  secondary: string;
  duration: string;
  intro: string;
  unit: string;
};

const lessons: Lesson[] = [
  {
    id: 1,
    title: "소리의 파동과 음악의 화음",
    description: "파동의 중첩과 주파수 비를 실험하며 협화음의 원리를 탐구하는 참여형 수업",
    subjects: [
      { name: "물리학", tone: "indigo" },
      { name: "음악", tone: "coral" },
    ],
    grade: "영재학교 1학년",
    time: "50분",
    teacher: "김하늘 선생님",
    rating: "4.9",
    saves: 284,
    accent: "blue",
    visual: <WaveVisual />,
  },
  {
    id: 2,
    title: "게임이론으로 설계하는 합리적 선택",
    description: "죄수의 딜레마와 반복 게임을 통해 개인의 선택과 사회적 효율을 분석합니다.",
    subjects: [
      { name: "수학", tone: "blue" },
      { name: "경제학", tone: "amber" },
    ],
    grade: "고등 1–2학년",
    time: "2차시",
    teacher: "이도윤 선생님",
    rating: "4.8",
    saves: 197,
    accent: "amber",
    visual: <MatrixVisual />,
  },
  {
    id: 3,
    title: "대칭과 프랙탈, 자연이 만든 아름다움",
    description: "수학적 규칙을 발견하고 나만의 생성형 패턴 작품을 만드는 프로젝트 수업",
    subjects: [
      { name: "수학", tone: "blue" },
      { name: "미술", tone: "coral" },
    ],
    grade: "고등 전학년",
    time: "4차시",
    teacher: "박서연 선생님",
    rating: "4.9",
    saves: 243,
    accent: "purple",
    visual: <FractalVisual />,
  },
];

const themes = [
  {
    icon: "atom",
    subjects: "물리학 × 체육",
    title: "스포츠 속 포물선 운동",
    count: 12,
    tone: "indigo",
  },
  {
    icon: "leaf",
    subjects: "생명과학 × 문학",
    title: "사랑의 생물학과 문학적 표현",
    count: 8,
    tone: "green",
  },
  {
    icon: "palette",
    subjects: "화학 × 미술",
    title: "색채와 안료의 화학",
    count: 15,
    tone: "coral",
  },
  {
    icon: "cpu",
    subjects: "정보과학 × 철학",
    title: "인공지능과 윤리적 판단",
    count: 21,
    tone: "purple",
  },
];

const curricula = [
  {
    name: "수학",
    icon: "function",
    detail: "대수 · 해석 · 기하 · 확률과 통계",
    count: 48,
    tone: "blue",
  },
  {
    name: "물리학",
    icon: "atom",
    detail: "역학 · 전자기 · 파동 · 현대물리",
    count: 36,
    tone: "indigo",
  },
  {
    name: "화학",
    icon: "flask",
    detail: "물질 · 반응 · 에너지 · 화학 평형",
    count: 31,
    tone: "coral",
  },
  {
    name: "생명과학",
    icon: "leaf",
    detail: "세포 · 유전 · 생태 · 항상성",
    count: 29,
    tone: "green",
  },
  {
    name: "정보과학",
    icon: "cpu",
    detail: "알고리즘 · 데이터 · AI · 컴퓨팅",
    count: 42,
    tone: "purple",
  },
];

const recentPlans = [
  {
    title: "운동과 인체의 에너지 대사",
    pair: "생명과학 × 체육",
    teacher: "정민재",
    ago: "2시간 전",
    saves: 32,
    tone: "green",
  },
  {
    title: "도시의 온도를 낮추는 수학",
    pair: "수학 × 환경",
    teacher: "윤가은",
    ago: "어제",
    saves: 24,
    tone: "blue",
  },
  {
    title: "별의 스펙트럼을 시로 읽기",
    pair: "물리학 × 문학",
    teacher: "최유진",
    ago: "2일 전",
    saves: 19,
    tone: "purple",
  },
];

function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  const paths: Record<string, ReactNode> = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    bookmark: <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-3.5L6 21z" />,
    star: <path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.8M16 3.2a4 4 0 0 1 0 7.6" />
      </>
    ),
    function: <path d="M6 20c4-2 4-14 8-16 2.5-1.3 4 .2 4 .2M5 11h9" />,
    atom: (
      <>
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </>
    ),
    leaf: (
      <>
        <path d="M20 4C12 4 5 7 5 14c0 3 2 5 5 5 7 0 10-7 10-15Z" />
        <path d="M4 21c3-6 7-9 12-12" />
      </>
    ),
    flask: (
      <>
        <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" />
        <path d="M7 15h10" />
      </>
    ),
    cpu: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 1v3m6-3v3M9 20v3m6-3v3M1 9h3m-3 6h3m16-6h3m-3 6h3" />
        <rect x="9" y="9" width="6" height="6" />
      </>
    ),
    palette: (
      <>
        <path d="M12 3a9 9 0 0 0 0 18h1.5a1.5 1.5 0 0 0 1.1-2.5 1.5 1.5 0 0 1 1.1-2.5H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10Z" />
        <circle cx="7.5" cy="11" r=".8" fill="currentColor" />
        <circle cx="10" cy="7" r=".8" fill="currentColor" />
        <circle cx="15" cy="7.5" r=".8" fill="currentColor" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    x: <path d="m6 6 12 12M18 6 6 18" />,
    comment: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />,
    copy: (
      <>
        <rect x="8" y="8" width="12" height="12" rx="2" />
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
      </>
    ),
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function WaveVisual() {
  return (
    <svg viewBox="0 0 330 148" className="visual-svg" aria-hidden="true">
      <defs>
        <linearGradient id="wave" x1="0" x2="1">
          <stop stopColor="#4f46e5" />
          <stop offset="1" stopColor="#16a6a1" />
        </linearGradient>
      </defs>
      {[22, 45, 68, 91, 114].map((y) => (
        <line key={y} x1="34" y1={y} x2="295" y2={y} stroke="#dbe4ee" strokeWidth="1" />
      ))}
      <path
        d="M25 73c20-54 39 54 59 0s39 54 59 0 39 54 59 0 39 54 59 0 39 54 59 0"
        fill="none"
        stroke="url(#wave)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="74" cy="20" r="7" fill="#ff8c75" opacity=".75" />
      <circle cx="257" cy="125" r="5" fill="#25b5aa" opacity=".55" />
    </svg>
  );
}

function MatrixVisual() {
  return (
    <div className="matrix-visual">
      <div className="matrix-bracket">(</div>
      <div className="matrix-grid">
        <span>3, 3</span>
        <span>0, 5</span>
        <span>5, 0</span>
        <span>1, 1</span>
      </div>
      <div className="matrix-bracket">)</div>
    </div>
  );
}

function FractalVisual() {
  return (
    <svg viewBox="0 0 330 148" className="visual-svg" aria-hidden="true">
      <g fill="none" stroke="#7c65d9" strokeWidth="1.5" opacity=".82">
        <circle cx="165" cy="74" r="44" />
        <circle cx="165" cy="30" r="22" />
        <circle cx="165" cy="118" r="22" />
        <circle cx="121" cy="74" r="22" />
        <circle cx="209" cy="74" r="22" />
        <circle cx="143" cy="52" r="11" />
        <circle cx="187" cy="52" r="11" />
        <circle cx="143" cy="96" r="11" />
        <circle cx="187" cy="96" r="11" />
      </g>
    </svg>
  );
}

function Badge({ subject }: { subject: { name: string; tone: string } }) {
  return <span className={`badge badge-${subject.tone}`}>{subject.name}</span>;
}

function App() {
  const [activeNav, setActiveNav] = useState("홈");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [saved, setSaved] = useState<number[]>([]);
  const [libraryTab, setLibraryTab] = useState("저장한 수업안");
  const [libraryEntries, setLibraryEntries] = useState<LibraryEntry[]>([
    { id: "created-1", lesson: lessons[1], kind: "내가 만든 수업안", edited: "오늘 10:24", status: "공개" },
    { id: "draft-1", lesson: lessons[2], kind: "임시 저장", edited: "어제 16:40", status: "임시 저장" },
  ]);
  const [toast, setToast] = useState("");

  const searchResults = useMemo(() => {
    if (!query.trim()) return lessons;
    return lessons.filter((lesson) =>
      `${lesson.title} ${lesson.description} ${lesson.subjects.map((s) => s.name).join(" ")}`.includes(
        query.trim(),
      ),
    );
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
    const lesson: Lesson = {
      id: timestamp,
      title: draft.title.trim() || "제목 없는 임시 저장",
      description:
        draft.intro.trim() || `${draft.primary} × ${draft.secondary} · ${draft.unit} 수업안 작성 중`,
      subjects: [
        { name: draft.primary || "기준 교과", tone: "indigo" },
        { name: draft.secondary || "융합 교과", tone: "coral" },
      ],
      grade: draft.grade,
      time: draft.duration,
      teacher: "서지윤 선생님",
      rating: "—",
      saves: 0,
      accent: "blue",
      visual: <WaveVisual />,
    };
    setLibraryEntries((current) => {
      const entry = { id, lesson, kind: "임시 저장", edited: "방금", status: "임시 저장" };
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
            <span className="brand-mark">
              <i />
              <i />
              <i />
            </span>
            <span>
              융합교육 <b>Courseware</b>
            </span>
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
              <Icon name="bell" size={19} />
              <span />
            </button>
            <button
              className="create-button"
              onClick={() => {
                setEditingLesson(null);
                setEditorOpen(true);
              }}
            >
              <Icon name="plus" size={18} />
              수업안 만들기
            </button>
            <button className="profile" aria-label="교사 프로필">
              <span>서</span>
              <div>
                <b>서지윤</b>
                <small>물리 교사</small>
              </div>
              <span className="profile-caret">⌄</span>
            </button>
          </div>
        </div>
      </header>

      {activeNav === "홈" && <main>
        <section className="hero">
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="hero-content">
            <div className="eyebrow">
              <span>
                <Icon name="atom" size={14} />
              </span>
              교과의 경계를 넘어, 배움의 연결을 발견하세요
            </div>
            <h1>
              아이디어가 수업이 되는
              <br />
              <em>융합교육의 시작</em>
            </h1>
            <p>
              영재학교 선생님을 위한 교과 연결 아이디어와 검증된 수업안을 만나보세요.
              <br />
              탐색부터 수업 준비까지, 더 깊이 있는 배움을 함께 만듭니다.
            </p>
            <form
              id="home-search"
              className={`global-search ${searchOpen ? "focused" : ""}`}
              onSubmit={(e) => {
                e.preventDefault();
                setSearchOpen(true);
              }}
            >
              <Icon name="search" size={22} />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                placeholder="교과, 단원, 융합 주제로 수업안을 검색해 보세요"
                aria-label="수업안 검색"
              />
              <button>검색</button>
              {searchOpen && query && (
                <div className="search-dropdown">
                  <div className="search-label">
                    검색 결과 <b>{searchResults.length}</b>
                  </div>
                  {searchResults.length ? (
                    searchResults.map((lesson) => (
                      <button
                        type="button"
                        key={lesson.id}
                        onClick={() => {
                          setSelectedLesson(lesson);
                          setSearchOpen(false);
                        }}
                      >
                        <span className={`result-dot ${lesson.accent}`} />
                        <span>
                          <b>{lesson.title}</b>
                          <small>
                            {lesson.subjects.map((s) => s.name).join(" × ")} · {lesson.time}
                          </small>
                        </span>
                        <Icon name="chevron" size={16} />
                      </button>
                    ))
                  ) : (
                    <div className="no-result">
                      일치하는 수업안이 없습니다. 다른 키워드로 찾아보세요.
                    </div>
                  )}
                </div>
              )}
            </form>
            <div className="popular">
              <b>인기 검색어</b>
              {["파동과 음악", "AI 윤리", "게임이론", "프랙탈"].map((word) => (
                <button
                  key={word}
                  onClick={() => {
                    setQuery(word);
                    setSearchOpen(true);
                  }}
                >
                  #{word}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="curriculum-section" id="curriculum">
          <div className="section">
            <div className="section-heading">
              <div>
                <span className="kicker teal">CURRICULUM</span>
                <h2>교육과정에서 바로 시작하세요</h2>
                <p>담당 교과와 단원을 선택하면 연결할 수 있는 융합 수업안을 찾아드려요.</p>
              </div>
              <button className="text-link" onClick={() => goHomeSection("교육과정별 탐색")}>
                교육과정 전체 보기 <Icon name="arrow" size={17} />
              </button>
            </div>
            <div className="curriculum-grid">
              {curricula.map((item) => (
                <button
                  className="curriculum-card"
                  key={item.name}
                  onClick={() => {
                    setQuery(item.name);
                    setSearchOpen(true);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  <span className={`curriculum-icon tone-${item.tone}`}>
                    <Icon name={item.icon} size={25} />
                  </span>
                  <span>
                    <b>{item.name}</b>
                    <small>{item.detail}</small>
                    <em>융합 수업안 {item.count}개</em>
                  </span>
                  <Icon name="chevron" size={18} className="card-chevron" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section theme-section" id="themes">
          <div className="section-heading">
            <div>
              <span className="kicker coral">CROSSOVER TOPICS</span>
              <h2>지금 주목받는 융합 주제</h2>
              <p>서로 다른 교과가 만나는 흥미로운 지점을 발견해 보세요.</p>
            </div>
            <button
              className="text-link"
              onClick={() => {
                setActiveNav("홈");
                window.setTimeout(
                  () => document.getElementById("home-search")?.scrollIntoView({ behavior: "smooth", block: "center" }),
                  0,
                );
              }}
            >
              모든 융합 주제 <Icon name="arrow" size={17} />
            </button>
          </div>
          <div className="theme-grid">
            {themes.map((theme) => (
              <button
                className="theme-card"
                key={theme.title}
                onClick={() => {
                  setQuery(theme.title.split(" ")[0]);
                  setSearchOpen(true);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <span className={`theme-icon tone-${theme.tone}`}>
                  <Icon name={theme.icon} size={26} />
                </span>
                <span className="theme-copy">
                  <small>{theme.subjects}</small>
                  <b>{theme.title}</b>
                  <em>관련 수업안 {theme.count}개</em>
                </span>
                <span className="round-arrow">
                  <Icon name="arrow" size={16} />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="community-section" id="library">
          <div className="section community-inner">
            <div className="community-copy">
              <span className="kicker purple">TEACHER COMMUNITY</span>
              <h2>
                선생님의 수업 경험이
                <br />또 다른 배움이 됩니다
              </h2>
              <p>
                직접 만든 융합 수업안을 공유하고, 동료 교사의
                <br />
                피드백으로 함께 발전시켜 보세요.
              </p>
              <button
                className="outline-button"
                onClick={() => {
                  setEditingLesson(null);
                  setEditorOpen(true);
                }}
              >
                <Icon name="plus" size={17} /> 내 수업안 공유하기
              </button>
              <div className="community-stats">
                <span>
                  <b>1,248</b>
                  <small>공유된 수업안</small>
                </span>
                <i />
                <span>
                  <b>3,560</b>
                  <small>함께하는 선생님</small>
                </span>
              </div>
            </div>
            <div className="recent-panel">
              <div className="recent-head">
                <b>최근 공유된 수업안</b>
                <button>
                  더보기 <Icon name="chevron" size={14} />
                </button>
              </div>
              {recentPlans.map((plan) => (
                <button className="recent-item" key={plan.title}>
                  <span className={`recent-icon tone-${plan.tone}`}>
                    <Icon
                      name={
                        plan.tone === "green" ? "leaf" : plan.tone === "blue" ? "function" : "star"
                      }
                      size={20}
                    />
                  </span>
                  <span className="recent-copy">
                    <small>{plan.pair}</small>
                    <b>{plan.title}</b>
                    <em>
                      {plan.teacher} 선생님 · {plan.ago}
                    </em>
                  </span>
                  <span className="recent-save">
                    <Icon name="bookmark" size={14} />
                    {plan.saves}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>}

      {activeNav === "홈" && <footer>
        <div className="footer-inner">
          <div className="brand muted">
            <span className="brand-mark">
              <i />
              <i />
              <i />
            </span>
            <span>
              융합교육 <b>Courseware</b>
            </span>
          </div>
          <p>교과의 연결에서 시작하는 새로운 배움</p>
          <div>
            <button>서비스 소개</button>
            <button>이용안내</button>
            <button>의견 보내기</button>
          </div>
        </div>
      </footer>}

      {activeNav === "교육과정별 탐색" && (
        <CurriculumExplorer
          onOpenLesson={(lesson) => setSelectedLesson(lesson)}
          onBack={() => goHomeSection("홈")}
        />
      )}
      {activeNav === "내 보관함" && (
        <MyLibraryWorkspace
          activeTab={libraryTab}
          onTabChange={setLibraryTab}
          savedLessons={lessons.filter((lesson) => saved.includes(lesson.id))}
          entries={libraryEntries}
          onOpenLesson={(lesson) => setSelectedLesson(lesson)}
          onEditLesson={(lesson) => {
            setEditingLesson(lesson);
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
          <span>
            <Icon name="check" size={16} />
          </span>
          {toast}
        </div>
      )}
    </div>
  );
}

function MyLibraryWorkspace({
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
  onEditLesson: (lesson: Lesson) => void;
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
        }))
      : entries
          .filter((entry) => entry.kind === activeTab)
          .map((entry) => ({
            id: entry.id,
            lesson: entry.lesson,
            edited: entry.edited,
            status: entry.status,
            saved: false,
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
            {filteredItems.map(({ id, lesson, edited, status, saved: isSaved }) => (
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
                      <span>수업 시간 {lesson.time} · {lesson.teacher}</span>
                    </div>
                  )}
                  <div className="library-actions">
                    <button className="library-open" onClick={() => onOpenLesson(lesson)}>열기</button>
                    <button onClick={() => onEditLesson(lesson)}>편집</button>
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

type LessonEditorForm = {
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

function EditorField({
  form,
  update,
  label,
  field,
  placeholder,
  multiline = false,
  hint,
}: {
  form: LessonEditorForm;
  update: (field: keyof LessonEditorForm, value: string) => void;
  label: string;
  field: keyof LessonEditorForm;
  placeholder?: string;
  multiline?: boolean;
  hint?: string;
}) {
  return (
    <label className={`editor-field ${multiline ? "wide" : ""}`}>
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

const editorSteps = [
  { title: "기본 정보", short: "수업의 기본 내용을 입력해요" },
  { title: "융합 개념 및 학습 목표", short: "교과 간 연결을 설계해요" },
  { title: "교수학습과정안", short: "50분 수업 흐름을 구성해요" },
  { title: "학생 활동 및 수업 자료", short: "탐구 활동과 자료를 준비해요" },
  { title: "평가 및 공유 설정", short: "평가 기준과 공개 범위를 정해요" },
];

function LessonEditor({
  initialLesson,
  onSaveDraft,
  onClose,
  onNotify,
}: {
  initialLesson?: Lesson;
  onSaveDraft: (draft: LessonDraft, existingId?: string) => string;
  onClose: () => void;
  onNotify: (message: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");
  const [savedDraftId, setSavedDraftId] = useState<string | undefined>();
  const [form, setForm] = useState<LessonEditorForm>(() => ({
    title: initialLesson?.title ?? "",
    grade: initialLesson?.grade ?? "영재학교 1학년",
    primary: initialLesson?.subjects[0]?.name ?? "물리학",
    secondary: initialLesson?.subjects[1]?.name ?? "음악",
    unit: "파동 — 소리의 성질",
    duration: "50분",
    type: "탐구·실험 중심",
    intro: "",
    primaryConcept: "주파수, 파장, 공명, 배음",
    secondaryConcept: "음정, 화음, 협화와 불협화",
    connection: "",
    objectives: "",
    prerequisite: "",
    activityName: "",
    activityPurpose: "",
    procedure: "",
    question: "",
    output: "",
    extension: "",
    assessment: "",
    criteria: "",
    notes: "",
    visibility: "전체 공개",
    tags:
      initialLesson?.subjects.map((subject) => subject.name).join(", ") ?? "물리학, 음악, 파동",
  }));
  const [stages, setStages] = useState([
    { name: "도입", time: "5분", teacher: "", student: "", materials: "", note: "" },
    { name: "개념 탐구", time: "10분", teacher: "", student: "", materials: "", note: "" },
    { name: "학생 주도 탐구", time: "25분", teacher: "", student: "", materials: "", note: "" },
    { name: "정리 및 성찰", time: "10분", teacher: "", student: "", materials: "", note: "" },
  ]);

  const update = (key: keyof LessonEditorForm, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));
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
            onClick={() => setSavedDraftId(onSaveDraft(form, savedDraftId))}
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
                  label="수업 제목 *"
                  field="title"
                  placeholder="예: 소리의 파동과 음악의 화음"
                />
                <EditorField form={form} update={update} label="대상 학년" field="grade" />
                <EditorField form={form} update={update} label="기준 교과" field="primary" />
                <EditorField form={form} update={update} label="융합 교과" field="secondary" />
                <EditorField form={form} update={update} label="교육과정 단원" field="unit" />
                <EditorField form={form} update={update} label="예상 수업 시간" field="duration" />
                <EditorField form={form} update={update} label="수업 유형" field="type" />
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
                <EditorField form={form} update={update} label="기준 교과 핵심 개념" field="primaryConcept" />
                <EditorField form={form} update={update} label="융합 교과 핵심 개념" field="secondaryConcept" />
                <EditorField form={form} update={update}
                  label="교과 간 연결 설명"
                  field="connection"
                  multiline
                  placeholder="두 교과의 개념이 수업 안에서 어떻게 연결되는지 설명해 주세요."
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
                <button
                  className="resource-upload"
                  onClick={() => onNotify("프로토타입에서는 파일 첨부 화면만 제공해요.")}
                >
                  <Icon name="plus" size={17} />
                  <span>
                    <b>수업 자료 첨부</b>
                    <small>교사용 자료, 활동지, 시뮬레이션 링크를 추가하세요.</small>
                  </span>
                </button>
              </div>
            )}
            {step === 4 && (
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
                <EditorField form={form} update={update} label="공개 여부" field="visibility" />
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
              <Badge subject={{ name: form.primary || "기준 교과", tone: "indigo" }} />
              <Badge subject={{ name: form.secondary || "융합 교과", tone: "coral" }} />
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

const curriculumUnits: Record<string, string[]> = {
  수학: ["대수와 함수", "미적분", "기하와 벡터", "확률과 통계", "이산수학"],
  물리학: ["역학과 에너지", "전기와 자기", "파동과 빛", "현대 물리"],
  화학: ["물질의 구조와 결합", "화학 반응과 양적 관계", "화학 평형과 반응 속도", "산화·환원과 전기화학"],
  생명과학: ["세포와 에너지", "유전과 진화", "항상성과 생명 조절", "생태와 환경"],
  지구과학: ["지구의 구조와 변화", "대기와 해양", "천체와 우주", "기후 시스템"],
  정보과학: ["알고리즘과 문제 해결", "자료구조와 데이터", "인공지능과 기계학습", "컴퓨터 네트워크와 보안"],
};

const curriculumPartners: Record<string, string[]> = {
  수학: ["물리학", "정보과학", "미술"],
  물리학: ["음악", "정보과학", "공학"],
  화학: ["미술", "생명과학", "환경"],
  생명과학: ["화학", "정보과학", "환경"],
  지구과학: ["물리학", "정보과학", "환경"],
  정보과학: ["수학", "생명과학", "사회"],
};

function CurriculumExplorer({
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

function LessonDetail({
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

export default App;
