# Todo API Server

Node.js Express 기반 Todo REST API 서버. Hexagonal Architecture 적용, JSON 파일 기반 데이터 저장.

## 설치

```bash
npm install
```

## 서버 실행

```bash
npm start
```

기본 포트: `3000` (환경변수 `PORT`로 변경 가능)

## API 엔드포인트

| Method | Path             | 설명        |
|--------|------------------|-------------|
| POST   | `/api/todos`     | Todo 생성   |
| GET    | `/api/todos`     | 전체 조회   |
| GET    | `/api/todos/:id` | 단건 조회   |
| PATCH  | `/api/todos/:id` | 수정        |
| DELETE | `/api/todos/:id` | 삭제        |

## 테스트

BDD 테스트는 [Cucumber.js](https://github.com/cucumber/cucumber-js)와 Gherkin 시나리오로 작성되어 있습니다.

### 전체 테스트 실행

```bash
npm test
```

### 상세 출력 (시나리오/스텝별 성공/실패 표시)

```bash
npm run test:verbose
```

각 스텝이 성공(초록), 실패(빨강), 스킵(파랑), 미구현(노랑) 색상으로 표시됩니다.

### 커버리지 리포트

```bash
npm run test:coverage
```

`src/` 하위 파일에 대한 Statement, Branch, Function, Line 커버리지가 테이블로 출력됩니다.

### 특정 시나리오만 실행

```bash
npx cucumber-js --name "새로운 Todo 생성"
```

### 특정 태그로 필터링

Feature 파일에 `@tag`를 추가한 후:

```bash
npx cucumber-js --tags "@smoke"
```

### 테스트 구조

```
features/
├── todo.feature                 # Gherkin 시나리오 (한글)
├── step_definitions/
│   └── todoSteps.js             # 스텝 구현
└── support/
    ├── world.js                 # Cucumber World 설정 (supertest 기반)
    └── hooks.js                 # Before hook (데이터 초기화)
```

- 각 시나리오 실행 전 `data/todos.json`이 초기화됩니다.
- supertest를 사용하여 실제 서버 기동 없이 HTTP 요청을 테스트합니다.

## 프로젝트 구조 (Hexagonal Architecture)

```
src/
├── domain/          # 도메인 엔티티
├── ports/
│   ├── input/       # 입력 포트 (유스케이스 인터페이스)
│   └── output/      # 출력 포트 (리포지토리 인터페이스)
├── application/     # 유스케이스 구현 (서비스)
├── adapters/
│   ├── input/       # Driving adapter (컨트롤러, 라우터)
│   └── output/      # Driven adapter (JSON 파일 리포지토리)
├── app.js           # Express 앱 조립 (의존성 주입)
└── index.js         # 엔트리포인트
```
