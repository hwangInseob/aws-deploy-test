# AWS Deploy Test - Next.js

AWS ALB + Route53 배포 연습용 Next.js 프로젝트입니다.

## 🛠 기술 스택

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Runtime**: Node.js 22
- **Deployment**: Docker + AWS ECS / EC2

## 🚀 로컬 실행

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드 후 실행
npm run build
npm run start
```

## 🐳 Docker 실행

```bash
# 이미지 빌드
docker build -t aws-deploy-test .

# 컨테이너 실행
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  -e AWS_REGION=ap-northeast-2 \
  -e DEPLOY_ENV=production \
  aws-deploy-test
```

## 🏥 ALB 헬스체크

ALB Target Group에서 아래 경로로 헬스체크를 설정하세요.

| 항목 | 값 |
|------|-----|
| Protocol | HTTP |
| Path | `/api/health` |
| Port | `3000` |
| Healthy threshold | `2` |
| Unhealthy threshold | `3` |
| Timeout | `5초` |
| Interval | `30초` |
| Success codes | `200` |

### 헬스체크 응답 예시

```json
{
  "status": "healthy",
  "timestamp": "2026-06-01T12:00:00.000Z",
  "environment": "production",
  "region": "ap-northeast-2",
  "version": "0.1.0",
  "uptime": 123
}
```

## ☁️ AWS 배포 아키텍처

```
사용자
  │
  ▼
Route 53 (도메인 → ALB Alias A 레코드)
  │
  ▼
ALB (HTTPS :443 리스너 → Target Group)
  │  ├── SSL/TLS 인증서 (ACM)
  │  └── 헬스체크: GET /api/health
  │
  ▼
Target Group (HTTP :3000)
  │
  ▼
EC2 / ECS (Next.js 앱, 포트 3000)
```

## 🔑 환경변수

`.env.example`을 참고하여 환경변수를 설정하세요.

```bash
cp .env.example .env.local   # 개발
cp .env.example .env.production  # 프로덕션
```

## 📁 프로젝트 구조

```
aws-deploy-test/
├── src/
│   └── app/
│       ├── api/
│       │   └── health/
│       │       └── route.ts    # ALB 헬스체크 엔드포인트
│       ├── globals.css
│       ├── layout.tsx
│       ├── page.module.css
│       └── page.tsx            # 배포 정보 대시보드
├── Dockerfile                  # 멀티 스테이지 빌드
├── .dockerignore
├── .env.example
└── next.config.ts
```
