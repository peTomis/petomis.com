import "../../styles/tailwind.css"
import type { AppProps } from "next/app"
import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google"
import { appWithTranslation } from "next-i18next/pages"

// Downloaded at build time and served from this site: no request to Google
// from visitors, nothing to allow in the CSP, no render-blocking @import.
// All three are variable fonts, so every weight comes from one file.
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" })
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" })

function CustomApp({ Component, pageProps }: AppProps) {
  return (
    // `contents`: the wrapper only carries the font variables and adds no box.
    <div className={`contents ${grotesk.variable} ${manrope.variable} ${mono.variable}`}>
      <Component {...pageProps} />
    </div>
  )
}

export default appWithTranslation(CustomApp)
