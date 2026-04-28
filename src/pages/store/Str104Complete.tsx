import { useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Button, Header, Badge } from '@cadian/ui';
import { products } from '../../mock/data';

export function Str104Complete() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const purpose = (params.get('purpose') as 'personal' | 'org') ?? 'personal';
  const orgName = params.get('org') ?? undefined;
  const cart = useMemo(() => {
    const raw = params.get('cart') ?? '';
    return raw
      .split(',')
      .filter(Boolean)
      .map((item) => {
        const [productId, qtyStr] = item.split(':');
        const product = products.find((p) => p.id === productId);
        return { product, qty: Number(qtyStr) || 1 };
      })
      .filter((l) => !!l.product);
  }, [params]);

  const total = cart.reduce((sum, l) => sum + (l.product?.price ?? 0) * l.qty, 0);

  return (
    <div className="app-shell">
      <Header
        serviceName="Cadian.COM"
        logoHref="/"
        user={{ name: '강성구', email: 'kangsg26@cadian.com', role: 'admin' }}
        onLogout={() => alert('로그아웃 (mock)')}
      />
      <div className="app-shell__body" style={{ display: 'block' }}>
        <div className="page-card" style={{ textAlign: 'center', padding: 'var(--cd-space-48)' }}>
          <div style={{ fontSize: 64, color: 'var(--cd-status-positive-text)' }}>✓</div>
          <h1 className="page-title">결제가 완료됐어요!</h1>
          <p className="muted">영수증이 등록된 이메일로 발송됩니다.</p>
        </div>

        <div className="page-card">
          <h2 className="section-title">구매 내역</h2>
          {cart.map((l, i) => (
            <div
              key={i}
              className="summary-row"
              style={{ alignItems: 'center', gap: 'var(--cd-space-12)' }}
            >
              <span style={{ display: 'flex', gap: 'var(--cd-space-08)', alignItems: 'center' }}>
                <strong>{l.product!.name}</strong>
                {purpose === 'personal' ? (
                  <Badge variant="member">개인</Badge>
                ) : (
                  <Badge variant="admin">조직 · {orgName}</Badge>
                )}
                <span className="muted">× {l.qty}</span>
              </span>
              <span className="mono">{(l.product!.price * l.qty).toLocaleString()}원</span>
            </div>
          ))}
          <div className="summary-row summary-row--total">
            <span>총 결제 금액</span>
            <span className="mono">{total.toLocaleString()}원</span>
          </div>
        </div>

        <div className="row row--end">
          <Link to="/mypage/licenses">
            <Button variant="secondary">MyPage로 이동</Button>
          </Link>
          {purpose === 'org' ? (
            <Button variant="primary" onClick={() => navigate('/console/org-cadian/licenses')}>
              시트 할당하러 가기
            </Button>
          ) : (
            <Button variant="primary" onClick={() => navigate('/mypage/licenses')}>
              내 라이선스 보기
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
