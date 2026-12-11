# 📖 매일국어 — 우리말 낱말 · 하루 1지문 독해 앱

형원(8세)·윤진(빠작 5단계)이를 위한 **국어 공책**. `pokemon-quest` 폴더와 주소를 완전히 분리해
안드로이드 크롬에서 **크롬 마크 없는 독립 앱(WebAPK)** 으로 설치되도록 만든 저장소입니다.

- 라이브: https://seyeonac4-cell.github.io/daily-korean/
- 매니페스트 `id`·`start_url`·`scope`: 모두 `/daily-korean/`
- 서비스 워커: `sw.js` (범위 `/daily-korean/`, 껍데기만 캐시·네트워크 우선)

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 앱 본체(국어 공책 UI, 하루 1지문 5단계) |
| `daily-korean-data.js` | 지문·낱말·문제 데이터(형원 8일 · 윤진 12일) |
| `daily-korean-art.js` | 낱말 그림(직접 그리는 SVG) |
| `study-key.js` | 「오늘의 놀이 열쇠」·놀이 시간 타이머(가족 공용) |
| `manifest.json` | PWA 매니페스트(`/daily-korean/` 기준) |
| `sw.js` | 오프라인 껍데기 캐시 + 설치 인식용 서비스 워커 |
| `pwa-install.js` | 화면 구석 「앱으로 설치」 알약 버튼 |
| `assets/daily-korean/` | 앱 아이콘 180·192·512·512(maskable) |

## 설치

1. 안드로이드 **크롬**에서 https://seyeonac4-cell.github.io/daily-korean/ 열기
2. 오른쪽 위 `⋮` → **홈 화면에 추가** → **설치**
   (화면 구석의 「앱으로 설치」 버튼을 눌러도 됩니다)

한 번 열어 두면 인터넷이 없어도 지문·문제가 열립니다(서비스 워커 캐시).
