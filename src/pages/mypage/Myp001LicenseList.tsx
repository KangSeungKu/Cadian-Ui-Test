import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Table, type TableColumn, Badge } from '@cadian/ui';
import { myLicenses, type MyLicense, labelStatus, labelType, labelAuth } from '../../mock/data';

export function Myp001LicenseList() {
  const navigate = useNavigate();
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);

  const data = myLicenses.filter((l) => l.status === 'ACTIVE');
  const personal = data.filter((d) => d.purpose === 'personal').length;
  const orgSeat = data.filter((d) => d.purpose === 'org').length;

  const dataWithIdx = data.map((r, i) => ({ ...r, _idx: i + 1 }));
  const colsWithIdx: TableColumn<MyLicense & { _idx: number }>[] = [
    { key: 'idx', header: 'No.', accessor: (r) => r._idx },
    { key: 'product', header: '제품명', accessor: (r) => r.product, sortable: true },
    {
      key: 'purpose',
      header: '용도',
      accessor: (r) =>
        r.purpose === 'personal' ? (
          <Badge variant="member">개인</Badge>
        ) : (
          <Badge variant="admin">조직 시트 · {r.orgName}</Badge>
        ),
    },
    { key: 'type', header: '유형', accessor: (r) => labelType(r.type) },
    { key: 'auth', header: '인증', accessor: (r) => labelAuth(r.authMode) },
    { key: 'expires', header: '만료일', accessor: (r) => r.expiresAt ?? '—' },
    { key: 'status', header: '상태', accessor: (r) => <Badge variant="active">{labelStatus(r.status)}</Badge> },
    {
      key: 'detail',
      header: '상세',
      align: 'end',
      accessor: (r) => (
        <Button variant="ghost" size="sm" onClick={() => navigate(`/mypage/licenses/${r.id}`)}>
          상세
        </Button>
      ),
    },
  ];

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">라이선스</h1>
          <p className="page-subtitle">
            활성 라이선스: <strong>{data.length}</strong>개 (개인 {personal} · 조직 시트 {orgSeat})
          </p>
        </div>
        <div className="row">
          <Button variant="secondary" size="md" onClick={handleRefresh} loading={refreshing}>
            새로고침
          </Button>
        </div>
      </div>

      <div className="page-card">
        {data.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state__icon">📭</span>
            <p>활성화된 라이선스·시트가 없어요</p>
            <Button variant="primary" onClick={() => navigate('/store/checkout')}>
              상품 보기
            </Button>
          </div>
        ) : (
          <Table<MyLicense & { _idx: number }>
            columns={colsWithIdx}
            data={dataWithIdx}
            getRowKey={(r) => r.id}
            currentPage={page}
            totalPages={1}
            onPageChange={setPage}
            caption={`${data.length}건 표시`}
          />
        )}
      </div>
    </>
  );
}
