import { Icon } from "../components/Icon";
import { curricula, recentPlans, themes } from "../data";
import type { Lesson } from "../types";

type HomePageProps = {
  query: string;
  setQuery: (query: string) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  searchResults: Lesson[];
  onOpenLesson: (lesson: Lesson) => void;
  onOpenCurriculum: () => void;
  onOpenEditor: () => void;
};

export default function HomePage({
  query,
  setQuery,
  searchOpen,
  setSearchOpen,
  searchResults,
  onOpenLesson,
  onOpenCurriculum,
  onOpenEditor,
}: HomePageProps) {
  return (
    <>
      <main>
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
                          onOpenLesson(lesson);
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
              <button className="text-link" onClick={onOpenCurriculum}>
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
                onClick={onOpenEditor}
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
      </main>

      <footer>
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
      </footer>


    </>
  );
}
