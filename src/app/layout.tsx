import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AWS Deploy Test | Next.js",
  description:
    "AWS ALB + Route53 배포 연습용 Next.js 애플리케이션입니다. ECS, EC2 등 다양한 배포 방식을 테스트할 수 있습니다.",
  keywords: ["AWS", "ALB", "Route53", "Next.js", "배포", "테스트"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
