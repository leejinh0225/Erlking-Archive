'use client';

import { useEffect, useState } from 'react';
import { plan, rationale, sleepPlan, subjects, workload, type Subject } from './plan';

const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

function dateParts(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return { month: m, day: d, weekday: weekdays[new Date(Date.UTC(y, m - 1, d)).getUTCDay()] };
}

function todayKST() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date());
}

export default function StudyPlan() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => { setToday(todayKST()); }, []);

  const keys = Object.keys(subjects) as Subject[];
  const days = Array.from(new Set(plan.map((item) => item.date))).map((date) => ({
    date,
    items: plan.filter((item) => item.date === date),
  }));
  return (
    <section className="block plan" id="plan" aria-labelledby="plan-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="title" id="plan-title" data-reveal>기말고사 학습 계획</h2>
          <p data-reveal>
            12월 3일부터 17일까지. 하루 한 과목, 렉처 단위 완주를 기준으로 개념과 강의 예제를 먼저 끝내고 시험 직전에는 해당 과목의 족보와 오답에 집중합니다.
          </p>
        </div>

        <div className="plan-summary" data-reveal>
          <div className="plan-summary-main">
            <span className="plan-kicker">STUDY PERIOD · 2026.12.03 — 12.17</span>
            <strong>한 과목씩, 강의 단위로.</strong>
            <span>신규 범위 1회독을 우선 확보하고, 남는 시간은 취약 렉처의 2회독에 사용합니다.</span>
          </div>
          <div className="plan-summary-side">
            <span>기본 학습량</span>
            <strong>약 6시간 <small>/ 일</small></strong>
            <span>신규 진도일 10일 · 약 60시간</span>
          </div>
        </div>

        <div className="plan-workload" data-reveal>
          {workload.map((item) => (
            <article className="plan-load-card" key={item.subject} data-s={item.subject}>
              <div className="plan-load-top"><span>{subjects[item.subject].name}</span><b>{item.amount}</b></div>
              <p>{item.detail}</p>
              <div className="plan-load-bottom"><span>{item.days} 배정</span><span>{item.note}</span></div>
            </article>
          ))}
        </div>

        <div className="plan-legend" aria-label="과목 구분">
          {keys.map((key) => <span key={key} data-s={key}><i />{subjects[key].name}</span>)}
          <span className="plan-kind"><i />시험·직전 정리</span>
        </div>

        <ol className="plan-days">
          {days.map((group) => {
            const { month, day: number, weekday } = dateParts(group.date);
            const state = today ? (group.date < today ? 'past' : group.date === today ? 'today' : 'upcoming') : 'upcoming';
            return (
              <li className="plan-day" key={group.date} data-state={state}>
                <div className="plan-date">
                  <strong>{String(number).padStart(2, '0')}</strong>
                  <span>{month}월 · {weekday}</span>
                  {state === 'today' && <em>오늘</em>}
                </div>
                <div className="plan-day-content">
                  {group.items.map((day, index) => (
                    <article className="plan-event" key={`${day.subject}-${day.kind ?? 'study'}-${index}`} data-s={day.subject} data-kind={day.kind ?? 'study'}>
                      <div className="plan-day-heading">
                        <span className="plan-subject">{subjects[day.subject].name}</span>
                        {day.kind === 'exam' && <span className="plan-chip exam">시험</span>}
                        {day.kind === 'review' && <span className="plan-chip review">직전 정리</span>}
                        <span className="plan-amount">{day.amount}</span>
                      </div>
                      <strong>{day.title}</strong>
                      {day.note && <p>{day.note}</p>}
                    </article>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>

        <section className="plan-sleep" aria-labelledby="plan-sleep-title">
          <div className="plan-sleep-head">
            <span className="plan-kicker">SLEEP TRANSITION</span>
            <h3 id="plan-sleep-title">수면 패턴 전환</h3>
            <p>신규 진도 기간에는 야간형 생활을 유지하고, 첫 시험 전부터 시험 시간대에 맞춥니다.</p>
          </div>
          <ol>
            {sleepPlan.map((item, index) => (
              <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></li>
            ))}
          </ol>
        </section>

        <section className="plan-rationale" aria-labelledby="plan-rationale-title">
          <div className="plan-rationale-head">
            <span className="plan-kicker">WHY THIS SCHEDULE</span>
            <h3 id="plan-rationale-title">계획 편성 근거</h3>
            <p>강의 저장소의 최신 인덱스와 원본 슬라이드 분량, 실제로 확보 가능한 학습일을 기준으로 배분했습니다.</p>
          </div>
          <div className="plan-rationale-grid">
            {rationale.map((item, index) => (
              <div className="plan-rationale-item" key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
          <div className="plan-source-links">
            <a href="https://github.com/leejinh0225/MC2103-Dynamics" target="_blank" rel="noreferrer">동역학 강의 인덱스 ↗</a>
            <a href="https://github.com/leejinh0225/MC2202-Engineering-Mathematics-2" target="_blank" rel="noreferrer">공업수학 강의 인덱스 ↗</a>
            <a href="https://github.com/leejinh0225/MC2102-Fluid" target="_blank" rel="noreferrer">유체역학 강의 인덱스 ↗</a>
          </div>
        </section>

        <div className="plan-exam-note">
          <strong>시험 일정 상태</strong>
          <span><b>공업수학</b> 12/16(수) 10:30–11:45 · 공식 확정</span>
          <span><b>동역학</b> 12/14(월) · 학교 시간표 배정 · 실제 시험 시간 미확정</span>
          <span><b>유체역학</b> 12/17(목) · 학교 시간표 배정 · 실제 시험 시간 미확정</span>
        </div>
      </div>
    </section>
  );
}
