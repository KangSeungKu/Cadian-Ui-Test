import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Modal, Notification } from '@cadian/ui';

type Result =
  | { kind: 'none' }
  | { kind: 'no-license' }
  | { kind: 'suspended' }
  | { kind: 'cancelled' }
  | { kind: 'too-many' }
  | { kind: 'fingerprint' }
  | { kind: 'mode' }
  | { kind: 'trial-ineligible' };

export function DesktopAuth() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result>({ kind: 'none' });

  const simulateOAuth = (next: Result) => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setResult(next);
    }, 600);
  };

  return (
    <div className="desktop-frame">
      <div className="desktop-window">
        <div className="desktop-window__title">CADian Desktop — 로그인</div>
        <div className="desktop-window__body">
          <p className="muted" style={{ marginTop: 0 }}>
            인증 방법을 선택하세요. (DKT-001)
          </p>

          <div className="auth-button-grid">
            <Button variant="primary" size="lg" loading={busy} onClick={() => simulateOAuth({ kind: 'none' })}>
              온라인 로그인
            </Button>
            <Button variant="secondary" size="lg" onClick={() => alert('시리얼 입력 (mock)')}>
              시리얼로 로그인
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/desktop/req-lic')}>
              오프라인 라이선스 설치
            </Button>
            <Button variant="ghost" size="lg" onClick={() => simulateOAuth({ kind: 'trial-ineligible' })}>
              체험판 시작
            </Button>
          </div>

          <div style={{ marginTop: 'var(--cd-space-24)' }}>
            <p className="muted" style={{ fontSize: 'var(--cd-text-12)', marginBottom: 'var(--cd-space-08)' }}>
              에러 시뮬레이션 (DKT-001b/c/d):
            </p>
            <div className="row" style={{ gap: 'var(--cd-space-08)' }}>
              <Button variant="ghost" size="sm" onClick={() => setResult({ kind: 'no-license' })}>
                라이선스 없음
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setResult({ kind: 'suspended' })}>
                정지됨
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setResult({ kind: 'cancelled' })}>
                해지됨
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setResult({ kind: 'too-many' })}>
                기기 초과
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setResult({ kind: 'fingerprint' })}>
                기기 불일치
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setResult({ kind: 'mode' })}>
                모드 충돌
              </Button>
            </div>
            <div className="row" style={{ marginTop: 'var(--cd-space-12)' }}>
              <Link to="/desktop/banners">
                <Button variant="ghost" size="sm">
                  경고 배너 시안 (DKT-002) →
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* DKT-001b: 라이선스 없음 */}
      <Modal
        open={result.kind === 'no-license'}
        onClose={() => setResult({ kind: 'none' })}
        title="유효한 라이선스가 없어요"
        size="sm"
        actions={
          <Button variant="primary" onClick={() => setResult({ kind: 'none' })}>
            확인
          </Button>
        }
      >
        라이선스를 구매하거나 고객센터에 문의해 주세요.
      </Modal>

      {/* DKT-001c: 정지 */}
      <Modal
        open={result.kind === 'suspended'}
        onClose={() => setResult({ kind: 'none' })}
        title="라이선스가 정지되었습니다"
        size="sm"
        actions={
          <Button variant="primary" onClick={() => setResult({ kind: 'none' })}>
            확인
          </Button>
        }
      >
        <Notification variant="warning" layout="multi" heading="조치 필요">
          관리자 또는 CADian 고객센터에 문의해 주세요.
        </Notification>
      </Modal>

      {/* DKT-001c: 해지 */}
      <Modal
        open={result.kind === 'cancelled'}
        onClose={() => setResult({ kind: 'none' })}
        title="라이선스가 해지되었습니다"
        size="sm"
        actions={
          <Button variant="primary" onClick={() => setResult({ kind: 'none' })}>
            확인
          </Button>
        }
      >
        해지된 라이선스는 복구할 수 없습니다. 새 라이선스를 구매해 주세요.
      </Modal>

      {/* DKT-001d: Too many machines */}
      <Modal
        open={result.kind === 'too-many'}
        onClose={() => setResult({ kind: 'none' })}
        title="다른 기기에서 사용 중"
        description="다른 기기에서 강제 로그아웃하고 진행할까요?"
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setResult({ kind: 'none' })}>
              취소
            </Button>
            <Button variant="primary" onClick={() => setResult({ kind: 'none' })}>
              강제 로그인
            </Button>
          </>
        }
      >
        기기 <span className="mono">DESKTOP-A1B2</span> 에서 활성 세션이 있습니다.
      </Modal>

      {/* DKT-001c: Fingerprint mismatch */}
      <Modal
        open={result.kind === 'fingerprint'}
        onClose={() => setResult({ kind: 'none' })}
        title="기기 정보 불일치"
        description=".req 재생성이 필요합니다."
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setResult({ kind: 'none' })}>
              닫기
            </Button>
            <Button variant="primary" onClick={() => navigate('/desktop/req-lic')}>
              오프라인 재발급
            </Button>
          </>
        }
      >
        하드웨어 변경이 감지되었습니다. CADian 데스크톱에서 새 .req를 생성해 주세요.
      </Modal>

      {/* DKT-001d: Mode conflict */}
      <Modal
        open={result.kind === 'mode'}
        onClose={() => setResult({ kind: 'none' })}
        title="모드 충돌"
        size="sm"
        actions={
          <Button variant="primary" onClick={() => setResult({ kind: 'none' })}>
            닫기
          </Button>
        }
      >
        오프라인 라이선스로 로그인할 수 없습니다. 온라인으로 전환하거나 고객센터에 문의해 주세요.
      </Modal>

      {/* DKT-003: Trial 불가 */}
      <Modal
        open={result.kind === 'trial-ineligible'}
        onClose={() => setResult({ kind: 'none' })}
        title="체험판을 사용할 수 없어요"
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setResult({ kind: 'none' })}>
              닫기
            </Button>
            <Button variant="primary" onClick={() => navigate('/store/checkout')}>
              제품 페이지
            </Button>
          </>
        }
      >
        <Notification variant="info" layout="multi" heading="⏰ 체험판 이용 제한">
          이미 체험판을 사용하셨거나 사용 가능 기간이 만료되었습니다. (계정/기기당 1회)
        </Notification>
      </Modal>
    </div>
  );
}
