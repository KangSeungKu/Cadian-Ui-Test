import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button, Input, Notification } from '@cadian/ui';
import { myLicenses } from '../../mock/data';

type UploadState = 'idle' | 'success' | 'format-error' | 'expiry-error';

export function Myp003OfflineIssue() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInput = useRef<HTMLInputElement>(null);
  const license = useMemo(() => myLicenses.find((l) => l.id === id) ?? myLicenses[0], [id]);
  const [upload, setUpload] = useState<UploadState>('idle');
  const [fileName, setFileName] = useState<string>('');
  const [days, setDays] = useState<number>(30);

  const handleFile = (file: File) => {
    if (!file.name.endsWith('.req')) {
      setUpload('format-error');
      setFileName(file.name);
      return;
    }
    setUpload('success');
    setFileName(file.name);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  };

  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const onDays = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    setDays(v);
    if (v > 30) setUpload('expiry-error');
    else if (upload === 'expiry-error') setUpload(fileName ? 'success' : 'idle');
  };

  const issueDisabled = upload !== 'success' || days <= 0 || days > 30;

  return (
    <>
      <div className="breadcrumb">
        <Link to={`/mypage/licenses/${license.id}`}>← {license.product}</Link>
      </div>

      <div className="page-header">
        <div>
          <h1 className="page-title">오프라인 라이선스 발급</h1>
          <p className="page-subtitle">.req 업로드 → 만료기간 설정 → .lic 다운로드</p>
        </div>
      </div>

      <div className="page-card">
        <h2 className="section-title">.req 파일 업로드</h2>
        <div
          className={
            'upload-zone ' +
            (upload === 'success'
              ? 'upload-zone--success'
              : upload === 'format-error'
                ? 'upload-zone--error'
                : '')
          }
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
        >
          {upload === 'success' ? (
            <div>
              ✓ {fileName} 업로드 완료
              <div style={{ marginTop: 'var(--cd-space-08)' }}>
                <Button variant="ghost" size="sm" onClick={() => fileInput.current?.click()}>
                  다른 파일 선택
                </Button>
              </div>
            </div>
          ) : upload === 'format-error' ? (
            <div>
              ✕ 업로드 실패. .req 형식을 확인해 주세요.
              <div style={{ marginTop: 'var(--cd-space-08)' }}>
                <Button variant="ghost" size="sm" onClick={() => fileInput.current?.click()}>
                  다시 선택
                </Button>
              </div>
            </div>
          ) : (
            <div>
              <p style={{ margin: 0, marginBottom: 'var(--cd-space-12)' }}>
                파일을 여기에 드래그하거나
              </p>
              <Button variant="secondary" onClick={() => fileInput.current?.click()}>
                파일 선택
              </Button>
            </div>
          )}
          <input
            ref={fileInput}
            type="file"
            accept=".req"
            style={{ display: 'none' }}
            onChange={onPick}
          />
        </div>

        <div style={{ marginTop: 'var(--cd-space-16)' }}>
          <ol className="muted" style={{ marginTop: 0, paddingLeft: 'var(--cd-space-16)' }}>
            <li>CADian Desktop 앱에서 .req 생성</li>
            <li>이 폼에 업로드</li>
            <li>만료 기간 설정 후 .lic 발급</li>
            <li>데스크톱 앱에 .lic 설치</li>
          </ol>
        </div>
      </div>

      <div className="page-card">
        <h2 className="section-title">만료 기간</h2>
        <Input
          type="number"
          label="유효일수 (일)"
          helperText="최대 30일까지 선택 가능합니다."
          value={days}
          onChange={onDays}
          fullWidth
          error={upload === 'expiry-error' ? '입력한 기간이 최대 설정 가능 기간을 초과하였습니다.' : undefined}
          min={1}
          max={30}
        />

        <div style={{ marginTop: 'var(--cd-space-16)' }}>
          <Notification variant="info" layout="multi" heading="오프라인 전환 시 사용기기 변경이 불가해요">
            .lic 파일을 CADian 데스크톱 앱에 적용하면 오프라인 사용 가능합니다. 기기 fingerprint 기반 바인딩으로 다른
            기기에서는 사용이 제한됩니다.
          </Notification>
        </div>
      </div>

      <div className="row row--end">
        <Button variant="secondary" onClick={() => navigate(-1)}>
          취소
        </Button>
        <Button variant="primary" disabled={issueDisabled} onClick={() => alert('.lic 다운로드 시작 (mock)')}>
          .lic 발급
        </Button>
      </div>
    </>
  );
}
