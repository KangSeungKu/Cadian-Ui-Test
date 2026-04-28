import { Badge, Button, Table, type TableColumn } from '@cadian/ui';

interface OrderRow {
  no: number;
  product: string;
  type: 'serial' | 'license';
  key: string;
  orderNo: string;
  purchasedAt: string;
  qty: number;
  amount: number;
}

const data: OrderRow[] = [
  {
    no: 1,
    product: 'CADian 2027 Pro (Cadian Korea)',
    type: 'license',
    key: 'LIC-20251001-201',
    orderNo: 'ORD-20251001-09A',
    purchasedAt: '2025-10-01',
    qty: 10,
    amount: 4_800_000,
  },
  {
    no: 2,
    product: 'CADian 2027 Classic (개인)',
    type: 'license',
    key: 'LIC-20240315-014',
    orderNo: 'ORD-20240315-2D',
    purchasedAt: '2024-03-15',
    qty: 1,
    amount: 990_000,
  },
  {
    no: 3,
    product: 'CADian 2026 Pro (개인)',
    type: 'serial',
    key: 'CADP-2026-X4ZT',
    orderNo: 'ORD-20240120-1A',
    purchasedAt: '2024-01-20',
    qty: 1,
    amount: 1_980_000,
  },
];

const cols: TableColumn<OrderRow>[] = [
  { key: 'no', header: 'No.', accessor: (r) => r.no },
  { key: 'product', header: '제품명', accessor: (r) => r.product },
  {
    key: 'type',
    header: '유형',
    accessor: (r) =>
      r.type === 'license' ? <Badge variant="active">라이선스</Badge> : <Badge variant="pending">시리얼</Badge>,
  },
  { key: 'key', header: '키', accessor: (r) => <span className="mono">{r.key}</span> },
  { key: 'orderNo', header: '주문번호', accessor: (r) => <span className="mono">{r.orderNo}</span> },
  { key: 'purchasedAt', header: '구매일', accessor: (r) => r.purchasedAt },
  { key: 'qty', header: '수량', accessor: (r) => r.qty, align: 'end' },
  { key: 'amount', header: '금액', accessor: (r) => r.amount.toLocaleString() + '원', align: 'end' },
  {
    key: 'receipt',
    header: '영수증',
    accessor: () => (
      <Button variant="ghost" size="sm">
        다운로드
      </Button>
    ),
    align: 'end',
  },
];

export function MypOrder() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">주문 내역</h1>
          <p className="page-subtitle">구매한 라이선스와 시리얼을 통합으로 조회합니다.</p>
        </div>
      </div>

      <div className="page-card">
        <Table<OrderRow> columns={cols} data={data} getRowKey={(r) => r.no} caption={`총 ${data.length}건`} />
      </div>
    </>
  );
}
