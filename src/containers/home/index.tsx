// Hooks
import { useLanguage } from "@/hooks/useLanguage"
import useIsMailShortcutVisible from "@/hooks/useIsMailShortcutVisible"

// Components
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import Projects from "@/components/projects"

// Molecules
import HomePageContainer from "@/ui/molecules/home-page-container"
import MailShortcut from "@/ui/molecules/mail-shortcut"

const HomeContainer = () => {
  const isMailShortcutVisible = useIsMailShortcutVisible()
  // Once per page: the header and the footer share it, and it restores the
  // saved language on mount, which must happen only once.
  const [language, setLanguage, languages] = useLanguage()
  const languageState = { language, setLanguage, languages }

  return (
    <HomePageContainer>
      <Hero header={<Header language={languageState} />} />
      <About />
      <Projects />
      <Contact />
      <Footer language={languageState} />
      <MailShortcut visible={isMailShortcutVisible} />
    </HomePageContainer>
  )
}

export default HomeContainer
