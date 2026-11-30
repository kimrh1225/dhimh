import { FractalVisual, MatrixVisual, WaveVisual } from "./components/LessonVisuals";
import type { Lesson } from "./types";

export const lessons: Lesson[] = [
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

export const themes = [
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

export const curricula = [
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

export const recentPlans = [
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

export const curriculumUnits: Record<string, string[]> = {
  수학: ["대수와 함수", "미적분", "기하와 벡터", "확률과 통계", "이산수학"],
  물리학: ["역학과 에너지", "전기와 자기", "파동과 빛", "현대 물리"],
  화학: ["물질의 구조와 결합", "화학 반응과 양적 관계", "화학 평형과 반응 속도", "산화·환원과 전기화학"],
  생명과학: ["세포와 에너지", "유전과 진화", "항상성과 생명 조절", "생태와 환경"],
  지구과학: ["지구의 구조와 변화", "대기와 해양", "천체와 우주", "기후 시스템"],
  정보과학: ["알고리즘과 문제 해결", "자료구조와 데이터", "인공지능과 기계학습", "컴퓨터 네트워크와 보안"],
};

export const curriculumPartners: Record<string, string[]> = {
  수학: ["물리학", "정보과학", "미술"],
  물리학: ["음악", "정보과학", "공학"],
  화학: ["미술", "생명과학", "환경"],
  생명과학: ["화학", "정보과학", "환경"],
  지구과학: ["물리학", "정보과학", "환경"],
  정보과학: ["수학", "생명과학", "사회"],
};

