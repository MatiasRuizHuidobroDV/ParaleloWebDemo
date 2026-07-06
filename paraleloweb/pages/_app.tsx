import "@/styles/globals.css";
import type { AppProps } from "next/app";
import localFont from "next/font/local";
import { Poppins, Caveat } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const feltTipWoman = localFont({
  src: "../public/fonts/felt-tip-woman/felt-tip-woman-regular.woff2",
  variable: "--font-felt-tip-woman",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-eds-market",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${poppins.variable} ${feltTipWoman.variable} ${caveat.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}
