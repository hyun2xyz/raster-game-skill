# 게임 규칙과 세계 만들기

플레이어가 할 수 있는 행동 하나를 정하고, 그 행동이 어떤 상태를 바꾸는지 한 문장으로 적는다. 첫 구현에서 입력부터 결과까지 직접 플레이해 본다. 예를 들어 잠긴 수로 문을 먼저 만나고, 우회로에서 손잡이를 찾아 문을 연 뒤, 물이 빠진 길로 나갈 수 있게 한다. 이 루프에는 움직임, 통과를 막는 조건, 상태 변화, 다음 행동을 알려 주는 피드백이 있다.

## 입력에서 결과까지

1. **행동과 상태.** 이동, 조사, 선택, 밀기 중 이번 장면을 만드는 행동을 고른다. 위치, 소지품, 문 상태, 인물의 기억처럼 이후 판단에 필요한 상태를 정한다. 행동 전제, 성공·실패 때의 상태 변화, 플레이어에게 돌아올 피드백을 함께 정한다. Twine에서는 이번 장면의 분기와 변수로 적용한다. [Twine 장면 제작](twine-workflow.md)
2. **순서와 시간.** 턴 게임은 확정 행동마다 한 턴을 진행한다. 연속 이동과 물리가 중요한 게임은 일정한 시뮬레이션 간격으로 입력·충돌·상호작용을 갱신한다. 같은 세계 상태를 Dither·Pixel·ASCII로 그릴 수 있게 유지한다. 모드를 바꾼 뒤에도 위치와 진행 상태가 이어지는지 확인한다. [렌더러 구현](renderer-recipes.md)
3. **이동 가능성과 시야.** 같은 맵에서 어떤 칸을 밟을 수 있는지, 어떤 칸이 보이는지, 어느 쪽으로 이동할 수 있는지 따로 정한다. 열쇠가 필요한 문, 한 방향 출구, 지나갈 수 있지만 보이지 않는 칸을 필요에 따라 모델링한다. PathFinding.js나 rot.js에서 전역 길을 찾고, 여러 인물이 서로를 피하는 행동은 RVO2 같은 국소 규칙으로 다룬다. [PathFinding.js](https://github.com/qiao/PathFinding.js) · [rot.js](https://github.com/ondras/rot.js) · [RVO2](https://github.com/snape/RVO2)
4. **공간과 충돌.** 격자 기반 1인칭 공간은 같은 벽 격자를 시선과 이동 검사에 쓸 수 있다. 높이가 다른 방, 문·승강기 같은 트리거, 선분과 섹터가 필요한 공간은 Doom 엔진 소스에서 사례를 읽는다. 상자·경사·관절이 게임의 중심이면 Box2D나 Matter.js로 작은 몸체 몇 개부터 시험한다. [tinyraycaster](https://github.com/ssloy/tinyraycaster) · [Doom 엔진](https://github.com/id-Software/DOOM) · [Box2D](https://github.com/erincatto/box2d) · [Matter.js](https://github.com/liabru/matter-js)

## 맵을 생성할 때

- 먼저 출발점과 목적지, 필수 상호작용, 막히면 돌아갈 길을 정한다. 생성 결과에서 플레이에 필요한 칸과 연결을 읽어 온다. MarkovJunior는 규칙에 맞는 격자 패턴을 치환하고, WaveFunctionCollapse는 이웃 타일의 제약을 전파하며, ConvChain은 예시의 국소 패턴 분포를 닮게 한다. 던전 연결과 순환로는 Brogue CE의 생성 과정을 참고한다. [MarkovJunior](https://github.com/mxgmn/MarkovJunior) · [WaveFunctionCollapse](https://github.com/mxgmn/WaveFunctionCollapse) · [ConvChain](https://github.com/mxgmn/ConvChain) · [Brogue CE](https://github.com/tmewett/BrogueCE)
- 시드·설정·생성기 버전을 남겨 같은 지형을 다시 시험한다. 출시할 맵은 검증한 결과를 맵 데이터로 저장해 시작 시간을 줄일 수 있다. Azgaar로 정착지와 길을 만들었다면 장면에 필요한 지명과 연결을 추려 여행 경로에 쓴다. [Azgaar 내보내기](https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Knowledge-Base)
- 이동 검증은 지도의 연결에 더해 열쇠와 문 등 플레이 상태를 포함한다. 시작부터 필수 물건과 출구까지 도달할 수 있는지, 문을 잠근 채 우회하는 경로가 의도대로인지, 일방통행이 진행을 막는지 확인한다. 생성 중 모순이나 단절이 나올 수 있으면 재시도에 상한을 두고 검증된 맵을 준비한다.

## 저사양에서 한 루프 검증하기

정해 둔 입력으로 시작, 진행, 종료와 다시 시작을 실제로 밟는다. 닿으면 막히는 벽, 열쇠 없이 문을 열려는 경우, 필수 경로를 끊는 시드처럼 이 게임에서 나올 법한 실패도 확인한다. 시뮬레이션이 느리면 활성 개체와 격자 범위를 줄이고, 편집·생성 작업은 필요에 따라 미리 실행해 결과를 읽는다. 고정 배경은 재사용하고 화면 효과는 필요할 때 그린다. 대상 기기를 사용할 수 있으면 시작 시간과 입력 반응, 장면 전환을 함께 확인한다. [도구와 미리보기](game-tool-catalog.md)
