import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "PromptCraft — حرفة الأوامر",
  description: "معرض أوامر الذكاء الاصطناعي: ChatGPT، Claude، Gemini — أوامر جاهزة ونتائج احترافية",
  keywords: ["prompt engineering", "أوامر الذكاء الاصطناعي", "ChatGPT", "Claude", "Gemini"],
  openGraph: {
    title: "PromptCraft — حرفة الأوامر",
    description: "معرض أوامر الذكاء الاصطناعي",
    locale: "ar",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
