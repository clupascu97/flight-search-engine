import { TripType } from "./flight.enums"

export interface SearchState {
  origin: string
  destination: string
  departureDate: string
  returnDate: string
  passengers: number
  tripType: TripType
}
