"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { FlightSearchParams } from "@/features/flights/api/amadeus.api"
import { useLazySearchFlightsQuery } from "@/features/flights/api/amadeus.api"
import { useAppDispatch, useAppSelector } from "@/shared/hooks"
import { yupResolver } from "@hookform/resolvers/yup"
import dayjs from "dayjs"
import { Calendar, Search, Users } from "lucide-react"
import { memo, useCallback, type FC } from "react"
import { Controller, useForm } from "react-hook-form"
import { setCurrentSearchParams } from "../store/flight.slice"
import { TripType } from "../types/flight.enums"
import { AirportAutocomplete } from "./airport-autocomplete"
import { flightSearchSchema, type FlightSearchFormData } from "./flight-search-form.schema"

const getTodayDate = (): string => {
  return dayjs().format("YYYY-MM-DD")
}

export const FlightSearchForm: FC = memo(() => {
  const dispatch = useAppDispatch()
  const currency = useAppSelector((state) => state.flight.currency)
  const [triggerSearch, { isLoading }] = useLazySearchFlightsQuery()

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { isValid },
  } = useForm<FlightSearchFormData>({
    resolver: yupResolver(flightSearchSchema),
    mode: "onChange",
    defaultValues: {
      origin: "",
      destination: "",
      departureDate: getTodayDate(),
      returnDate: "",
      passengers: 1,
      tripType: TripType.ROUNDTRIP,
    },
  })

  const tripType = watch("tripType")

  const handleRoundTripClick = useCallback(() => {
    setValue("tripType", TripType.ROUNDTRIP, { shouldValidate: true })
  }, [setValue])

  const handleOneWayClick = useCallback(() => {
    setValue("tripType", TripType.ONEWAY, { shouldValidate: true })
    setValue("returnDate", "", { shouldValidate: true })
  }, [setValue])

  const onSubmit = useCallback(
    (data: FlightSearchFormData) => {
      const searchParams: FlightSearchParams = {
        originLocationCode: data.origin,
        destinationLocationCode: data.destination,
        departureDate: data.departureDate,
        adults: data.passengers,
        currencyCode: currency,
        ...(data.tripType === TripType.ROUNDTRIP && { returnDate: data.returnDate }),
      }
      dispatch(setCurrentSearchParams(searchParams))
      triggerSearch(searchParams)
    },
    [dispatch, triggerSearch, currency]
  )

  return (
    <Card className="p-6 mb-8 bg-card border-border">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex gap-4 mb-6">
          <Button
            type="button"
            variant={tripType === TripType.ROUNDTRIP ? "default" : "outline"}
            onClick={handleRoundTripClick}
            size="sm"
          >
            Round Trip
          </Button>
          <Button
            type="button"
            variant={tripType === TripType.ONEWAY ? "default" : "outline"}
            onClick={handleOneWayClick}
            size="sm"
          >
            One Way
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="space-y-2">
            <Label htmlFor="origin" className="text-sm font-medium">
              From
            </Label>
            <Controller
              name="origin"
              control={control}
              render={({ field }) => (
                <AirportAutocomplete
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Search origin airport..."
                />
              )}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="destination" className="text-sm font-medium">
              To
            </Label>
            <Controller
              name="destination"
              control={control}
              render={({ field }) => (
                <AirportAutocomplete
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Search destination airport..."
                />
              )}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="departure" className="text-sm font-medium">
              Departure
            </Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Controller
                name="departureDate"
                control={control}
                render={({ field }) => (
                  <Input
                    id="departure"
                    type="date"
                    {...field}
                    className="pl-10 bg-background border-border"
                  />
                )}
              />
            </div>
          </div>

          {tripType === TripType.ROUNDTRIP && (
            <div className="space-y-2">
              <Label htmlFor="return" className="text-sm font-medium">
                Return
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Controller
                  name="returnDate"
                  control={control}
                  render={({ field }) => (
                    <Input
                      id="return"
                      type="date"
                      {...field}
                      className="pl-10 bg-background border-border"
                    />
                  )}
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="passengers" className="text-sm font-medium">
              Passengers
            </Label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Controller
                name="passengers"
                control={control}
                render={({ field }) => (
                  <Input
                    id="passengers"
                    type="number"
                    min="1"
                    max="9"
                    {...field}
                    onChange={(e) => field.onChange(Number.parseInt(e.target.value))}
                    className="pl-10 bg-background border-border"
                  />
                )}
              />
            </div>
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full md:w-auto"
          disabled={isLoading || !isValid}
        >
          <Search className="w-4 h-4 mr-2" />
          {isLoading ? "Searching..." : "Search Flights"}
        </Button>
      </form>
    </Card>
  )
})

FlightSearchForm.displayName = "FlightSearchForm"
