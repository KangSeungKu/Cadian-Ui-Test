import { useState } from 'react';
import { Button, Input, Modal, Table, type TableColumn } from '@cadian/ui';

interface GroupRow {
  id: string;
  name: string;
  desc: string;
  members: number;
  serials: number;
  licenses: number;
}

const groups: GroupRow[] = [
  { id: 'g-1', name: '엔지니어링', desc: 'CAD 엔지니어 그룹', members: 8, serials: 4, licenses: 5 },
  { id: 'g-2', name: '디자인', desc: '디자인 팀', members: 4, serials: 1, licenses: 2 },
  { id: 'g-3', name: '경영지원', desc: '관리/지원 인력', members: 3, serials: 0, licenses: 0 },
];

export function Org151Groups() {
  const [createOpen, setCreateOpen] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');

  const cols: TableColumn<GroupRow>[] = [
    { key: 'name', header: '그룹명', accessor: (r) => <strong>{r.name}</strong>, sortable: true },
    { key: 'desc', header: '설명', accessor: (r) => r.desc },
    { key: 'members', header: '멤버', accessor: (r) => r.members, align: 'end' },
    { key: 'serials', header: '시리얼', accessor: (r) => r.serials, align: 'end' },
    { key: 'licenses', header: '라이선스', accessor: (r) => r.licenses, align: 'end' },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">그룹</h1>
          <p className="page-subtitle">조직 내 하위 그룹을 관리합니다 (최대 1단계 종속).</p>
        </div>
        <Button variant="primary" onClick={() => setCreateOpen(true)}>
          + 그룹 생성
        </Button>
      </div>

      <div className="page-card">
        <Table<GroupRow>
          columns={cols}
          data={groups}
          getRowKey={(r) => r.id}
          onRowAction={() => alert('편집 / 삭제 (mock)')}
        />
      </div>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="그룹 생성"
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>
              취소
            </Button>
            <Button variant="primary" disabled={!name} onClick={() => setCreateOpen(false)}>
              생성
            </Button>
          </>
        }
      >
        <div className="stack">
          <Input label="그룹명 *" value={name} onChange={(e) => setName(e.target.value)} fullWidth />
          <div>
            <label className="muted" style={{ display: 'block', marginBottom: 'var(--cd-space-04)' }}>
              설명 (선택)
            </label>
            <textarea
              rows={3}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              style={{
                width: '100%',
                padding: 'var(--cd-space-12)',
                borderRadius: 'var(--cd-radius-8)',
                border: '1px solid var(--cd-border-default)',
                background: 'var(--cd-bg-surface)',
              }}
            />
          </div>
          <div>
            <label className="muted" style={{ display: 'block', marginBottom: 'var(--cd-space-04)' }}>
              상위 그룹 (선택)
            </label>
            <select
              style={{
                width: '100%',
                padding: 'var(--cd-space-08)',
                borderRadius: 'var(--cd-radius-8)',
                border: '1px solid var(--cd-border-default)',
                background: 'var(--cd-bg-surface)',
              }}
            >
              <option value="">없음 (최상위)</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
            <div className="muted" style={{ fontSize: 'var(--cd-text-12)', marginTop: 'var(--cd-space-04)' }}>
              선택 시, 해당 그룹의 하위 그룹으로 종속됩니다.
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
