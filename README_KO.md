# StudioPulse — Google OAuth 인증 준비 홈페이지 업데이트

이 패키지의 목적은 기존 GitHub Pages를 유지하면서 한국어/영어 개인정보처리방침, 서비스 이용약관, YouTube 데이터 사용·삭제 안내 및 문의처를 추가하는 것입니다.
기존 사이트의 주소와 디자인, 다운로드 기능은 유지했습니다. 인증 심사 통과나 법적 적합성을 보증하지 않습니다.

## 적용 방법
1. `docs` 폴더의 파일들을 기존 홈페이지 저장소(mmx4865-rgb/studiopulse-site)의 `docs` 폴더에 올립니다.
2. 기존 `index.html`, `style.css`, `site.js`는 이 패키지와 비교 후 덮어씁니다.
3. `privacy.html`, `terms.html`, `data.html`, `legal.css`를 추가합니다.
4. GitHub Pages main /docs 설정을 유지하고 커밋 후 정상 배포를 확인합니다.
5. 구글 인증 신청 전에 티스토리 문의창구가 외부에서 열리고 비공개 문의를 받을 수 있는지 확인하고 정책 내용을 운영자가 확인합니다.
6. Google OAuth 승인 심사는 앱의 실제 기능과 정책이 일치해야 하므로 아래 남은 조치가 완료되기 전 신청하지 않습니다.

## 공개 예정 주소
- https://mmx4865-rgb.github.io/studiopulse-site/privacy.html
- https://mmx4865-rgb.github.io/studiopulse-site/terms.html
- https://mmx4865-rgb.github.io/studiopulse-site/data.html

## RC3 소스 확인 및 정식 승인 전 보완점
- `frontend/oauth/YoutubeAuth.cpp`: YouTube OAuth scope youtube; 로컬 프로필 YouTube 섹션에 RefreshToken, Token, ExpireTime, ScopeVer, ChannelName 저장.
- `frontend/utility/YoutubeApiWrappers.cpp`: Google OAuth token 갱신, YouTube 채널 정보 조회, 방송 생성·목록·설정, 스트림 생성/바인딩/시작·종료, 분류·썸네일 변경.
- `frontend/docks/YouTubeAppDock.cpp`, `YouTubeChatDock.cpp`: YouTube 웹 독, CEF 쿠키와 세션.
- `frontend/settings/OBSBasicSettings_Stream.cpp`: 계정 객체 해제, 쿠키 삭제 요청, 방송 키 UI 초기화. `frontend/oauth/Auth.cpp`에서 Auth.Type만 제거하며 YouTube 섹션의 토큰과 채널명이 모두 삭제되는지는 보장되지 않음.
- 현재 홈페이지에는 이 제한을 명시했고 Google 권한 철회와 로컬 설정 정리 방법을 안내함.
- Google 및 YouTube 정책에 맞춰 앱 안에서 연결 전 이용약관/개인정보처리방침 확인과 동의, 항상 접근 가능한 링크, 계정 해제 시 API 권한 철회 및 관련 데이터 삭제, 토큰 갱신 실패 시 정리, 저장 데이터의 주기적 갱신 및 삭제 기간을 구현·검증할 필요가 있음.
- 내장 YouTube 독의 세션, 프로필별 토큰 및 캐시, 서비스 설정, 백업, 로그의 실제 동작을 Windows 환경에서 검증하고 정책을 최종 확인해야 함.
- 기존 설치 프로그램 및 소스 코드는 변경하지 않음. 개발자가 실제 지원 절차와 데이터 보관·삭제 정책을 확인하고 이 문서의 약속을 운영에 반영해야 함.
- 앱/홈페이지 표기 이름, Google 인증 플랫폼 이름 및 공개 문의처 및 Google Cloud 지원 연락처를 확인.
- Google Search Console 도메인 소유권 확인(무료 GitHub Pages 주소 허용 여부는 심사 단계에서 확인); 이후 시연 영상 및 Scope Justification 제출.

## 공식 자료
- https://developers.google.com/youtube/terms/developer-policies
- https://developers.google.com/terms/api-services-user-data-policy
- https://support.google.com/cloud/answer/15549049
- https://support.google.com/cloud/answer/15549135

## 문의처
운영자 요청에 따라 기존 StudioPulse 티스토리(https://studiopulse-obs.tistory.com/)를 공개 문의처로 사용합니다. 비밀댓글 또는 별도의 비공개 연락 수단을 운영자가 확인해야 합니다. 공개 댓글에 개인정보, 토큰, 송출 키 등을 작성하지 않도록 안내합니다. 현재 외부 웹 조회에서는 티스토리 열림 여부와 비밀댓글 활성화를 확인하지 못했습니다. Google Cloud의 사용자 지원 이메일 및 개발자 연락 이메일은 별도로 정상 설정해야 합니다.
