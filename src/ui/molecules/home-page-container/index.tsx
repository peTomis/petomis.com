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
    <main className="relative flex flex-col overflow-x-clip font-sora text-ink-body">
      {/* On phones and portrait screens the glow fades in below the top
          edge, so that edge is exactly the page background: iOS paints the
          status bar in that flat colour (theme-color), and any glow there
          meets it in a visible seam. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-[-1] h-[700px] pointer-events-none bg-[radial-gradient(1200px_700px_at_70%_0,theme(colors.deep),transparent_70%)] [mask-image:linear-gradient(to_bottom,transparent,#000_140px)] split:[mask-image:none]"
      />
      {children}
    </main>
  )
}

export default HomePageContainer
