import { Link } from 'react-router-dom';
import { Header, Button, Badge } from '@cadian/ui';

export function LandingPage() {
  return (
    <div className="app-shell">
      <Header
        serviceName="통합 라이선스 데모"
        logoHref="/"
        user={{ name: '강성구', email: 'kangsg26@cadian.com', role: 'admin' }}
        onLogout={() => alert('로그아웃 (mock)')}
      />
      <div className="app-shell__body" style={{ display: 'block' }}>
        <h1 className="page-title" style={{ fontSize: 'var(--cd-text-32)' }}>
          CADian 통합 라이선스 시스템
        </h1>
        <p className="page-subtitle" style={{ marginBottom: 'var(--cd-space-24)' }}>
          기획서·화면설계서를 기반으로 한 mock 데이터 데모. 좌측 영역으로 이동해 각 페르소나의 화면을 살펴보세요.
        </p>

        <div className="cards-grid">
          <Link to="/mypage/licenses" style={{ textDecoration: 'none' }}>
            <div className="action-card">
              <div className="row" style={{ gap: 'var(--cd-space-08)' }}>
                <Badge variant="member">개인</Badge>
              </div>
              <div className="action-card__title">MyPage — 라이선스 / 조직 / 주문</div>
              <div className="action-card__desc">
                MYP-001 ~ 004, MYP-101 ~ 104, MYP-ORDER. 활성 라이선스 조회, 오프라인 .lic 발급, 조직 이관, 조직 생성 마법사.
              </div>
              <Button variant="ghost" size="sm">
                MyPage 열기 →
              </Button>
            </div>
          </Link>

          <Link to="/console/org-cadian/dashboard" style={{ textDecoration: 'none' }}>
            <div className="action-card">
              <div className="row" style={{ gap: 'var(--cd-space-08)' }}>
                <Badge variant="admin">조직 관리자</Badge>
              </div>
              <div className="action-card__title">조직 콘솔 — 라이선스 / 멤버 / 시리얼</div>
              <div className="action-card__desc">
                ORG-101 대시보드, ORG-701/705 라이선스 관리, ORG-201 멤버, ORG-301 시리얼, ORG-501 활동 로그, ORG-601 설정.
              </div>
              <Button variant="ghost" size="sm">
                조직 콘솔 열기 →
              </Button>
            </div>
          </Link>

          <Link to="/store/checkout" style={{ textDecoration: 'none' }}>
            <div className="action-card">
              <div className="row" style={{ gap: 'var(--cd-space-08)' }}>
                <Badge variant="active">구매</Badge>
              </div>
              <div className="action-card__title">Cadian.COM — 결제 흐름</div>
              <div className="action-card__desc">STR-102 결제, STR-104 결제 완료. 개인 vs 조직 구매 분기.</div>
              <Button variant="ghost" size="sm">
                결제 흐름 열기 →
              </Button>
            </div>
          </Link>

          <Link to="/desktop" style={{ textDecoration: 'none' }}>
            <div className="action-card">
              <div className="row" style={{ gap: 'var(--cd-space-08)' }}>
                <Badge variant="pending">데스크톱</Badge>
              </div>
              <div className="action-card__title">CADian Desktop — 인증 화면</div>
              <div className="action-card__desc">
                DKT-001 인증 선택, DKT-004 .req 생성/.lic 설치, DKT-002 경고 배너 모음.
              </div>
              <Button variant="ghost" size="sm">
                Desktop 열기 →
              </Button>
            </div>
          </Link>

          <Link to="/sso/orgs" style={{ textDecoration: 'none' }}>
            <div className="action-card">
              <div className="row" style={{ gap: 'var(--cd-space-08)' }}>
                <Badge variant="owner">CADian 운영자</Badge>
              </div>
              <div className="action-card__title">SSO 관리자 — 시스템 전체 조회</div>
              <div className="action-card__desc">
                SSO-001 조직 목록, SSO-002 조직 상세, SSO-005/006 라이선스 조회/상세, SSO-007 트라이얼.
              </div>
              <Button variant="ghost" size="sm">
                SSO 관리자 열기 →
              </Button>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
