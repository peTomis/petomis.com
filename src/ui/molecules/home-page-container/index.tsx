interface Props {
  children?: React.ReactNode
}

/**
 * Page shell: the night ground with the lit water of the deep at the top,
 * in Sora. The glow sits on the page itself (not fixed), so it stays with
 * the hero as the page scrolls.
 */
const HomePageContainer: React.FC<Props> = ({ children }) => {
  return (
    <main className="relative flex flex-col overflow-x-clip font-sora text-ink-body bg-[radial-gradient(1200px_700px_at_70%_0,theme(colors.deep),transparent_70%)]">
      {children}
    </main>
  )
}

export default HomePageContainer
