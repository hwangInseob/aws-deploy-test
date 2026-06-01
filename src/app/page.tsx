import styles from "./page.module.css";

interface InfoCardProps {
  icon: string;
  label: string;
  value: string;
  highlight?: boolean;
}

function InfoCard({ icon, label, value, highlight = false }: InfoCardProps) {
  return (
    <div className={`${styles.infoCard} ${highlight ? styles.infoCardHighlight : ""}`}>
      <span className={styles.infoIcon}>{icon}</span>
      <div className={styles.infoContent}>
        <span className={styles.infoLabel}>{label}</span>
        <span className={styles.infoValue}>{value}</span>
      </div>
    </div>
  );
}

interface StepCardProps {
  step: number;
  title: string;
  description: string;
  badge: string;
}

function StepCard({ step, title, description, badge }: StepCardProps) {
  return (
    <div className={styles.stepCard}>
      <div className={styles.stepNumber}>{step}</div>
      <div className={styles.stepContent}>
        <div className={styles.stepHeader}>
          <h3 className={styles.stepTitle}>{title}</h3>
          <span className={styles.stepBadge}>{badge}</span>
        </div>
        <p className={styles.stepDesc}>{description}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const environment = process.env.NODE_ENV ?? "development";
  const region = process.env.AWS_REGION ?? "설정 안됨";
  const appVersion = process.env.APP_VERSION ?? "0.0.1";
  const deployEnv = process.env.DEPLOY_ENV ?? "local";

  const isProduction = environment === "production";
  const envBadgeClass = isProduction ? styles.badgeProd : styles.badgeDev;
  const envLabel = isProduction ? "🟢 Production" : "🔵 Development";

  return (
    <main className={styles.main}>
      {/* 배경 장식 */}
      <div className={styles.bgOrb1} aria-hidden="true" />
      <div className={styles.bgOrb2} aria-hidden="true" />
      <div className={styles.bgGrid} aria-hidden="true" />

      <div className={styles.container}>
        {/* 헤더 */}
        <header className={styles.header}>
          <div className={styles.logoGroup}>
            <div className={styles.awsLogo}>
              <span>☁️</span>
            </div>
            <div className={styles.titleGroup}>
              <span className={styles.eyebrow}>AWS 배포 테스트</span>
              <h1 className={styles.title}>
                Next.js Deploy Dashboard
              </h1>
            </div>
          </div>
          <div className={`${styles.envBadge} ${envBadgeClass}`}>
            {envLabel}
          </div>
        </header>

        {/* 상태 배너 */}
        <section className={styles.statusBanner} aria-label="애플리케이션 상태">
          <div className={styles.statusDot} />
          <span className={styles.statusText}>
            애플리케이션이 정상적으로 실행 중입니다
          </span>
          <span className={styles.statusSub}>
            ALB 헬스체크:{" "}
            <code className={styles.code}>GET /api/health</code>
          </span>
        </section>

        {/* 환경 정보 그리드 */}
        <section className={styles.infoSection} aria-label="환경 정보">
          <h2 className={styles.sectionTitle}>환경 정보</h2>
          <div className={styles.infoGrid}>
            <InfoCard icon="⚙️" label="실행 환경" value={environment} highlight />
            <InfoCard icon="🌏" label="AWS 리전" value={region} />
            <InfoCard icon="📦" label="앱 버전" value={appVersion} />
            <InfoCard icon="🚀" label="배포 환경" value={deployEnv} />
            <InfoCard icon="⬡" label="Runtime" value="Node.js 22" />
            <InfoCard icon="🔷" label="Framework" value="Next.js 16 (App Router)" />
          </div>
        </section>

        {/* AWS 아키텍처 단계 */}
        <section className={styles.stepsSection} aria-label="배포 아키텍처">
          <h2 className={styles.sectionTitle}>AWS 배포 아키텍처</h2>
          <div className={styles.stepsGrid}>
            <StepCard
              step={1}
              title="Route 53"
              description="DNS 레코드를 설정하여 도메인을 ALB로 라우팅합니다. A 레코드(Alias)를 사용합니다."
              badge="DNS"
            />
            <StepCard
              step={2}
              title="ALB (Application Load Balancer)"
              description="HTTPS 리스너(443)를 설정하고 Target Group으로 트래픽을 분산합니다."
              badge="Load Balancer"
            />
            <StepCard
              step={3}
              title="Target Group"
              description={`/api/health 엔드포인트로 헬스체크를 수행합니다. HTTP 200 응답 시 Healthy 상태가 됩니다.`}
              badge="Health Check"
            />
            <StepCard
              step={4}
              title="EC2 / ECS"
              description="Next.js 앱이 포트 3000(기본값)에서 실행됩니다. EC2는 직접 실행, ECS는 Docker 컨테이너로 실행합니다."
              badge="Compute"
            />
          </div>
        </section>

        {/* 빠른 참조 */}
        <section className={styles.quickRef} aria-label="빠른 참조">
          <h2 className={styles.sectionTitle}>빠른 참조 명령어</h2>
          <div className={styles.codeBlock}>
            <div className={styles.codeHeader}>
              <span className={styles.codeDot} style={{ background: "#ff5f57" }} />
              <span className={styles.codeDot} style={{ background: "#ffbd2e" }} />
              <span className={styles.codeDot} style={{ background: "#28c840" }} />
              <span className={styles.codeTitle}>terminal</span>
            </div>
            <pre className={styles.codePre}>
              <code>
                {`# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build && npm run start

# Docker 이미지 빌드
docker build -t aws-deploy-test .

# 컨테이너 실행 (포트 3000)
docker run -p 3000:3000 aws-deploy-test

# 헬스체크 확인
curl http://localhost:3000/api/health`}
              </code>
            </pre>
          </div>
        </section>

        {/* 푸터 */}
        <footer className={styles.footer}>
          <p>AWS ALB + Route53 배포 연습 프로젝트</p>
          <p className={styles.footerSub}>
            Node.js 22 · Next.js 16 · TypeScript
          </p>
        </footer>
      </div>
    </main>
  );
}
