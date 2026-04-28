import { Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Header, SideNav, SideMenuItem } from '@cadian/ui';
import { myOrgs } from '../mock/data';

export function OrgConsoleShell() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { orgId } = useParams();
  const org = myOrgs.find((o) => o.id === orgId) ?? myOrgs[0];

  const go = (sub: string) => navigate(`/console/${org.id}/${sub}`);
  const isActive = (sub: string) => pathname.startsWith(`/console/${org.id}/${sub}`);

  return (
    <div className="app-shell">
      <Header
        serviceName="조직 콘솔"
        tag={org.name}
        logoHref="/"
        user={{ name: '강성구', email: 'kangsg26@cadian.com', role: 'admin' }}
        onLogout={() => alert('로그아웃 (mock)')}
      />
      <div className="app-shell__body">
        <SideNav title={org.name} ariaLabel="Organization console navigation">
          <SideNav.Section>
            <SideMenuItem label="대시보드" active={isActive('dashboard')} onClick={() => go('dashboard')} />
            <SideMenuItem label="라이선스" active={isActive('licenses')} onClick={() => go('licenses')} />
            <SideMenuItem label="시리얼" active={isActive('serials')} onClick={() => go('serials')} />
            <SideMenuItem label="멤버" active={isActive('members')} onClick={() => go('members')} />
            <SideMenuItem label="그룹" active={isActive('groups')} onClick={() => go('groups')} />
          </SideNav.Section>
          <SideNav.Divider />
          <SideNav.Section>
            <SideMenuItem label="활동 로그" active={isActive('activity')} onClick={() => go('activity')} />
            <SideMenuItem label="조직 설정" active={isActive('settings')} onClick={() => go('settings')} />
          </SideNav.Section>
        </SideNav>
        <main className="app-shell__main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
