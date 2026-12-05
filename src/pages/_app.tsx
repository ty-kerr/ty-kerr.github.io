import { type AppType } from "next/app";
import { Anuphan, Plus_Jakarta_Sans } from "next/font/google";
import { useRouter } from "next/router";

import { localeFromRoute, LocaleProvider } from "@/i18n";
import "@/styles/globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

// Without its Arial stand-in, so that Thai letters fall through to Anuphan.
const jakartaLatinOnly = Plus_Jakarta_Sans({
  subsets: ["latin"],
  adjustFontFallback: false,
});

// Not preloaded: only the Thai page needs to download it.
const anuphan = Anuphan({
  subsets: ["thai"],
  preload: false,
});

const fontFamilies = {
  en: jakarta.style.fontFamily,
  th: `${jakartaLatinOnly.style.fontFamily}, ${anuphan.style.fontFamily}, sans-serif`,
};

const MyApp: AppType = ({ Component, pageProps }) => {
  const { pathname } = useRouter();
  const locale = localeFromRoute(pathname);

  return (
    <LocaleProvider value={locale}>
      <div style={{ fontFamily: fontFamilies[locale] }}>
        <Component {...pageProps} />
      </div>
    </LocaleProvider>
  );
};

export default MyApp;
