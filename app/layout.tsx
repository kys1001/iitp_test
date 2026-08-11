import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IITP | 정보통신기획평가원",
  description: "ICT의 내일을 설계하고 대한민국의 미래를 여는 정보통신기획평가원 IITP 소개 페이지",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
