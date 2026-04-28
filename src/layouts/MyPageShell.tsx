import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Header, SideNav, SideMenuItem } from '@cadian/ui';

export function MyPageShell() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isActive = (prefix: string) => pathname === prefix || pathname.startsWith(prefix + '/');

  return (
    <div className="app-shell">
      <Header
        serviceName="MyPage"
        logoHref="/"
        navItems={[
          { id: 'home', label: '홈', href: '/' },
          { id: 'mypage', label: 'MyPage', href: '/mypage/licenses' },
          { id: 'store', label: '제품 구매', href: '/store/checkout' },
        ]}
        defaultActiveNavId="mypage"
        user={{ name: '강성구', email: 'kangsg26@cadian.com', role: 'admin' }}
        onLogout={() => alert('로그아웃 (mock)')}
      />
      <div className="app-shell__body">
        <SideNav title="MyPage" ariaLabel="MyPage navigation">
          <SideNav.Section>
            <SideMenuItem
              label="라이선스"
              active={isActive('/mypage/licenses')}
              onClick={() => navigate('/mypage/licenses')}
            />
            <SideMenuItem
              label="조직"
              active={isActive('/mypage/orgs')}
              onClick={() => navigate('/mypage/orgs')}
            />
            <SideMenuItem
              label="주문 내역"
              active={isActive('/mypage/orders')}
              onClick={() => navigate('/mypage/orders')}
            />
          </SideNav.Section>
        </SideNav>
        <main className="app-shell__main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
