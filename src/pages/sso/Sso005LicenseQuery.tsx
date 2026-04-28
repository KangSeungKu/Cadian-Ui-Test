import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, Button, Input, Table, type TableColumn } from '@cadian/ui';
import { ssoLicenses, type LicenseStatus, labelStatus } from '../../mock/data';

const filters: { value: 'ALL' | LicenseStatus; label: string }[] = [
  { value: 'ALL', label: '전체' },
  { value: 'ACTIVE', label: '활성' },
  { value: 'SUSPENDED', label: '정지' },
  { value: 'EXPIRED', label: '만료' },
  { value: 'CANCELLED', label: '해지' },
];

export function Sso005LicenseQuery() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'ALL' | LicenseStatus>('ALL');
  const [product, setProduct] = useState<'ALL' | string>('ALL');
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () =>
      ssoLicenses.filter((l) => {
        if (filter !== 'ALL' && l.status !== filter) return false;
        if (product !== 'ALL' && l.product !== product) return false;
        if (query && !l.id.includes(query) && !l.user.includes(query) && !l.org.includes(query)) return false;
        return true;
      }),
    [filter, product, query],
  );

  const counts = {
    total: ssoLicenses.length,
    active: ssoLicenses.filter((l) => l.status === 'ACTIVE').length,
    suspended: ssoLicenses.filter((l) => l.status === 'SUSPENDED').length,
    expired: ssoLicenses.filter((l) => l.status === 'EXPIRED').length,
    cancelled: ssoLicenses.filter((l) => l.status === 'CANCELLED').length,
  };

  const cols: TableColumn<(typeof ssoLicenses)[number]>[] = [
    { key: 'id', header: 'License ID', accessor: (r) => <span className="mono">{r.id}</span> },
    { key: 'product', header: '제품', accessor: (r) => r.product },
    { key: 'user', header: '사용자', accessor: (r) => r.user },
    { key: 'org', header: '조직', accessor: (r) => r.org },
    { key: 'type', header: '유형', accessor: (r) => r.type },
    {
      key: 'status',
      header: '상태',
      accessor: (r) => <Badge variant={statusVariant(r.status)}>{labelStatus(r.status)}</Badge>,
    },
    { key: 'expires', header: '만료일', accessor: (r) => r.expiresAt },
    {
      key: 'detail',
      header: '',
      align: 'end',
      accessor: (r) => (
        <Button variant="ghost" size="sm" onClick={() => navigate(`/sso/licenses/${r.id}`)}>
          상세 →
        </Button>
      ),
    },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">라이선스 조회</h1>
          <p className="page-subtitle">시스템 전체의 라이선스를 조회합니다.</p>
        </div>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <p className="stat-card__label">전체</p>
          <p className="stat-card__value">{counts.total}</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">활성</p>
          <p className="stat-card__value">{counts.active}</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">정지</p>
          <p className="stat-card__value">{counts.suspended}</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">만료</p>
          <p className="stat-card__value">{counts.expired}</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">해지</p>
          <p className="stat-card__value">{counts.cancelled}</p>
        </div>
      </div>

      <div className="page-card">
        <div className="filter-bar">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as typeof filter)}
            style={{
              padding: 'var(--cd-space-08)',
              borderRadius: 'var(--cd-radius-8)',
              border: '1px solid var(--cd-border-default)',
              background: 'var(--cd-bg-surface)',
            }}
          >
            {filters.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
          <select
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            style={{
              padding: 'var(--cd-space-08)',
              borderRadius: 'var(--cd-radius-8)',
              border: '1px solid var(--cd-border-default)',
              background: 'var(--cd-bg-surface)',
            }}
          >
            <option value="ALL">전체 제품</option>
            <option value="CADian Pro">CADian Pro</option>
            <option value="CADian Classic">CADian Classic</option>
          </select>
          <div style={{ flex: 1, minWidth: 240 }}>
            <Input
              placeholder="License ID, 사용자 이메일, 조직명"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              fullWidth
            />
          </div>
        </div>
        <Table
          columns={cols}
          data={filtered}
          getRowKey={(r) => r.id}
          caption={`${filtered.length}건 / 전체 ${ssoLicenses.length}건`}
        />
      </div>
    </>
  );
}

const statusVariant = (s: LicenseStatus) => {
  switch (s) {
    case 'ACTIVE': return 'active' as const;
    case 'SUSPENDED': return 'suspended' as const;
    case 'EXPIRED': return 'inactive' as const;
    case 'CANCELLED': return 'failed' as const;
  }
};
