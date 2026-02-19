import { Star } from "lucide-react";

export function Rating({ rating }: { rating: number }) {
    return (
      <div className="flex items-center gap-1 text-sm">
        <Star size={14} fill="currentColor" className="text-amber-400" />
        <span className="font-semibold text-gray-900">
          {rating > 0 ? rating.toFixed(1) : '—'}
        </span>
      </div>
    )
  }