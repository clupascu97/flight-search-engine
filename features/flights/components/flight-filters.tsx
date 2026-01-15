"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { useAppDispatch, useAppSelector } from "@/shared/hooks"
import { X } from "lucide-react"
import { memo, useCallback, type FC } from "react"
import { DEPARTURE_TIME_OPTIONS, PRICE_FILTER_CONFIG, STOPS_OPTIONS } from "../config/filter.config"
import {
  resetFilters,
  setDepartureTime,
  setMaxPrice,
  setStops,
  toggleAirline,
} from "../store/flight.slice"
import { CURRENCY_INFO } from "../types/currency.enums"
import { DepartureTimeFilter, StopsFilter } from "../types/flight.enums"

interface FlightFiltersProps {}

export const FlightFilters: FC<FlightFiltersProps> = memo<FlightFiltersProps>(
  ({}: FlightFiltersProps) => {
    const dispatch = useAppDispatch()
    const filters = useAppSelector((state) => state.flight.filters)
    const availableAirlines = useAppSelector((state) => state.flight.availableAirlines)
    const currency = useAppSelector((state) => state.flight.currency)

    const handleResetFilters = useCallback(() => {
      dispatch(resetFilters())
    }, [dispatch])

    return (
      <Card className="p-6 bg-card border-border sticky top-24">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-lg">Filters</h3>
          <Button variant="ghost" size="sm" onClick={handleResetFilters} className="h-8 text-xs">
            <X className="w-3 h-3 mr-1" />
            Reset
          </Button>
        </div>

        <div className="space-y-6">
          <div>
            <Label className="text-sm font-medium mb-3 block">
              Max Price: {CURRENCY_INFO[currency].symbol}
              {filters.maxPrice}
            </Label>
            <Slider
              value={[filters.maxPrice]}
              onValueChange={(value) => dispatch(setMaxPrice(value[0]))}
              min={PRICE_FILTER_CONFIG.min}
              max={PRICE_FILTER_CONFIG.max}
              step={PRICE_FILTER_CONFIG.step}
              className="mb-2"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>
                {CURRENCY_INFO[currency].symbol}
                {PRICE_FILTER_CONFIG.min}
              </span>
              <span>
                {CURRENCY_INFO[currency].symbol}
                {PRICE_FILTER_CONFIG.max}
              </span>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium mb-3 block">Stops</Label>
            <div className="space-y-2">
              {STOPS_OPTIONS.map((option) => (
                <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="stops"
                    value={option.value}
                    checked={filters.stops === option.value}
                    onChange={() => dispatch(setStops(option.value as StopsFilter))}
                    className="w-4 h-4 text-primary accent-primary"
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium mb-3 block">Airlines</Label>
            {availableAirlines.length > 0 ? (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {availableAirlines.map((airline) => (
                  <label key={airline.code} className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={filters.airlines.includes(airline.code)}
                      onCheckedChange={() => dispatch(toggleAirline(airline.code))}
                    />
                    <span className="text-sm">{airline.name}</span>
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Search for flights to see available airlines
              </p>
            )}
          </div>

          <div>
            <Label className="text-sm font-medium mb-3 block">Departure Time</Label>
            <div className="space-y-2">
              {DEPARTURE_TIME_OPTIONS.map((option) => (
                <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="departureTime"
                    value={option.value}
                    checked={filters.departureTime === option.value}
                    onChange={() => dispatch(setDepartureTime(option.value as DepartureTimeFilter))}
                    className="w-4 h-4 text-primary accent-primary"
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </Card>
    )
  }
)

FlightFilters.displayName = "FlightFilters"
