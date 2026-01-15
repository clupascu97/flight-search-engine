import * as yup from "yup"
import { TripType } from "../types/flight.enums"

export const flightSearchSchema = yup.object().shape({
  origin: yup.string().required("Origin is required"),
  destination: yup.string().required("Destination is required"),
  departureDate: yup.string().required("Departure date is required"),
  returnDate: yup.string().when("tripType", {
    is: TripType.ROUNDTRIP,
    then: (schema) => schema.required("Return date is required for round trip"),
    otherwise: (schema) => schema,
  }),
  passengers: yup
    .number()
    .min(1, "At least 1 passenger is required")
    .max(9, "Maximum 9 passengers")
    .required(),
  tripType: yup.string().oneOf([TripType.ROUNDTRIP, TripType.ONEWAY]).required(),
})

export type FlightSearchFormData = yup.InferType<typeof flightSearchSchema>
