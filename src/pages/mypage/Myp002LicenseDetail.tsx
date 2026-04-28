import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Badge, Button, Modal, Input, Notification, Table, type TableColumn } from '@cadian/ui';
import { myLicenses, myOrgs, labelStatus, labelType, labelAuth } from '../../mock/data';

interface EventLog {
  at: string;
  status: string;
  actor: string;
}

const eventLog: EventLog[] = [
  { at: '2026-04-15 09:32', status: '오프라인 발급', actor: '시스템' },
  { at: '2026-04-12 14:08', status: '활성', actor: '강성구' },
  { at: '2026-04-12 14:07', status: '할당', actor: '박지민 (admin)' },
  { at: '2025-09-30 00:00', status: '구독 갱신', actor: '시스템' },
];

export function Myp002LicenseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const license = useMemo(() => myLicenses.find((l) => l.id === id) ?? myLicenses[0], [id]);
  const [transferOpen, setTransferOpen] = useState(false);
  const [convertOpen, setConvertOpen] = useState(false);
  const [transferOrg, setTransferOrg] = useState(myOrgs[0]?.id ?? '');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [errorOpen, setErrorOpen] = useState(false);

  const offlineNotIssued = license.offlineState === 'NONE';
  const offlineIssued = license.offlineState === 'ISSUED';
  const offlineExpired = license.offlineState === 'EXPIRED';

  const cols: TableColumn<EventLog>[] = [
    { key: 'at', header: '일시', accessor: (r) => r.at },
    { key: 'status', header: '상태', accessor: (r) => r.status },
    { key: 'actor', header: '주체', accessor: (r) => r.actor },
  ];

  return (
    <>
      <div className="breadcrumb">
        <Link to="/mypage/licenses">← 라이선스 목록</Link>
      </div>

      <div className="page-header">
        <div>
          <h1 className="page-title">{license.product}</h1>
          <p className="page-subtitle mono">{license.id}</p>
        </div>
        <div className="row">
          {myOrgs.length > 0 && (
            <Button variant="secondary" onClick={() => setTransferOpen(true)}>
              조직에 이관
            </Button>
          )}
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
          <div className="field-grid__value">{labelType(license.type)} 라이선스</div>
          <div className="field-grid__label">인증 모드</div>
          <div className="field-grid__value">{labelAuth(license.authMode)}</div>
          <div className="field-grid__label">상태</div>
          <div className="field-grid__value">
            <Badge variant="active">{labelStatus(license.status)}</Badge>
          </div>
          <div className="field-grid__label">용도</div>
          <div className="field-grid__value">
            {license.purpose === 'personal' ? '개인용' : `조직용 (${license.orgName})`}
          </div>
          <div className="field-grid__label">만료일</div>
          <div className="field-grid__value">{license.expiresAt ?? '없음 (영구)'}</div>
        </div>
      </div>

      <div className="page-card">
        <div className="row row--between" style={{ marginBottom: 'var(--cd-space-12)' }}>
          <h2 className="section-title" style={{ margin: 0 }}>
            오프라인 라이선스
          </h2>
          <Badge
            variant={offlineNotIssued ? 'inactive' : offlineIssued ? 'active' : 'failed'}
          >
            {offlineNotIssued ? '미발급' : offlineIssued ? '발급완료' : '만료'}
          </Badge>
        </div>

        {offlineIssued && (
          <div className="field-grid">
            <div className="field-grid__label">발급일</div>
            <div className="field-grid__value">{license.offlineIssuedAt}</div>
            <div className="field-grid__label">만료일</div>
            <div className="field-grid__value">{license.offlineExpiresAt}</div>
            <div className="field-grid__label">남은 일수</div>
            <div className="field-grid__value">14일</div>
            <div className="field-grid__label">바인딩 기기</div>
            <div className="field-grid__value mono">{license.machineId}</div>
          </div>
        )}

        {offlineExpired && (
          <div className="field-grid">
            <div className="field-grid__label">발급일</div>
            <div className="field-grid__value">{license.offlineIssuedAt}</div>
            <div className="field-grid__label">만료일</div>
            <div className="field-grid__value">{license.offlineExpiresAt}</div>
          </div>
        )}

        <div className="row" style={{ marginTop: 'var(--cd-space-16)' }}>
          <Button
            variant="primary"
            disabled={offlineIssued}
            onClick={() => navigate(`/mypage/licenses/${license.id}/offline`)}
          >
            {offlineExpired ? '.lic 재발급' : '오프라인 발급'}
          </Button>
          <Button
            variant="secondary"
            disabled={offlineNotIssued}
            onClick={() => setConvertOpen(true)}
          >
            온라인 전환
          </Button>
        </div>
      </div>

      <div className="page-card">
        <h2 className="section-title">상태 변경 이력</h2>
        <Table<EventLog>
          columns={cols}
          data={eventLog}
          getRowKey={(_, i) => i}
          caption="최근 30일 기록"
        />
      </div>

      {/* 이관 모달 */}
      <Modal
        open={transferOpen}
        onClose={() => setTransferOpen(false)}
        title="조직에 이관"
        description="이관 후 라이선스는 조직 풀에서 관리됩니다."
        size="md"
        actions={
          <>
            <Button variant="secondary" onClick={() => setTransferOpen(false)}>
              취소
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setTransferOpen(false);
                setConfirmOpen(true);
              }}
              disabled={!transferOrg}
            >
              다음
            </Button>
          </>
        }
      >
        <div className="stack">
          <div>
            <label className="muted" style={{ display: 'block', marginBottom: 'var(--cd-space-04)' }}>
              대상 조직
            </label>
            <select
              value={transferOrg}
              onChange={(e) => setTransferOrg(e.target.value)}
              style={{
                width: '100%',
                padding: 'var(--cd-space-08) var(--cd-space-12)',
                borderRadius: 'var(--cd-radius-8)',
                border: '1px solid var(--cd-border-default)',
                background: 'var(--cd-bg-surface)',
              }}
            >
              {myOrgs.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name} ({o.role})
                </option>
              ))}
            </select>
          </div>
          <Notification variant="info" layout="multi" heading="이관 후 되돌릴 수 없습니다">
            이관 시 라이선스는 조직 풀로 관리되며 다시 개인 소유로 돌릴 수 없습니다.
          </Notification>
          {license.authMode === 'offline' && (
            <Notification variant="warning" layout="multi" heading="오프라인 .lic 안내">
              오프라인 발급 중인 라이선스도 이관 가능. 이관 후 기존 .lic는 유효기간까지 사용 가능하며, 조직 콘솔에서
              관리됩니다.
            </Notification>
          )}
        </div>
      </Modal>

      {/* 키워드 확인 다이얼로그 */}
      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="⚠️ 정말 이관할까요?"
        description="이관 후 되돌릴 수 없어요"
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              취소
            </Button>
            <Button
              variant="primary"
              disabled={keyword !== '이관'}
              onClick={() => {
                setConfirmOpen(false);
                setErrorOpen(true);
              }}
            >
              확인
            </Button>
          </>
        }
      >
        <Input
          label="확인 키워드"
          placeholder="이관을 입력하세요"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          fullWidth
        />
      </Modal>

      {/* 실패 popup (시연용) */}
      <Modal
        open={errorOpen}
        onClose={() => setErrorOpen(false)}
        title="조직 이관 실패"
        size="sm"
        actions={
          <Button variant="primary" onClick={() => setErrorOpen(false)}>
            확인
          </Button>
        }
      >
        조직 이관에 실패했어요. 오류가 반복되면 고객센터로 문의 바랍니다. (mock)
      </Modal>

      {/* 온라인 전환 확인 */}
      <Modal
        open={convertOpen}
        onClose={() => setConvertOpen(false)}
        title="온라인 전환"
        description=".lic 파일이 무효화되며 다음 실행 시 재로그인이 필요합니다."
        size="sm"
        actions={
          <>
            <Button variant="secondary" onClick={() => setConvertOpen(false)}>
              취소
            </Button>
            <Button variant="primary" onClick={() => setConvertOpen(false)}>
              전환
            </Button>
          </>
        }
      >
        온라인 전환을 진행할까요?
      </Modal>
    </>
  );
}
