import { ReactNode, useEffect, useRef, useState } from "react"

// Syntax colours used in the "under the hood" layer.
const kw = (text: string) => <span className="text-[#C792EA]">{text}</span>
const str = (text: string) => <span className="text-[#A5E3A0]">{text}</span>
const dim = (text: string) => <span className="text-[#56657F]">{text}</span>
const route = (text: string) => <span className="text-[#5CC3FF]">{text}</span>
const ok = (text: string) => <span className="text-[#34D399]">{text}</span>

const Line = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={className ?? "m-0"}>{children}</p>
)

const Field = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="m-0 mb-1 text-[12px] text-[#5B6B85]">{label}</p>
    <div className="px-3 py-[11px] rounded-[10px] border border-[#DCE4F0] text-[14px]">
      {value}
    </div>
  </div>
)

const Activity = ({ label, amount, positive }: { label: string; amount: string; positive?: boolean }) => (
  <div className="flex justify-between px-3 py-[10px] rounded-[10px] bg-[#F1F5FB] text-[14px]">
    <span>{label}</span>
    <b className={positive ? "text-[#16A34A] tabular-nums" : "tabular-nums"}>{amount}</b>
  </div>
)

/** The product as the user sees it: a business banking dashboard. */
const DesktopSurface = () => (
  <div className="absolute inset-0 bg-white text-[#0B1424] font-manrope">
    <div className="h-[60px] flex items-center justify-between px-6 border-b border-[#E3E9F3]">
      <span className="font-grotesk text-[20px] font-bold">Business account</span>
      <span className="text-[13px] text-[#5B6B85]">EUR</span>
    </div>
    <div className="absolute left-6 top-20 w-[450px]">
      <p className="m-0 text-[13px] text-[#5B6B85]">Available balance</p>
      <p className="m-0 mt-[2px] font-grotesk text-[40px] font-bold tracking-[-0.03em] tabular-nums">
        € 48,210.40
      </p>
      <svg viewBox="0 0 450 150" width="450" height="150" className="block mt-2">
        <path
          d="M0 120 L40 112 L80 116 L120 96 L160 100 L200 78 L240 84 L280 60 L320 66 L360 44 L400 50 L450 26 L450 150 L0 150 Z"
          fill="#E6F4FF"
        />
        <path
          d="M0 120 L40 112 L80 116 L120 96 L160 100 L200 78 L240 84 L280 60 L320 66 L360 44 L400 50 L450 26"
          fill="none"
          stroke="#1EA7FF"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="450" cy="26" r="5" fill="#1EA7FF" />
      </svg>
      <p className="m-0 mt-[18px] mb-2 text-[13px] font-bold">Recent activity</p>
      <div className="flex flex-col gap-[6px]">
        <Activity label="Stripe payout" amount="+ € 3,120.00" positive />
        <Activity label="AWS invoice" amount="− € 412.18" />
        <Activity label="Payroll" amount="− € 8,400.00" />
      </div>
    </div>
    <div className="absolute left-[498px] top-20 bottom-6 w-[258px] flex flex-col gap-3">
      <p className="m-0 font-bold text-[15px]">Send payment</p>
      <Field label="To" value="Studio Rossi" />
      <Field label="Amount" value="€ 1,250.00" />
      <Field label="Reference" value="Invoice 2026-114" />
      <div className="mt-auto p-[15px] rounded-xl text-center font-extrabold text-white bg-electric">
        Send payment
      </div>
    </div>
  </div>
)

/** What runs underneath: API calls, SQL, validation, infrastructure. */
const DesktopUnderneath = () => (
  <CodeLayer className="lens-reveal text-[12.5px]" path="// apps/dashboard/">
    <div className="absolute left-6 top-20 w-[450px]">
      <Line>{route("GET /api/accounts/acc_9f2/balance")} {ok("200")} {dim("41ms")}</Line>
      <Line>{'{ "available": 4821040, "currency": '}{str('"EUR"')}{" } "}{dim("// cents")}</Line>
      <Line className="m-0 mt-[14px]">{kw("SELECT")} date_trunc({str("'day'")}, booked_at) {kw("AS")} day,</Line>
      <Line>{" ".repeat(7)}SUM(amount) {kw("AS")} net</Line>
      <Line>{kw("FROM")} ledger_entries {kw("WHERE")} account_id = $1</Line>
      <Line>{kw("GROUP BY")} day {kw("ORDER BY")} day;</Line>
      <Line>{dim("-- index: (account_id, booked_at)")}</Line>
      <Line className="m-0 mt-[22px]">{kw("const")} {"{ data }"} = useQuery([{str("'tx'")}, id],</Line>
      <Line>{"  "}() =&gt; api.transactions.list(id));</Line>
      <Line>{dim("// webhook stripe.payout.paid writes to the ledger")}</Line>
      <Line>ledger.append({"{ amount: +312000, source: "}{str("'stripe'")}{" })"}</Line>
    </div>
    <div className="absolute left-[498px] top-20 w-[258px]">
      <Line>{kw("const")} Transfer = z.object({"{"}</Line>
      <Line>{"  "}to: z.string().min(1),</Line>
      <Line>{"  "}iban: z.string().regex(IBAN),</Line>
      <Line>{"  "}amount: z.number().positive(),</Line>
      <Line>{"  "}reference: z.string().max(140),</Line>
      <Line>{"});"}</Line>
      <Line className="m-0 mt-[10px]">{dim("// validated on client and server")}</Line>
    </div>
    <div className="absolute left-[498px] bottom-6 w-[258px]">
      <Line>{route("POST /api/transfers")}</Line>
      <Line>{ok("201 Created")} {dim("88ms")}</Line>
      <Line>idempotency-key: 7c1e</Line>
      <Line>queue transfers.out {str("ack")}</Line>
      <Line>pod transfers-api {str("Running")}</Line>
    </div>
  </CodeLayer>
)

/** Dark "code" layer shared by both stages: grid background and file tab. */
const CodeLayer = ({
  className,
  path,
  children,
}: {
  className: string
  path: string
  children: ReactNode
}) => (
  <div
    className={`${className} absolute inset-0 bg-[#070D1A] text-[#C8D6EA] font-mono leading-[1.7]`}
  >
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "linear-gradient(rgba(92,195,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(92,195,255,0.07) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    />
    <div className="relative h-[60px] flex items-center px-6 border-b border-[#5CC3FF]/15 text-[#5CC3FF]">
      {dim(path)}account.tsx
    </div>
    {children}
  </div>
)

/** Mobile app as the user sees it: a personal banking home screen. */
const MobileSurface = () => {
  const actions = ["Send", "Request", "Cards"]
  const today = [
    { label: "Spotify", amount: "− € 9.99", color: "#1DB954" },
    { label: "Salary", amount: "+ € 2,100.00", color: "#1EA7FF", positive: true },
    { label: "Coffee", amount: "− € 2.40", color: "#F59E0B" },
  ]
  return (
    <div className="absolute inset-0 bg-white text-[#0B1424] font-manrope px-[18px] pt-10 box-border">
      <div className="flex items-center justify-between h-10">
        <span className="font-grotesk text-[18px] font-bold">Hi, Sara</span>
        <span className="w-8 h-8 rounded-full bg-[#FCA5A5]" />
      </div>
      <div className="mt-[14px] p-[18px] rounded-[20px] bg-[#0B1424] text-white">
        <p className="m-0 text-[12px] text-ink-label">Balance</p>
        <p className="m-0 mt-1 font-grotesk text-[30px] font-bold tracking-[-0.03em]">€ 2,480.15</p>
        <p className="m-0 mt-2 text-[11px] text-ink-label">Main account, EUR</p>
      </div>
      <div className="mt-[18px] flex gap-2">
        {actions.map((action) => (
          <div key={action} className="flex-1 flex flex-col items-center gap-[6px]">
            <span className="w-11 h-11 rounded-[14px] bg-[#E6F4FF] grid place-items-center">
              <span className="w-[14px] h-[14px] rounded-[4px] bg-electric" />
            </span>
            <span className="text-[11px] font-bold">{action}</span>
          </div>
        ))}
      </div>
      <p className="m-0 mt-[18px] mb-[2px] text-[13px] font-bold">Today</p>
      {today.map((item) => (
        <div key={item.label} className="flex items-center gap-[10px] py-[9px] border-b border-[#EEF2F8]">
          <span className="w-[30px] h-[30px] rounded-[9px]" style={{ background: item.color }} />
          <span className="flex-1 text-[13px] font-semibold">{item.label}</span>
          <b className={`text-[13px] tabular-nums ${item.positive ? "text-[#16A34A]" : ""}`}>
            {item.amount}
          </b>
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 h-[62px] border-t border-[#EEF2F8] flex justify-around items-center">
        <span className="w-[22px] h-[22px] rounded-[7px] bg-electric" />
        <span className="w-[22px] h-[22px] rounded-[7px] bg-[#D5DDEA]" />
        <span className="w-[22px] h-[22px] rounded-[7px] bg-[#D5DDEA]" />
        <span className="w-[22px] h-[22px] rounded-[7px] bg-[#D5DDEA]" />
      </div>
    </div>
  )
}

// Lines of the mobile code layer, each pinned at its own top offset (px).
const MOBILE_CODE: [number, ReactNode][] = [
  [48, <>{route("GET /api/me")} {ok("200")} {dim("32ms")}</>],
  [104, <>{'{ "balance": 248015,'}</>],
  [122, <>{'  "currency": '}{str('"EUR"')}{" }"}</>],
  [140, dim("// cents, cached 30s")],
  [160, dim("// Flutter, one codebase")],
  [178, dim("// for iOS and Android")],
  [236, route("POST /api/transfers")],
  [254, <>{ok("201")} idempotency-key</>],
  [272, dim("// tap twice, pay once")],
  [330, <>useInfiniteQuery({str("'tx'")})</>],
  [350, dim("// push: payment.received")],
  [370, dim("// offline: last 50 cached")],
  [390, <>ws.on({str("'tx.created'")})</>],
  [548, <>pod accounts-api {str("Running")}</>],
  [566, dim("eks, eu-south-1")],
]

/** What runs underneath the mobile app. */
const MobileUnderneath = () => (
  <div className="lens-reveal-m absolute inset-0 bg-[#070D1A] text-[#C8D6EA] font-mono text-[11px] leading-[1.6]">
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "linear-gradient(rgba(92,195,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(92,195,255,0.07) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    />
    {MOBILE_CODE.map(([top, content]) => (
      <p key={top} className="absolute left-[18px] right-[14px] m-0" style={{ top }}>
        {content}
      </p>
    ))}
  </div>
)

const LENS_GRADIENT =
  "radial-gradient(circle at 30% 24%, rgba(255,255,255,0.42), rgba(255,255,255,0.05) 22%, rgba(30,167,255,0) 60%, rgba(92,195,255,0.28))"

/** The glass lens drawn over the revealed circle. */
const Lens = ({ className, size, shadow }: { className: string; size: number; shadow: string }) => (
  <div
    className={`${className} absolute left-0 top-0 rounded-full pointer-events-none`}
    style={{ width: size, height: size, backgroundImage: LENS_GRADIENT, boxShadow: shadow }}
  />
)

/** Draws children at a fixed native size, scaled down to the container width. */
const Stage = ({
  width,
  height,
  label,
  className,
  frameClassName,
  children,
}: {
  width: number
  height: number
  label: string
  className: string
  frameClassName: string
  children: ReactNode
}) => {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const update = () => {
      // Hidden (display: none) stages report 0: keep the last scale.
      if (el.clientWidth > 0) setScale(Math.min(1, el.clientWidth / width))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [width])

  return (
    <div
      ref={wrapRef}
      className={`relative w-full ${className}`}
      style={{ maxWidth: width, aspectRatio: `${width} / ${height}` }}
    >
      <div
        role="img"
        aria-label={label}
        className={`absolute left-0 top-0 origin-top-left box-border ${frameClassName}`}
        style={{ width, height, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  )
}

interface Props {
  label: string
  mobileLabel: string
}

/**
 * Hero visual: the product with a glass lens drifting over it that reveals
 * the code, queries and infrastructure running underneath. Whenever the
 * hero is stacked (phones, any portrait viewport) it shows the mobile app in
 * a phone frame; the two-column layout gets the desktop dashboard. The
 * switch is pure CSS so the server-rendered markup is right on first paint.
 * `data-nosnippet` keeps the mock amounts out of search results: Google read
 * "€ 2,480.15" as a price and showed it under the site's result.
 */
const LensStage = ({ label, mobileLabel }: Props) => (
  <>
    <Stage
      width={320}
      height={620}
      label={mobileLabel}
      className="split:hidden"
      frameClassName="p-[10px] rounded-[48px] bg-[#1A2540] shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_50px_100px_-30px_rgba(30,167,255,0.5)]"
    >
      <div aria-hidden="true" data-nosnippet className="relative w-[300px] h-[600px] rounded-[38px] overflow-hidden">
        <MobileSurface />
        <MobileUnderneath />
        <Lens
          className="lens-glass-m"
          size={176}
          shadow="inset 0 0 0 1.5px rgba(255,255,255,0.55), inset 0 0 24px rgba(255,255,255,0.18), inset -12px -18px 36px rgba(30,167,255,0.35), 0 20px 40px -14px rgba(0,0,0,0.6), 0 0 0 8px rgba(255,255,255,0.06)"
        />
      </div>
    </Stage>
    <Stage
      width={780}
      height={540}
      label={label}
      className="hidden split:block"
      frameClassName="rounded-[26px] overflow-hidden shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_60px_120px_-40px_rgba(30,167,255,0.45)]"
    >
      <div aria-hidden="true" data-nosnippet>
        <DesktopSurface />
        <DesktopUnderneath />
        <Lens
          className="lens-glass"
          size={300}
          shadow="inset 0 0 0 1.5px rgba(255,255,255,0.55), inset 0 0 30px rgba(255,255,255,0.18), inset -18px -26px 50px rgba(30,167,255,0.35), 0 30px 60px -20px rgba(0,0,0,0.6), 0 0 0 10px rgba(255,255,255,0.06)"
        />
      </div>
    </Stage>
  </>
)

export default LensStage
