export type LicenseStatus = 'ACTIVE' | 'SUSPENDED' | 'EXPIRED' | 'CANCELLED';
export type AuthMode = 'online' | 'offline';
export type LicenseType = 'perpetual' | 'subscription' | 'trial' | '365';

export interface MyLicense {
  id: string;
  product: string;
  purpose: 'personal' | 'org';
  orgName?: string;
  type: LicenseType;
  authMode: AuthMode;
  expiresAt: string | null;
  status: LicenseStatus;
  offlineState: 'NONE' | 'ISSUED' | 'EXPIRED';
  offlineIssuedAt?: string;
  offlineExpiresAt?: string;
  machineId?: string;
}

export interface OrgSummary {
  id: string;
  name: string;
  init: string;
  role: 'owner' | 'admin' | 'member';
  memberCount: number;
  licenseCount: number;
  serialCount: number;
  domain: string;
}

export interface OrgLicense {
  id: string;
  product: string;
  type: LicenseType;
  status: LicenseStatus;
  authMode: AuthMode;
  totalSeats: number;
  assignedSeats: number;
  expiresAt: string | null;
}

export interface OrgMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member';
  serialCount: number;
  licenseCount: number;
}

export interface OrgSerial {
  id: string;
  serial: string;
  product: string;
  user: string | null;
  status: 'ASSIGNED' | 'ACTIVE' | 'SUSPENDED' | 'REVOKED' | 'UNUSED' | 'EXTERNAL';
}

export interface ActivityLog {
  id: string;
  at: string;
  type: 'serial' | 'license' | 'member' | 'organization' | 'auth';
  actor: string;
  content: string;
}

export interface SeatRow {
  seatId: string;
  user: string | null;
  email: string | null;
  authMode: AuthMode;
  status: 'ASSIGNED' | 'UNASSIGNED';
  machineId?: string;
  licExpiresAt?: string;
}

export const myLicenses: MyLicense[] = [
  {
    id: 'LIC-20240101-001',
    product: 'CADian 2027 Pro',
    purpose: 'personal',
    type: 'perpetual',
    authMode: 'online',
    expiresAt: null,
    status: 'ACTIVE',
    offlineState: 'NONE',
  },
  {
    id: 'LIC-20240315-014',
    product: 'CADian 2027 Classic',
    purpose: 'personal',
    type: '365',
    authMode: 'offline',
    expiresAt: '2027-03-14',
    status: 'ACTIVE',
    offlineState: 'ISSUED',
    offlineIssuedAt: '2026-04-15',
    offlineExpiresAt: '2026-05-15',
    machineId: 'a1b2c3d4',
  },
  {
    id: 'LIC-20251001-203',
    product: 'CADian 2027 Pro',
    purpose: 'org',
    orgName: 'Cadian Korea',
    type: 'subscription',
    authMode: 'online',
    expiresAt: '2027-09-30',
    status: 'ACTIVE',
    offlineState: 'NONE',
  },
];

export const myOrgs: OrgSummary[] = [
  {
    id: 'org-cadian',
    name: 'Cadian Korea',
    init: 'CK',
    role: 'admin',
    memberCount: 15,
    licenseCount: 8,
    serialCount: 50,
    domain: 'cadian-kr',
  },
  {
    id: 'org-blue',
    name: 'Blueprint Studio',
    init: 'BS',
    role: 'owner',
    memberCount: 4,
    licenseCount: 2,
    serialCount: 6,
    domain: 'blueprint',
  },
];

export const orgLicenses: OrgLicense[] = [
  {
    id: 'LIC-20251001-201',
    product: 'CADian 2027 Pro',
    type: 'subscription',
    status: 'ACTIVE',
    authMode: 'online',
    totalSeats: 10,
    assignedSeats: 7,
    expiresAt: '2027-09-30',
  },
  {
    id: 'LIC-20251001-202',
    product: 'CADian 2027 Pro',
    type: 'subscription',
    status: 'SUSPENDED',
    authMode: 'online',
    totalSeats: 5,
    assignedSeats: 5,
    expiresAt: '2027-09-30',
  },
  {
    id: 'LIC-20240501-104',
    product: 'CADian 2027 Classic',
    type: 'perpetual',
    status: 'ACTIVE',
    authMode: 'offline',
    totalSeats: 3,
    assignedSeats: 2,
    expiresAt: null,
  },
  {
    id: 'LIC-20230615-072',
    product: 'CADian 2026 Pro',
    type: '365',
    status: 'EXPIRED',
    authMode: 'online',
    totalSeats: 5,
    assignedSeats: 0,
    expiresAt: '2024-06-14',
  },
  {
    id: 'LIC-20220101-001',
    product: 'CADian 2025 Classic',
    type: '365',
    status: 'CANCELLED',
    authMode: 'online',
    totalSeats: 2,
    assignedSeats: 0,
    expiresAt: '2023-01-01',
  },
];

export const orgMembers: OrgMember[] = [
  { id: 'u-1', name: '강성구', email: 'kangsg26@cadian.com', role: 'owner', serialCount: 1, licenseCount: 1 },
  { id: 'u-2', name: '박지민', email: 'jamie@cadian.com', role: 'admin', serialCount: 2, licenseCount: 2 },
  { id: 'u-3', name: '이수진', email: 'sujin@cadian.com', role: 'admin', serialCount: 0, licenseCount: 1 },
  { id: 'u-4', name: '최민호', email: 'minho@cadian.com', role: 'admin', serialCount: 1, licenseCount: 1 },
  { id: 'u-5', name: '한지영', email: 'jiyoung@cadian.com', role: 'member', serialCount: 0, licenseCount: 1 },
  { id: 'u-6', name: '오태식', email: 'taesik@cadian.com', role: 'member', serialCount: 0, licenseCount: 0 },
  { id: 'u-7', name: '윤서연', email: 'seoyeon@cadian.com', role: 'member', serialCount: 1, licenseCount: 1 },
  { id: 'u-8', name: '정도윤', email: 'doyoon@cadian.com', role: 'member', serialCount: 0, licenseCount: 1 },
  { id: 'u-9', name: '백하늘', email: 'haneul@cadian.com', role: 'member', serialCount: 0, licenseCount: 0 },
  { id: 'u-10', name: '서지호', email: 'jiho@cadian.com', role: 'member', serialCount: 1, licenseCount: 1 },
  { id: 'u-11', name: '강하린', email: 'harin@cadian.com', role: 'member', serialCount: 0, licenseCount: 0 },
  { id: 'u-12', name: '문지원', email: 'jiwon@cadian.com', role: 'member', serialCount: 0, licenseCount: 1 },
];

export const orgSerials: OrgSerial[] = [
  { id: 's-1', serial: 'CADP-2025-9F2A', product: 'CADian 2025 Pro', user: '박지민 (admin)', status: 'ASSIGNED' },
  { id: 's-2', serial: 'CADP-2025-3K7B', product: 'CADian 2025 Pro', user: '최민호 (admin)', status: 'ACTIVE' },
  { id: 's-3', serial: 'CADC-2024-5L8H', product: 'CADian 2024 Classic', user: null, status: 'UNUSED' },
  { id: 's-4', serial: 'CADP-2026-X4ZT', product: 'CADian 2026 Pro', user: '윤서연 (member)', status: 'ACTIVE' },
  { id: 's-5', serial: 'CADC-2024-2P9M', product: 'CADian 2024 Classic', user: '서지호 (member)', status: 'ACTIVE' },
  { id: 's-6', serial: 'CADP-2025-EXTQ', product: 'CADian 2025 Pro', user: '외부 사용자', status: 'EXTERNAL' },
];

export const activityLogs: ActivityLog[] = [
  { id: 'a-1', at: '2026-04-26 14:32', type: 'license', actor: '박지민', content: 'LIC-20251001-201 시트를 한지영에게 할당' },
  { id: 'a-2', at: '2026-04-26 11:08', type: 'member', actor: '강성구', content: '서지호 초대 수락' },
  { id: 'a-3', at: '2026-04-25 16:45', type: 'license', actor: '시스템', content: 'LIC-20240501-104 .lic 만료' },
  { id: 'a-4', at: '2026-04-24 09:22', type: 'serial', actor: '박지민', content: 'CADP-2025-9F2A 등록' },
  { id: 'a-5', at: '2026-04-23 17:01', type: 'license', actor: '최민호', content: 'LIC-20251001-202 시트 회수 (윤서연)' },
  { id: 'a-6', at: '2026-04-22 10:15', type: 'organization', actor: '강성구', content: '조직 설명 수정' },
  { id: 'a-7', at: '2026-04-21 13:44', type: 'auth', actor: '시스템', content: 'LIC-20240315-014 오프라인 발급' },
  { id: 'a-8', at: '2026-04-20 09:00', type: 'member', actor: '강성구', content: '오태식 멤버 초대' },
  { id: 'a-9', at: '2026-04-19 17:30', type: 'license', actor: '시스템', content: 'LIC-20230615-072 만료' },
  { id: 'a-10', at: '2026-04-18 12:21', type: 'serial', actor: '박지민', content: 'CADC-2024-5L8H 등록' },
  { id: 'a-11', at: '2026-04-17 08:55', type: 'license', actor: '박지민', content: 'LIC-20251001-201 시트 회수 (정도윤)' },
];

export const seats: SeatRow[] = [
  { seatId: 'seat_1', user: '박지민', email: 'jamie@cadian.com', authMode: 'online', status: 'ASSIGNED', machineId: 'a1b2c3d4' },
  { seatId: 'seat_2', user: '최민호', email: 'minho@cadian.com', authMode: 'online', status: 'ASSIGNED', machineId: 'b2c3d4e5' },
  { seatId: 'seat_3', user: '이수진', email: 'sujin@cadian.com', authMode: 'offline', status: 'ASSIGNED', machineId: 'c3d4e5f6', licExpiresAt: '2026-05-15' },
  { seatId: 'seat_4', user: '한지영', email: 'jiyoung@cadian.com', authMode: 'online', status: 'ASSIGNED', machineId: 'd4e5f6a7' },
  { seatId: 'seat_5', user: '윤서연', email: 'seoyeon@cadian.com', authMode: 'online', status: 'ASSIGNED', machineId: 'e5f6a7b8' },
  { seatId: 'seat_6', user: '정도윤', email: 'doyoon@cadian.com', authMode: 'online', status: 'ASSIGNED', machineId: 'f6a7b8c9' },
  { seatId: 'seat_7', user: '서지호', email: 'jiho@cadian.com', authMode: 'online', status: 'ASSIGNED', machineId: 'a7b8c9d0' },
  { seatId: 'seat_8', user: null, email: null, authMode: 'online', status: 'UNASSIGNED' },
  { seatId: 'seat_9', user: null, email: null, authMode: 'online', status: 'UNASSIGNED' },
  { seatId: 'seat_10', user: null, email: null, authMode: 'online', status: 'UNASSIGNED' },
];

export const ssoOrgs = [
  { id: 'org-cadian', name: 'Cadian Korea', domain: 'cadian-kr', owner: '강성구', members: 15, licenses: 8, serials: 50, createdAt: '2024-02-12' },
  { id: 'org-blue', name: 'Blueprint Studio', domain: 'blueprint', owner: '박지민', members: 4, licenses: 2, serials: 6, createdAt: '2024-08-01' },
  { id: 'org-arch', name: 'Archi Lab', domain: 'archi-lab', owner: '이수진', members: 7, licenses: 3, serials: 12, createdAt: '2025-01-30' },
  { id: 'org-mech', name: 'Mech-Q Engineering', domain: 'mech-q', owner: '최민호', members: 22, licenses: 14, serials: 80, createdAt: '2025-03-22' },
];

export const ssoLicenses = [
  { id: 'LIC-20251001-201', product: 'CADian Pro', user: 'kangsg26@cadian.com', org: 'Cadian Korea', type: 'Named User', status: 'ACTIVE' as LicenseStatus, expiresAt: '2027-09-30' },
  { id: 'LIC-20240315-014', product: 'CADian Classic', user: 'jamie@cadian.com', org: '—', type: 'Named User', status: 'ACTIVE' as LicenseStatus, expiresAt: '2027-03-14' },
  { id: 'LIC-20251001-202', product: 'CADian Pro', user: 'sujin@cadian.com', org: 'Cadian Korea', type: 'Named User', status: 'SUSPENDED' as LicenseStatus, expiresAt: '2027-09-30' },
  { id: 'LIC-20230615-072', product: 'CADian Pro', user: 'minho@cadian.com', org: 'Mech-Q Engineering', type: 'Named User', status: 'EXPIRED' as LicenseStatus, expiresAt: '2024-06-14' },
  { id: 'LIC-20220101-001', product: 'CADian Classic', user: 'jiyoung@cadian.com', org: 'Blueprint Studio', type: 'Named User', status: 'CANCELLED' as LicenseStatus, expiresAt: '2023-01-01' },
];

export const ssoTrials = [
  { id: 't-1', user: '박지민', email: 'jamie@cadian.com', product: 'CADian Pro', startAt: '2026-04-10', expiresAt: '2026-05-10', remainingDays: 13, resetCount: 0 },
  { id: 't-2', user: '오태식', email: 'taesik@cadian.com', product: 'CADian Pro', startAt: '2026-03-01', expiresAt: '2026-03-31', remainingDays: -27, resetCount: 1 },
  { id: 't-3', user: '문지원', email: 'jiwon@cadian.com', product: 'CADian Classic', startAt: '2026-04-20', expiresAt: '2026-05-20', remainingDays: 23, resetCount: 0 },
];

export const products = [
  { id: 'p-pro', name: 'CADian 2027 Pro', type: 'perpetual', price: 1980000 },
  { id: 'p-classic', name: 'CADian 2027 Classic', type: 'perpetual', price: 990000 },
  { id: 'p-pro-365', name: 'CADian 2027 Pro 365일', type: '365', price: 480000 },
];

export const labelStatus = (s: LicenseStatus): string => {
  switch (s) {
    case 'ACTIVE': return '활성';
    case 'SUSPENDED': return '정지';
    case 'EXPIRED': return '만료';
    case 'CANCELLED': return '해지';
  }
};

export const labelType = (t: LicenseType): string => {
  switch (t) {
    case 'perpetual': return '영구';
    case 'subscription': return '구독';
    case 'trial': return '체험';
    case '365': return '365일';
  }
};

export const labelAuth = (m: AuthMode): string => (m === 'online' ? '온라인' : '오프라인');
