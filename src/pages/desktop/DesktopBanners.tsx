import { Link } from 'react-router-dom';
import { Notification } from '@cadian/ui';

export function DesktopBanners() {
  return (
    <div className="desktop-frame">
      <div className="desktop-window" style={{ maxWidth: 880 }}>
        <div className="desktop-window__title">CADian Desktop — 경고 배너 모음 (DKT-002)</div>
        <div className="desktop-window__body">
          <div className="breadcrumb">
            <Link to="/desktop">← 인증 선택으로</Link>
          </div>

          <p className="muted" style={{ marginTop: 0 }}>
            인앱 상단 영역에 누적 표시되는 5종류 배너 시안입니다.
          </p>

          <div className="stack">
            <Notification variant="warning" layout="multi" heading="라이선스 만료 D-30">
              라이선스가 30일 후 만료됩니다.
            </Notification>

            <Notification variant="error" layout="multi" heading="라이선스 만료 D-7">
              라이선스가 7일 후 만료됩니다. 갱신이 필요해요. (이후 기능 제한 발생)
            </Notification>

            <Notification
              variant="warning"
              layout="multi"
              heading="REVOKE_PENDING"
              description="관리자가 시트 회수를 진행 중입니다. 09:32 후 자동 종료됩니다."
              actionLabel="저장 후 종료"
              onAction={() => alert('저장 후 종료 (mock)')}
            />

            <Notification variant="info" layout="multi" heading="MODE_CHANGED">
              오프라인 .lic이 발급되었습니다. 앱을 재시작하고 .lic을 설치해 주세요.
            </Notification>

            <Notification variant="info" layout="multi" heading="SERVER_MAINT_SCHEDULED">
              점검 예정: 2026-05-01 02:00 ~ 04:00. 점검 시간 동안 세션이 종료될 수 있습니다.
            </Notification>
          </div>
        </div>
      </div>
    </div>
  );
}
