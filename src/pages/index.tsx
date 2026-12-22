import { fetchTranslations } from "@/modules/translations/fetch"
import type { GetStaticProps, NextPage } from "next"
import Head from "next/head"
import { useRouter } from "next/router"
import { useTranslation } from "next-i18next/pages"
import HomeContainer from "@/containers/home"
import { contactEmail, externalLinks, siteUrl } from "@/config/site"

// Absolute URLs of the two localized pages.
const pageUrl = { en: `${siteUrl}/`, it: `${siteUrl}/it-IT` }
// Versioned URL: crawlers cache the image by URL, so a redrawn image needs a
// new one (bump `v` on every redraw) or the old one keeps showing. The file
// keeps its name.
const ogImageUrl = `${siteUrl}/images/og-image.jpg?v=5`

const Home: NextPage = () => {
  const { t } = useTranslation("home")
  const { locale } = useRouter()
  const isItalian = locale === "it-IT"
  const canonicalUrl = isItalian ? pageUrl.it : pageUrl.en
  const title = t("title")
  const description = t("description")
  const imageAlt = t("imageAlt")
  // Structured data so search engines can tie the name to the site and profiles
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${pageUrl.en}#person`,
        name: t("welcome.name"),
        jobTitle: t("welcome.job"),
        description,
        url: pageUrl.en,
        // The photo, so search engines put this face, and not a namesake's,
        // with the name. The page itself shows no photo: the result's
        // thumbnail comes from the WebPage below, which points at the logo.
        image: `${siteUrl}/images/profile_picture.png`,
        email: `mailto:${contactEmail}`,
        sameAs: Object.values(externalLinks),
      },
      {
        "@type": "WebSite",
        "@id": `${pageUrl.en}#website`,
        name: "Petomis",
        url: pageUrl.en,
        inLanguage: locale ?? "en-US",
        publisher: { "@id": `${pageUrl.en}#person` },
      },
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        inLanguage: locale ?? "en-US",
        isPartOf: { "@id": `${pageUrl.en}#website` },
        about: { "@id": `${pageUrl.en}#person` },
        // The share image (the "pe" logo): the picture meant for the
        // result's thumbnail, rather than the photo above.
        primaryImageOfPage: { "@type": "ImageObject", url: ogImageUrl, width: 1200, height: 630 },
        thumbnailUrl: ogImageUrl,
      },
    ],
  }
  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonicalUrl} />
        {/* Language-only codes: "it-IT" would target Italy, so English searches from Italy got the Italian page */}
        <link rel="alternate" hrefLang="en" href={pageUrl.en} />
        <link rel="alternate" hrefLang="it" href={pageUrl.it} />
        <link rel="alternate" hrefLang="x-default" href={pageUrl.en} />
        {/* Open Graph metadata */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content="Petomis" />
        <meta
          property="og:image"
          content={ogImageUrl}
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={imageAlt} />
        <meta property="og:locale" content={isItalian ? "it_IT" : "en_US"} />
        <meta property="og:locale:alternate" content={isItalian ? "en_US" : "it_IT"} />
        <meta property="og:type" content="website" />
        {/* Twitter metadata */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@Petomis" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta
          name="twitter:image"
          content={ogImageUrl}
        />
        <meta name="twitter:image:width" content="1200" />
        <meta name="twitter:image:height" content="630" />
        <meta name="twitter:image:alt" content={imageAlt} />
        {/* Icons */}
        <link
          rel="icon"
          type="image/png"
          href="/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <meta name="theme-color" content="#02060d" />
        <meta name="apple-mobile-web-app-title" content="peTomis" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      <HomeContainer />
    </div>
  )
}

export default Home

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await fetchTranslations(locale ?? "en-US", ["common", "home", "jobs"])),
    },
  }
}
