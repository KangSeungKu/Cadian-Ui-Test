import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Header, Notification, Radio } from '@cadian/ui';
import { myOrgs, products } from '../../mock/data';

type Purpose = 'personal' | 'org';

interface CartLine {
  productId: string;
  qty: number;
}

export function Str102Payment() {
  const navigate = useNavigate();
  const [purpose, setPurpose] = useState<Purpose>('personal');
  const [orgId, setOrgId] = useState(myOrgs[0]?.id ?? '');
  const [cart, setCart] = useState<CartLine[]>([{ productId: 'p-pro', qty: 1 }]);

  const setQty = (productId: string, qty: number) => {
    const min = 1;
    const max = purpose === 'personal' ? 1 : 999;
    const clamped = Math.max(min, Math.min(max, qty));
    setCart((prev) => {
      const existing = prev.find((l) => l.productId === productId);
      if (existing) return prev.map((l) => (l.productId === productId ? { ...l, qty: clamped } : l));
      return [...prev, { productId, qty: clamped }];
    });
  };

  const total = useMemo(
    () => cart.reduce((sum, l) => sum + (products.find((p) => p.id === l.productId)?.price ?? 0) * l.qty, 0),
    [cart],
  );
  const orgName = myOrgs.find((o) => o.id === orgId)?.name;

  const goCheckout = () => {
    const params = new URLSearchParams({
      purpose,
      ...(orgName && purpose === 'org' ? { org: orgName } : {}),
      cart: cart.map((c) => `${c.productId}:${c.qty}`).join(','),
    });
    navigate(`/store/complete?${params.toString()}`);
  };

  return (
    <div className="app-shell">
      <Header
        serviceName="Cadian.COM"
        logoHref="/"
        navItems={[
          { id: 'home', label: '홈', href: '/' },
          { id: 'mypage', label: 'MyPage', href: '/mypage/licenses' },
          { id: 'store', label: '제품 구매', href: '/store/checkout' },
        ]}
        defaultActiveNavId="store"
        user={{ name: '강성구', email: 'kangsg26@cadian.com', role: 'admin' }}
        onLogout={() => alert('로그아웃 (mock)')}
      />
      <div className="app-shell__body" style={{ display: 'block' }}>
        <div className="page-header">
          <div>
            <h1 className="page-title">결제</h1>
            <p className="page-subtitle">개인 또는 조직 시트 단위로 구매할 수 있습니다.</p>
          </div>
        </div>

        <div className="page-card">
          <h2 className="section-title">용도</h2>
          <div className="row" style={{ gap: 'var(--cd-space-24)' }}>
            <Radio
              name="purpose"
              label="개인 구매"
              checked={purpose === 'personal'}
              onChange={() => {
                setPurpose('personal');
                setCart((prev) => prev.map((l) => ({ ...l, qty: 1 })));
              }}
            />
            <Radio
              name="purpose"
              label="조직 구매"
              checked={purpose === 'org'}
              onChange={() => setPurpose('org')}
            />
          </div>

          {purpose === 'org' && (
            <div style={{ marginTop: 'var(--cd-space-12)' }}>
              {myOrgs.length === 0 ? (
                <Notification variant="warning" layout="multi" heading="소속된 조직이 없습니다">
                  먼저 <Link to="/mypage/orgs">조직을 생성</Link>한 뒤 시트를 구매해주세요.
                </Notification>
              ) : (
                <div>
                  <label className="muted" style={{ display: 'block', marginBottom: 'var(--cd-space-04)' }}>
                    구매 대상 조직
                  </label>
                  <select
                    value={orgId}
                    onChange={(e) => setOrgId(e.target.value)}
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
                        {o.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          <div style={{ marginTop: 'var(--cd-space-12)' }}>
            {purpose === 'personal' ? (
              <Notification variant="info" layout="single">
                개인 구매는 1제품 = 1개로 고정됩니다.
              </Notification>
            ) : (
              <Notification variant="info" layout="multi" heading="조직 구매 안내">
                시트는 조직 멤버에게 유연하게 할당할 수 있습니다. 조직 구매는 개인용으로 변경할 수 없습니다.
              </Notification>
            )}
          </div>
        </div>

        <div className="page-card">
          <h2 className="section-title">제품 선택</h2>
          <div className="product-grid">
            {products.map((p) => {
              const line = cart.find((l) => l.productId === p.id);
              const qty = line?.qty ?? 0;
              return (
                <div key={p.id} className="product-card">
                  <strong>{p.name}</strong>
                  <span className="muted">
                    {p.type === 'perpetual' ? '영구 라이선스' : p.type === '365' ? '365일' : '구독'} · {p.price.toLocaleString()}원
                  </span>
                  <div className="row row--between" style={{ marginTop: 'var(--cd-space-08)' }}>
                    <div className="qty-stepper" aria-label="수량 조정">
                      <button onClick={() => setQty(p.id, Math.max(0, qty - 1))} disabled={qty <= 0}>−</button>
                      <input
                        value={qty}
                        readOnly
                        aria-label={`${p.name} 수량`}
                      />
                      <button onClick={() => setQty(p.id, qty + 1)} disabled={purpose === 'personal' && qty >= 1}>+</button>
                    </div>
                    <span className="muted">{purpose === 'personal' ? '개' : '시트'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="page-card">
          <h2 className="section-title">결제 요약</h2>
          {cart.filter((l) => l.qty > 0).length === 0 ? (
            <p className="muted">선택된 제품이 없습니다.</p>
          ) : (
            <>
              {cart
                .filter((l) => l.qty > 0)
                .map((l) => {
                  const p = products.find((x) => x.id === l.productId)!;
                  return (
                    <div key={l.productId} className="summary-row">
                      <span>
                        {p.name}{' '}
                        <span className="muted">
                          ({purpose === 'personal' ? '개인' : `조직 · ${orgName ?? '—'}`}) × {l.qty}
                        </span>
                      </span>
                      <span className="mono">{(p.price * l.qty).toLocaleString()}원</span>
                    </div>
                  );
                })}
              <div className="summary-row summary-row--total">
                <span>총 결제 금액</span>
                <span className="mono">{total.toLocaleString()}원</span>
              </div>
            </>
          )}

          <div className="row row--end" style={{ marginTop: 'var(--cd-space-16)' }}>
            <Button
              variant="primary"
              size="lg"
              disabled={
                cart.filter((l) => l.qty > 0).length === 0 || (purpose === 'org' && !orgId)
              }
              onClick={goCheckout}
            >
              결제하기
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
