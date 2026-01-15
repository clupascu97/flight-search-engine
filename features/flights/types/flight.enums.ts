export enum StopsFilter {
  ANY = "any",
  NONSTOP = "nonstop",
  ONE_STOP = "1stop",
  TWO_PLUS_STOPS = "2+stops",
}

export enum DepartureTimeFilter {
  ANY = "any",
  MORNING = "morning",
  AFTERNOON = "afternoon",
  EVENING = "evening",
}

export enum SortBy {
  PRICE = "price",
  DURATION = "duration",
  DEPARTURE = "departure",
}

export enum TripType {
  ROUNDTRIP = "roundtrip",
  ONEWAY = "oneway",
}
