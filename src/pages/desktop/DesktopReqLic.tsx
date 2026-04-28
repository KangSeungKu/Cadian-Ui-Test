import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Notification } from '@cadian/ui';

type LicState = 'idle' | 'success' | 'corrupt' | 'expired' | 'fingerprint' | 'time';

export function DesktopReqLic() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [licState, setLicState] = useState<LicState>('idle');
  const [reqGenerated, setReqGenerated] = useState(false);

  const generateReq = () => {
    setReqGenerated(true);
  };

  const onPickLic = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.name.endsWith('.lic')) {
      setLicState('corrupt');
      return;
    }
    // simulated states by filename
    if (f.name.includes('expired')) setLicState('expired');
    else if (f.name.includes('fp')) setLicState('fingerprint');
    else if (f.name.includes('time')) setLicState('time');
    else setLicState('success');
  };

  return (
    <div className="desktop-frame">
      <div className="desktop-window">
        <div className="desktop-window__title">CADian Desktop — 오프라인 라이선스</div>
        <div className="desktop-window__body">
          <div className="breadcrumb">
            <Link to="/desktop">← 인증 선택으로</Link>
          </div>

          <h2 className="section-title">1. .req 파일 생성</h2>
          <p className="muted">현재 PC의 fingerprint와 제품 코드로 .req 파일을 만듭니다.</p>
          <Button variant="primary" onClick={generateReq}>
            요청 파일 생성
          </Button>
          {reqGenerated && (
            <div style={{ marginTop: 'var(--cd-space-12)' }}>
              <Notification variant="success" layout="single">
                cadian_pro_2027.req 가 생성되었습니다. (Downloads 폴더)
              </Notification>
            </div>
          )}

          <ol className="muted" style={{ marginTop: 'var(--cd-space-12)', paddingLeft: 'var(--cd-space-16)' }}>
            <li>이 화면에서 .req 파일 생성</li>
            <li>웹(MyPage / 조직 콘솔)에 업로드</li>
            <li>.lic 파일 다운로드</li>
            <li>아래 영역에 .lic 설치</li>
          </ol>

          <div style={{ borderTop: '1px solid var(--cd-border-default)', margin: 'var(--cd-space-24) 0' }} />

          <h2 className="section-title">2. .lic 파일 설치</h2>
          <div className="upload-zone" onClick={() => fileRef.current?.click()} role="button" tabIndex={0}>
            .lic 파일을 여기에 드래그하거나 클릭하여 선택
            <div style={{ marginTop: 'var(--cd-space-08)' }}>
              <Button variant="secondary" size="sm">
                파일 선택
              </Button>
            </div>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept=".lic"
            style={{ display: 'none' }}
            onChange={onPickLic}
          />

          <div style={{ marginTop: 'var(--cd-space-16)' }}>
            {licState === 'success' && (
              <Notification variant="success" layout="multi" heading="설치 성공">
                유효 기간: 2026-04-27 ~ 2026-05-27
              </Notification>
            )}
            {licState === 'corrupt' && (
              <Notification variant="error" layout="multi" heading="라이선스 파일 무효">
                PKI 서명 검증에 실패했습니다. (DKT-102)
              </Notification>
            )}
            {licState === 'expired' && (
              <Notification variant="error" layout="multi" heading="오프라인 라이선스 만료">
                .lic 유효 기간이 지났습니다. 재발급이 필요합니다.
              </Notification>
            )}
            {licState === 'fingerprint' && (
              <Notification variant="error" layout="multi" heading="기기 불일치">
                fingerprint 매칭이 80% 미만입니다. .req 재생성이 필요합니다.
              </Notification>
            )}
            {licState === 'time' && (
              <Notification variant="error" layout="multi" heading="시스템 시간 오류">
                issued_at 이 현재 시간보다 미래입니다. 시스템 시계를 확인해 주세요.
              </Notification>
            )}
          </div>

          <div className="row" style={{ marginTop: 'var(--cd-space-16)' }}>
            <Button variant="ghost" size="sm">
              MyPage 열기
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
