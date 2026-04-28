import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Badge, Button, Input, Modal, Notification, Table, type TableColumn } from '@cadian/ui';
import { activityLogs, seats, ssoLicenses, type SeatRow } from '../../mock/data';

type Tab = 'basic' | 'seats' | 'logs';

export function Sso006LicenseDetail() {
  const { licId } = useParams();
  const license = useMemo(() => ssoLicenses.find((l) => l.id === licId) ?? ssoLicenses[0], [licId]);
  const [tab, setTab] = useState<Tab>('basic');
  const [suspendOpen, setSuspendOpen] = useState(false);
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [revokeKeyword, setRevokeKeyword] = useState('');

  const isActive = license.status === 'ACTIVE';
  const isSuspended = license.status === 'SUSPENDED';
  const isCancelled = license.status === 'CANCELLED';

  return (
    <>
      <div className="breadcrumb">
        <Link to="/sso/licenses">← 라이선스 조회</Link>
      </div>

      <div className="page-header">
        <div>
          <h1 className="page-title">{license.product}</h1>
          <p className="page-subtitle mono">{license.id}</p>
        </div>
        <div className="row">
          {isActive && (
            <>
              <Button variant="secondary" onClick={() => setSuspendOpen(true)}>
                정지
              </Button>
              <Button variant="primary" onClick={() => setRevokeOpen(true)}>
                해지
              </Button>
            </>
          )}
          {isSuspended && (
            <>
              <Button variant="secondary" onClick={() => setSuspendOpen(true)}>
                정지 해제
              </Button>
              <Button variant="primary" onClick={() => setRevokeOpen(true)}>
                해지
              </Button>
            </>
          )}
          {isCancelled && (
            <Button variant="secondary" disabled>
              해지된 라이선스
            </Button>
          )}
        </div>
      </div>

      <div className="page-card">
        <div className="row" style={{ gap: 'var(--cd-space-16)' }}>
          <span className="mono">{license.id}</span>
          <Badge
            variant={
              isActive
                ? 'active'
                : isSuspended
                  ? 'suspended'
                  : license.status === 'EXPIRED'
                    ? 'inactive'
                    : 'failed'
            }
          >
            {license.status}
          </Badge>
          <span className="muted">~ {license.expiresAt}</span>
        </div>
      </div>

      <div className="tabs">
        {(['basic', 'seats', 'logs'] as const).map((t) => (
          <button
            key={t}
            className={'tabs__btn ' + (tab === t ? 'tabs__btn--active' : '')}
            onClick={() => setTab(t)}
          >
            {{ basic: '기본 정보', seats: '시트 할당', logs: '활동 로그' }[t]}
          </button>
        ))}
      </div>

      {tab === 'basic' && <BasicTab license={license} />}
      {tab === 'seats' && <SeatsTab />}
      {tab === 'logs' && <LogsTab />}

      <Modal
        open={suspendOpen}
        onClose={() => setSuspendOpen(false)}
        title={isSuspended ? '정지 해제' : '라이선스 정지'}
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setSuspendOpen(false)}>
              취소
            </Button>
            <Button
              variant="primary"
              disabled={!reason}
              onClick={() => {
                setSuspendOpen(false);
                setReason('');
              }}
            >
              {isSuspended ? '해제' : '정지'}
            </Button>
          </>
        }
      >
        <div className="stack">
          <p>사유는 감사 로그에 기록됩니다 (필수, 최대 100자).</p>
          <textarea
            rows={4}
            maxLength={100}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="사유를 입력하세요"
            style={{
              width: '100%',
              padding: 'var(--cd-space-12)',
              borderRadius: 'var(--cd-radius-8)',
              border: '1px solid var(--cd-border-default)',
              background: 'var(--cd-bg-surface)',
            }}
          />
        </div>
      </Modal>

      <Modal
        open={revokeOpen}
        onClose={() => setRevokeOpen(false)}
        title="라이선스 해지"
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setRevokeOpen(false)}>
              취소
            </Button>
            <Button
              variant="primary"
              disabled={revokeKeyword !== 'revoke' || !reason}
              onClick={() => {
                setRevokeOpen(false);
                setRevokeKeyword('');
                setReason('');
              }}
            >
              해지
            </Button>
          </>
        }
      >
        <div className="stack">
          <Notification variant="warning" layout="multi" heading="복구할 수 없는 작업">
            해지된 라이선스는 다시 활성화할 수 없습니다.
          </Notification>
          <Input
            label="확인 키워드"
            placeholder="revoke 를 입력하세요"
            value={revokeKeyword}
            onChange={(e) => setRevokeKeyword(e.target.value)}
            fullWidth
          />
          <textarea
            rows={3}
            maxLength={100}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="해지 사유 (필수, 최대 100자)"
            style={{
              width: '100%',
              padding: 'var(--cd-space-12)',
              borderRadius: 'var(--cd-radius-8)',
              border: '1px solid var(--cd-border-default)',
              background: 'var(--cd-bg-surface)',
            }}
          />
        </div>
      </Modal>
    </>
  );
}

function BasicTab({ license }: { license: (typeof ssoLicenses)[number] }) {
  return (
    <>
      <div className="page-card">
        <h2 className="section-title">Policy</h2>
        <div className="field-grid">
          <div className="field-grid__label">heartbeat_interval</div>
          <div className="field-grid__value mono">900s (15분)</div>
          <div className="field-grid__label">grace_period</div>
          <div className="field-grid__value mono">600s (10분)</div>
          <div className="field-grid__label">max_machines</div>
          <div className="field-grid__value mono">1</div>
          <div className="field-grid__label">max_offline_days</div>
          <div className="field-grid__value mono">30일</div>
          <div className="field-grid__label">auth_modes</div>
          <div className="field-grid__value mono">["online", "offline"]</div>
          <div className="field-grid__label">license_duration</div>
          <div className="field-grid__value mono">{license.expiresAt}</div>
        </div>
      </div>

      <div className="page-card">
        <h2 className="section-title">Entitlements</h2>
        <div className="row">
          {['cad_2d', 'cad_3d', 'render', 'pdf_export'].map((e) => (
            <Badge key={e} variant="verified">
              {e} ✓
            </Badge>
          ))}
          {['batch_print', 'api_access'].map((e) => (
            <Badge key={e} variant="inactive">
              {e} ✕
            </Badge>
          ))}
        </div>
      </div>
    </>
  );
}

function SeatsTab() {
  const cols: TableColumn<SeatRow>[] = [
    { key: 'seatId', header: '시트', accessor: (r) => <span className="mono">{r.seatId}</span> },
    {
      key: 'status',
      header: '상태',
      accessor: (r) =>
        r.status === 'ASSIGNED' ? <Badge variant="active">할당</Badge> : <Badge variant="inactive">미할당</Badge>,
    },
    { key: 'user', header: '사용자', accessor: (r) => r.user ?? '—' },
    { key: 'machine', header: '기기', accessor: (r) => (r.machineId ? <span className="mono">{r.machineId}</span> : '—') },
    { key: 'auth', header: '인증', accessor: (r) => (r.authMode === 'online' ? '온라인' : '오프라인') },
    { key: 'lic', header: '.lic 만료', accessor: (r) => r.licExpiresAt ?? '—' },
    {
      key: 'action',
      header: '',
      align: 'end',
      accessor: (r) =>
        r.status === 'ASSIGNED' ? (
          <Button variant="ghost" size="sm" onClick={() => alert(`${r.seatId} 세션 강제 종료 (mock)`)}>
            세션 강제 종료
          </Button>
        ) : (
          <Button variant="ghost" size="sm">
            할당
          </Button>
        ),
    },
  ];

  return (
    <div className="page-card">
      <Table columns={cols} data={seats} getRowKey={(r) => r.seatId} caption={`총 ${seats.length}개 시트`} />
    </div>
  );
}

function LogsTab() {
  const cols: TableColumn<(typeof activityLogs)[number]>[] = [
    { key: 'at', header: '일시', accessor: (r) => <span className="mono">{r.at}</span> },
    {
      key: 'type',
      header: '주체 유형',
      accessor: (r) => <Badge variant={r.type === 'license' ? 'active' : 'pending'}>{r.type}</Badge>,
    },
    { key: 'actor', header: '담당자', accessor: (r) => r.actor },
    { key: 'content', header: '내용', accessor: (r) => r.content },
  ];
  return (
    <div className="page-card">
      <Table columns={cols} data={activityLogs} getRowKey={(r) => r.id} />
    </div>
  );
}
