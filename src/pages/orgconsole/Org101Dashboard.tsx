import { useNavigate, useParams } from 'react-router-dom';
import { Badge, Button } from '@cadian/ui';
import { activityLogs, myOrgs, orgLicenses, orgSerials } from '../../mock/data';

export function Org101Dashboard() {
  const { orgId } = useParams();
  const navigate = useNavigate();
  const org = myOrgs.find((o) => o.id === orgId) ?? myOrgs[0];

  const counts = {
    total: orgLicenses.length,
    active: orgLicenses.filter((l) => l.status === 'ACTIVE').length,
    suspended: orgLicenses.filter((l) => l.status === 'SUSPENDED').length,
    expired: orgLicenses.filter((l) => l.status === 'EXPIRED').length,
    cancelled: orgLicenses.filter((l) => l.status === 'CANCELLED').length,
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">{org.name} 대시보드</h1>
          <p className="page-subtitle">
            <Badge variant={org.role}>{org.role}</Badge>
            {' '}· 멤버 {org.memberCount} · 라이선스 {org.licenseCount} · 시리얼 {org.serialCount}
          </p>
        </div>
        <Button variant="primary" onClick={() => navigate(`/console/${org.id}/settings`)}>
          조직 설정
        </Button>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <p className="stat-card__label">전체 라이선스</p>
          <p className="stat-card__value">{counts.total}</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">활성</p>
          <p className="stat-card__value" style={{ color: 'var(--cd-status-positive-text)' }}>
            {counts.active}
          </p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">정지</p>
          <p className="stat-card__value" style={{ color: 'var(--cd-status-warning-text)' }}>
            {counts.suspended}
          </p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">만료</p>
          <p className="stat-card__value" style={{ color: 'var(--cd-text-muted)' }}>
            {counts.expired}
          </p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">해지</p>
          <p className="stat-card__value" style={{ color: 'var(--cd-status-danger-text)' }}>
            {counts.cancelled}
          </p>
        </div>
      </div>

      <div className="page-card">
        <div className="row row--between" style={{ marginBottom: 'var(--cd-space-12)' }}>
          <h2 className="section-title" style={{ margin: 0 }}>
            최근 라이선스
          </h2>
          <Button variant="ghost" size="sm" onClick={() => navigate(`/console/${org.id}/licenses`)}>
            라이선스 페이지 →
          </Button>
        </div>
        <div className="dl-list">
          {orgLicenses.slice(0, 5).map((l) => (
            <div key={l.id} className="dl-item">
              <div>
                <span className="mono">{l.id}</span>
                <span style={{ marginLeft: 'var(--cd-space-08)' }}>{l.product}</span>
              </div>
              <div className="row">
                <Badge variant={statusVariant(l.status)}>{statusLabel(l.status)}</Badge>
                <span className="muted">
                  {l.assignedSeats}/{l.totalSeats} 할당
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-card">
        <div className="row row--between" style={{ marginBottom: 'var(--cd-space-12)' }}>
          <h2 className="section-title" style={{ margin: 0 }}>
            최근 시리얼
          </h2>
          <Button variant="ghost" size="sm" onClick={() => navigate(`/console/${org.id}/serials`)}>
            시리얼 페이지 →
          </Button>
        </div>
        <div className="dl-list">
          {orgSerials.slice(0, 5).map((s) => (
            <div key={s.id} className="dl-item">
              <div>
                <span className="mono">{s.serial}</span>
                <span style={{ marginLeft: 'var(--cd-space-08)' }}>{s.product}</span>
              </div>
              <div className="muted">{s.user ?? '— 미사용'}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-card">
        <div className="row row--between" style={{ marginBottom: 'var(--cd-space-12)' }}>
          <h2 className="section-title" style={{ margin: 0 }}>
            최근 활동
          </h2>
          <Button variant="ghost" size="sm" onClick={() => navigate(`/console/${org.id}/activity`)}>
            활동 로그 →
          </Button>
        </div>
        <div className="dl-list">
          {activityLogs.slice(0, 5).map((a) => (
            <div key={a.id} className="dl-item">
              <div>
                <span className="muted mono">{a.at}</span>
                <span style={{ marginLeft: 'var(--cd-space-12)' }}>{a.content}</span>
              </div>
              <Badge variant={typeVariant(a.type)}>{typeLabel(a.type)}</Badge>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const statusVariant = (s: 'ACTIVE' | 'SUSPENDED' | 'EXPIRED' | 'CANCELLED') => {
  switch (s) {
    case 'ACTIVE': return 'active' as const;
    case 'SUSPENDED': return 'suspended' as const;
    case 'EXPIRED': return 'inactive' as const;
    case 'CANCELLED': return 'failed' as const;
  }
};
const statusLabel = (s: 'ACTIVE' | 'SUSPENDED' | 'EXPIRED' | 'CANCELLED') => ({
  ACTIVE: '활성',
  SUSPENDED: '정지',
  EXPIRED: '만료',
  CANCELLED: '해지',
}[s]);

const typeVariant = (t: string) => {
  switch (t) {
    case 'license': return 'active' as const;
    case 'serial': return 'pending' as const;
    case 'member': return 'member' as const;
    case 'organization': return 'admin' as const;
    default: return 'inactive' as const;
  }
};
const typeLabel = (t: string) => ({
  license: '라이선스', serial: '시리얼', member: '멤버', organization: '조직', auth: '인증',
}[t] ?? t);
