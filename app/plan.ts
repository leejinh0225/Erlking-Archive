export type Subject = 'dyn' | 'math' | 'fluid';

export const subjects: Record<Subject, { name: string; short: string }> = {
  dyn: { name: '동역학', short: '동역학' },
  math: { name: '공업수학 II', short: '공수' },
  fluid: { name: '유체역학', short: '유체' },
};

export type PlanDay = {
  date: string;
  subject: Subject;
  title: string;
  amount: string;
  note?: string;
  kind?: 'study' | 'review' | 'exam';
};

export const planRange = { start: '2026-12-03', end: '2026-12-17' };

/** 하루 한 과목 원칙. 각 신규 진도일은 해당 강의의 개념과 강의자료 내 예제를 함께 학습한다. */
export const plan: PlanDay[] = [
  { date: '2026-12-03', subject: 'dyn', title: 'Lecture 9 → Lecture 10 · 강체 운동학 I–II', amount: '44 + 58장 · 102장' },
  { date: '2026-12-04', subject: 'fluid', title: 'Lecture 7 → Lecture 9 → Lecture 10 · 차원해석·관내유동', amount: '37 + 16 + 24쪽 · 77쪽' },
  { date: '2026-12-05', subject: 'math', title: 'Week 9–10 · 복소수와 복소함수', amount: '58쪽' },
  { date: '2026-12-06', subject: 'dyn', title: 'Lecture 11 → Lecture 12 · 강체 운동학 III·운동역학', amount: '53 + 61장 · 114장' },
  { date: '2026-12-07', subject: 'math', title: 'Week 11–12 · 복소적분과 Taylor·Laurent 급수', amount: '58쪽', note: 'Assignment II 제출 마감' },
  { date: '2026-12-08', subject: 'dyn', title: 'Lecture 13 · 평면 강체 운동', amount: '135장', note: '유체 Ch.8 대면 복습은 수업 일정으로 별도 참석' },
  { date: '2026-12-09', subject: 'math', title: 'Week 13 → 14 → 15 · 유수적분·등각사상·퍼텐셜 이론', amount: '18 + 26 + 16쪽 · 60쪽', note: 'Learning Progress Test' },
  { date: '2026-12-10', subject: 'dyn', title: 'Lecture 14 → Lecture 16 · 평면 운동의 일과 에너지·자이로스코픽 운동', amount: '93 + 45장 · 138장' },
  { date: '2026-12-11', subject: 'fluid', title: 'Lecture 11 → Lecture 12 → Lecture 14 · 외부유동·포텐셜 유동', amount: '29 + 19 + 33쪽 · 81쪽' },
  { date: '2026-12-12', subject: 'dyn', title: 'Lecture 15 · 평면 운동의 충격량과 운동량', amount: '106장' },
  { date: '2026-12-13', subject: 'dyn', title: '동역학 · 기말 직전 정리', amount: '강의 예제 재풀이 · 족보 · 오답', kind: 'review' },
  { date: '2026-12-14', subject: 'dyn', title: '동역학 기말고사', amount: '09:00–11:45 · 기계동 114호', kind: 'exam', note: '학교 기말 시간표 배정 기준 · 실제 시험 시간 미확정' },
  { date: '2026-12-14', subject: 'fluid', title: '유체역학 · 기말 직전 정리', amount: '시험 종료 후 · 중요 개념 · 출석 퀴즈 · 숙제', kind: 'review' },
  { date: '2026-12-15', subject: 'math', title: '공업수학 II · 기말 직전 정리', amount: '강의 예제 재풀이 · 족보 · 오답', kind: 'review' },
  { date: '2026-12-16', subject: 'math', title: '공업수학 II 기말고사', amount: '10:30–11:45 · 기계동 114호', kind: 'exam', note: '공식 확정' },
  { date: '2026-12-16', subject: 'fluid', title: '유체역학 · 기말 직전 정리', amount: '공수 시험 종료 후 · 퀴즈·숙제 복습 · 치팅시트 양면', kind: 'review' },
  { date: '2026-12-17', subject: 'fluid', title: '유체역학 기말고사', amount: '13:00–15:45 · 대학 C동 104호', kind: 'exam', note: '시간 확정 · Ch.5–8(중간 범위 제외) · 중간과 유사, 개념 중심 · T/F·객관식 · 숙제 1문제 · 치팅시트 양면 · 계산기 여부 미확인' },
];

export const workload = [
  { subject: 'dyn' as const, amount: '595장', detail: 'L9–16 · 8개 렉처', days: '5일', note: 'L13 135장, L14 93장, L15 106장' },
  { subject: 'math' as const, amount: '176쪽', detail: 'Week 9–15 · 5개 자료', days: '3일', note: '복소해석의 서로 다른 정리·계산법을 포함' },
  { subject: 'fluid' as const, amount: '158쪽', detail: 'L7, L9–12, L14 · 6개 렉처', days: '2일', note: '관내유동·외부유동·포텐셜 유동' },
];

export const rationale = [
  '12월 3–12일은 신규 범위를 공부할 수 있는 10일이며, 하루 순공부 약 6시간을 적용하면 총량은 약 60시간이다.',
  '동역학은 원본 슬라이드 595장이다. 특히 L13–15가 334장이고 L14와 추가 L16도 함께 다뤄야 하므로 가장 많은 학습일을 배정했다.',
  '공업수학은 기말 범위 176쪽이지만 복소함수·경로적분·급수·유수·등각사상·퍼텐셜 이론으로 주제 전환이 잦고, 각 정리의 조건과 예제를 이해해야 하므로 3일을 배정했다.',
  '유체역학은 Ch.5–8에 해당하는 확인된 강의자료 158쪽을 2일로 묶었다. 연속 강의인 L9–10과 L11–12를 각각 한 학습 단위로 묶었다.',
  '각 신규 진도일은 단순 읽기가 아니라 렉처의 개념과 강의자료 안 예제까지 포함한다. 별도 족보·시험형 문제는 각 시험 직전일에 해당 과목만 집중한다.',
  '이 배분은 1회독을 겨우 성립시키는 압축 일정이다. 전체 범위 2회독은 기본 계획에 넣지 않았으며, 실제 학습이 예상보다 빨리 끝나는 날이 생길 때만 취약 렉처 중심으로 추가한다.',
  '강의자료 쪽수·슬라이드 수는 과목별 밀도가 달라 서로 직접 비교할 수 없다. 페이지 수 외에도 수식 유도, 개념 전환, 예제 수와 풀이 난도를 함께 고려했다.',
  '유체는 12월 8일 안내 기준 Ch.5–8(중간 범위 제외) 확정. 강의 영상의 강조 개념, 출석 퀴즈, 숙제(1문제 출제)를 우선 복습한다.',
];


export const sleepPlan = [
  '12월 3–12일: 평소 야간형 패턴을 유지한다. 오전 수업과 오후 수면은 그대로 두고, 주말은 기존처럼 조금 더 유동적으로 운용한다.',
  '12월 12일 저녁부터 시험 모드로 전환한다. 평소 기상 시점부터 다음 날 저녁까지 깨어 있는 방식으로 낮 활동 시간대를 만들고, 12월 13일 저녁에는 10–12시간 수면을 확보해 12월 14일 오전 동역학 시험에 맞춘다.',
  '12월 14일 동역학 시험 후에는 유체 기말 준비를 진행한다. 저녁에 수면한 뒤 12월 15일 공수 학습은 낮 시간에 진행하고, 15일 밤 다시 충분히 자서 16일 10:30 시험에 맞춘다.',
  '12월 16일 공수 시험 후에는 유체만 공부하고, 그날 밤 수면해 17일 유체 시험에 맞춘다. 24시간 이상 깨어 있는 전환을 반복하기보다 시험 전 수면 확보를 우선한다.',
];
