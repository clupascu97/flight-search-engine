import { amadeusApi } from "@/features/flights/api/amadeus.api"
import flightReducer from "@/features/flights/store/flight.slice"
import { configureStore } from "@reduxjs/toolkit"
import { setupListeners } from "@reduxjs/toolkit/query"

export const store = configureStore({
  reducer: {
    [amadeusApi.reducerPath]: amadeusApi.reducer,
    flight: flightReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(amadeusApi.middleware),
})

setupListeners(store.dispatch)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
