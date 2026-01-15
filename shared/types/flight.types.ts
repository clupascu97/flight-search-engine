export interface Flight {
  id: string
  airline: string
  airlineCode: string
  flightNumber: string
  departure: {
    time: string
    airport: string
  }
  arrival: {
    time: string
    airport: string
  }
  duration: string
  stops: number
  stopAirports?: Array<{
    airport: string
    arrivalTime: string
    departureTime: string
    layoverDuration: string
  }>
  price: number
}
