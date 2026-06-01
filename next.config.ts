import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker 컨테이너 배포 시 standalone 모드 사용 (ECS/EC2)
  // 필요 시 output: "standalone" 주석 해제
  // output: "standalone",

  // 환경변수 클라이언트 노출 설정
  env: {
    APP_VERSION: process.env.npm_package_version ?? "0.0.1",
  },

  // 헬스체크 및 AWS 인프라를 위한 헤더 설정
  async headers() {
    return [
      {
        source: "/api/health",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
};

export default nextConfig;
