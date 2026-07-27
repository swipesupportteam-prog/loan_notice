import * as React from "react"
import Flags from 'react-phone-number-input/flags'

import { cn } from "@/lib/utils"

export function CountrySelect({ value, onChange, options, ...props }: any) {
  // Always use US flag
  const FlagIcon = (Flags as any)['US'];

  return (
    <div
      className="flex gap-2 items-center px-3 border-none bg-transparent h-full rounded-none rounded-l-xl focus-visible:ring-0 shadow-none text-sm font-medium"
    >
      <div className="w-6 h-4 flex shrink-0 rounded-sm overflow-hidden shadow-sm items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>img]:w-full [&>img]:h-full [&>img]:object-cover">
        <FlagIcon title="US" />
      </div>
      <span className="text-slate-600 font-semibold ml-1">+1</span>
    </div>
  )
}
