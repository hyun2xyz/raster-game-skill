# 저사양 게임 제작 도구

선택형 이야기라면 Twine부터 시작한다. 구형 컴퓨터를 대상으로 할 때는 편집 도구와 완성 게임의 실행 조건을 따로 확인한다. 최신 브라우저에서 열리는 텍스트 위주 HTML이나 작은 Canvas부터 시험하고, 실제 대상 기기의 운영체제·브라우저·그래픽 지원을 확인한다.

저장소 링크로 처음 안내할 때는 아래 모든 도구를 분류별 표에 보여 준다. 각 도구에 짧은 용도, GitHub 또는 공식 원본 링크, 미리보기를 함께 넣는다. [에이전트 첫 응답 규칙](../AGENTS.md#first-git-link)

[이야기와 작은 게임](#이야기와-작은-게임) · [월드와 레벨 생성](#월드와-레벨-생성) · [이동과 물리 환경 규칙](#이동과-물리-환경-규칙) · [레트로 공간과 화면 효과](#레트로-공간과-화면-효과) · [Canvas 렌더러](#이-저장소의-canvas-렌더러) · [그림과 소리 제작](#그림과-소리-제작)

## 이야기와 작은 게임

| 미리보기 | 도구와 제작 용도 | 소스와 참고 |
| --- | --- | --- |
| ![한 시작 패시지에서 두 선택지로 갈라지는 이야기 지도](../samples/tool-previews/twine.png) | **Twine** · 패시지와 선택지를 연결해 앞선 선택이 이후에 영향을 주는 이야기를 만들고, 플레이할 HTML을 내보낸다. Twine 편집기는 GPL-3.0이며 스토리 포맷마다 라이선스가 있다. | [원본](https://github.com/klembot/twinejs) · [인스타](https://www.instagram.com/index.opensource/reel/De8mEDavJu2/) · [색인 N100](https://indexopensource.com/index#N100) |
| ![Twee 텍스트 파일을 플레이용 HTML로 빌드하는 흐름](../samples/tool-previews/tweego.png) | **Tweego** · Git에서 비교할 수 있는 `.twee` 원본을 호환되는 스토리 포맷과 함께 HTML로 빌드하는 명령줄 도구다. BSD-2-Clause. | [원본](https://github.com/tmedwards/tweego) |
| ![세 가지 색으로 구성한 타일 방과 작은 플레이어 캐릭터](../samples/tool-previews/bitsy.png) | **Bitsy** · 브라우저 편집기에서 작은 타일 방과 인물, 대화를 배치해 코딩 없이 탐험 이야기를 만든다. MIT. | [Codeberg 원본](https://codeberg.org/adamledoux/bitsy) · [GitHub 보관본](https://github.com/le-doux/bitsy) · [편집기](https://bitsy.org/) |
| ![제한된 색을 사용한 240×136 픽셀 아케이드 화면](../samples/tool-previews/tic-80.png) | **TIC-80** · 코드, 스프라이트, 맵, 사운드를 한 도구에서 다루는 240×136 판타지 콘솔이다. 설치 버전은 운영체제 지원을 확인한다. MIT. | [원본](https://github.com/nesbox/TIC-80) |
| ![골뱅이 기호로 표시한 플레이어와 주변 시야가 드러난 문자 던전](../samples/tool-previews/rot-js.png) | **rot.js** · 자바스크립트 문자 던전에 맵 생성, 시야, 길찾기와 턴 진행을 붙인다. BSD-3-Clause. | [원본](https://github.com/ondras/rot.js) |
| ![플레이어와 배경 노드 옆에 보이는 2D 게임 장면](../samples/tool-previews/godot.png) | **Godot Compatibility** · 장면과 노드로 2D 게임을 만든다. Godot 4는 운영체제·편집기 RAM·그래픽 API 요구사항을 확인한 뒤 선택한다. MIT. 색인의 Twine 시연은 해당 예제 전용 Harlowe 파서를 사용했다. | [원본](https://github.com/godotengine/godot) · [시스템 요구사항](https://docs.godotengine.org/en/stable/about/system_requirements.html) · [Twine과 Godot 시연](https://indexopensource.com/index#N100) |


## 월드와 레벨 생성

| 미리보기 | 도구와 제작 용도 | 소스와 참고 |
| --- | --- | --- |
| ![2D 격자의 작은 패턴에서 길이 뻗어나가는 규칙 예시](../samples/tool-previews/markovjunior.png) | **MarkovJunior** · 시드와 패턴 치환 규칙으로 미로·퍼즐·복셀 공간을 생성한다. 출발점과 목적지 조건은 게임에서 따로 확인한다. MIT. | [원본](https://github.com/mxgmn/MarkovJunior) · [인스타](https://www.instagram.com/index.opensource/reel/Dd146JnPmbU/) · [색인 X009](https://indexopensource.com/index#X009) |
| ![서로 맞는 타일 모서리로 이어지는 지도 예시](../samples/tool-previews/wavefunctioncollapse.png) | **WaveFunctionCollapse** · 작은 예시나 이웃 제약에서 타일 배치를 만든다. 모순을 처리하고 출입구 연결을 검사한 결과를 사용한다. MIT. | [원본](https://github.com/mxgmn/WaveFunctionCollapse) · [인스타](https://www.instagram.com/index.opensource/reel/Dd3qztFuiCl/) · [색인 X011](https://indexopensource.com/index#X011) |
| ![왼쪽의 작은 타일 예시와 오른쪽의 동굴 패턴](../samples/tool-previews/convchain.png) | **ConvChain** · 작은 예시의 국소 패턴 분포를 닮은 지형 후보를 만든다. 이동 검사를 통과한 셀을 게임에 쓴다. `ConvChainFast`는 MIT, `ConvChain.cs`는 퍼블릭 도메인. | [원본](https://github.com/mxgmn/ConvChain) · [인스타](https://www.instagram.com/index.opensource/reel/DevnTUQPQrK/) · [색인 C280](https://indexopensource.com/index#C280) |
| ![방과 복도가 순환하고 작은 호수를 우회하는 던전 지도](../samples/tool-previews/brogue-ce.png) | **Brogue CE** · 시드로 방과 복도를 배치하고 순환로를 추가하며, 호수가 통로를 끊지 않는지 검사하는 던전 생성 사례다. AGPL-3.0. | [원본](https://github.com/tmewett/BrogueCE) · [인스타](https://www.instagram.com/index.opensource/reel/DegQ9xiIESl/) · [색인 N074](https://indexopensource.com/index#N074) |
| ![경계와 정착지 여행로에 다른 색을 입힌 판타지 지도](../samples/tool-previews/fantasy-map-generator.png) | **Azgaar의 Fantasy Map Generator** · 시드에서 지형·생물군계·정착지·국가를 생성한다. 필요한 지역과 길을 JSON·GeoJSON으로 추려 게임 세계에 사용한다. MIT. | [원본](https://github.com/Azgaar/Fantasy-Map-Generator) · [인스타](https://www.instagram.com/index.opensource/reel/Deoay6smwFJ/) · [색인 N106](https://indexopensource.com/index#N106) · [내보내기](https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Knowledge-Base) |
| ![강 양쪽에서 격자와 방사 방향으로 뻗은 도시 도로](../samples/tool-previews/mapgenerator.png) | **MapGenerator** · 텐서장의 방향을 따라 간선과 골목, 블록을 배치한다. 도시 탐험에서 길의 연결과 동네 구조를 설계할 때 참고한다. LGPL-3.0. | [원본](https://github.com/ProbableTrain/MapGenerator) · [인스타](https://www.instagram.com/index.opensource/reel/DeFVMzjufBg/) · [색인 X026](https://indexopensource.com/index#X026) |
| ![고도별 색과 강줄기가 있는 절차형 섬 지도 예시](../samples/tool-previews/mapgen4.png) | **mapgen4** · 지형과 물길이 있는 절차형 지도를 만들어 탐험 지도나 배경 이미지로 미리 준비한다. Apache-2.0. | [원본](https://github.com/redblobgames/mapgen4) · [인스타](https://www.instagram.com/index.opensource/reel/Dd5y3VvOEem/) · [색인 X019](https://indexopensource.com/index#X019) |
| ![계곡과 강줄기가 갈라진 고도 지도](../samples/tool-previews/terrain-erosion.png) | **Terrain Erosion** · 높이맵에 침식을 적용해 능선, 골짜기, 물길을 만든다. 미리 생성해 통과가 가능한 구간이나 배경의 기준으로 사용한다. MIT. | [원본](https://github.com/dandrino/terrain-erosion-3-ways) · [인스타](https://www.instagram.com/index.opensource/reel/Dd-WW-AszIG/) · [색인 X047](https://indexopensource.com/index#X047) |
| ![도로 그래프에서 연결된 정착지와 선택된 경로](../samples/tool-previews/routingkit.png) | **RoutingKit** · 도로 그래프에서 비용이 낮은 경로를 찾는 C++ 도구다. 정착지 간 여행 시간이나 교역로를 미리 계산할 때 쓴다. BSD-2-Clause. | [원본](https://github.com/RoutingKit/RoutingKit) · [인스타](https://www.instagram.com/index.opensource/reel/DeN8186O-ae/) · [색인 N030](https://indexopensource.com/index#N030) |
| ![같은 도로에서 일부 차량이 밀집한 교통 흐름 모형](../samples/tool-previews/eclipse-sumo.png) | **Eclipse SUMO** · 차량별 따라가기와 차선 변경을 시뮬레이션한다. 교통 게임의 규칙을 실험하고 경로·타임라인을 게임 데이터로 정리한다. EPL-2.0 / GPL-2.0-or-later. | [원본](https://github.com/eclipse-sumo/sumo) · [인스타](https://www.instagram.com/index.opensource/reel/DeankeCx9j5/) · [색인 N052](https://indexopensource.com/index#N052) |

## 이동과 물리 환경 규칙

| 미리보기 | 도구와 제작 용도 | 소스와 참고 |
| --- | --- | --- |
| ![벽을 피해 목표점에 도달하는 격자 경로](../samples/tool-previews/pathfinding.png) | **PathFinding.js** · 격자에서 A* 등으로 갈 수 있는 길을 찾는다. 문 개폐에 따라 통과할 수 있는 칸을 바꿔 경로를 확인한다. MIT. | [원본](https://github.com/qiao/PathFinding.js) · [색인 C158](https://indexopensource.com/index#C158) |
| ![서로 교차하던 두 무리가 옆으로 피해 가는 경로 예시](../samples/tool-previews/rvo2.png) | **RVO2 / ORCA** · 여러 인물이 목적지로 이동하면서 주변 인물과 충돌을 피하게 한다. 전체 맵 경로는 별도로 계산한다. 코드 Apache-2.0. | [원본](https://github.com/snape/RVO2) · [인스타](https://www.instagram.com/index.opensource/reel/Dd9Vd6CP_mJ/) · [색인 X066](https://indexopensource.com/index#X066) |
| ![떨어지는 공과 미끄러지는 상자 접촉점](../samples/tool-previews/box2d.png) | **Box2D** · 2D 강체와 충돌·관절·센서를 시뮬레이션한다. 움직이는 발판이나 밀 수 있는 물체가 규칙인 게임에 쓴다. MIT. | [원본](https://github.com/erincatto/box2d) · [인스타](https://www.instagram.com/index.opensource/reel/Dd5NBg3hK7A/) · [색인 X017](https://indexopensource.com/index#X017) |
| ![기울어진 받침 위의 공과 회전 가능한 연결점](../samples/tool-previews/matter-js.png) | **Matter.js** · 브라우저에서 JavaScript로 몸체·충돌·제약을 빠르게 시험한다. 작은 물리 퍼즐이나 상호작용을 만든다. MIT. | [원본](https://github.com/liabru/matter-js) · [색인 C068](https://indexopensource.com/index#C068) |
| ![목표선과 진동하다 안정되는 스프링 곡선](../samples/tool-previews/spring-it-on.png) | **Spring-It-On** · 값이 목표를 따라가는 감쇠 스프링을 배운다. 카메라, 조작 후 복귀하는 물체, 버튼의 반응에 적용한다. MIT. | [원본](https://github.com/orangeduck/Spring-It-On) · [인스타](https://www.instagram.com/index.opensource/reel/Dd763nnRfaB/) · [색인 X068](https://indexopensource.com/index#X068) |
| ![점이 이동한 뒤 원래 막대 길이에 맞춰 보정되는 도식](../samples/tool-previews/ten-minute-physics.png) | **Ten Minute Physics / PBD** · 점의 위치를 제약에 맞게 보정해 길이와 연결을 유지한다. 로프·진자·작은 천의 상호작용을 만드는 예제가 있다. 링크된 데모별 라이선스를 확인한다. | [GitHub 데모 코드](https://github.com/matthias-research/pages/tree/master/tenMinutePhysics) · [공식 데모](https://matthias-research.github.io/pages/tenMinutePhysics/index.html) · [인스타](https://www.instagram.com/index.opensource/reel/Dd76iG4sE8H/) · [색인 X070](https://indexopensource.com/index#X070) |
| ![여러 관절을 구부려 목표점에 닿는 사슬](../samples/tool-previews/fullik.png) | **fullik / FABRIK** · 여러 관절의 연결 길이를 유지한 채 끝점을 목표로 옮긴다. 지면에 닿는 발이나 물체를 향하는 팔의 상태를 계산한다. MIT. | [원본](https://github.com/lo-th/fullik) · [인스타](https://www.instagram.com/index.opensource/reel/Dd_sgFxhn01/) · [색인 X031](https://indexopensource.com/index#X031) |
| ![벽으로 나뉜 격자에서 흘러 내려 쌓이는 물과 모래](../samples/tool-previews/sandspiel.png) | **sandspiel** · 셀의 이웃 규칙으로 모래·물·불이 움직이고 반응하는 샌드박스 사례다. 작은 격자의 재료 퍼즐에 응용할 수 있다. MIT. | [원본](https://github.com/MaxBittker/sandspiel) · [인스타](https://www.instagram.com/index.opensource/reel/DeLaJsrJca3/) · [색인 N041](https://indexopensource.com/index#N041) |
| ![두 연속적인 격자 값의 덩어리가 상호작용하는 모양](../samples/tool-previews/lenia.png) | **Lenia** · 연속 셀룰러 오토마타로 국소 값이 바뀌는 규칙을 실험한다. 작은 격자에서 자라고 이동하는 환경이나 생물을 설계할 때 참고한다. MIT. | [원본](https://github.com/Chakazul/Lenia) · [인스타](https://www.instagram.com/index.opensource/reel/Dd0KNTuhy_m/) · [색인 X008](https://indexopensource.com/index#X008) |
| ![세 색의 입자가 규칙에 따라 뭉치고 갈라진 상태](../samples/tool-previews/particle-life.png) | **Particle Life** · 입자 종류 사이의 끌림과 밀어내기로 집단 모양을 만든다. 가까운 개체끼리 반응하는 무리 행동을 작은 개체 수로 시험한다. MIT. | [원본](https://github.com/hunar4321/particle-life) · [인스타](https://www.instagram.com/index.opensource/reel/Dd3Ifautw4c/) · [색인 X010](https://indexopensource.com/index#X010) |
| ![이웃의 발광에 맞춰 순서가 모이는 점과 위상선](../samples/tool-previews/fireflies.png) | **Fireflies** · 이웃 신호에 반응하는 국소 규칙으로 여러 개체의 박자가 맞아가는 모습을 시험한다. 신호 타이밍 퍼즐이나 환경 반응에 쓸 수 있다. CC0-1.0. | [원본](https://github.com/ncase/fireflies) · [인스타](https://www.instagram.com/index.opensource/reel/DerT_B1sn3Y/) · [색인 N110](https://indexopensource.com/index#N110) |
| ![거울 두 개에 반사돼 목표 지점에 도달하는 광선](../samples/tool-previews/ray-optics.png) | **Ray Optics Simulation** · 거울·렌즈가 광선을 반사하거나 굴절하는 규칙을 시험한다. 광선과 거울이 제한된 퍼즐의 판정에 응용한다. Apache-2.0. | [원본](https://github.com/ricktu288/ray-optics) · [인스타](https://www.instagram.com/index.opensource/reel/DeOXBbCva_c/) · [색인 N037](https://indexopensource.com/index#N037) |

## 레트로 공간과 화면 효과

| 미리보기 | 도구와 제작 용도 | 소스와 참고 |
| --- | --- | --- |
| ![격자에서 벽까지 쏜 시선과 열 단위 1인칭 벽 그림](../samples/tool-previews/tinyraycaster.png) | **tinyraycaster · Wolfenstein식 레이캐스팅** · 격자에서 벽까지의 거리를 재서 세로 열로 그리는 작은 C++ 예제다. 직접 설계한 벽 격자를 움직임과 시야에 쓸 수 있다. 코드 WTFPL. | [원본](https://github.com/ssloy/tinyraycaster) · [인스타](https://www.instagram.com/index.opensource/reel/DedghN2Pxvg/) · [색인 N077](https://indexopensource.com/index#N077) · [Wolf3D 엔진 코드](https://github.com/id-Software/wolf3d) · [Wolf3D 코드 이용 조건](https://github.com/id-Software/wolf3d/blob/master/README.rst) |
| ![높이가 다른 두 섹터와 문 트리거를 표시한 도식](../samples/tool-previews/doom-engine.png) | **Doom 엔진 · Chocolate Doom** · 섹터의 바닥·천장 높이, 선을 밟거나 조작할 때의 트리거, 충돌과 고정 틱 갱신을 살펴보는 엔진 원본과 포트다. 코드는 GPL-2.0 계열이며, 원본 게임의 레벨과 에셋에는 별도 이용 조건이 적용된다. | [Doom 엔진 원본](https://github.com/id-Software/DOOM) · [Chocolate Doom 포트](https://github.com/chocolate-doom/chocolate-doom) |
| ![작은 격자에서 주황색과 적색이 번지는 픽셀 불꽃](../samples/tool-previews/fire.png) | **doom-fire-algorithm** · 밝깃값을 작은 격자 위로 퍼뜨리며 줄여 불꽃이나 빛나는 장식 효과를 만든다. MIT. | [원본](https://github.com/filipedeschamps/doom-fire-algorithm) · [인스타](https://www.instagram.com/index.opensource/reel/DeRdV4OjhM-/) · [색인 N028](https://indexopensource.com/index#N028) |
| ![멀어질수록 좁아지고 좌우로 휘는 가상 도로](../samples/tool-previews/javascript-racer.png) | **Javascript Racer** · 도로 조각의 커브·높이와 거리를 사용해 2D Canvas에서 가벼운 유사 3D 주행을 만든다. 코드 MIT. | [원본](https://github.com/jakesgordon/javascript-racer) · [인스타](https://www.instagram.com/index.opensource/reel/DefurB2IJOx/) · [색인 N075](https://indexopensource.com/index#N075) |
| ![직접 생성한 높이 지형을 앞뒤로 겹쳐 그린 산악 화면](../samples/tool-previews/voxelspace.png) | **VoxelSpace** · 높이맵과 색상맵을 투영해 레트로 지형을 그린다. 직접 만든 높이맵과 색상맵을 사용한다. 코드 MIT. | [원본](https://github.com/s-macke/VoxelSpace) · [인스타](https://www.instagram.com/index.opensource/reel/DeMiEoaP-8i/) · [색인 N032](https://indexopensource.com/index#N032) |
| ![종이 바탕 위에 먹색 산 능선과 소나무가 겹쳐진 풍경 예시](../samples/tool-previews/shan-shui.png) | **Shan Shui Infinite** · 코드로 이어지는 수묵 산수 풍경을 만들어 이야기나 탐험 장면에 필요한 구간만 정지 배경으로 사용한다. MIT. | [원본](https://github.com/LingDong-/shan-shui-inf) · [인스타](https://www.instagram.com/index.opensource/reel/Dd6THigT62v/) · [색인 X021](https://indexopensource.com/index#X021) |

## 이 저장소의 Canvas 렌더러

| 미리보기 | 도구와 제작 용도 | 소스와 참고 |
| --- | --- | --- |
| ![두 잉크의 고정 점 패턴으로 렌더링한 로봇](../samples/tool-previews/raster-dither.png) | **Bayer Dither** · 고정된 Bayer 패턴과 두 잉크로 명암을 표현한다. 2색 장면이나 움직이는 실루엣에 쓴다. MIT. | [렌더러 코드](../src/renderers.js) · [구현과 설정](renderer-recipes.md) |
| ![제한된 팔레트와 네모난 픽셀로 렌더링한 로봇](../samples/tool-previews/raster-pixel.png) | **Pixel** · 축소한 프레임에 팔레트를 적용하고 최근접 보간으로 확대해 픽셀 경계를 유지한다. MIT. | [렌더러 코드](../src/renderers.js) · [구현과 설정](renderer-recipes.md) |
| ![문자 형태에 비스듬한 빛과 그림자를 입혀 렌더링한 로봇](../samples/tool-previews/raster-clay-ascii.png) | **Clay ASCII** · 실제 ASCII 글리프에 높이와 그림자를 입혀 부조처럼 그린다. 오래된 기기에서는 정지 이미지나 장면 전환 때 갱신하는 화면부터 시험한다. MIT. | [렌더러 코드](../src/renderers.js) · [구현과 설정](renderer-recipes.md) |

## 그림과 소리 제작

| 미리보기 | 도구와 제작 용도 | 소스와 참고 |
| --- | --- | --- |
| ![같은 픽셀 스프라이트의 최근접 확대와 Scale2x 결과 비교](../samples/tool-previews/scale2x.png) | **Scale2x** · 주변 픽셀을 비교해 기존 색을 유지하며 스프라이트의 대각선을 다듬어 확대한다. 에셋 준비 단계에 적용할 수 있다. GPL-2.0-or-later. | [원본](https://github.com/amadvance/scale2x) · [인스타](https://www.instagram.com/index.opensource/reel/DfL0stBBZZv/) · [색인 N127](https://indexopensource.com/index#N127) |
| ![밝기 띠를 점의 농도로 바꾼 오차 확산 디더링 예시](../samples/tool-previews/dither.png) | **dither** · 오차 확산과 순서 디더링을 제공하는 Go 라이브러리다. 게임에 넣을 제한색 이미지를 미리 만든다. MPL-2.0. | [원본](https://github.com/makew0rld/dither) · [색인 C078](https://indexopensource.com/index#C078) |
| ![두 가지 밝기 표현을 같은 격자에서 비교한 Bayer 셰이더 예시](../samples/tool-previews/glsl-dither.png) | **glsl-dither** · WebGL을 이미 쓰는 게임의 프래그먼트 셰이더에 Bayer 디더링을 더한다. WebGL이 어려운 기기에는 정지 이미지나 Canvas 모드를 준비한다. MIT. | [원본](https://github.com/hughsk/glsl-dither) · [색인 C103](https://indexopensource.com/index#C103) |
| ![픽셀 캐릭터의 네 동작을 나란히 그린 스프라이트 시트](../samples/tool-previews/libresprite.png) | **LibreSprite** · 픽셀 캐릭터의 레이어와 프레임을 그려 PNG 스프라이트 시트로 넘긴다. GPL-2.0. | [원본](https://github.com/LibreSprite/LibreSprite) |
| ![타일 맵과 이동 금지 구역을 표시한 충돌 레이어](../samples/tool-previews/tiled.png) | **Tiled** · 타일 맵과 충돌 구역, 시작점을 배치해 JSON 등으로 게임에 넘긴다. 편집기는 GPL이며 `libtiled`는 BSD-2-Clause다. | [원본](https://github.com/mapeditor/tiled) · [JSON 형식](https://doc.mapeditor.org/en/stable/reference/json-map-format/) |
| ![짧은 효과음을 보여주는 감쇠 파형](../samples/tool-previews/jfxr.png) | **Jfxr** · 브라우저에서 짧은 수집음이나 선택음을 합성해 재사용할 사운드 파일을 만든다. BSD-3-Clause. | [원본](https://github.com/ttencate/jfxr) |
| ![한 줄의 식에서 만들어지는 반복 계단 파형](../samples/tool-previews/html5-bytebeat.png) | **HTML5 Bytebeat** · 시간값에 산술·비트 연산을 적용해 짧은 레트로 음과 반복 패턴을 합성한다. 필요하면 오디오로 미리 만들어 재생한다. MIT. | [원본](https://github.com/greggman/html5bytebeat) · [인스타](https://www.instagram.com/index.opensource/reel/DegzosDPa05/) · [색인 N073](https://indexopensource.com/index#N073) |
| ![한 마디 동안 여러 종류의 박자가 놓인 리듬 그리드](../samples/tool-previews/strudel.png) | **Strudel** · 코드로 박자와 반복 구조를 만들고, 게임의 상황에 맞춰 음악을 바꾸는 방식을 스케치한다. AGPL-3.0-or-later. | [Codeberg 원본](https://codeberg.org/uzu/strudel) · [GitHub 보관본](https://github.com/tidalcycles/strudel) · [인스타](https://www.instagram.com/index.opensource/reel/DejRPc6FXdz/) · [색인 N070](https://indexopensource.com/index#N070) · [사용 안내](https://strudel.cc/learn/getting-started/) |

## 필요한 것끼리 연결하기

- **Twine 이야기** · HTML에 선택지와 상태를 담는다. 그림이 필요하면 `compare.html`에서 만든 Dither·Pixel·Clay ASCII 정지 이미지를 붙이고, 짧은 효과음은 Jfxr에서 만든다. [장면 제작 순서](twine-workflow.md)
- **2D 탐험** · LibreSprite의 스프라이트와 Tiled의 맵을 기존 게임 루프에 연결한다. 대화와 타일 방이 중심이면 Bitsy, 시야와 턴이 중심이면 rot.js부터 확인한다.
- **시드 던전** · MarkovJunior나 WaveFunctionCollapse에서 타일 후보를 만들고, rot.js나 PathFinding.js로 시작점·열쇠·출구에 이어지는 길을 검증한다. [규칙과 월드 구현](game-rules.md)
- **지도와 이야기** · Azgaar의 정착지와 길에서 지금 플레이할 장소와 연결만 고른다. Twine에서 이번 이동과 선택이 인물이나 세계의 상태를 어떻게 바꾸는지 만든다. [Twine 장면 제작](twine-workflow.md)
- **1인칭 탐험** · tinyraycaster의 격자 시야로 작은 공간을 그린다. 문이 잠겨 있을 때와 열렸을 때의 이동·시야를 같은 맵 상태로 확인한다. [규칙과 월드 구현](game-rules.md)
- **저해상도 브라우저 게임** · `index.html`처럼 게임 좌표와 화면 효과를 분리한다. 작은 내부 해상도, 정적 배경 캐시, 장면 변화에 맞춘 다시 그리기부터 적용한다. 화면 효과는 대상 기기에서 한 가지씩 켜서 확인한다.

2026-11-27에 `@index.opensource` 프로필의 공개 게시물 143개와 공식 색인을 대조했다. 해당 소개를 확인한 항목에는 릴스와 색인 링크를 붙였다. Doom 엔진처럼 별도로 찾은 항목은 원본 링크로 연결했다. 세 Raster 미리보기는 이 저장소의 렌더러가 만든 결과다. 그 외 그림은 각 도구의 용도를 설명하기 위해 직접 만든 예시다. [인스타 프로필](https://www.instagram.com/index.opensource/) · [공식 색인](https://indexopensource.com/index)
