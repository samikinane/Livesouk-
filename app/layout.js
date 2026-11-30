import "./globals.css";

export const metadata = {
  title: "LiveSouk | سوق العروض المباشرة وطلب فوري عبر واتساب",
  description:
    "اكتشف عروضاً مباشرة من متاجر وبائعين موثوقين في المغرب مع صور وفيديوهات واضحة، توصيل واضح، وطلب مباشر عبر واتساب والدفع عند الاستلام.",
  openGraph: {
    title: "LiveSouk — سوق التسوق المباشر عبر واتساب",
    description:
      "عروض حية ومنتجات مختارة مع إمكانية الطلب المباشر عبر واتساب أو عبر السلة المجمعة بكل سهولة وموثوقية.",
    url: "https://livesouk.vercel.app",
    siteName: "LiveSouk",
    locale: "ar_MA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LiveSouk | سوق العروض المباشرة",
    description:
      "تسوق عروضاً مباشرة وتواصل فوراً مع البائع عبر واتساب.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
