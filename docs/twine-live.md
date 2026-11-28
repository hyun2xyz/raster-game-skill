# Twine 실시간 편집

Twine을 열어 둔 채 에이전트에게 `#004의 잠긴 문 설명을 짧게 줄여줘`처럼 말한다. 에이전트는 이야기 지도에서 그 번호를 찾고 현재 편집기에 수정 사항을 입력한 뒤, 바뀐 장면을 플레이해서 보여 준다. Jev를 연결하면 수정의 종류와 대상 장면을 확인하는 데 쓸 수 있다. [Twine 패시지 편집](https://twinery.org/reference/en/editing-stories/editing-passages.html) · [TypeSafe의 Jev 안내](https://docs.typesafe.ai/introduction/coding-agents)

## 처음 열기

1. 현재 컴퓨터의 OS, CPU와 Twine 설치 여부를 확인한다. 이미 열린 데스크톱 Twine을 사용할 수 있고, 설치가 어려우면 공식 브라우저 편집기를 연다. [환경별 설치와 실행](setup.md)
2. 프로젝트나 원고 없이 처음 시험할 때는 **Library → Import**에서 `00-live-test.twee`를 가져와 `작업실 · Twine 편집 테스트`를 연다. 이미 시험 이야기가 있으면 그 항목을 다시 연다. [다섯 장면 편집 원본](../samples/twine/00-live-test.twee)
3. 지도와 테스트 플레이 화면에서 `#001 작업실`, `#002 지도`, `#003 서랍`, `#004 잠긴 문`, `#005 복도`를 볼 수 있다. **Build → Play**로 시작한다. 서랍을 건너뛰면 문이 잠겨 있고, 열쇠를 얻으면 복도로 나갈 수 있다.

## 장면 번호

- 새 이야기에는 `서랍 · #003`처럼 이름 뒤에 번호를 붙이고 `scene-003` 태그를 사용한다. Harlowe의 기본 선택지 링크에서도 이 제목을 그대로 쓸 수 있다. 기존 이야기에는 태그를 추가하고 장면 목록에 번호와 실제 패시지 제목을 함께 기록해 기존 링크를 보존한다. 서로 다른 제목의 보조 패시지가 한 장면에 속하면 같은 번호 태그를 쓴다.
- 번호는 이야기 속 편집 주소다. 장면을 옮겨도 유지하고, 지운 번호는 장면 목록에서 비워 둔다. 다음 장면에는 지금까지 쓴 가장 큰 번호 다음 번호를 쓴다. 새 장면은 하나를 끝내고 플레이한 뒤 다음으로 넘어간다. [원고 가져오기와 장면 수 규칙](twine-workflow.md)

## 열린 편집기에 반영하기

1. 에이전트는 현재 열린 이야기 이름, 포맷과 버전, 장면 번호를 확인한다. 제목에 번호가 있으면 **Passage → Go To**에서 찾을 수 있다. 기존 이야기에는 장면 목록의 제목을 사용한다. 편집이 진행 중이면 먼저 최신 본문을 읽고 **Build → Export As Twee**로 현재 원본을 보관한다. [Twine 이야기 지도에서 이동](https://twinery.org/reference/en/editing-stories/navigating.html)
2. 사용자 요청을 아래 편집 위치에 맞춘다. Jev를 요청한 경우 후보와 편집 위치를 확인하고, 제안된 장면이 실제로 있는지 확인한다. 요청에 적힌 장면 번호가 편집 대상이다. 번호와 실제 패시지가 여러 개로 나뉘어 선택에 따라 결과가 달라질 경우, 연결과 기존 본문을 읽어 위치를 좁힌다.

| 바꾸고 싶은 것 | 편집 위치 |
| --- | --- |
| 문장, 대사, 선택지 문구 | 해당 패시지 본문 |
| 문을 통과하는 조건, 열쇠나 점수, 선택의 결과 | 그 선택을 처리하는 패시지와 그 변수를 초기화하는 기존 위치 |
| 다음 장면 | 새 번호의 패시지와 연결할 이전 장면의 선택지 |
| 글꼴, 색, 반복해서 쓰는 장면 모양 | **Story → Stylesheet**. 한 장면의 모양이면 장면 태그 등으로 범위를 정한다. |
| 여러 장면에서 공유하는 브라우저 동작 | **Story → JavaScript**에서 기존 초기화와 포맷을 확인한다. |
| 그림이나 소리 | 프로젝트의 에셋 폴더에 저장하고, 재생할 패시지나 스타일에 상대 경로를 연결한다. |
| 편집 지도의 카드 위치 | 이야기 지도에서 패시지 카드를 이동한다. |

3. 열린 편집기에서 해당 항목에 수정 사항을 입력한다. 수정 직전에 보관한 본문과 화면이 달라졌다면 사용자의 입력을 보존하도록 최신 내용을 기준으로 다시 반영한다. 편집창을 닫거나 포커스를 옮긴 뒤 지도에 변경이 보이는지 확인한다. **Build → Test** 또는 시작 장면에서 바뀐 경로를 플레이한다. 저장한 `.twee`와 플레이용 HTML도 변경이 담긴 최신 버전인지 확인한다. [Twine 빌드 확인](https://twinery.org/reference/en/publishing/publishing.html)
4. 바뀐 장면 번호, 수정한 위치, 확인한 선택이나 조건을 짧게 알려 준다. GUI 조작에 접근할 수 없거나 Git의 `.twee`가 원본인 프로젝트에서는 최신 파일을 수정하고 HTML을 다시 빌드해 플레이 결과를 전달한다. 편집기에도 반영할 때는 원본을 내보내 보관한 뒤 갱신한 파일을 가져온다. [파일 편집과 빌드](setup.md)

## Jev로 편집 위치 확인하기

Jev는 주어진 후보에서 수정 종류와 위치를 선택한다. 에이전트가 장면 본문과 코드를 작성하고 편집기에 입력한다. 사용자가 쓴 번호가 있으면 에이전트가 원본에서 확인하고 후보군 선택 대신 그 번호를 쓴다. Jev가 `unclear`를 돌려주거나 연결이 끊기면 열린 지도와 요청을 기준으로 판단한다.

`scripts/twine_jev.py`는 Python 3.8 이상에서 실행된다. Windows에서는 `py -3 --version` 또는 `python --version`, macOS와 Linux에서는 `python3 --version`으로 확인한다. 맞는 버전이 없으면 해당 OS에 맞는 Python을 준비한다. 아래 실행 예시의 `python` 자리에 확인한 명령을 쓴다. [Python 설치 파일](https://www.python.org/downloads/)

새 키는 TypeSafe 콘솔에서 발급해 스크립트를 실행하는 셸의 `TYPESAFE_API_KEY` 환경 변수에 넣는다. 키를 입력하는 셸에서 에이전트를 실행하거나 같은 환경에서 스크립트를 실행한다. [TypeSafe 콘솔과 API 설정](https://docs.typesafe.ai/introduction/quickstart)

| 도구 | 용도 | 소스 |
| --- | --- | --- |
| Twine Jev 연결 스크립트 | 자연어 요청의 대상 장면과 실제 편집 위치를 고른다. Python 표준 라이브러리로 실행한다. | [이 저장소의 스크립트](../scripts/twine_jev.py) |
| TypeSafe Python SDK | Python 프로젝트에 Jev를 직접 연동할 때 쓰는 공식 라이브러리다. | [GitHub](https://github.com/typesafe-ai/typesafe-sdk-python) |
| TypeSafe 에이전트 스킬 | 에이전트가 직접 Jev 연동을 개발할 때 요청과 결과 형식을 설명한다. | [GitHub](https://github.com/typesafe-ai/skills) |

PowerShell에서는 숨긴 프롬프트로 입력한다.

```powershell
$env:TYPESAFE_API_KEY = [System.Net.NetworkCredential]::new('', (Read-Host 'TypeSafe key' -AsSecureString)).Password
```

macOS와 Linux의 Bash 또는 Zsh에서는 숨긴 프롬프트로 읽어서 내보낸다.

```sh
printf 'TypeSafe key: '
IFS= read -rs TYPESAFE_API_KEY
printf '\n'
export TYPESAFE_API_KEY
```

작업 폴더에 요청 요약과 확인한 후보만 담은 UTF-8 JSON 파일을 준비한다. `target`에는 사용자가 직접 지목한 번호를 넣는다. 번호를 말하지 않았으면 `target`을 생략하고 관련된 후보 목록을 사용한다. 외부로 전송되는 정보는 짧은 요청 요약과 후보 번호·라벨로 제한한다. 원고와 에셋은 작업 폴더에서 읽는다.

```json
{
  "brief": "잠긴 문의 설명을 더 짧게 줄인다.",
  "scenes": {"#003": "서랍에서 열쇠를 얻는다", "#004": "잠긴 문"},
  "target": "#004"
}
```

```sh
python scripts/twine_jev.py route.json --dry-run
python scripts/twine_jev.py route.json
```

`--dry-run`에서 전송될 데이터를 확인할 수 있다. 실제 호출은 선택지와 확률을 반환하며, 에이전트가 확인해 반영할 변경만 수행한다. 사진, 원고 전문, 키는 요청 JSON이나 게임에 넣지 않는다. [Jev Choice 응답](https://docs.typesafe.ai/primitives/choice)
