import { Routes, Route, Navigate } from 'react-router-dom';
import { MyPageShell } from './layouts/MyPageShell';
import { OrgConsoleShell } from './layouts/OrgConsoleShell';
import { SsoShell } from './layouts/SsoShell';
import { LandingPage } from './pages/LandingPage';

import { Myp001LicenseList } from './pages/mypage/Myp001LicenseList';
import { Myp002LicenseDetail } from './pages/mypage/Myp002LicenseDetail';
import { Myp003OfflineIssue } from './pages/mypage/Myp003OfflineIssue';
import { Myp101OrgList } from './pages/mypage/Myp101OrgList';
import { MypOrgCreate } from './pages/mypage/MypOrgCreate';
import { MypOrder } from './pages/mypage/MypOrder';

import { Str102Payment } from './pages/store/Str102Payment';
import { Str104Complete } from './pages/store/Str104Complete';

import { Org101Dashboard } from './pages/orgconsole/Org101Dashboard';
import { Org701LicenseList } from './pages/orgconsole/Org701LicenseList';
import { Org705LicenseDetail } from './pages/orgconsole/Org705LicenseDetail';
import { Org201Members } from './pages/orgconsole/Org201Members';
import { Org301Serials } from './pages/orgconsole/Org301Serials';
import { Org151Groups } from './pages/orgconsole/Org151Groups';
import { Org501Activity } from './pages/orgconsole/Org501Activity';
import { Org601Settings } from './pages/orgconsole/Org601Settings';

import { Sso001Orgs } from './pages/sso/Sso001Orgs';
import { Sso002OrgDetail } from './pages/sso/Sso002OrgDetail';
import { Sso005LicenseQuery } from './pages/sso/Sso005LicenseQuery';
import { Sso006LicenseDetail } from './pages/sso/Sso006LicenseDetail';
import { Sso007Trials } from './pages/sso/Sso007Trials';

import { DesktopAuth } from './pages/desktop/DesktopAuth';
import { DesktopReqLic } from './pages/desktop/DesktopReqLic';
import { DesktopBanners } from './pages/desktop/DesktopBanners';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route element={<MyPageShell />}>
        <Route path="/mypage" element={<Navigate to="/mypage/licenses" replace />} />
        <Route path="/mypage/licenses" element={<Myp001LicenseList />} />
        <Route path="/mypage/licenses/:id" element={<Myp002LicenseDetail />} />
        <Route path="/mypage/licenses/:id/offline" element={<Myp003OfflineIssue />} />
        <Route path="/mypage/orgs" element={<Myp101OrgList />} />
        <Route path="/mypage/orgs/new" element={<MypOrgCreate />} />
        <Route path="/mypage/orders" element={<MypOrder />} />
      </Route>

      <Route path="/store/checkout" element={<Str102Payment />} />
      <Route path="/store/complete" element={<Str104Complete />} />

      <Route element={<OrgConsoleShell />}>
        <Route path="/console/:orgId" element={<Navigate to="dashboard" replace />} />
        <Route path="/console/:orgId/dashboard" element={<Org101Dashboard />} />
        <Route path="/console/:orgId/licenses" element={<Org701LicenseList />} />
        <Route path="/console/:orgId/licenses/:licId" element={<Org705LicenseDetail />} />
        <Route path="/console/:orgId/members" element={<Org201Members />} />
        <Route path="/console/:orgId/serials" element={<Org301Serials />} />
        <Route path="/console/:orgId/groups" element={<Org151Groups />} />
        <Route path="/console/:orgId/activity" element={<Org501Activity />} />
        <Route path="/console/:orgId/settings" element={<Org601Settings />} />
      </Route>

      <Route element={<SsoShell />}>
        <Route path="/sso" element={<Navigate to="/sso/orgs" replace />} />
        <Route path="/sso/orgs" element={<Sso001Orgs />} />
        <Route path="/sso/orgs/:orgId" element={<Sso002OrgDetail />} />
        <Route path="/sso/licenses" element={<Sso005LicenseQuery />} />
        <Route path="/sso/licenses/:licId" element={<Sso006LicenseDetail />} />
        <Route path="/sso/trials" element={<Sso007Trials />} />
      </Route>

      <Route path="/desktop" element={<DesktopAuth />} />
      <Route path="/desktop/req-lic" element={<DesktopReqLic />} />
      <Route path="/desktop/banners" element={<DesktopBanners />} />
    </Routes>
  );
}
