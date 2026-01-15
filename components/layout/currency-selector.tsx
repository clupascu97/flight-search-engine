"use client"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { setCurrency } from "@/features/flights/store/flight.slice"
import { Currency, CURRENCY_INFO } from "@/features/flights/types/currency.enums"
import { useAppDispatch, useAppSelector } from "@/shared/hooks"
import { ChevronDown } from "lucide-react"
import { memo, useCallback, useState, type FC } from "react"

export const CurrencySelector: FC = memo(() => {
  const dispatch = useAppDispatch()
  const currency = useAppSelector((state) => state.flight.currency)
  const [open, setOpen] = useState(false)

  const handleCurrencyChange = useCallback(
    (newCurrency: Currency) => {
      dispatch(setCurrency(newCurrency))
      setOpen(false)
    },
    [dispatch]
  )

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="h-9 gap-2">
          {CURRENCY_INFO[currency].symbol} {currency}
          <ChevronDown className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-48 p-2">
        <div className="space-y-1">
          {Object.values(Currency).map((curr) => (
            <button
              key={curr}
              type="button"
              onClick={() => handleCurrencyChange(curr)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                currency === curr
                  ? "bg-accent text-accent-foreground"
                  : "hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">
                  {CURRENCY_INFO[curr].symbol} {curr}
                </span>
                <span className="text-xs text-muted-foreground">{CURRENCY_INFO[curr].name}</span>
              </div>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
})

CurrencySelector.displayName = "CurrencySelector"
