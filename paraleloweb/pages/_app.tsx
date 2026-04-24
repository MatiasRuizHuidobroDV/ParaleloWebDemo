import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Poppins, Dancing_Script } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-dancing-script",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${poppins.variable} ${dancingScript.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}
