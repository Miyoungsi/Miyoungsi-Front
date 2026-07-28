# Miyoungsi-Front 폴더 및 파일 구조

```
my-visual-novel-app/
├── public/
│   ├── audio/              # BGM, SE(효과음), 캐릭터 Voice 파일
│   │   ├── bgm/
│   │   ├── se/
│   │   └── voices/
│   ├── images/             # 배경, 캐릭터 스탠딩 일러스트, UI 아이콘
│   │   ├── backgrounds/
│   │   ├── characters/
│   │   └── ui/
│   └── fonts/              # 가독성 좋은 영어/한글 폰트
│
├── src/
│   ├── app/                # Next.js App Router (페이지 라우팅)
│   │   ├── layout.tsx      # 전역 레이아웃 (전역 UI, BGM 플레이어 등)
│   │   ├── page.tsx        # 타이틀 페이지 (처음 시작 페이지, 게임 설정)
│   │   ├── auth/           # 계정 등록 및 로그인 페이지
│   │   │   └── page.tsx
│   │   ├── game/           # 대화 페이지 (스크립트 재생, 편의 기능, 음성 기능)
│   │   │   └── page.tsx
│   │   ├── settings/       # 게임 설정 페이지
│   │   │   └── page.tsx
│   │   └── ending/         # 엔딩 페이지 (엔딩 크레딧)
│   │       └── page.tsx
│   │
│   ├── components/         # 재사용 가능한 UI 컴포넌트
│   │   ├── common/         # 범용 UI (버튼, 모달, 입력창 등)
│   │   ├── dialog/         # 대화 화면 관련 UI (ScriptBox, CharacterSprite 등)
│   │   │   ├── ScriptBox.tsx
│   │   │   ├── CharacterSprite.tsx
│   │   │   ├── VoiceButton.tsx
│   │   │   └── QuickMenu.tsx
│   │   ├── popup/          # 팝업 모달 UI (ChoiceModal, SystemMenuModal 등)
│   │   │   ├── ChoiceModal.tsx
│   │   │   └── SystemMenuModal.tsx
│   │   └── ending/         # 엔딩 관련 UI (Credits 등)
│   │       └── Credits.tsx
│   │
│   ├── stores/             # 전역 상태 관리 (Zustand)
│   │   ├── useGameStore.ts # 대화 인덱스, 플레이어 상태, 호감도
│   │   ├── useAuthStore.ts # 계정 정보 및 학습 기록
│   │   └── useAudioStore.ts# 볼륨 및 오디오 재생 상태
│   │
│   ├── types/              # TypeScript 타입 정의
│   │   ├── script.ts       # 대화 스크립트, 선택지, 캐릭터 데이터 구조
│   │   ├── user.ts         # 유저 프로필 및 학습 진행 상태
│   │   └── save.ts         # 세이브/로드 파일 구조
│   │
│   ├── data/               # 게임 데이터 (스크립트/시나리오)
│   │   ├── chapter1.ts     # 영어 대화문, 번역, 선택지 분기 정보
│   │   └── characters.ts   # 캐릭터 정보
│   │
│   ├── hooks/              # 비즈니스 로직 및 커스텀 훅
│   │   ├── useTypewriter.ts# 텍스트 타이핑 효과
│   │   ├── useAudio.ts      # 음성 및 효과음 제어
│   │   └── useSaveLoad.ts   # 세이브/로드 연동
│   │
│   ├── lib/                # 유틸리티 및 함수
│   │   └── utils.ts        # Tailwind 클래스 병합 유틸리티 (cn)
│   │
│   └── styles/             # 전역 스타일
│       └── globals.css     # Tailwind 설정 및 폰트
│
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```
