import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Table, type TableColumn } from '@cadian/ui';
import { ssoOrgs } from '../../mock/data';

export function Sso001Orgs() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const filtered = useMemo(
    () => ssoOrgs.filter((o) => o.name.includes(query) || o.domain.includes(query)),
    [query],
  );

  const cols: TableColumn<(typeof ssoOrgs)[number]>[] = [
    { key: 'name', header: '조직명', accessor: (r) => <strong>{r.name}</strong>, sortable: true },
    { key: 'domain', header: '도메인', accessor: (r) => <span className="mono">{r.domain}.cadian.com</span> },
    { key: 'owner', header: 'Owner', accessor: (r) => r.owner },
    { key: 'members', header: '멤버', accessor: (r) => r.members, align: 'end' },
    { key: 'licenses', header: '라이선스', accessor: (r) => r.licenses, align: 'end' },
    { key: 'serials', header: '시리얼', accessor: (r) => r.serials, align: 'end' },
    { key: 'createdAt', header: '생성일', accessor: (r) => r.createdAt },
    {
      key: 'detail',
      header: '상세',
      align: 'end',
      accessor: (r) => (
        <Button variant="ghost" size="sm" onClick={() => navigate(`/sso/orgs/${r.id}`)}>
          상세 →
        </Button>
      ),
    },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">조직 관리</h1>
          <p className="page-subtitle">시스템에 등록된 모든 조직을 관리합니다.</p>
        </div>
        <div className="row">
          <span className="muted">전체 {ssoOrgs.length}개 조직</span>
        </div>
      </div>

      <div className="page-card">
        <div className="filter-bar">
          <div style={{ flex: 1, minWidth: 240 }}>
            <Input
              placeholder="조직명 또는 도메인 검색"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              fullWidth
            />
          </div>
        </div>
        <Table columns={cols} data={filtered} getRowKey={(r) => r.id} caption={`${filtered.length}건`} />
      </div>
    </>
  );
}
