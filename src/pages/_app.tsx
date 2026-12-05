import { type AppType } from "next/app";
import { Plus_Jakarta_Sans } from "next/font/google";

import "@/styles/globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <div className={jakarta.className}>
      <Component {...pageProps} />
    </div>
  );
};

export default MyApp;
