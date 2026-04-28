---
name: ui-composition-rules
description: Use when implementing React UI from CADian wireframes. Enforces component-depth selection (Modal vs Notification vs Banner vs Table vs SideNav), local-fallback strategy, state matrix discipline, and definition-of-done checks. Triggers when composing screens with @cadian/ui or filling state coverage for a multi-state spec.
---

# UI Composition Rules (v2.3)

## Layout & Depth Rules

| Pattern | Use when | Limit |
|---|---|---|
| **Modal** | 항목 선택 후 컨텍스트로 복귀 | 최대 depth 2 |
| **Notification** | 일시 알림 (toast/inline) | 동시 최대 3개 |
| **Banner** | 영구 경고/안내 | 화면당 권장 1~2개 |
| **Table** | 4개 이상의 속성 또는 row 액션 메뉴 | — |
| **SideNav** | 4개 이상의 메뉴 | 최대 2 depth |

## Fallback Strategy (missing component)

우선순위 순서대로:
1. 라이브러리 primitive를 조합한다 (`Button` + `Input` + `Badge` 등).
2. `src/components/ui-local/`에 로컬 wrapper를 만든다.
3. 외부 시스템(Radix UI, shadcn/ui)을 참조한다.
4. `LOCAL_COMPONENTS.md`에 결정 근거를 기록한다.

@cadian/ui가 이미 제공하는 primitive를 별도 wrapper로 재구현하지 않는다 (StyledButton 금지).

## State Discipline

화면별 상태 매트릭스(state-by-screen matrix)를 구현 전에 작성한다. 부분 구현된 state machine을 방지하기 위함이다.

각 화면당 최소 다음 상태를 명시한다:
- empty / loading / error / success / disabled
- 화면 고유 상태 (예: 라이선스 ACTIVE/SUSPENDED/EXPIRED/CANCELLED)

## Definition of Done

- [ ] 화면설계서의 모든 screen ID 커버됨
- [ ] 화면별 state matrix 완료 및 코드와 일치
- [ ] @cadian/ui 컴포넌트 우선 사용 (재구현 없음)
- [ ] design token (`--cd-*`)만 사용 (raw hex/px 금지)
- [ ] 키워드 검증 다이얼로그 (이관/회수/이전/제거/해지) 적용
- [ ] 모바일 반응형 동작 확인 (.req/.lic 업로드 흐름은 모바일 mandatory)
