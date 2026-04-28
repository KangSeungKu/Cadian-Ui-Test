import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Badge, Button, Table, type TableColumn } from '@cadian/ui';
import { activityLogs, orgMembers, ssoLicenses, ssoOrgs, orgSerials, type LicenseStatus } from '../../mock/data';

type Tab = 'overview' | 'members' | 'assets' | 'activity';

export function Sso002OrgDetail() {
  const { orgId } = useParams();
  const org = useMemo(() => ssoOrgs.find((o) => o.id === orgId) ?? ssoOrgs[0], [orgId]);
  const [tab, setTab] = useState<Tab>('overview');

  return (
    <>
      <div className="breadcrumb">
        <Link to="/sso/orgs">← 조직 목록</Link>
      </div>

      <div className="page-header">
        <div>
          <h1 className="page-title">{org.name}</h1>
          <p className="page-subtitle mono">{org.domain}.cadian.com · Owner {org.owner}</p>
        </div>
      </div>

      <div className="tabs">
        {(['overview', 'members', 'assets', 'activity'] as const).map((t) => (
          <button
            key={t}
            className={'tabs__btn ' + (tab === t ? 'tabs__btn--active' : '')}
            onClick={() => setTab(t)}
          >
            {{ overview: '개요', members: '멤버', assets: '자산', activity: '활동 로그' }[t]}
          </button>
        ))}
      </div>

      {tab === 'overview' && <Overview />}
      {tab === 'members' && <MembersTab />}
      {tab === 'assets' && <AssetsTab />}
      {tab === 'activity' && <ActivityTab />}
    </>
  );
}

function Overview() {
  return (
    <>
      <div className="stat-cards">
        <div className="stat-card">
          <p className="stat-card__label">멤버</p>
          <p className="stat-card__value">{orgMembers.length}</p>
          <p className="muted">Admin 4 · Member 8</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">라이선스</p>
          <p className="stat-card__value">{ssoLicenses.length}</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">시리얼</p>
          <p className="stat-card__value">{orgSerials.length}</p>
        </div>
      </div>
    </>
  );
}

function MembersTab() {
  const cols: TableColumn<(typeof orgMembers)[number]>[] = [
    { key: 'name', header: '이름', accessor: (r) => r.name },
    { key: 'email', header: '이메일', accessor: (r) => r.email },
    { key: 'role', header: '역할', accessor: (r) => <Badge variant={r.role}>{r.role}</Badge> },
    { key: 'serial', header: '시리얼', accessor: (r) => r.serialCount, align: 'end' },
    { key: 'license', header: '라이선스', accessor: (r) => r.licenseCount, align: 'end' },
  ];
  return (
    <div className="page-card">
      <p className="muted" style={{ marginTop: 0, fontSize: 'var(--cd-text-12)' }}>
        SSO 관리자는 조회만 가능합니다. 역할 변경/초대/제거 액션은 조직 콘솔에서만 수행됩니다.
      </p>
      <Table columns={cols} data={orgMembers} getRowKey={(r) => r.id} />
    </div>
  );
}

function AssetsTab() {
  type AssetRow = {
    kind: 'license' | 'serial';
    id: string;
    product: string;
    user: string;
    status: string;
    auth?: string;
    expires?: string;
  };
  const rows: AssetRow[] = [
    ...ssoLicenses.map<AssetRow>((l) => ({
      kind: 'license',
      id: l.id,
      product: l.product,
      user: l.user,
      status: l.status,
      auth: '온라인',
      expires: l.expiresAt,
    })),
    ...orgSerials.map<AssetRow>((s) => ({
      kind: 'serial',
      id: s.serial,
      product: s.product,
      user: s.user ?? '—',
      status: s.status,
    })),
  ];

  const cols: TableColumn<AssetRow>[] = [
    {
      key: 'kind',
      header: '유형',
      accessor: (r) => (r.kind === 'license' ? <Badge variant="active">License</Badge> : <Badge variant="pending">Serial</Badge>),
    },
    { key: 'id', header: 'ID', accessor: (r) => <span className="mono">{r.id}</span> },
    { key: 'product', header: '제품', accessor: (r) => r.product },
    { key: 'user', header: '사용자', accessor: (r) => r.user },
    { key: 'status', header: '상태', accessor: (r) => r.status },
    { key: 'auth', header: '인증', accessor: (r) => r.auth ?? '—' },
    { key: 'expires', header: '만료', accessor: (r) => r.expires ?? '—' },
    {
      key: 'detail',
      header: '',
      align: 'end',
      accessor: (r) =>
        r.kind === 'license' ? (
          <Link to={`/sso/licenses/${r.id}`}>
            <Button variant="ghost" size="sm">
              상세 →
            </Button>
          </Link>
        ) : null,
    },
  ];

  return (
    <div className="page-card">
      <Table columns={cols} data={rows} getRowKey={(r) => `${r.kind}-${r.id}`} caption={`전체 ${rows.length}건`} />
    </div>
  );
}

function ActivityTab() {
  const cols: TableColumn<(typeof activityLogs)[number]>[] = [
    { key: 'at', header: '일시', accessor: (r) => <span className="mono">{r.at}</span> },
    {
      key: 'type',
      header: '유형',
      accessor: (r) => <Badge variant={r.type === 'license' ? 'active' : 'pending'}>{r.type}</Badge>,
    },
    { key: 'actor', header: '주체', accessor: (r) => r.actor },
    { key: 'content', header: '내용', accessor: (r) => r.content },
  ];
  return (
    <div className="page-card">
      <Table columns={cols} data={activityLogs} getRowKey={(r) => r.id} />
    </div>
  );
}
// Suppress unused var warning
export const _statusType: LicenseStatus = 'ACTIVE';
