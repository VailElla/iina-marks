<p align="center">
  <a href="./README.md">English</a> &nbsp;·&nbsp; <a href="./README.zh-CN.md">简体中文</a> &nbsp;·&nbsp; <a href="./README.zh-TW.md">繁體中文</a> &nbsp;·&nbsp; <a href="./README.ja.md">日本語</a> &nbsp;·&nbsp; <strong>한국어</strong><br>
  <a href="./README.es.md">Español</a> &nbsp;·&nbsp; <a href="./README.fr.md">Français</a> &nbsp;·&nbsp; <a href="./README.de.md">Deutsch</a> &nbsp;·&nbsp; <a href="./README.ru.md">Русский</a> &nbsp;·&nbsp; <a href="./README.pt-BR.md">Português</a>
</p>

# IINA Marks

**B**로 한 순간을 표시하거나, [IINA](https://iina.io/)에서 로컬 비디오를 시청하면서 범위를 저장하려면 **I**와 **O**를 누르세요. 나중에 메모를 추가하고, 해당 비디오의 JSON 또는 CSV만 편집자나 스크립트에게 전달하세요.

[플러그인 다운로드](https://github.com/VailElla/iina-marks/releases/latest/download/iina-marks.iinaplgz)

## 설치

IINA 설정 → 플러그인에서 GitHub 설치를 선택하고 `VailElla/iina-marks`를 사용해 설치하세요. 또는 IINA로 다운로드한 `.iinaplgz` 파일을 열어보세요. **IINA Marks**를 활성화하고 비디오를 다시 열어보세요. Apple 칩 기반의 IINA 1.5.2에서 테스트했습니다. 추가 도구는 필요하지 않습니다.

| 키 | 액션 |
| --- | --- |
| B | 즉시 지점 저장 |
| I | 범위 시작 |
| O | 나중 위치에서 범위 종료 |
| J / K | 이전 또는 다음 마크로 이동(끝에 도달하면 반대쪽부터 계속) |
| Control + M | 마크 사이드바 열기 |

Shift 없이 문자 키를 누르세요. 모든 작업은 플러그인 메뉴에서 사용할 수 있습니다. 다른 플러그인과의 충돌을 피하려면 플러그인 설정에서 mpv 키 이름을 변경하거나 `none`을 입력한 뒤 IINA를 다시 시작하세요.

## 리뷰 및 내보내기

사이드바에서 시간을 클릭하면 해당 시간으로 이동합니다. **Note**를 누르면 해당 행의 메모를 수정할 수 있습니다. 확인 후 **×**를 사용하여 표시를 제거하세요. 점은 범위 내에 추가할 수 있습니다. 내보내기 전에 열려 있는 범위를 완료하거나 취소하세요.

사이드바 하단의 **JSON** 또는 **CSV**를 클릭하세요. `Interview.mp4`의 경우 플러그인은 소스 옆에 `Interview.json` 또는 `Interview.csv`를 생성합니다. 기존 파일명은 숫자 접미사를 받습니다. 디렉터리는 쓰기 가능해야 합니다. 각 내보내기는 파일명을 포함하며, 해당 비디오의 표시만 연대순으로 포함합니다. 메모 텍스트를 정확히 보존하려면 JSON을 사용하세요. CSV는 스프레드시트 사용자를 위해 수식처럼 보이는 텍스트 앞에 작은따옴표를 추가합니다.

```json
{
  "version": 1,
  "video": "Interview.mp4",
  "unit": "seconds",
  "marks": [
    {"id":"a","type":"point","start":18.25,"end":null,"note":"Check spelling"},
    {"id":"b","type":"range","start":42.3,"end":69.8,"note":"Opening answer"}
  ]
}
```

## 저장 및 개인정보 보호

마크와 미완성 범위는 플러그인의 로컬 데이터 디렉터리에 절대 파일 경로로 키를 매기며 자동으로 저장됩니다. 비디오를 이동하거나 이름을 변경하면 연관성이 깨집니다. 먼저 내보내세요. 같은 경로에서 비디오를 대체하면 해당 비디오의 마크가 재사용됩니다. 내보내기에서는 상위 경로를 생략합니다. 이 파일들은 핸드오프 파일이며 이 버전에서는 가져올 수 없습니다.

이 플러그인은 로컬 저장 및 내보내기에 IINA의 화면 표시 및 파일 접근 기능을 사용합니다. 네트워크 요청을 하지 않으며 외부 명령을 실행하지 않고 비디오에 절대 쓰지 않습니다. 메모와 파일 이름에는 개인 정보가 포함될 수 있습니다. 공유하기 전에 이를 검토하십시오.

## 개발

Node.js 22 이상에서 `node --test test.js`를 실행하세요. macOS에서 `./package.sh`를 실행하여 릴리스 아카이브를 빌드하세요. 플러그인 자체는 단순한 JavaScript와 HTML을 사용합니다. 재생 확인을 위해 일회용 비디오를 사용하고, 두 지점과 전체 화면에서의 범위를 표시한 뒤, 메모를 추가하고 다시 열고, 시점을 이동한 뒤 두 출력을 비교하세요.

J/K 내비게이션 규약은 [Bookmarks Pro](https://github.com/aminozuur/iina-bookmarks-pro)에서 영감을 받았습니다. 이 플러그인은 OpenAI Codex와 함께 독립적으로 개발되었습니다. [MIT 라이선스](LICENSE)에 따라 라이선스되어 있습니다.
