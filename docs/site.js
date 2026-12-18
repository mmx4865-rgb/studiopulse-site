// Public static page; no login, tracker, or credential collection.
// GitHub Pages under <owner>.github.io can link to the matching private build repository.
// Override buildRepo in the config below if a different name/owner is used.
const buildRepo = "";
const hostMatch = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
const repo = buildRepo || (hostMatch ? "https://github.com/" + hostMatch[1] + "/studiopulse-build" : "");
if (/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(repo)) {
  const link = document.querySelector("#release");
  link.href = repo.replace(/\/$/,"") + "/releases";
  link.textContent = "테스트 릴리스 확인 ↗";
  document.querySelector("#release-note").textContent = "초대된 GitHub 계정만 비공개 릴리스에 접근할 수 있습니다. 릴리스가 준비되지 않았다면 블로그 공지를 확인하세요.";
}
