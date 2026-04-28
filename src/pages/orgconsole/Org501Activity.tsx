import { useMemo, useState } from 'react';
import { Badge, Button, Input, Table, type TableColumn } from '@cadian/ui';
import { activityLogs, type ActivityLog } from '../../mock/data';

const types: { value: 'all' | ActivityLog['type']; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'serial', label: '시리얼' },
  { value: 'license', label: '라이선스' },
  { value: 'member', label: '멤버' },
  { value: 'organization', label: '조직' },
  { value: 'auth', label: '인증' },
];

export function Org501Activity() {
  const [type, setType] = useState<'all' | ActivityLog['type']>('all');
  const [actor, setActor] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [content, setContent] = useState('');

  const filtered = useMemo(
    () =>
      activityLogs.filter((a) => {
        if (type !== 'all' && a.type !== type) return false;
        if (actor && !a.actor.includes(actor)) return false;
        if (content && !a.content.includes(content)) return false;
        if (from && a.at.slice(0, 10) < from) return false;
        if (to && a.at.slice(0, 10) > to) return false;
        return true;
      }),
    [type, actor, content, from, to],
  );

  const cols: TableColumn<ActivityLog>[] = [
    { key: 'at', header: '일시', accessor: (r) => <span className="mono">{r.at}</span> },
    {
      key: 'type',
      header: '유형',
      accessor: (r) => (
        <Badge
          variant={
            r.type === 'license'
              ? 'active'
              : r.type === 'serial'
                ? 'pending'
                : r.type === 'member'
                  ? 'member'
                  : r.type === 'organization'
                    ? 'admin'
                    : 'inactive'
          }
        >
          {{ license: '라이선스', serial: '시리얼', member: '멤버', organization: '조직', auth: '인증' }[r.type]}
        </Badge>
      ),
    },
    { key: 'actor', header: '주체', accessor: (r) => r.actor },
    { key: 'content', header: '내용', accessor: (r) => r.content },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">활동 로그</h1>
          <p className="page-subtitle">조직의 모든 작업 이력을 감사 추적합니다.</p>
        </div>
        <Button variant="secondary">CSV 다운로드</Button>
      </div>

      <div className="page-card">
        <div className="filter-bar">
          <select
            value={type}
            onChange={(e) => setType(e.target.value as typeof type)}
            style={{
              padding: 'var(--cd-space-08)',
              borderRadius: 'var(--cd-radius-8)',
              border: '1px solid var(--cd-border-default)',
              background: 'var(--cd-bg-surface)',
            }}
          >
            {types.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <Input placeholder="주체 검색" value={actor} onChange={(e) => setActor(e.target.value)} />
          <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
          <span className="muted">~</span>
          <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          <div style={{ flex: 1, minWidth: 180 }}>
            <Input placeholder="내용 검색" value={content} onChange={(e) => setContent(e.target.value)} fullWidth />
          </div>
        </div>

        <Table<ActivityLog>
          columns={cols}
          data={filtered}
          getRowKey={(r) => r.id}
          caption={`${filtered.length}건 표시`}
        />
      </div>
    </>
  );
}
