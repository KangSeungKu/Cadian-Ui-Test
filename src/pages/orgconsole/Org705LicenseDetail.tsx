import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Badge,
  Button,
  Checkbox,
  Input,
  Modal,
  Notification,
  Table,
  type TableColumn,
} from '@cadian/ui';
import {
  orgLicenses,
  orgMembers,
  seats,
  type SeatRow,
  labelType,
  labelAuth,
} from '../../mock/data';

export function Org705LicenseDetail() {
  const { orgId, licId } = useParams();
  const license = useMemo(() => orgLicenses.find((l) => l.id === licId) ?? orgLicenses[0], [licId]);

  const [assignOpen, setAssignOpen] = useState(false);
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [offlineIssueOpen, setOfflineIssueOpen] = useState(false);
  const [convertOnlineOpen, setConvertOnlineOpen] = useState(false);

  const [selectedSeats, setSelectedSeats] = useState<(string | number)[]>([]);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [revokeKeyword, setRevokeKeyword] = useState('');

  const totalSeats = license.totalSeats;
  const assignedSeats = seats.filter((s) => s.status === 'ASSIGNED').length;
  const unassignedSeats = totalSeats - assignedSeats;

  const seatCols: TableColumn<SeatRow>[] = [
    { key: 'seatId', header: '시트 ID', accessor: (r) => <span className="mono">{r.seatId}</span> },
    { key: 'user', header: '사용자', accessor: (r) => r.user ?? '—' },
    { key: 'email', header: '이메일', accessor: (r) => r.email ?? '—' },
    { key: 'auth', header: '인증', accessor: (r) => labelAuth(r.authMode) },
    {
      key: 'status',
      header: '상태',
      accessor: (r) =>
        r.status === 'ASSIGNED' ? (
          <Badge variant="active">할당됨</Badge>
        ) : (
          <Badge variant="inactive">미할당</Badge>
        ),
    },
    { key: 'machine', header: '기기', accessor: (r) => (r.machineId ? <span className="mono">{r.machineId}</span> : '—') },
    { key: 'lic', header: '.lic 만료', accessor: (r) => r.licExpiresAt ?? '—' },
  ];

  const eligibleMembers = orgMembers.filter((m) => !seats.find((s) => s.email === m.email));

  return (
    <>
      <div className="breadcrumb">
        <Link to={`/console/${orgId}/licenses`}>← 라이선스 목록</Link>
      </div>

      <div className="page-header">
        <div>
          <h1 className="page-title">{license.product}</h1>
          <p className="page-subtitle mono">{license.id}</p>
        </div>
        <div className="row">
          <Button variant="secondary" onClick={() => setRevokeOpen(true)}>
            시트 회수
          </Button>
          <Button variant="primary" onClick={() => setAssignOpen(true)}>
            + 시트 할당
          </Button>
        </div>
      </div>

      <div className="page-card">
        <h2 className="section-title">기본 정보</h2>
        <div className="field-grid">
          <div className="field-grid__label">License ID</div>
          <div className="field-grid__value mono">{license.id}</div>
          <div className="field-grid__label">제품</div>
          <div className="field-grid__value">{license.product}</div>
          <div className="field-grid__label">유형</div>
          <div className="field-grid__value">{labelType(license.type)}</div>
          <div className="field-grid__label">상태</div>
          <div className="field-grid__value">
            <Badge variant="active">활성</Badge>
          </div>
          <div className="field-grid__label">인증 모드</div>
          <div className="field-grid__value">{labelAuth(license.authMode)}</div>
          <div className="field-grid__label">만료일</div>
          <div className="field-grid__value">{license.expiresAt ?? '없음'}</div>
        </div>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <p className="stat-card__label">전체 시트</p>
          <p className="stat-card__value">{totalSeats}</p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">할당됨</p>
          <p className="stat-card__value" style={{ color: 'var(--cd-status-positive-text)' }}>
            {assignedSeats}
          </p>
        </div>
        <div className="stat-card">
          <p className="stat-card__label">미할당</p>
          <p className="stat-card__value" style={{ color: 'var(--cd-text-muted)' }}>
            {unassignedSeats}
          </p>
        </div>
      </div>

      <div className="page-card">
        <div className="row row--between" style={{ marginBottom: 'var(--cd-space-12)' }}>
          <h2 className="section-title" style={{ margin: 0 }}>
            시트 할당 현황
          </h2>
          <div className="row">
            <Button variant="secondary" size="sm" onClick={() => setOfflineIssueOpen(true)}>
              오프라인 .lic 발급
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setConvertOnlineOpen(true)}>
              온라인 전환
            </Button>
          </div>
        </div>
        <Table<SeatRow>
          columns={seatCols}
          data={seats}
          getRowKey={(r) => r.seatId}
          selectable
          selectedKeys={selectedSeats}
          onSelectionChange={setSelectedSeats}
          caption={`총 ${seats.length}개 시트`}
        />
      </div>

      {/* ORG-702: 시트 할당 */}
      <Modal
        open={assignOpen}
        onClose={() => setAssignOpen(false)}
        title="시트 할당"
        description={`사용 가능: ${unassignedSeats} / ${totalSeats}개`}
        size="md"
        actions={
          <>
            <Button variant="secondary" onClick={() => setAssignOpen(false)}>
              취소
            </Button>
            <Button
              variant="primary"
              disabled={selectedMembers.length === 0 || selectedMembers.length > unassignedSeats}
              onClick={() => {
                setAssignOpen(false);
                setSelectedMembers([]);
              }}
            >
              {selectedMembers.length}명 할당
            </Button>
          </>
        }
      >
        {selectedMembers.length > unassignedSeats && (
          <div style={{ marginBottom: 'var(--cd-space-12)' }}>
            <Notification variant="error" layout="single">
              사용 가능한 시트보다 많이 선택했습니다.
            </Notification>
          </div>
        )}
        <div className="stack">
          {eligibleMembers.map((m) => (
            <Checkbox
              key={m.id}
              label={`${m.name} · ${m.email}`}
              checked={selectedMembers.includes(m.id)}
              onChange={(e) =>
                setSelectedMembers((prev) =>
                  e.target.checked ? [...prev, m.id] : prev.filter((x) => x !== m.id),
                )
              }
            />
          ))}
        </div>
      </Modal>

      {/* ORG-703: 시트 회수 (키워드 검증) */}
      <Modal
        open={revokeOpen}
        onClose={() => setRevokeOpen(false)}
        title="시트 회수"
        description="회수된 시트는 즉시 다시 할당 가능한 풀로 돌아갑니다."
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setRevokeOpen(false)}>
              취소
            </Button>
            <Button
              variant="primary"
              disabled={revokeKeyword !== '회수' || selectedSeats.length === 0}
              onClick={() => {
                setRevokeOpen(false);
                setRevokeKeyword('');
                setSelectedSeats([]);
              }}
            >
              회수
            </Button>
          </>
        }
      >
        <div className="stack">
          <Notification variant="warning" layout="multi" heading="실행 전 확인">
            회수 후 사용자에게는 10분의 grace 시간이 부여됩니다. 그 후 세션이 강제 종료됩니다.
          </Notification>
          <p>
            선택된 시트: <strong>{selectedSeats.length}</strong>개
          </p>
          <Input
            label="확인 키워드"
            placeholder="회수를 입력하세요"
            value={revokeKeyword}
            onChange={(e) => setRevokeKeyword(e.target.value)}
            fullWidth
          />
        </div>
      </Modal>

      {/* ORG-704: 오프라인 .lic 발급 */}
      <Modal
        open={offlineIssueOpen}
        onClose={() => setOfflineIssueOpen(false)}
        title="오프라인 .lic 발급"
        description="멤버가 데스크톱 앱에서 생성한 .req를 업로드하여 .lic을 발급합니다."
        size="md"
        actions={
          <>
            <Button variant="secondary" onClick={() => setOfflineIssueOpen(false)}>
              취소
            </Button>
            <Button variant="primary" onClick={() => setOfflineIssueOpen(false)}>
              .lic 발급
            </Button>
          </>
        }
      >
        <div className="stack">
          <div>
            <label className="muted" style={{ display: 'block', marginBottom: 'var(--cd-space-04)' }}>
              대상 시트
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
              {seats
                .filter((s) => s.status === 'ASSIGNED')
                .map((s) => (
                  <option key={s.seatId} value={s.seatId}>
                    {s.seatId} · {s.user} ({s.email})
                  </option>
                ))}
            </select>
          </div>
          <Input label="유효기간 (일)" type="number" defaultValue={30} max={30} fullWidth />
          <div className="upload-zone">
            .req 파일을 여기에 드래그하거나
            <div style={{ marginTop: 'var(--cd-space-08)' }}>
              <Button variant="secondary" size="sm">
                파일 선택
              </Button>
            </div>
          </div>
        </div>
      </Modal>

      {/* ORG-706: 온라인 전환 */}
      <Modal
        open={convertOnlineOpen}
        onClose={() => setConvertOnlineOpen(false)}
        title="온라인 전환"
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setConvertOnlineOpen(false)}>
              취소
            </Button>
            <Button variant="primary" onClick={() => setConvertOnlineOpen(false)}>
              전환
            </Button>
          </>
        }
      >
        <Notification variant="warning" layout="multi" heading="다음 변경이 적용됩니다">
          <ul style={{ margin: 'var(--cd-space-04) 0 0 var(--cd-space-16)' }}>
            <li>서버에서 라이선스 모드를 online으로 변경</li>
            <li>기존 .lic 파일이 무효화됨</li>
            <li>다음 heartbeat 시점에 사용자에게 알림</li>
          </ul>
        </Notification>
      </Modal>
    </>
  );
}
