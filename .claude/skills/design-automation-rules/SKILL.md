---
name: design-automation-rules
description: Use when generating UI from CADian planning docs and screen wireframes. Enforces no-invented-flows, npm-component sourcing, and wf-* metadata-only intent on screens. Triggers when the user references docs at dev-plan-docs.cadian.com or asks to translate Cadian wireframes into code.
---

# 디자인 자동화 규칙 (Design Automation Rules)

## Core Principles

- **No invented flows**: 입력에 없는 흐름·필드·상태 만들지 않는다. Wireframe과 docs에 명시된 화면/필드/상태만 구현한다.
- **Component sourcing**: 모든 시각 컴포넌트는 npm 패키지(@cadian/ui) 또는 기존 design map에서만 가져온다. 새 디자인 DNA 금지.
- **Input hierarchy**: Requirements → Docs → Screens → Code 한 방향 흐름. 역방향(코드에서 docs 추론) 금지.
- **Metadata discipline**: 화면설계서의 `wf-*` 클래스는 의도(intent) 표현 전용. 컴포넌트 ID나 CSS 값 임베드 금지.

## Key Inputs

1. Wireframe screens (HTML at dev-plan-docs.cadian.com/.../screens/)
2. System documentation (HTML at dev-plan-docs.cadian.com/.../docs/)
3. npm component libraries (`@cadian/ui` etc.)
4. Centralized design map (when present)

Personas는 requirement 문서에서만 가져온다.

## Validation & Fallback

컴포넌트 매칭이 실패할 때:
1. 가장 가까운 기존 컴포넌트의 layout 패턴과 visual token을 상속한다.
2. 신규 패턴은 `[🆕 신규 후보]` 주석으로 마킹하여 향후 리뷰 대상으로 남긴다.
3. **새 디자인 시스템을 만들지 않는다.**

## Hard Rules (요약)

- 입력에 없는 화면/상태/필드를 만들지 않는다.
- @cadian/ui 외부의 시각 컴포넌트를 새로 디자인하지 않는다.
- raw hex / arbitrary px 사용 금지 → `--cd-*` 토큰만 사용.
- wf-* 클래스에 컴포넌트 ID/CSS를 적지 않는다.
