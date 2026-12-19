// Hooks
import { useLanguage } from "@/hooks/useLanguage"

// Components
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import Work from "@/components/work"

// Molecules
import HomePageContainer from "@/ui/molecules/home-page-container"

const HomeContainer = () => {
  // Once per page: the header and the footer share it, and it restores the
  // saved language on mount, which must happen only once.
  const [language, setLanguage, languages] = useLanguage()
  const languageState = { language, setLanguage, languages }

  return (
    <HomePageContainer>
      <Hero header={<Header language={languageState} />} />
      <About />
      <Work />
      <Contact />
      <Footer language={languageState} />
    </HomePageContainer>
  )
}

export default HomeContainer
