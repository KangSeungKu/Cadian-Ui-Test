import { useMemo, useState } from 'react';
import { Badge, Button, Input, Modal, Radio, Table, type TableColumn, Notification } from '@cadian/ui';
import { orgMembers, type OrgMember } from '../../mock/data';

interface PendingInvite {
  id: string;
  email: string;
  role: 'admin' | 'member';
  remainingDays: number;
}

const pendingInvites: PendingInvite[] = [
  { id: 'i-1', email: 'taesik@cadian.com', role: 'member', remainingDays: 5 },
  { id: 'i-2', email: 'newhire@cadian.com', role: 'admin', remainingDays: 6 },
];

const roleFilters: { value: 'all' | 'admin' | 'member'; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'admin', label: 'Admin' },
  { value: 'member', label: 'Member' },
];

export function Org201Members() {
  const [filter, setFilter] = useState<'all' | 'admin' | 'member'>('all');
  const [query, setQuery] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);
  const [removeOpen, setRemoveOpen] = useState<OrgMember | null>(null);

  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [pendingTags, setPendingTags] = useState<{ name: string; email: string }[]>([]);
  const [inviteRole, setInviteRole] = useState<'admin' | 'member'>('member');

  const [transferKeyword, setTransferKeyword] = useState('');

  const filtered = useMemo(
    () =>
      orgMembers.filter((m) => {
        if (filter !== 'all' && m.role !== filter) return false;
        if (query && !m.name.includes(query) && !m.email.includes(query)) return false;
        return true;
      }),
    [filter, query],
  );

  const cols: TableColumn<OrgMember>[] = [
    { key: 'name', header: '이름', accessor: (r) => r.name, sortable: true },
    { key: 'email', header: '이메일', accessor: (r) => r.email },
    {
      key: 'role',
      header: '역할',
      accessor: (r) => <Badge variant={r.role}>{r.role === 'owner' ? 'Owner' : r.role === 'admin' ? 'Admin' : 'Member'}</Badge>,
    },
    { key: 'serial', header: '시리얼', accessor: (r) => r.serialCount, align: 'end' },
    { key: 'license', header: '라이선스', accessor: (r) => r.licenseCount, align: 'end' },
    {
      key: 'manage',
      header: '관리',
      align: 'end',
      accessor: (r) =>
        r.role === 'owner' ? (
          <span className="muted">—</span>
        ) : (
          <Button variant="ghost" size="sm" onClick={() => setRemoveOpen(r)}>
            제거
          </Button>
        ),
    },
  ];

  const inviteCols: TableColumn<PendingInvite>[] = [
    { key: 'email', header: '이메일', accessor: (r) => r.email },
    {
      key: 'role',
      header: '역할',
      accessor: (r) => <Badge variant={r.role}>{r.role === 'admin' ? 'Admin' : 'Member'}</Badge>,
    },
    { key: 'status', header: '상태', accessor: () => <Badge variant="pending">전송됨</Badge> },
    { key: 'remaining', header: '남은 일수', accessor: (r) => `${r.remainingDays}일` },
    { key: 'cancel', header: '', align: 'end', accessor: () => <Button variant="ghost" size="sm">취소</Button> },
  ];

  const addTag = () => {
    if (!inviteName || !inviteEmail) return;
    setPendingTags((prev) => [...prev, { name: inviteName, email: inviteEmail }]);
    setInviteName('');
    setInviteEmail('');
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">멤버</h1>
          <p className="page-subtitle">
            전체 {orgMembers.length} · Admin {orgMembers.filter((m) => m.role === 'admin').length} · Member{' '}
            {orgMembers.filter((m) => m.role === 'member').length}
          </p>
        </div>
        <div className="row">
          <Button variant="secondary" onClick={() => setTransferOpen(true)}>
            소유권 이전
          </Button>
          <Button variant="primary" onClick={() => setInviteOpen(true)}>
            + 멤버 초대
          </Button>
        </div>
      </div>

      <div className="page-card">
        <div className="filter-bar">
          <div className="tabs" style={{ marginBottom: 0, borderBottom: 0 }}>
            {roleFilters.map((f) => (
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
              placeholder="이름 또는 이메일 검색"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              fullWidth
            />
          </div>
        </div>

        <Table<OrgMember>
          columns={cols}
          data={filtered}
          getRowKey={(r) => r.id}
          caption={`${filtered.length}명 표시`}
        />
      </div>

      {pendingInvites.length > 0 && (
        <div className="page-card">
          <h2 className="section-title">대기 중인 초대</h2>
          <Table<PendingInvite> columns={inviteCols} data={pendingInvites} getRowKey={(r) => r.id} />
        </div>
      )}

      {/* ORG-202: 초대 모달 */}
      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="멤버 초대"
        description="이메일로 일괄 초대를 보낼 수 있습니다 (7일 만료)"
        size="md"
        actions={
          <>
            <Button variant="secondary" onClick={() => setInviteOpen(false)}>
              취소
            </Button>
            <Button
              variant="primary"
              disabled={pendingTags.length === 0}
              onClick={() => {
                setInviteOpen(false);
                setPendingTags([]);
              }}
            >
              {pendingTags.length}명 초대 보내기
            </Button>
          </>
        }
      >
        <div className="stack">
          <div className="row" style={{ alignItems: 'flex-end' }}>
            <div style={{ flex: 1 }}>
              <Input label="이름" value={inviteName} onChange={(e) => setInviteName(e.target.value)} fullWidth />
            </div>
            <div style={{ flex: 1 }}>
              <Input
                label="이메일"
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                fullWidth
              />
            </div>
            <Button variant="secondary" disabled={!inviteName || !inviteEmail} onClick={addTag}>
              + 추가
            </Button>
          </div>
          {pendingTags.length > 0 && (
            <div className="row">
              {pendingTags.map((t, i) => (
                <span
                  key={i}
                  style={{
                    display: 'inline-flex',
                    gap: 'var(--cd-space-04)',
                    padding: 'var(--cd-space-04) var(--cd-space-08)',
                    borderRadius: 'var(--cd-radius-full)',
                    background: 'var(--cd-bg-canvas)',
                    border: '1px solid var(--cd-border-default)',
                    fontSize: 'var(--cd-text-13)',
                  }}
                >
                  {t.name} · {t.email}
                  <button
                    onClick={() => setPendingTags((prev) => prev.filter((_, idx) => idx !== i))}
                    style={{ border: 0, background: 'transparent', cursor: 'pointer' }}
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          )}
          <div>
            <p className="muted" style={{ marginBottom: 'var(--cd-space-04)' }}>역할</p>
            <div className="row" style={{ gap: 'var(--cd-space-24)' }}>
              <Radio name="invite-role" label="Admin" checked={inviteRole === 'admin'} onChange={() => setInviteRole('admin')} />
              <Radio name="invite-role" label="Member" checked={inviteRole === 'member'} onChange={() => setInviteRole('member')} />
            </div>
          </div>
          <div className="muted" style={{ fontSize: 'var(--cd-text-12)' }}>이름과 이메일을 모두 입력해야 추가할 수 있습니다.</div>
        </div>
      </Modal>

      {/* ORG-204: 멤버 제거 다이얼로그 */}
      <Modal
        open={!!removeOpen}
        onClose={() => setRemoveOpen(null)}
        title="멤버를 제거하시겠습니까?"
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setRemoveOpen(null)}>취소</Button>
            <Button variant="primary" onClick={() => setRemoveOpen(null)}>제거</Button>
          </>
        }
      >
        {removeOpen && (
          <div className="stack">
            <div className="field-grid">
              <div className="field-grid__label">이름</div>
              <div className="field-grid__value">{removeOpen.name}</div>
              <div className="field-grid__label">이메일</div>
              <div className="field-grid__value">{removeOpen.email}</div>
              <div className="field-grid__label">역할</div>
              <div className="field-grid__value">
                <Badge variant={removeOpen.role}>{removeOpen.role}</Badge>
              </div>
            </div>
            {removeOpen.serialCount > 0 && (
              <Notification variant="warning" layout="multi" heading="시리얼 보유 안내">
                제거된 멤버가 보유한 시리얼은 조직 등록 상태가 유지됩니다.
              </Notification>
            )}
            {removeOpen.licenseCount > 0 && (
              <Notification variant="warning" layout="multi" heading="라이선스 시트 회수">
                할당된 시트가 자동으로 회수됩니다.
              </Notification>
            )}
          </div>
        )}
      </Modal>

      {/* ORG-205: 소유권 이전 (키워드 "이전") */}
      <Modal
        open={transferOpen}
        onClose={() => setTransferOpen(false)}
        title="소유권 이전"
        description="이전 후 본인의 역할은 Admin으로 변경됩니다."
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setTransferOpen(false)}>취소</Button>
            <Button
              variant="primary"
              disabled={transferKeyword !== '이전'}
              onClick={() => {
                setTransferOpen(false);
                setTransferKeyword('');
              }}
            >
              이전
            </Button>
          </>
        }
      >
        <div className="stack">
          <div>
            <label className="muted">새 소유자</label>
            <select
              style={{
                width: '100%',
                marginTop: 'var(--cd-space-04)',
                padding: 'var(--cd-space-08)',
                borderRadius: 'var(--cd-radius-8)',
                border: '1px solid var(--cd-border-default)',
                background: 'var(--cd-bg-surface)',
              }}
            >
              {orgMembers.filter((m) => m.role !== 'owner').map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.email})
                </option>
              ))}
            </select>
          </div>
          <Notification variant="warning" layout="multi" heading="되돌릴 수 없는 동작">
            소유권 이전 후 본인 역할은 Admin이 됩니다. 다시 소유자가 되려면 새 소유자가 다시 이전해야 합니다.
          </Notification>
          <Input
            label="확인 키워드"
            placeholder="이전을 입력하세요"
            value={transferKeyword}
            onChange={(e) => setTransferKeyword(e.target.value)}
            fullWidth
          />
        </div>
      </Modal>
    </>
  );
}
