import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Badge, Button, Input, Table, type TableColumn } from '@cadian/ui';
import { orgLicenses, type OrgLicense, type LicenseStatus, labelType, labelAuth } from '../../mock/data';

const statusFilters: { value: 'ALL' | LicenseStatus; label: string }[] = [
  { value: 'ALL', label: '전체' },
  { value: 'ACTIVE', label: '활성' },
  { value: 'SUSPENDED', label: '정지' },
  { value: 'EXPIRED', label: '만료' },
  { value: 'CANCELLED', label: '해지' },
];

export function Org701LicenseList() {
  const { orgId } = useParams();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'ALL' | LicenseStatus>('ALL');
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () =>
      orgLicenses.filter((l) => {
        if (filter !== 'ALL' && l.status !== filter) return false;
        if (query && !l.product.toLowerCase().includes(query.toLowerCase()) && !l.id.includes(query)) return false;
        return true;
      }),
    [filter, query],
  );

  const counts = {
    total: orgLicenses.length,
    active: orgLicenses.filter((l) => l.status === 'ACTIVE').length,
    suspended: orgLicenses.filter((l) => l.status === 'SUSPENDED').length,
    expired: orgLicenses.filter((l) => l.status === 'EXPIRED').length,
    cancelled: orgLicenses.filter((l) => l.status === 'CANCELLED').length,
  };

  const cols: TableColumn<OrgLicense>[] = [
    { key: 'id', header: 'License ID', accessor: (r) => <span className="mono">{r.id}</span> },
    { key: 'product', header: '제품', accessor: (r) => r.product, sortable: true },
    { key: 'type', header: '유형', accessor: (r) => labelType(r.type) },
    {
      key: 'status',
      header: '상태',
      accessor: (r) => <Badge variant={statusVariant(r.status)}>{statusLabel(r.status)}</Badge>,
    },
    { key: 'auth', header: '인증', accessor: (r) => labelAuth(r.authMode) },
    {
      key: 'seats',
      header: '시트 할당',
      accessor: (r) => `${r.assignedSeats} / ${r.totalSeats}`,
    },
    {
      key: 'detail',
      header: '상세',
      align: 'end',
      accessor: (r) => (
        <Button variant="ghost" size="sm" onClick={() => navigate(`/console/${orgId}/licenses/${r.id}`)}>
          상세
        </Button>
      ),
    },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">라이선스</h1>
          <p className="page-subtitle">조직이 보유한 모든 라이선스를 관리합니다.</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/store/checkout')}>
          + 라이선스 구매
        </Button>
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
          <div className="tabs" style={{ marginBottom: 0, borderBottom: 0 }}>
            {statusFilters.map((f) => (
              <button
                key={f.value}
                className={'tabs__btn ' + (filter === f.value ? 'tabs__btn--active' : '')}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <Input
              placeholder="제품명 또는 License ID 검색"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              fullWidth
            />
          </div>
        </div>

        <Table<OrgLicense>
          columns={cols}
          data={filtered}
          getRowKey={(r) => r.id}
          caption={`${filtered.length}건 / 전체 ${orgLicenses.length}건`}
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
const statusLabel = (s: LicenseStatus) => ({
  ACTIVE: '활성', SUSPENDED: '정지', EXPIRED: '만료', CANCELLED: '해지',
}[s]);
