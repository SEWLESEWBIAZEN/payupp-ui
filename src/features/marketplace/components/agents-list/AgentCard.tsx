import {
  ArrowRight,
  Banknote,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Smartphone,
  Star,
} from "lucide-react"
import { Link } from "react-router-dom"
import { SearchAgent } from "../../lib/types"

// Dummy/placeholder values when API does not provide them (for UI parity with design)
const DUMMY = {
  reviewsCount: 1240,
  location: "Ghana → USA",
  exchangeRate: 0.095,
  fee: 1.5,
  sendAmount: 100,
  sendCurrency: "GHS",
  receiveCurrency: "USD",
  deliveryTime: "15-30 mins",
  verificationLabel: "Premium" as const,
  availableMethods: ["bank_transfer", "cash_pickup", "mobile_money"] as const,
}

function formatCurrency(value: number, code: string) {
  const symbols: Record<string, string> = { USD: "$", GHS: "GHS ", EUR: "€" }
  const symbol = symbols[code] ?? `${code} `
  return `${symbol}${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function AgentCard({ agent }: { agent: SearchAgent }) {
  const displayName = agent.alias || "Agent"
  const isPremium = agent.kyc_level >= 2
  const recipientGets = (DUMMY.sendAmount - DUMMY.fee) * DUMMY.exchangeRate

  return (
    <div className="
    group bg-background text-foreground rounded-xl border border-border 
    hover:border-blue-300 hover:shadow-lg transition-all 
    p-4 sm:p-6 flex flex-col z-0">
      {/* Agent Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="
          w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br 
          from-primary-foreground to-primary rounded-xl flex items-center 
          justify-center text-white font-bold text-base sm:text-lg">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-foreground text-sm sm:text-base">
                {displayName}
              </h3>
              {isPremium && <ShieldCheck size={14} className="text-primary" />}
            </div>
            <div className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground mt-0.5">
              <Star size={12} fill="currentColor" className="text-primary" />
              <span className="font-semibold">
                {agent.rating > 0 ? agent.rating.toFixed(1) : "—"}
              </span>
              <span className="text-foreground/70">({DUMMY.reviewsCount})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-4">
        <MapPin size={14} className="text-foreground/70" />
        <span>{DUMMY.location}</span>
      </div>

      {/* Exchange rate & fee box */}
      <div className="bg-gray-50 dark:bg-muted rounded-lg p-3 sm:p-4 mb-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs sm:text-sm text-muted-foreground">Exchange rate</span>
          <span className="text-base sm:text-lg font-bold text-foreground">
            1 {DUMMY.sendCurrency} = {DUMMY.exchangeRate} {DUMMY.receiveCurrency}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm text-muted-foreground">Fee</span>
          <span className="text-xs sm:text-sm font-semibold text-foreground">
            {formatCurrency(DUMMY.fee, DUMMY.sendCurrency)}
          </span>
        </div>
        <div className="border-t border-border mt-2 sm:mt-3 pt-2 sm:pt-3">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-medium text-muted-foreground">
              Recipient gets
            </span>
            <span className="text-lg sm:text-xl font-bold text-slate-100">
              {formatCurrency(recipientGets, DUMMY.receiveCurrency)}
            </span>
          </div>
        </div>
      </div>

      {/* Delivery & verification */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
          <Clock size={14} className="text-muted-foreground" />
          <span>{DUMMY.deliveryTime}</span>
        </div>
        <div className="flex items-center gap-2 text-xs sm:text-sm text-foreground">
          <CheckCircle2 size={14} className="text-slate-100" />
          <span>{isPremium ? "Premium" : "Verified"}</span>
        </div>
      </div>

      {/* Payout methods */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {DUMMY.availableMethods.includes("bank_transfer") && (
          <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
            <Building2 size={12} />
            Bank
          </div>
        )}
        {DUMMY.availableMethods.includes("cash_pickup") && (
          <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
            <Banknote size={12} />
            Cash
          </div>
        )}
        {DUMMY.availableMethods.includes("mobile_money") && (
          <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
            <Smartphone size={12} />
            Mobile
          </div>
        )}
      </div>

      {/* Select agent */}
      <Link
        to={`/agent-profile?alias=${encodeURIComponent(agent.alias)}`}
        className="mt-auto w-full bg-primary text-slate-100 hover:text-primary text-base sm:text-lg font-semibold py-3 rounded-lg hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
      >
        Select agent
        <ArrowRight size={16} />
      </Link>
    </div>
  )
}