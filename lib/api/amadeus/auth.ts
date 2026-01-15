export async function getAmadeusToken(): Promise<string> {
  const apiKey = process.env.AMADEUS_API_KEY
  const apiSecret = process.env.AMADEUS_API_SECRET

  if (!apiKey || !apiSecret) {
    throw new Error("Amadeus API credentials not configured")
  }

  const response = await fetch("https://test.api.amadeus.com/v1/security/oauth2/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: apiKey,
      client_secret: apiSecret,
    }),
  })

  if (!response.ok) {
    throw new Error("Failed to get Amadeus access token")
  }

  const data = await response.json()
  return data.access_token
}
