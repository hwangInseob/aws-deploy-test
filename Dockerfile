# ============================================================
# Dockerfile - AWS ECS / EC2 배포용
# Node.js 22 + Next.js (Standalone 모드)
#
# 빌드 방법:
#   docker build -t aws-deploy-test .
#
# 실행 방법:
#   docker run -p 3000:3000 \
#     -e NODE_ENV=production \
#     -e AWS_REGION=ap-northeast-2 \
#     aws-deploy-test
# ============================================================

# ── Stage 1: 의존성 설치 ─────────────────────────────────────
FROM node:22-alpine AS deps
WORKDIR /app

# 패키지 파일만 먼저 복사 (레이어 캐시 최적화)
COPY package.json package-lock.json* ./
RUN npm ci --only=production=false

# ── Stage 2: 빌드 ────────────────────────────────────────────
FROM node:22-alpine AS builder
WORKDIR /app

# deps 스테이지에서 node_modules 복사
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# standalone 모드로 빌드 (next.config.ts에서 output: "standalone" 활성화 필요)
# 현재는 일반 빌드; standalone 사용 시 아래 ENV 활성화
# ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# ── Stage 3: 프로덕션 런타임 ─────────────────────────────────
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
# ENV NEXT_TELEMETRY_DISABLED=1

# 보안: non-root 사용자 생성
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# 빌드 결과 복사
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# 소유권 설정
RUN chown -R nextjs:nodejs /app

USER nextjs

# 포트 노출 (ALB Target Group 포트와 일치)
EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# 헬스체크 (컨테이너 레벨)
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3000/api/health || exit 1

CMD ["npm", "run", "start"]
