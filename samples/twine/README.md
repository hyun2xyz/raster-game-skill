# 멈춘 시계

[짧은 원고](manuscript.md)에 이미 쓴 장면을 한 번에 Twine으로 옮긴 뒤, 자연어 요청으로 다음 장면 하나를 더한 예제다. 저장소를 내려받아 각 HTML 파일을 로컬 브라우저에서 열면 오프라인으로 플레이할 수 있다.

| 버전 | 플레이 파일 | 편집 원본 | 장면 |
| --- | --- | --- | --- |
| 원고 반영 | [01-imported.html](01-imported.html) | [01-imported.twee](01-imported.twee) | 원고의 장면 3개 |
| 이어 쓰기 | [02-continued.html](02-continued.html) | [02-continued.twee](02-continued.twee) | 기존 3개와 새 장면 `개찰구` |

## 요청과 플레이 결과

1. **첫 요청** “원고에 있는 장면과 분기를 전부 한 번에 플레이 가능한 Twine으로 옮겨줘.” 대합실에서 `선반을 살핀다`와 `출구로 간다`를 각각 선택해 원고의 두 갈래를 끝까지 플레이했다.
2. **후속 요청** “표를 챙긴 갈래에만 개찰구 장면 하나를 이어줘. 표를 내밀면 노란 등이 켜지고, 기다리면 꺼진 채로 장면을 끝내줘.” 유리 선반에서 개찰구로 갈 수 있다. 두 선택의 결과는 같은 장면 안에서 표시된다. 닫힌 출구의 원고는 그대로 끝난다.

Windows Chrome을 오프라인으로 실행해 원고 반영판의 두 갈래와 이어 쓰기판의 세 종료 경로를 확인했다. HTML의 장면을 비교해 `개찰구` 하나만 추가됐고, 원고 본문과 시작점의 두 선택이 보존된 것도 확인했다. [Twine 제작 흐름](../../docs/twine-workflow.md)

## 다시 빌드하기

Tweego 2.1.1과 Harlowe 3.3.9를 사용했다. `TWEEGO_PATH`가 가리키는 폴더에 `harlowe-3.3.9/format.js`를 두고, 이 예제 폴더에서 두 파일을 각각 빌드한다. [Tweego 릴리스](https://github.com/tmedwards/tweego/releases/tag/v2.1.1) · [Harlowe 공식 format.js](https://raw.githubusercontent.com/klembot/twinejs/2.12.1/public/story-formats/harlowe-3.3.9/format.js)

```sh
tweego -o 01-imported.html 01-imported.twee
tweego -o 02-continued.html 02-continued.twee
```

HTML에는 Harlowe 실행 코드가 포함된다. [외부 코드 라이선스](THIRD-PARTY-NOTICES.txt)
