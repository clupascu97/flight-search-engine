import type { FlightSearchParams } from "@/features/flights/api/amadeus.api"
import type { Airline } from "@/shared/types"
import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { PRICE_FILTER_CONFIG } from "../config/filter.config"
import { Currency } from "../types/currency.enums"
import { DepartureTimeFilter, SortBy, StopsFilter } from "../types/flight.enums"

export interface FlightFilters {
  maxPrice: number
  stops: StopsFilter
  airlines: string[]
  departureTime: DepartureTimeFilter
}

interface FlightState {
  filters: FlightFilters
  sortBy: SortBy
  currentSearchParams: FlightSearchParams | null
  availableAirlines: Airline[]
  currency: Currency
}

const initialState: FlightState = {
  filters: {
    maxPrice: PRICE_FILTER_CONFIG.max,
    stops: StopsFilter.ANY,
    airlines: [],
    departureTime: DepartureTimeFilter.ANY,
  },
  sortBy: SortBy.PRICE,
  currentSearchParams: null,
  availableAirlines: [],
  currency: Currency.USD,
}

const flightSlice = createSlice({
  name: "flight",
  initialState,
  reducers: {
    setCurrentSearchParams: (state, action: PayloadAction<FlightSearchParams | null>) => {
      state.currentSearchParams = action.payload
    },
    setMaxPrice: (state, action: PayloadAction<number>) => {
      state.filters.maxPrice = action.payload
    },
    setStops: (state, action: PayloadAction<FlightFilters["stops"]>) => {
      state.filters.stops = action.payload
    },
    toggleAirline: (state, action: PayloadAction<string>) => {
      const airline = action.payload
      const index = state.filters.airlines.indexOf(airline)
      if (index > -1) {
        state.filters.airlines.splice(index, 1)
      } else {
        state.filters.airlines.push(airline)
      }
    },
    setDepartureTime: (state, action: PayloadAction<FlightFilters["departureTime"]>) => {
      state.filters.departureTime = action.payload
    },
    setSortBy: (state, action: PayloadAction<FlightState["sortBy"]>) => {
      state.sortBy = action.payload
    },
    resetFilters: (state) => {
      state.filters = initialState.filters
    },
    setAvailableAirlines: (state, action: PayloadAction<Airline[]>) => {
      state.availableAirlines = action.payload
    },
    setCurrency: (state, action: PayloadAction<Currency>) => {
      state.currency = action.payload
    },
  },
})

export const {
  setCurrentSearchParams,
  setMaxPrice,
  setStops,
  toggleAirline,
  setDepartureTime,
  setSortBy,
  resetFilters,
  setAvailableAirlines,
  setCurrency,
} = flightSlice.actions

export default flightSlice.reducer
