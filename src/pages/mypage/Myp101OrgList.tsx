import { useNavigate } from 'react-router-dom';
import { Badge, Button } from '@cadian/ui';
import { myOrgs } from '../../mock/data';

export function Myp101OrgList() {
  const navigate = useNavigate();

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">조직 관리</h1>
          <p className="page-subtitle">소속된 조직과 역할을 확인하고, 새 조직을 만들 수 있습니다.</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/mypage/orgs/new')}>
          + 새 조직 만들기
        </Button>
      </div>

      {myOrgs.length === 0 ? (
        <div className="page-card empty-state">
          <span className="empty-state__icon">📁</span>
          <p>아직 소속된 조직이 없어요</p>
          <Button variant="primary" onClick={() => navigate('/mypage/orgs/new')}>
            새 조직 만들기
          </Button>
        </div>
      ) : (
        <div className="cards-grid">
          {myOrgs.map((o) => (
            <div
              key={o.id}
              className="org-card"
              onClick={() => navigate(`/console/${o.id}/dashboard`)}
              role="button"
              tabIndex={0}
            >
              <div className="org-card__init">{o.init}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--cd-space-08)' }}>
                <strong style={{ fontSize: 'var(--cd-text-16)' }}>{o.name}</strong>
                <Badge variant={o.role}>{o.role === 'owner' ? 'Owner' : o.role === 'admin' ? 'Admin' : 'Member'}</Badge>
              </div>
              <p className="muted" style={{ margin: 'var(--cd-space-08) 0 0' }}>
                멤버 {o.memberCount} · 라이선스 {o.licenseCount} · 시리얼 {o.serialCount}
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
