import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Notification, Stepper, Modal } from '@cadian/ui';

type Step = 0 | 1 | 2;
type DomainCheck = 'idle' | 'ok' | 'dup';

export function MypOrgCreate() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(0);
  const [domain, setDomain] = useState('');
  const [domainCheck, setDomainCheck] = useState<DomainCheck>('idle');
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [confirm, setConfirm] = useState(false);

  const checkDomain = () => {
    if (!domain) return;
    setDomainCheck(domain === 'cadian-kr' ? 'dup' : 'ok');
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">새 조직 만들기</h1>
        </div>
      </div>

      <div className="page-card">
        <Stepper currentStep={step} steps={[{ label: '도메인' }, { label: '정보 입력' }, { label: '완료' }]} />
      </div>

      {step === 0 && (
        <div className="page-card">
          <h2 className="section-title">도메인 입력</h2>
          <p className="muted" style={{ marginTop: 0 }}>
            조직의 고유 도메인을 입력하세요. 생성 후에는 변경할 수 없습니다.
          </p>
          <div className="row" style={{ alignItems: 'flex-end' }}>
            <div style={{ flex: 1 }}>
              <Input
                label="도메인"
                placeholder="my-company"
                value={domain}
                onChange={(e) => {
                  setDomain(e.target.value);
                  setDomainCheck('idle');
                }}
                helperText={`https://${domain || 'my-company'}.cadian.com`}
                fullWidth
                error={domainCheck === 'dup' ? '이미 사용 중인 도메인입니다.' : undefined}
              />
            </div>
            <Button variant="secondary" onClick={checkDomain}>
              도메인 확인
            </Button>
          </div>

          {domainCheck === 'ok' && (
            <div style={{ marginTop: 'var(--cd-space-12)' }}>
              <Notification variant="success" layout="single">
                사용 가능한 도메인입니다.
              </Notification>
            </div>
          )}

          <div className="row row--end" style={{ marginTop: 'var(--cd-space-16)' }}>
            <Button variant="secondary" onClick={() => navigate('/mypage/orgs')}>
              취소
            </Button>
            <Button variant="primary" disabled={domainCheck !== 'ok'} onClick={() => setStep(1)}>
              다음
            </Button>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="page-card">
          <h2 className="section-title">조직 정보</h2>
          <div className="stack">
            <Input label="도메인" value={domain} disabled fullWidth />
            <Input
              label="조직명 *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="예: 우리회사"
              helperText="최대 100자, 생성 후 변경 불가"
              fullWidth
              maxLength={100}
            />
            <div>
              <label className="muted" style={{ display: 'block', marginBottom: 'var(--cd-space-04)' }}>
                조직 설명 (선택)
              </label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                maxLength={500}
                rows={4}
                style={{
                  width: '100%',
                  padding: 'var(--cd-space-12)',
                  borderRadius: 'var(--cd-radius-8)',
                  border: '1px solid var(--cd-border-default)',
                  background: 'var(--cd-bg-surface)',
                  fontFamily: 'inherit',
                  fontSize: 'var(--cd-text-14)',
                }}
              />
              <div className="muted" style={{ fontSize: 'var(--cd-text-12)', marginTop: 'var(--cd-space-04)' }}>
                {desc.length} / 500
              </div>
            </div>
            <div>
              <label className="muted" style={{ display: 'block', marginBottom: 'var(--cd-space-04)' }}>
                조직 로고 (선택, PNG/JPG, 최대 2MB)
              </label>
              <Button variant="secondary" size="sm" onClick={() => alert('파일 선택 (mock)')}>
                파일 선택
              </Button>
            </div>
          </div>

          <div className="row row--end" style={{ marginTop: 'var(--cd-space-16)' }}>
            <Button variant="secondary" onClick={() => setStep(0)}>
              이전
            </Button>
            <Button variant="primary" disabled={!name} onClick={() => setConfirm(true)}>
              조직 생성
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <>
          <div className="page-card">
            <div style={{ textAlign: 'center', padding: 'var(--cd-space-32) 0' }}>
              <div style={{ fontSize: 64, color: 'var(--cd-status-positive-text)' }}>✓</div>
              <h2 className="page-title">조직이 생성되었습니다!</h2>
              <p className="muted">
                {name} ({domain}) — 역할: Owner
              </p>
            </div>
          </div>

          <div className="cards-grid">
            <button className="action-card" onClick={() => navigate('/console/org-blue/licenses')}>
              <div className="action-card__title">라이선스 등록</div>
              <div className="action-card__desc">시트 할당, 오프라인 .lic 발급</div>
            </button>
            <button className="action-card" onClick={() => navigate('/console/org-blue/serials')}>
              <div className="action-card__title">시리얼 등록</div>
              <div className="action-card__desc">개별/일괄 시리얼 추가</div>
            </button>
            <button className="action-card" onClick={() => navigate('/console/org-blue/members')}>
              <div className="action-card__title">멤버 초대</div>
              <div className="action-card__desc">이메일로 일괄 초대</div>
            </button>
            <button className="action-card" onClick={() => navigate('/console/org-blue/dashboard')}>
              <div className="action-card__title">대시보드 이동</div>
              <div className="action-card__desc">조직 콘솔 시작</div>
            </button>
          </div>
        </>
      )}

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="조직을 생성할까요?"
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirm(false)}>
              취소
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setConfirm(false);
                setStep(2);
              }}
            >
              생성
            </Button>
          </>
        }
      >
        <Notification variant="warning" layout="multi" heading="조직은 수정/삭제할 수 없어요">
          조직명과 도메인은 생성 후 변경할 수 없습니다. 입력 내용을 다시 한 번 확인해 주세요.
        </Notification>
      </Modal>
    </>
  );
}
