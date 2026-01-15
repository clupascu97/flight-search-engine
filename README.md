# SpotterSky ✈️

A modern, feature-rich flight search engine built with Next.js, React, and the Amadeus API. Find and compare flights with an intuitive interface, real-time price trends, and powerful filtering options.

## Features

- 🔍 **Flight Search**: Search for one-way and round-trip flights with real-time results
- 📊 **Price Trends**: Interactive D3.js chart showing price trends 5 days before and after your selected departure date
- 🎨 **Dark Mode**: Beautiful dark/light theme toggle for comfortable browsing
- 💱 **Multi-Currency Support**: View prices in USD, EUR, or GBP
- 🔧 **Advanced Filtering**:
  - Filter by maximum price
  - Filter by number of stops (nonstop, 1 stop, 2+ stops)
  - Filter by airline
  - Filter by departure time (morning, afternoon, evening, night)
- 🎯 **Smart Airport Autocomplete**: Search airports by name or code with debounced search
- 📱 **Responsive Design**: Fully responsive layout that works on all devices
- ⚡ **Real-time Updates**: RTK Query for efficient data fetching and caching

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom theme
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) with RTK Query
- **Form Handling**: [React Hook Form](https://react-hook-form.com/) with Yup validation
- **Charts**: [D3.js](https://d3js.org/) for price trend visualization
- **UI Components**: [Radix UI](https://www.radix-ui.com/) primitives
- **Icons**: [Lucide React](https://lucide.dev/)
- **Date Handling**: [Day.js](https://day.js.org/)
- **API**: [Amadeus Flight Offers Search API](https://developers.amadeus.com/self-service/category/flights)

## Prerequisites

- Node.js 18+ and npm/pnpm
- Amadeus API credentials (API Key and API Secret)
  - Sign up at [Amadeus for Developers](https://developers.amadeus.com/)
  - Create a new app to get your API credentials

## Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd flight-search-engine
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   AMADEUS_API_KEY=your_amadeus_api_key
   AMADEUS_API_SECRET=your_amadeus_api_secret
   ```

4. **Run the development server**

   ```bash
   npm run dev
   # or
   pnpm dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint to check for code issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting without making changes

## Project Structure

```
flight-search-engine/
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   │   ├── airports/         # Airport search endpoint
│   │   └── flights/          # Flight search & price trends endpoints
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/               # Reusable UI components
│   ├── layout/              # Layout components (theme toggle, currency selector)
│   ├── providers/           # Context providers (Redux, Theme)
│   └── ui/                   # Base UI components (buttons, cards, etc.)
├── features/                # Feature modules
│   └── flights/             # Flight search feature
│       ├── api/             # RTK Query API definitions
│       ├── components/      # Feature-specific components
│       ├── config/          # Configuration files
│       ├── store/           # Redux slice
│       ├── types/           # TypeScript types and enums
│       └── utils/           # Utility functions
├── lib/                     # Shared libraries
│   ├── api/                 # API client utilities
│   └── store/               # Redux store configuration
└── shared/                  # Shared utilities and hooks
    ├── hooks/               # Custom React hooks
    └── types/               # Shared TypeScript types
```

## Usage

### Searching for Flights

1. **Select Trip Type**: Choose between "Round Trip" or "One Way"
2. **Enter Origin**: Use the airport autocomplete to select your departure airport
3. **Enter Destination**: Use the airport autocomplete to select your arrival airport
4. **Select Dates**: Choose your departure date (and return date for round trips)
5. **Set Passengers**: Select the number of passengers (1-9)
6. **Click "Search Flights"**: View results and price trends

### Filtering Results

Use the filters sidebar to refine your search:

- **Max Price**: Adjust the slider to set your maximum budget
- **Stops**: Filter by number of stops (nonstop, 1 stop, or 2+ stops)
- **Airlines**: Select specific airlines to include
- **Departure Time**: Filter by preferred departure time window

### Viewing Price Trends

The price trends chart automatically displays when you search for flights. It shows:

- Price variations 5 days before and after your selected departure date
- Interactive tooltips with exact prices and dates
- Visual representation of the best time to book

### Changing Currency

Click the currency selector in the header to switch between USD, EUR, and GBP. All prices will update automatically.

## API Endpoints

The application uses Next.js API routes that proxy requests to the Amadeus API:

- `GET /api/airports/search?keyword={keyword}` - Search airports
- `GET /api/flights/search` - Search for flights
- `GET /api/flights/price-trends` - Get price trends for a date range

## Environment Variables

| Variable             | Description             | Required |
| -------------------- | ----------------------- | -------- |
| `AMADEUS_API_KEY`    | Your Amadeus API key    | Yes      |
| `AMADEUS_API_SECRET` | Your Amadeus API secret | Yes      |

## Development

### Code Style

This project uses:

- **ESLint** for linting
- **Prettier** for code formatting
- **TypeScript** for type safety

Run `npm run format` before committing to ensure consistent code style.

### TypeScript

The project is fully typed with TypeScript. Ensure all new code includes proper type definitions and avoid using `any` types.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and proprietary.

## Acknowledgments

- [Amadeus for Developers](https://developers.amadeus.com/) for the flight data API
- [Next.js](https://nextjs.org/) for the amazing framework
- [Radix UI](https://www.radix-ui.com/) for accessible component primitives

---

Built with using Next.js and React
