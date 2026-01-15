import { DepartureTimeFilter, StopsFilter } from "../types/flight.enums"

export interface FilterOption {
  value: string
  label: string
}

export const STOPS_OPTIONS: FilterOption[] = [
  { value: StopsFilter.ANY, label: "Any number of stops" },
  { value: StopsFilter.NONSTOP, label: "Nonstop only" },
  { value: StopsFilter.ONE_STOP, label: "1 stop or fewer" },
  { value: StopsFilter.TWO_PLUS_STOPS, label: "2+ stops" },
]

export const DEPARTURE_TIME_OPTIONS: FilterOption[] = [
  { value: DepartureTimeFilter.ANY, label: "Any time" },
  { value: DepartureTimeFilter.MORNING, label: "Morning (6am - 12pm)" },
  { value: DepartureTimeFilter.AFTERNOON, label: "Afternoon (12pm - 6pm)" },
  { value: DepartureTimeFilter.EVENING, label: "Evening (6pm - 12am)" },
]

export const PRICE_FILTER_CONFIG = {
  min: 0,
  max: 2000,
  step: 50,
}
