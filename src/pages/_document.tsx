import {
  Head,
  Html,
  Main,
  NextScript,
  type DocumentProps,
} from "next/document";

import { localeFromRoute } from "@/i18n";

export default function Document({ __NEXT_DATA__ }: DocumentProps) {
  return (
    <Html lang={localeFromRoute(__NEXT_DATA__.page)}>
      <Head>
        {/* Browsers pick the SVG when they support it and fall back to the bitmaps. */}
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link
          rel="icon"
          href="/favicon-32x32.png"
          type="image/png"
          sizes="32x32"
        />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#f8f5ef" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
