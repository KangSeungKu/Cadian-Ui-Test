import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button, Input, Notification } from '@cadian/ui';
import { myOrgs } from '../../mock/data';

export function Org601Settings() {
  const { orgId } = useParams();
  const org = myOrgs.find((o) => o.id === orgId) ?? myOrgs[0];
  const [desc, setDesc] = useState('CAD 솔루션 전문 기업');

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">조직 설정</h1>
          <p className="page-subtitle">조직명·도메인은 생성 후 변경할 수 없습니다.</p>
        </div>
      </div>

      <div className="page-card">
        <h2 className="section-title">기본 정보</h2>
        <div className="stack">
          <Input label="조직명" value={org.name} disabled fullWidth helperText="⚠ 조직명은 수정할 수 없습니다." />
          <Input label="도메인" value={`${org.domain}.cadian.com`} disabled fullWidth />

          <div>
            <label className="muted" style={{ display: 'block', marginBottom: 'var(--cd-space-04)' }}>
              설명 (선택, 최대 500자)
            </label>
            <textarea
              rows={4}
              maxLength={500}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              style={{
                width: '100%',
                padding: 'var(--cd-space-12)',
                borderRadius: 'var(--cd-radius-8)',
                border: '1px solid var(--cd-border-default)',
                background: 'var(--cd-bg-surface)',
                fontSize: 'var(--cd-text-14)',
              }}
            />
            <div className="muted" style={{ fontSize: 'var(--cd-text-12)' }}>
              {desc.length} / 500
            </div>
          </div>

          <div>
            <label className="muted" style={{ display: 'block', marginBottom: 'var(--cd-space-04)' }}>
              로고 (PNG/JPG, 최대 2MB)
            </label>
            <div className="row">
              <Button variant="secondary" size="sm">
                변경
              </Button>
              <Button variant="ghost" size="sm">
                삭제
              </Button>
            </div>
          </div>

          <Notification variant="info" layout="single">
            변경 사항은 활동 로그에 기록됩니다.
          </Notification>

          <div className="row row--end">
            <Button variant="primary">저장</Button>
          </div>
        </div>
      </div>
    </>
  );
}
