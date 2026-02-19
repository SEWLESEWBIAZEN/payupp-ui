import { Link, useSearchParams } from "react-router-dom"
import { formatCurrency } from "../../lib/utils"
import { ArrowLeft, Filter } from "lucide-react"
import type { PayoutMethod } from "../../lib/types"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

/** Sentinel for "All" in Radix Select (empty string is reserved for clearing). */
const ALL_VALUE = "__all__"

const PAYOUT_OPTIONS: { value: "" | PayoutMethod; label: string }[] = [
  { value: "", label: "All payout methods" },
  { value: "bank_transfer", label: "Bank transfer" },
  { value: "cash_pickup", label: "Cash pickup" },
  { value: "mobile_money", label: "Mobile money" },
]

export type StatusFilterValue = "" | "verified" | "premium" | "open"

const STATUS_OPTIONS: { value: StatusFilterValue; label: string }[] = [
  { value: "", label: "All statuses" },
  { value: "verified", label: "Verified" },
  { value: "premium", label: "Premium" },
]

export function PageHeader({
  amount,
  from,
  to,
}: {
  amount: string
  from: string
  to: string
}) {
  const [searchParams, setSearchParams] = useSearchParams()

  const payoutMethod = (searchParams.get("payoutMethod") ?? "") as "" | PayoutMethod
  const status = (searchParams.get("status") ?? "") as StatusFilterValue

  const handlePayoutChange = (v: string) => {
    const next = new URLSearchParams(searchParams)
    const val = v === ALL_VALUE ? ("" as "" | PayoutMethod) : (v as PayoutMethod)
    if (val) next.set("payoutMethod", val)
    else next.delete("payoutMethod")
    setSearchParams(next, { replace: true })
  }

  const handleStatusChange = (v: string) => {
    const next = new URLSearchParams(searchParams)
    const val = v === ALL_VALUE ? ("" as StatusFilterValue) : (v as StatusFilterValue)
    if (val) next.set("status", val)
    else next.delete("status")
    setSearchParams(next, { replace: true })
  }

  return (
    <div className="bg-slate-100  dark:bg-black/80 text-deep-navy dark:text-white border-b border-border flex flex-col md:flex-row gap-4 p-2 rounded-lg">
      <div className="flex flex-col gap-2 min-w-0" >
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-xs font-medium text-foreground/70 hover:text-foreground transition text-blue-500"
        >
          <ArrowLeft size={16} />
          Back to marketplace
        </Link>

        <div className="text-xs text-foreground font-medium bg-muted/50 rounded-md p-2 w-fit px-4 py-1">
          <span className="text-slate-100">Sending</span>{" "}
          <span className="font-semibold text-slate-100">
            {formatCurrency(parseFloat(amount), from)}
          </span>{" "}
          <span className="mx-1 text-slate-100">→</span>
          <span className="font-semibold text-slate-100">{to}</span>
        </div>
      </div>

      {/* Filters - horizontally scrollable when needed */}
      <div className="overflow-x-auto overflow-y-hidden -mx-1 px-1">
        <div className="flex flex-wrap items-center gap-3 min-w-max py-1">
          <div className="flex items-center gap-2 text-foreground font-medium shrink-0">
            <Filter size={16} className="shrink-0" />
            <span className="text-sm font-medium">Filters</span>
          </div>
          <label className="flex items-center gap-2 text-sm text-foreground/70 shrink-0">
            <span className="shrink-0">Payout method:</span>
            <Select
              value={payoutMethod || ALL_VALUE}
              onValueChange={handlePayoutChange}
            >
              <SelectTrigger className="
              h-8 min-w-[12rem] px-3 py-1.5 text-xs font-normal 
              rounded-md bg-background text-foreground border border-input dark:hover:bg-black/80 hover:bg-white/80">
                <SelectValue placeholder="All payout methods" />
              </SelectTrigger>
              <SelectContent side="top" sideOffset={4} className="z-[100] rounded-md bg-background text-foreground">
                {PAYOUT_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value || "all"} value={opt.value || ALL_VALUE} className="hover:bg-background/80">
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>
          <label className="flex items-center gap-2 text-sm text-foreground/70 shrink-0">
            <span className="shrink-0">Status:</span>
            <Select value={status || ALL_VALUE} onValueChange={handleStatusChange}>
              <SelectTrigger className="h-8 min-w-[12rem] px-3 py-1.5 text-xs font-normal rounded-md bg-background text-foreground border border-input dark:hover:bg-black/80 hover:bg-white/80">
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent side="top" sideOffset={4} className="z-[100] rounded-md bg-background text-foreground">
                {STATUS_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value || "all"} value={opt.value || ALL_VALUE} className="hover:bg-background/80 ">
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>
        </div>
      </div>
    </div>
  )
}