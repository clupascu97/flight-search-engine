"use client"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useSearchAirportsQuery } from "@/features/flights/api/amadeus.api"
import { cn } from "@/lib/utils"
import { useDebounce } from "@/shared/hooks/use-debounce"
import { Airport } from "@/shared/types/airport.types"
import { Check, MapPin, Plane } from "lucide-react"
import { memo, useMemo, useState, type FC } from "react"

interface AirportAutocompleteProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  label?: string
}

export const AirportAutocomplete: FC<AirportAutocompleteProps> = memo<AirportAutocompleteProps>(
  ({ value, onChange, placeholder = "Search airport...", label }: AirportAutocompleteProps) => {
    const [open, setOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState("")

    const debouncedSearchQuery = useDebounce(searchQuery, 300)

    const { data, isLoading } = useSearchAirportsQuery(debouncedSearchQuery, {
      skip: debouncedSearchQuery.length < 2,
    })

    const airports = useMemo(() => data?.data || [], [data])
    const selectedAirport = useMemo(
      () => airports.find((airport: Airport) => airport.iataCode === value),
      [airports, value]
    )

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between bg-background border-border h-9 px-3 font-normal"
          >
            <div className="flex items-center gap-2 overflow-hidden">
              <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
              {selectedAirport ? (
                <div className="flex items-center gap-2 overflow-hidden">
                  <span className="font-semibold">{selectedAirport.iataCode}</span>
                  <span className="text-muted-foreground truncate text-sm">
                    {selectedAirport.name}, {selectedAirport.address.cityName}
                  </span>
                </div>
              ) : (
                <span className="text-muted-foreground">{value || placeholder}</span>
              )}
            </div>
            <Plane className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[400px] p-0" align="start">
          <Command shouldFilter={false}>
            <CommandInput
              placeholder={placeholder}
              value={searchQuery}
              onValueChange={setSearchQuery}
            />
            <CommandList>
              {isLoading && <CommandEmpty>Searching airports...</CommandEmpty>}
              {!isLoading && searchQuery.length < 2 && (
                <CommandEmpty>Type at least 2 characters to search</CommandEmpty>
              )}
              {!isLoading && searchQuery.length >= 2 && airports.length === 0 && (
                <CommandEmpty>No airports found</CommandEmpty>
              )}
              {airports.length > 0 && (
                <CommandGroup>
                  {airports.map((airport) => (
                    <CommandItem
                      key={airport.id}
                      value={airport.iataCode}
                      onSelect={(currentValue) => {
                        onChange(currentValue.toUpperCase())
                        setOpen(false)
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          value === airport.iataCode ? "opacity-100" : "opacity-0"
                        )}
                      />
                      <div className="flex flex-col flex-1 overflow-hidden">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{airport.iataCode}</span>
                          <span className="text-sm truncate">{airport.name}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {airport.address.cityName}, {airport.address.countryName}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    )
  }
)

AirportAutocomplete.displayName = "AirportAutocomplete"
