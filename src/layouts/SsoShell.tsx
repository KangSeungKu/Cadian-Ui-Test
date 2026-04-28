import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Header, SideNav, SideMenuItem, SideMenuSubItem } from '@cadian/ui';

export function SsoShell() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isActive = (sub: string) => pathname.startsWith(sub);

  return (
    <div className="app-shell">
      <Header
        serviceName="SSO 관리자"
        logoHref="/"
        user={{ name: 'CADian Operator', email: 'ops@cadian.com', role: 'owner' }}
        onLogout={() => alert('로그아웃 (mock)')}
      />
      <div className="app-shell__body">
        <SideNav title="시스템 관리" ariaLabel="SSO admin navigation">
          <SideNav.Section>
            <SideMenuItem label="조직 관리" active={isActive('/sso/orgs')} onClick={() => navigate('/sso/orgs')} />
            <SideMenuItem
              label="라이선스 관리"
              active={isActive('/sso/licenses') || isActive('/sso/trials')}
              defaultExpanded
            >
              <SideMenuSubItem
                label="라이선스 조회"
                active={isActive('/sso/licenses')}
                onClick={() => navigate('/sso/licenses')}
              />
              <SideMenuSubItem
                label="트라이얼 관리"
                active={isActive('/sso/trials')}
                onClick={() => navigate('/sso/trials')}
              />
            </SideMenuItem>
          </SideNav.Section>
        </SideNav>
        <main className="app-shell__main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
