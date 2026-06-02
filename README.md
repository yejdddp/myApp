# Ticket Platform

야구장 예매 시스템 1차 프론트엔드 프로젝트입니다.

## 실행 방법

```bash
cd frontend
npm install
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속합니다.

## 화면 구성

- 홈 화면 `/`
- 구단별 경기 날짜 목록 `/teams/:teamId/games`
- 예매 화면 `/reserve/:gameId`
- 결제 팝업창: 예매 화면 내부
- 결제완료창 `/complete`

## 과제 조건 충족 위치

- 5개 이상 컴포넌트: `src/components/*`
- React Router 3개 이상 URL: `src/App.tsx`
- Hook 3개 이상: `useState`, `useEffect`, `useContext`, `useMemo`
- 전역 상태: `src/context/ReservationContext.tsx`
- TypeScript 컴포넌트: 전체 `.tsx` 파일
