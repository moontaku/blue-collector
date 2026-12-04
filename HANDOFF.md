# BLUE COLLECTOR 인수인계

2026-12-05 기준. Windows 원본은 사용자 홈의 `Documents/Blue Collector`에 있다. 게임 화면 표기는 `v1.3.0`이며, 현재 작업물은 별도 릴리스 번호가 없는 Phase 2 모바일 탐색 프로토타입이다.

## 작업 상태

- 마지막 완료 산출물은 STEP 01 PC 분석·요구사항 초안과 모바일 기준 ZIP이다. 요구사항 승인 여부는 기록에서 확인되지 않았다.
- 현재 STEP 01→02 인수인계 준비 중이다. 초기 ZIP 대비 현행 `mobile.css`와 `mobile.js`가 다르며 HTML·기존 CSS·게임 JS·BGM·서버는 바이트가 같다. 현행 코드에는 가상 조이스틱, RISK 버튼과 `?mobile-qa=1` 진단 패널이 있다.
- 다음 STEP 02는 Mac에서 Safari/Chrome 조건별 레이아웃 기준선을 수집한다. 같은 기기의 실기 비교 후 수정 범위에 대한 사용자 결정을 받는다. STEP 03은 조작 재현과 방식 비교다.
- 조작 방안은 고정 조이스틱과 터치 드래그 비교를 검토 중이다. 동일한 게임 규칙과 RISK 버튼을 공유해야 입력 방식만 비교할 수 있다. PC와 모바일의 저장은 다른 origin으로 테스트해 기존 기록에 영향을 주지 않도록 한다. 장기 저장 정책과 수집 범위는 미결이다.
- Windows Node 구문 검사와 HTTP 자산 확인을 완료했다. 브라우저 플레이 재검증, Mac 구동, 실기 터치, BGM 재생, CSV와 PC 회귀는 대기 중이다. 열린 QA는 `QA_LOG.md`의 MOBILE-QA-001~004다.

## Git 상태

- 로컬 프로젝트 루트, 모바일, PC 사본과 릴리스 폴더에 Git 작업 트리가 없다. 브랜치·HEAD·staging·working tree diff가 없으며 로컬 파일 전부는 Git 작업 트리 밖의 자료다.
- 공개 원격은 `https://github.com/moontaku/blue-collector.git`이다. GitHub에서 확인한 `main` HEAD는 `7acb4434a86b46935397dce3b658cdbf72cc9b99`(2026-12-02, PR #10 외부 플레이테스트 수치 정정)이다.
- PC 보존 기준은 `v1.3.0` 태그(`fe576deab518b1fbb68767a16876c0145ada11de`)와 기존 `release-v1.3.0` 브랜치다. `phase2/mobile-web`은 요구사항 문서의 후보명을 채택한 예정 브랜치이며 검사 시점에 원격에 없었다.
- Windows Git CLI로 GitHub HTTPS 접속이 실패했다. 원격 메타데이터·main 커밋·브랜치는 GitHub 커넥터로 확인했다. 체크아웃, stage, 커밋, push는 아직 수행하지 않았다. [GitHub 저장소](https://github.com/moontaku/blue-collector)

## 프로젝트 구조와 보존 위치

```text
Blue Collector/
├─ AGENTS.md, HANDOFF.md, ROADMAP.md, DEVLOG.md, QA_LOG.md, README.md
├─ MOBILE_REQUIREMENTS.md, .gitignore, .gitattributes
├─ BLUE_COLLECTOR_Mobile_Prototype/
│  ├─ index.html, game.js, style.css, mobile.js, mobile.css
│  ├─ serve.cjs, blue-collector-bgm-original.wav
│  └─ Safari_Screenshot.png, Chrome_Screenshot.png
├─ BLUE_COLLECTOR_Mobile_Prototype_STEP01_Baseline.zip
├─ BLUE_COLLECTOR_v1.3.0-Release/        # 제출용 HTML·JS, README, 릴리스 노트
├─ BLUE_COLLECTOR_v1.3.0/                # PC 실행 자산, fonts/README, 로그·diff·QA JSON
├─ BLUE_COLLECTOR_v1.3.0-test.1/, BLUE_COLLECTOR_v1.3.0-test.2_TEST/
├─ BLUE_COLLECTOR_v1.3.0-test_NEAR_MISS/
├─ BLUE_COLLECTOR_v1.2.0/
├─ BLUE_COLLECTOR_v1.2.1-test_{CONTROL_HUD_OCCLUSION_FIX_FULL,NEAR_MISS_FIX_FULL,READY_RUNNABLE}/
├─ BLUE_COLLECTOR_v1.2.2-test_FULL/, BLUE_COLLECTOR_v1.2.2-test_TIP_LABEL_FIX_FULL/
├─ BLUE_COLLECTOR_v1.2.3-test_KEYCODE_FIX_FULL/, BLUE_COLLECTOR_v1.2.4-test/
├─ 테스트 CSV/                         # 원본과 업로드용 사본
├─ 포트폴리오용 영상/                   # Premiere 프로젝트와 영상
└─ Adobe Premiere Pro {Audio Previews,Auto-Save}/
```

- 공식 PC 실행본은 `v1.3.0` 태그를 사용한다. 로컬 `-Release`는 제출 기록이며 참조 CSS와 BGM이 자체 폴더에 없다. `BLUE_COLLECTOR_v1.3.0/`는 자산을 포함한 별도 로컬 스냅샷이다. 기존 PC 개발 일지는 그 폴더의 `DEVLOG_2026-11-16_PIXEL_REDESIGN.md`에 있다.
- 공개 체크포인트는 이 문서 세트와 `MOBILE_REQUIREMENTS.md`, .gitignore, .gitattributes, 모바일 서버 및 필수 실행 파일 7개를 명시적으로 추가한다. README는 원격 PC 본문에 모바일 절을 덧붙인 버전이다. 원격 기준의 README·docs·playtests는 이어받는다.
- 원본 스크린샷에는 내부 LAN 주소가 보여 두 파일 모두 개별 백업 대상으로 둔다. 개선 전후 자료를 공유할 경우 주소창과 식별 정보를 제거한 사본을 만든다.
- `Documents/BLUE_COLLECTOR_Private_Backup_2026-12-05.zip`은 원본 PC 폴더, 초기 ZIP, 현행 프로토타입과 캡처, 요구사항, PC 일지·이전 빌드, 원본 CSV 및 영상·Premiere 프로젝트/자동저장을 담는다. 재생성 가능한 Premiere 오디오 미리보기 캐시는 로컬에 남겼다. 이 백업은 Windows 디스크에 있으므로 승인된 비공개 매체를 통해 Mac으로 옮긴다.
- 이 백업에는 아래 PowerShell의 `$docs` 목록에 해당하는 문서 9개도 포함된다. GitHub 연결이 없을 때 ZIP 하나로 현재 파일을 복원할 수 있다.

## 실행 및 환경

Windows·macOS 서버 명령, 주소 및 QA 절차는 [README.md](README.md)의 모바일 절을 따른다. Windows PowerShell에서 `curl.exe`, macOS에서 `curl`을 사용한다. 콘텐츠 경로는 대소문자를 그대로 사용한다. ZIP 해제 후에는 원본 파일명 및 WAV가 있는지 확인한다. 네트워크 주소와 브라우저 저장은 기기·브라우저·포트마다 달라질 수 있다.

## Windows 종료 전 첫 체크포인트

GitHub 접근이 되는 Windows PowerShell에서 실행한다. `git clone`과 `git switch`가 성공한 뒤 복사한다. 같은 이름의 원격 브랜치가 새로 생겼거나 `origin/main`이 아래 확인값과 달라졌으면 먼저 현재 이력을 확인하고 문서와 복사 범위를 재검토한다. 기존 폴더는 원본 아카이브로 유지한다.

```powershell
$source = Join-Path $env:USERPROFILE 'Documents\Blue Collector'
$checkout = Join-Path $env:USERPROFILE 'Documents\blue-collector-git'
git clone https://github.com/moontaku/blue-collector.git $checkout
Set-Location -LiteralPath $checkout
git rev-parse origin/main
git ls-remote --heads origin refs/heads/phase2/mobile-web
# 원격 확인값 7acb4434a86b46935397dce3b658cdbf72cc9b99, 모바일 브랜치 결과 없음
git switch -c phase2/mobile-web origin/main

$docs = @('AGENTS.md','HANDOFF.md','ROADMAP.md','DEVLOG.md','QA_LOG.md','MOBILE_REQUIREMENTS.md','README.md','.gitignore','.gitattributes')
$mobile = 'BLUE_COLLECTOR_Mobile_Prototype'
$runtime = @('index.html','game.js','style.css','mobile.js','mobile.css','serve.cjs','blue-collector-bgm-original.wav')
New-Item -ItemType Directory -Path $mobile
foreach ($file in $docs) { Copy-Item -LiteralPath (Join-Path $source $file) -Destination . }
foreach ($file in $runtime) { Copy-Item -LiteralPath (Join-Path $source "$mobile/$file") -Destination $mobile }
git status --short --branch
git add -- $docs ($runtime | ForEach-Object { "$mobile/$_" })
git diff --cached --check
git diff --cached --stat
git diff --cached --name-status
# 사용자 승인 후
git commit -m "docs: prepare mobile prototype cross-platform handoff"
git push -u origin phase2/mobile-web
git rev-parse HEAD
git ls-remote --heads origin refs/heads/phase2/mobile-web
```

로컬 HEAD와 원격 해시가 일치하면 Mac에서 clone할 수 있다. Windows GitHub 연결이 계속 실패하면 백업 ZIP을 비공개로 Mac에 옮기고, Mac에서 `git clone` 후 `git switch -c phase2/mobile-web origin/main`으로 같은 기준을 준비한다. 압축에서 추출한 실행 파일 7개와 ZIP에서 추출한 문서 9개만 동일 경로에 복사하고 diff 확인 및 승인 절차를 따른다.

## Mac에서 재개

Windows 체크포인트 push 검증 후 실행한다.

```bash
git clone --branch phase2/mobile-web https://github.com/moontaku/blue-collector.git blue-collector-git
cd blue-collector-git
git status --short --branch
git log -1 --oneline
node --version
node BLUE_COLLECTOR_Mobile_Prototype/serve.cjs
```

## Mac 작업 마무리

```bash
git switch phase2/mobile-web
git status --short --branch
git diff --check
git diff
# 변경 파일을 개별 경로로 git add -- 한 뒤 확인
git diff --cached --check
git diff --cached --name-status
# 사용자 승인 및 stage 확인 후
git commit -m "chore: checkpoint mobile QA work on macOS"
git push origin phase2/mobile-web
git rev-parse HEAD
git ls-remote --heads origin refs/heads/phase2/mobile-web
```

승인 대기 중이거나 push에 실패하면 작업 트리와 비공개 QA 자료를 별도로 보존한다. 원격 해시가 일치하는지 확인한다.

## Windows 복귀

```powershell
Set-Location -LiteralPath (Join-Path $env:USERPROFILE 'Documents\blue-collector-git')
git status --short --branch
git switch phase2/mobile-web
git pull --ff-only origin phase2/mobile-web
git log -1 --oneline
node BLUE_COLLECTOR_Mobile_Prototype/serve.cjs
```

Windows에 체크아웃이 아직 없으면 먼저 `git clone --branch phase2/mobile-web https://github.com/moontaku/blue-collector.git "$env:USERPROFILE\Documents\blue-collector-git"`을 실행한다. 로컬 변경이 있거나 fast-forward가 실패하면 작업을 보존하고 원인을 확인한다.

## 새 Codex 세션에 입력할 프롬프트

> BLUE COLLECTOR Phase 2 모바일 개발을 이어가자. AGENTS.md, HANDOFF.md, ROADMAP.md, MOBILE_REQUIREMENTS.md, QA_LOG.md, DEVLOG.md와 README 모바일 절을 읽고 현재 브랜치·마지막 커밋·작업 트리를 대조해 줘. STEP 02에서 기존 프로토타입을 실행하고 Safari/Chrome의 레이아웃 기준선을 수집해 MOBILE-QA-001/002/004를 재현해 줘. 직접 확인한 결과와 가설을 구분하고 확인하지 못한 실기 조건을 표시해 줘. PC v1.3.0과 제출본은 보존하고 게임 규칙·밸런스·디자인·조작 변경, 커밋과 push는 내 승인 후 진행해 줘.
