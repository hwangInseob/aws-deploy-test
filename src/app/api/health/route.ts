import { NextResponse } from "next/server";

/**
 * ALB(Application Load Balancer) Target Group 헬스체크 엔드포인트
 *
 * AWS ALB 설정:
 *   - Protocol: HTTP
 *   - Path: /api/health
 *   - Healthy threshold: 2
 *   - Unhealthy threshold: 3
 *   - Timeout: 5초
 *   - Interval: 30초
 *   - Success codes: 200
 */
export async function GET() {
  const healthData = {
    status: "healthy",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV ?? "development",
    region: process.env.AWS_REGION ?? "N/A",
    version: process.env.APP_VERSION ?? "0.0.1",
    uptime: Math.floor(process.uptime()),
  };

  return NextResponse.json(healthData, {
    status: 200,
    headers: {
      "Cache-Control": "no-cache, no-store, must-revalidate",
    },
  });
}
