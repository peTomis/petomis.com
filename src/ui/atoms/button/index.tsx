import { cn } from "@/utils/cn"

interface Props {
  children: React.ReactNode
  type?: "button" | "submit"
  disabled?: boolean
  onClick?: () => void
  className?: string
}

/**
 * The page's one filled button: a foam pill with night text (Send
 * message). Everything else that acts is a trail link.
 */
const Button = ({ children, type = "button", disabled, onClick, className }: Props) => (
  <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className={cn(
      "inline-flex items-center justify-center min-h-[52px] px-[34px] rounded-full bg-foam text-night font-sora text-[15px] font-semibold transition-colors duration-300 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-foam",
      className
    )}
  >
    {children}
  </button>
)

export default Button
