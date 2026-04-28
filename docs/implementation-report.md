# 통합 라이선스 데모 — 구현 레포트

> 작성일: 2026-04-28 · 작성: 강성구
> 대상 산출물: `d:\project\ui-test-v8` (Vite + React + @cadian/ui@0.1.3)

---

## 1. 자료별 참고 비율

각 입력 자료를 실제 코드/구조에 얼마나 반영했는지 추정치입니다. 주관적 평가이며, "모든 항목을 반영했나"가 아니라 "결정에 영향을 준 정도"를 기준으로 합니다.

| # | 자료 | 형태 | 참고 비율 | 비고 |
|---|---|---|---:|---|
| 1 | [integrated-license-docs.html](https://dev-plan-docs.cadian.com/www.cadian.com/features/integrated-license/docs/integrated-license-docs.html) (기획서) | HTML | **약 55%** | 라이프사이클 상태, 인증 모드, 키워드 검증, validation code 종류 등 도메인 모델은 반영. PKCE/RSA-SHA256/Heartbeat 수학식 등 저수준 프로토콜은 미반영. |
| 2 | [integrated-license-screens.html](https://dev-plan-docs.cadian.com/www.cadian.com/features/integrated-license/screens/integrated-license-screens.html) (화면설계서) | HTML | **약 65%** | 38+ 화면 중 25개 구현. 화면별 상세도는 WebFetch 요약본 기준으로 약 70%. 픽셀 단위 레이아웃은 미반영(원본 와이어프레임 이미지를 직접 보지 못함). |
| 3 | [design-automation-rules.md](https://dev-plan-docs.cadian.com/_shared/design-automation-rules.md) | MD | **약 90%** | "no-invented-flows", "npm-component-only", "wf-* metadata-only" 원칙을 코드에 반영. `[🆕 신규 후보]` 마킹은 미사용. |
| 4 | [ui-composition-rules.md](https://dev-plan-docs.cadian.com/_shared/ui-composition-rules.md) | MD | **약 85%** | Modal/Notification/Banner/Table/SideNav depth 규칙 적용. State matrix 문서화는 생략(코드 내 분기로만 표현). |
| 5 | `@cadian/ui` README + `.d.ts` (component-guide) | TS Types | **약 95%** | 토큰 100% 사용, 12종 컴포넌트(Header, SideNav, Table, Modal, Notification, Button, Badge, Input, Stepper, Radio, Checkbox, SelectedList) 활용. Pagination 일부, Switch/SelectedList/Icon 미사용. |
| 6 | `.npmrc` | INI | 100% | 그대로 사용 (인증 정보). |

**전체 평균: 약 75%**. 구조적 합의(상태 모델, 인증 모드, 화면 ID 매핑)는 충실히 반영했지만, 와이어프레임의 시각 디테일과 백엔드 API 계약은 의도적으로 mock 처리.

---

## 2. 화면설계서 커버리지

| Section | 명세 화면 수 | 구현 | 커버리지 | 미구현 화면 |
|---|---:|---:|---:|---|
| A. MyPage 라이선스 | 4 | 3 | 75% | MYP-004 (이관 모달은 MYP-002 내부에 통합) |
| B. MyPage 조직 | 5 | 5 | 100% | — (마법사 4단계를 1 페이지에 통합) |
| C. 구매 플로우 | 3 | 2 | 67% | STR-INFO (정책 문서) |
| D. 조직 콘솔 라이선스 | 6 | 5 | 83% | ORG-704는 모달, ORG-705 내부에 통합 |
| E. 조직 콘솔 운영 | 12 | 7 | 58% | ORG-152, ORG-153, ORG-202 일부, ORG-203, ORG-204(통합), ORG-401 이메일, ORG-402 초대수락 |
| F. 데스크톱 | 12 | 3 | 25% | DKT-101/102/103/005 별도 다이얼로그 (DKT-001 내 시뮬레이션 버튼으로 일부 제공) |
| G. SSO 관리자 | 9 | 5 | 56% | SSO-002b/c 일부 통합, SSO-003 시리얼 일괄 이관, SSO-006b는 SSO-006 탭에 통합 |
| **합계** | **51** | **30** | **약 59%** | |

> 모달/다이얼로그는 부모 화면에 통합하는 경우가 있어 화면 수가 정확히 1:1로 매핑되지 않습니다.

---

## 3. 정보 부족으로 추론한 부분

자료에 명시되지 않아 임의로 결정한 항목들입니다. 의사결정 근거와 함께 정리합니다.

### 3.1 화면 디테일

| 항목 | 추론한 이유 | 어떻게 결정했나 |
|---|---|---|
| **레이아웃 폭/여백 픽셀값** | 화면설계서를 WebFetch로 텍스트 요약만 받음(이미지/HTML 미직접 검토) | `--cd-space-*` 토큰만 사용. 카드 패딩 24, 섹션 간격 16, 그리드 minmax 260px 등을 일관 규칙으로. |
| **빈 상태(empty) 일러스트** | 명세는 메시지만 명시 | 이모지(`📭` `📁`)로 대체. 추후 라이브러리에 아이콘 추가 필요. |
| **Pagination 단위** | "10건"만 명시, 토탈/현재 페이지 계산 미정 | mock 데이터가 적어 totalPages=1로 고정. 실제 데이터에서는 동적 계산 필요. |
| **MYP-002 이벤트 로그 컬럼 폭/정렬** | 명세에 없음 | 일시(monospace) → 상태(label) → 주체(text) 순으로 가독성 우선 정렬. |
| **`.lic 만료 D-day` 계산 로직** | 명세는 표시 위치만 언급 | 하드코딩한 mock 값(예: "남은 일수 14일") 사용. |
| **Modal 사이즈(sm/md/lg)** | 명세는 모달임만 표기 | 키워드 검증=sm, 폼 입력=md, 표 포함=lg 규칙으로 일괄 결정. |

### 3.2 데이터 모델

| 항목 | 추론한 이유 | 어떻게 결정했나 |
|---|---|---|
| **License ID 포맷** | 기획서 예시 `LIC-20240101-001` | 동일 패턴 유지 (날짜 + 일련번호). |
| **Seat ID 포맷** | 기획서 `seat_n` | 동일 패턴 유지. |
| **Serial 포맷** | 기획서 `{PREFIX}-{YYYY}-{CODE}` | `CADP-2025-9F2A` 형태로 일관 적용. |
| **Machine ID 표시** | 기획서 "first 8 chars" | mock으로 8자 hex 문자열 생성. |
| **사용자 이름/이메일** | 명세에 없음 | 한글 이름 + cadian.com 도메인으로 mock 생성. |

### 3.3 컴포넌트 매핑

라이브러리에 없는 컴포넌트는 ui-composition-rules의 fallback 전략에 따라 primitive 조합으로 처리했습니다. `LOCAL_COMPONENTS.md`로 분리하지 않고 인라인 처리한 점은 개선 여지.

| 명세 요구 | 라이브러리 미존재 | 대체 방법 |
|---|---|---|
| Tabs | ❌ 없음 | 커스텀 `.tabs` / `.tabs__btn` 클래스 (CSS only) |
| Select / Dropdown | ❌ 없음 | 네이티브 `<select>` + 토큰 기반 스타일 |
| Textarea | ❌ 없음 | 네이티브 `<textarea>` + 토큰 기반 스타일 |
| QtyStepper | ❌ 없음 | `.qty-stepper` 커스텀 (button + input + button) |
| FileUpload (드래그) | ❌ 없음 | 네이티브 `<input type=file>` + drop zone 커스텀 |
| Banner (영구) | △ Notification으로 대체 | layout=multi 사용. 명세의 "stacking + 개별 ✕" 동작은 부분 구현 |
| Date Range Picker | ❌ 없음 | 네이티브 `<input type=date>` 2개 |
| Breadcrumb | ❌ 없음 | `.breadcrumb` 커스텀 (Link + ←) |
| Stat Card | ❌ 없음 | `.stat-card` 커스텀 |

### 3.4 비즈니스 룰

| 항목 | 추론한 이유 | 어떻게 결정했나 |
|---|---|---|
| 키워드 검증 영문 키워드(SSO `revoke`) | 명세는 한글 키워드만 예시 | SSO 관리자 화면은 영문 컨텍스트로 보고 `revoke` 사용 |
| Heartbeat 카운트다운 형식 | 명세는 `mm:ss`만 언급 | `09:32` 정적 표시 (실시간 업데이트 미구현) |
| 트라이얼 잔여일 음수 표시 | 명세는 양수일 때만 색상 명시 | 음수일 경우 "N일 초과"로 표기 |

---

## 4. 디자인 라이브러리(@cadian/ui@0.1.3)의 한계

### 4.1 ⚠️ Header의 폭 문제 — 파악한 원인

**현상**: 페이지 상단 Header가 와이드 모니터에서도 좁은 모바일 형태로 렌더되는 문제.

**원인**: `node_modules/@cadian/ui/src/styles/components/_header.scss:98-108`

```scss
.cd-header {
  display: flex;
  width: 1187px;        // ← Figma 캔버스 폭 그대로 박힘
  max-width: 100%;
  height: 64px;
  padding: 0 var(--cd-space-32);
  ...
  flex-wrap: wrap;       // ← 좁아지면 brand/nav/profile이 줄바꿈
}
```

주석 `// Layout follows Figma: 1187px / 64px, padding 0 32px` 가 명시되어 있어 **Figma 디자인 폭(1187px)을 그대로 픽셀값으로 박은 것**이 원인입니다.

**증상 두 가지**

| 뷰포트 | 동작 |
|---|---|
| < 1187px | `max-width: 100%`로 뷰포트에 맞춰지나, `flex-wrap: wrap` 때문에 nav/profile이 두 번째 줄로 떨어져 모바일처럼 보임 |
| ≥ 1187px (와이드 모니터) | 1187px에서 멈춰버려 화면이 1920px여도 헤더만 가운데 좁게 떠보임. 실제로 `.app-shell` 안에서 좌측 정렬되므로 "왜 헤더가 작지?" 인상 |

**파악 경로**
- 라이브러리 `dist/styles.css`와 원본 `src/styles/components/_header.scss`를 직접 열어 확인.
- 컴포넌트 README(`@cadian/ui/README.md`)에는 `width?: number | string` props만 노출되어 있고 **default 동작이나 1187px 픽셀값에 대한 언급이 없음** → README만 보고는 알 수 없는 hidden 동작.
- 결과적으로 `<Header />`를 props 없이 사용하면 1187px로 박히는데, 이 사실이 **public 문서 어디에도 적혀있지 않음**.

**라이브러리에 제안하는 수정**

```scss
.cd-header {
  width: 100%;           // 1187px → 100%
  max-width: 1187px;     // 콘텐츠 max는 그대로 두되 부모는 채움
  margin: 0 auto;        // 와이드 모니터에서 가운데 정렬
}
```

또는 `width` prop을 명시적으로 `'100%'` 기본값으로 변경.

**임시 회피책 (consumer 측)** — 라이브러리 수정 전까지는 모든 Header 인스턴스에 `width="100%"` 명시:

```tsx
<Header width="100%" ... />
```

### 4.2 컴포넌트 라인업 부족

화면설계서에 등장하는 다음 패턴이 라이브러리에 없어 모두 수동 구현했습니다 (위 §3.3과 동일):

- **Tabs** — SSO/조직 콘솔 상세에서 4종 탭이 나오는데 컴포넌트 없음
- **Select** — 조직 선택, 필터 등에서 빈번히 필요
- **Textarea** — 조직 설명, 시리얼 일괄 입력, 정지 사유 등에서 필수
- **FileUpload / DropZone** — `.req` `.lic` 업로드의 핵심 인터랙션
- **DatePicker / DateRangePicker** — 활동 로그 필터에서 필수
- **Breadcrumb** — 페이지 계층 표현
- **StatCard** — 대시보드/요약 카드
- **QtyStepper** — 결제 페이지 수량 조정
- **Banner (영구형)** — Notification은 `onClose` 옵션으로 dismissible이지만 "영구 경고"가 의도적으로 stack되는 패턴은 별도 컴포넌트가 적합

### 4.3 컴포넌트 API 한계

| 컴포넌트 | 한계 |
|---|---|
| **Table** | `accessor: (row: T) => ReactNode`만 지원하고 `(row, index)`를 받지 못함. "No." 컬럼을 위해 `_idx`를 데이터에 mixin해야 함. |
| **Table** | Pagination이 필수가 아니지만, totalPages 없으면 페이지네이션 UI 자체가 사라짐 → "단일 페이지 + 캡션만" 케이스 표현이 어색함. |
| **Modal** | `description`이 plain text 한 줄로 고정. ReactNode 허용하면 더 유연. |
| **Badge** | 9개 variant 고정. 명세의 `EXPIRED`, `CANCELLED` 같은 라이선스 상태와 정확히 매핑되지 않아 (`inactive`, `failed`) 임의 매핑 필요. |
| **SideNav** | `onClick` 핸들러는 있지만 React Router의 `<Link>` 래핑이 어색함 → 모든 클릭에서 `navigate()` 직접 호출 필요. |
| **Notification** | `actionLabel + onAction`은 1개만 지원. 다중 액션 불가. |
| **Stepper** | label만 지원. description/sub-label 없음. |
| **Input** | `<select>` 타입 지원 없음 → label/error 스타일을 select에서 재사용 못함. |

### 4.4 문서/예제 부족

- README의 Quick start 예제가 단순해서 실제 SPA 라우팅 환경에서의 사용 패턴이 불분명
- "Header를 풀-블리드(full-bleed)로 사용하는 예제"가 없음 (이번 폭 이슈의 근본 원인)
- `tokens.md`, `accessibility.md`가 README에 언급되지만 npm 배포본에는 포함되지 않음 (`docs/` 폴더 미배포)
- Storybook 링크가 README에 있으나 실제 URL은 noted되지 않음

---

## 5. 코드 품질 측면 한계 (자기 평가)

| 항목 | 현 상태 | 개선 필요 |
|---|---|---|
| 상태 매트릭스 문서화 | 코드 내 조건분기로만 표현 | ui-composition-rules가 요구하는 `state matrix` 문서 별도 작성 |
| 접근성 | aria-label 일부만 부여 | 키보드 트랩, focus order, 색상 대비 검증 안 됨 |
| 반응형 | 720px 미만 일부 대응 | 480px 모바일, .req/.lic 모바일 업로드 시나리오 미테스트 |
| i18n | 한글 하드코딩 | 다국어 지원 구조 없음 |
| 테스트 | 0건 | 단위/통합 테스트 없음 |
| 데이터 페칭 추상화 | mock 직접 import | 추후 API 전환을 위한 query 레이어 분리 필요 |
| 라우팅 가드 | 없음 | 권한 기반 가드(Owner/Admin/Member) 미구현 |
| 에러 바운더리 | 없음 | React ErrorBoundary 미설치 |

---

## 6. 개선 우선순위 제안

### Priority 1 — 즉시 수정 권장
1. **Header 폭 이슈** — 라이브러리 측 수정 (또는 consumer 측 `width="100%"` 일괄 명시)
2. **Tabs / Select / Textarea** — 라이브러리에 추가 (현재 SCSS 파일이 없음)
3. **State matrix 문서** — `docs/screens/{ID}.md` 형태로 화면별 상태 매트릭스 작성

### Priority 2 — 단기
4. **나머지 21개 화면 구현** — 특히 ORG-202(초대 모달 세부), ORG-402(초대 수락 페이지), DKT-101~103(세션 종료 다이얼로그)
5. **Mobile 반응형 검증** — .req/.lic 업로드 모바일 흐름은 명세상 mandatory
6. **접근성 audit** — axe-core 등으로 스캔
7. **Date/FileUpload 컴포넌트** — 라이브러리에 추가

### Priority 3 — 중장기
8. **API 레이어 분리** — TanStack Query 도입, mock을 MSW로 전환
9. **i18n** — react-i18next
10. **단위 테스트** — Vitest + Testing Library
11. **권한 가드 라우터** — Owner/Admin/Member 기반 분기
12. **`LOCAL_COMPONENTS.md`** — 로컬 wrapper 결정 근거 기록

---

## 7. 한 줄 요약

기획서·화면설계서의 도메인 모델과 화면 구조는 **약 75%** 반영했으나, 와이어프레임의 시각 디테일·픽셀값과 라이브러리 미제공 컴포넌트는 토큰 기반 자체 구현으로 대체했습니다. 가장 시급한 라이브러리 이슈는 `cd-header`의 `width: 1187px` 하드코딩으로, 와이드 모니터·내로우 뷰포트 모두에서 시각적 오작동의 원인입니다.
