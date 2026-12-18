# StudioPulse — GitHub Pages
공개 홈페이지 전용. 설치 프로그램, OAuth 인증 정보, 사용자 데이터 또는 컴파일 키트는 이 저장소에 올리지 마세요.
1. 이 폴더에서 `git init -b main`, `git add .`, `git commit -m "StudioPulse homepage"`.
2. `gh auth login` (아직 로그인하지 않았다면).
3. `gh repo create studiopulse-site --public --source=. --remote=origin --push`.
4. GitHub Settings → Pages → Build and deployment → Source: Deploy from a branch → main /docs → Save.
5. 표시되는 사이트 주소 확인. 예: https://USERNAME.github.io/studiopulse-site/.
6. 동일 GitHub 계정/조직의 비공개 studiopulse-build Releases로 연결됩니다. 다르면 docs/site.js의 buildRepo에 정확한 URL을 설정하세요.
공개 홈페이지와 비공개 테스트 빌드를 분리하기 때문에 GitHub Free에서도 공개 홈페이지를 운영할 수 있습니다.
OAuth 로그인, 개인정보 수집, 결제, 실제 방송 기능은 사이트에서 수행하지 않습니다. OAuth 심사용 개인정보처리방침은 실제 앱 데이터 처리 방식과 관리 주체를 확인하여 별도로 작성하세요.
