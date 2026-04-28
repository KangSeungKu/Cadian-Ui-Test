import { useMemo, useState } from 'react';
import { Badge, Button, Input, Modal, Notification, Table, type TableColumn } from '@cadian/ui';
import { orgSerials, type OrgSerial } from '../../mock/data';

const filters: { value: 'all' | 'used' | 'unused' | 'external'; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'used', label: '멤버 사용' },
  { value: 'unused', label: '미사용' },
  { value: 'external', label: '외부 사용자 ⚠' },
];

export function Org301Serials() {
  const [filter, setFilter] = useState<'all' | 'used' | 'unused' | 'external'>('all');
  const [query, setQuery] = useState('');
  const [registerOpen, setRegisterOpen] = useState(false);
  const [removeOpen, setRemoveOpen] = useState<OrgSerial | null>(null);
  const [removeKeyword, setRemoveKeyword] = useState('');
  const [serialsInput, setSerialsInput] = useState('');

  const filtered = useMemo(
    () =>
      orgSerials.filter((s) => {
        if (filter === 'used' && (s.status === 'UNUSED' || s.status === 'EXTERNAL')) return false;
        if (filter === 'unused' && s.status !== 'UNUSED') return false;
        if (filter === 'external' && s.status !== 'EXTERNAL') return false;
        if (query && !s.serial.includes(query) && !s.product.includes(query)) return false;
        return true;
      }),
    [filter, query],
  );

  const cols: TableColumn<OrgSerial>[] = [
    { key: 'serial', header: '시리얼', accessor: (r) => <span className="mono">{r.serial}</span> },
    { key: 'product', header: '제품', accessor: (r) => r.product },
    { key: 'user', header: '사용자', accessor: (r) => r.user ?? '— (미사용)' },
    {
      key: 'status',
      header: '상태',
      accessor: (r) =>
        r.status === 'EXTERNAL' ? (
          <Badge variant="failed">외부 사용자</Badge>
        ) : r.status === 'UNUSED' ? (
          <Badge variant="inactive">미사용</Badge>
        ) : (
          <Badge variant="active">{r.status}</Badge>
        ),
    },
    {
      key: 'manage',
      header: '관리',
      align: 'end',
      accessor: (r) => (
        <Button variant="ghost" size="sm" onClick={() => setRemoveOpen(r)}>
          제거
        </Button>
      ),
    },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">시리얼</h1>
          <p className="page-subtitle">조직에 등록된 시리얼을 관리합니다.</p>
        </div>
        <Button variant="primary" onClick={() => setRegisterOpen(true)}>
          + 시리얼 등록
        </Button>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <p className="stat-card__label">전체</p>
          <p className="stat-card__value">{orgSerials.length}</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">사용 중</p>
          <p className="stat-card__value">
            {orgSerials.filter((s) => s.status === 'ASSIGNED' || s.status === 'ACTIVE').length}
          </p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">미사용</p>
          <p className="stat-card__value">{orgSerials.filter((s) => s.status === 'UNUSED').length}</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">외부 사용자</p>
          <p className="stat-card__value" style={{ color: 'var(--cd-status-warning-text)' }}>
            {orgSerials.filter((s) => s.status === 'EXTERNAL').length}
          </p>
        </div>
      </div>

      <div className="page-card">
        <div className="filter-bar">
          <div className="tabs" style={{ marginBottom: 0, borderBottom: 0 }}>
            {filters.map((f) => (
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
            <Input placeholder="시리얼 번호 검색" value={query} onChange={(e) => setQuery(e.target.value)} fullWidth />
          </div>
        </div>

        <Table<OrgSerial>
          columns={cols}
          data={filtered}
          getRowKey={(r) => r.id}
          caption={`${filtered.length}건 / 전체 ${orgSerials.length}건`}
        />
      </div>

      {/* ORG-302: 시리얼 등록 */}
      <Modal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
        title="시리얼 등록"
        description="개별 입력 또는 CSV 업로드"
        size="md"
        actions={
          <>
            <Button variant="secondary" onClick={() => setRegisterOpen(false)}>
              취소
            </Button>
            <Button variant="primary" disabled={!serialsInput.trim()} onClick={() => setRegisterOpen(false)}>
              검증 가능 시리얼 등록
            </Button>
          </>
        }
      >
        <div className="stack">
          <div>
            <label className="muted" style={{ display: 'block', marginBottom: 'var(--cd-space-04)' }}>
              시리얼 번호 (줄바꿈 또는 쉼표 구분)
            </label>
            <textarea
              rows={6}
              value={serialsInput}
              onChange={(e) => setSerialsInput(e.target.value)}
              style={{
                width: '100%',
                padding: 'var(--cd-space-12)',
                fontFamily: 'ui-monospace, monospace',
                borderRadius: 'var(--cd-radius-8)',
                border: '1px solid var(--cd-border-default)',
                background: 'var(--cd-bg-surface)',
              }}
            />
          </div>
          <Button variant="secondary" size="sm">
            CSV 업로드
          </Button>
          <Notification variant="info" layout="multi" heading="CSV 형식">
            쉼표 구분 단일 셀 또는 A 열 1행 1시리얼 형식만 허용됩니다.
          </Notification>
        </div>
      </Modal>

      {/* ORG-303: 시리얼 제거 (키워드 "제거") */}
      <Modal
        open={!!removeOpen}
        onClose={() => {
          setRemoveOpen(null);
          setRemoveKeyword('');
        }}
        title="시리얼을 조직에서 제거하시겠습니까?"
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setRemoveOpen(null)}>
              취소
            </Button>
            <Button
              variant="primary"
              disabled={removeKeyword !== '제거'}
              onClick={() => {
                setRemoveOpen(null);
                setRemoveKeyword('');
              }}
            >
              제거
            </Button>
          </>
        }
      >
        {removeOpen && (
          <div className="stack">
            <div className="field-grid">
              <div className="field-grid__label">시리얼</div>
              <div className="field-grid__value mono">{removeOpen.serial}</div>
              <div className="field-grid__label">제품</div>
              <div className="field-grid__value">{removeOpen.product}</div>
              <div className="field-grid__label">현재 사용자</div>
              <div className="field-grid__value">{removeOpen.user ?? '—'}</div>
            </div>
            <Notification variant="info" layout="multi" heading="안내">
              시리얼은 조직에서 제거되며, 사용자의 시리얼 등록은 유지됩니다.
            </Notification>
            <Notification variant="warning" layout="single">
              제거된 시리얼은 되돌릴 수 없어요
            </Notification>
            <Input
              label="확인 키워드"
              placeholder="제거를 입력하세요"
              value={removeKeyword}
              onChange={(e) => setRemoveKeyword(e.target.value)}
              fullWidth
            />
          </div>
        )}
      </Modal>
    </>
  );
}
