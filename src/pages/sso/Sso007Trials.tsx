import { useMemo, useState } from 'react';
import { Button, Input, Modal, Notification, Table, type TableColumn } from '@cadian/ui';
import { ssoTrials } from '../../mock/data';

type Filter = 'all' | 'in-use' | 'expired';

export function Sso007Trials() {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [resetOpen, setResetOpen] = useState<(typeof ssoTrials)[number] | null>(null);

  const filtered = useMemo(
    () =>
      ssoTrials.filter((t) => {
        if (filter === 'in-use' && t.remainingDays <= 0) return false;
        if (filter === 'expired' && t.remainingDays > 0) return false;
        if (query && !t.email.includes(query) && !t.user.includes(query)) return false;
        return true;
      }),
    [filter, query],
  );

  const cols: TableColumn<(typeof ssoTrials)[number]>[] = [
    { key: 'user', header: '사용자', accessor: (r) => r.user },
    { key: 'email', header: '이메일', accessor: (r) => r.email },
    { key: 'product', header: '제품', accessor: (r) => r.product },
    { key: 'startAt', header: '시작일', accessor: (r) => r.startAt },
    { key: 'expiresAt', header: '만료일', accessor: (r) => r.expiresAt },
    {
      key: 'remaining',
      header: '잔여일',
      accessor: (r) => (
        <span style={{ color: r.remainingDays > 0 ? 'var(--cd-status-positive-text)' : 'var(--cd-status-danger-text)' }}>
          {r.remainingDays > 0 ? `${r.remainingDays}일` : `${Math.abs(r.remainingDays)}일 초과`}
        </span>
      ),
    },
    { key: 'reset', header: '리셋 횟수', accessor: (r) => r.resetCount, align: 'end' },
    {
      key: 'action',
      header: '',
      align: 'end',
      accessor: (r) => (
        <Button variant="ghost" size="sm" onClick={() => setResetOpen(r)}>
          리셋
        </Button>
      ),
    },
  ];

  const counts = {
    total: ssoTrials.length,
    inUse: ssoTrials.filter((t) => t.remainingDays > 0).length,
    expired: ssoTrials.filter((t) => t.remainingDays <= 0).length,
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">트라이얼 관리</h1>
          <p className="page-subtitle">계정/기기당 1회 체험판 사용 이력 추적과 리셋이 가능합니다.</p>
        </div>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <p className="stat-card__label">전체</p>
          <p className="stat-card__value">{counts.total}</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">사용 중</p>
          <p className="stat-card__value" style={{ color: 'var(--cd-status-info-text)' }}>
            {counts.inUse}
          </p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">만료</p>
          <p className="stat-card__value" style={{ color: 'var(--cd-text-muted)' }}>
            {counts.expired}
          </p>
        </div>
      </div>

      <div className="page-card">
        <div className="filter-bar">
          <div className="tabs" style={{ marginBottom: 0, borderBottom: 0 }}>
            {(['all', 'in-use', 'expired'] as const).map((f) => (
              <button
                key={f}
                className={'tabs__btn ' + (filter === f ? 'tabs__btn--active' : '')}
                onClick={() => setFilter(f)}
              >
                {{ all: '전체', 'in-use': '사용 중', expired: '만료' }[f]}
              </button>
            ))}
          </div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <Input placeholder="이메일/이름 검색" value={query} onChange={(e) => setQuery(e.target.value)} fullWidth />
          </div>
        </div>
        <Table columns={cols} data={filtered} getRowKey={(r) => r.id} caption={`${filtered.length}건`} />
      </div>

      <Modal
        open={!!resetOpen}
        onClose={() => setResetOpen(null)}
        title="트라이얼 리셋"
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setResetOpen(null)}>
              취소
            </Button>
            <Button variant="primary" onClick={() => setResetOpen(null)}>
              리셋 실행
            </Button>
          </>
        }
      >
        {resetOpen && (
          <div className="stack">
            <p>
              <strong>{resetOpen.email}</strong>의 체험판을 +30일로 재초기화합니다. 리셋 횟수가 +1 됩니다.
            </p>
            <Notification variant="warning" layout="single">
              리셋 후에는 되돌릴 수 없습니다.
            </Notification>
          </div>
        )}
      </Modal>
    </>
  );
}
