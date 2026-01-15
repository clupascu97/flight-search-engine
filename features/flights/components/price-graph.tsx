"use client"

import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useGetPriceTrendsQuery } from "@/features/flights/api/amadeus.api"
import { useAppSelector } from "@/shared/hooks"
import * as d3 from "d3"
import dayjs from "dayjs"
import { memo, useEffect, useRef, type FC } from "react"
import { CURRENCY_INFO } from "../types/currency.enums"

interface PriceGraphProps {}

export const PriceGraph: FC<PriceGraphProps> = memo<PriceGraphProps>(({}: PriceGraphProps) => {
  const svgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const currentSearchParams = useAppSelector((state) => state.flight.currentSearchParams)
  const currency = useAppSelector((state) => state.flight.currency)

  const {
    data: priceTrendsData,
    isLoading,
    isFetching,
    error,
  } = useGetPriceTrendsQuery(
    {
      originLocationCode: currentSearchParams?.originLocationCode || "",
      destinationLocationCode: currentSearchParams?.destinationLocationCode || "",
      departureDate: currentSearchParams?.departureDate || "",
      adults: currentSearchParams?.adults || 1,
      daysBefore: 5,
      daysAfter: 5,
      currencyCode: currency,
    },
    {
      skip:
        !currentSearchParams ||
        !currentSearchParams.originLocationCode ||
        !currentSearchParams.destinationLocationCode ||
        !currentSearchParams.departureDate,
    }
  )

  const queryKey = currentSearchParams
    ? `${currentSearchParams.originLocationCode}-${currentSearchParams.destinationLocationCode}-${currentSearchParams.departureDate}-${currentSearchParams.adults}-${currency}`
    : ""

  useEffect(() => {
    if (
      !svgRef.current ||
      !containerRef.current ||
      !tooltipRef.current ||
      !priceTrendsData?.data ||
      priceTrendsData.data.length === 0
    )
      return

    const container = containerRef.current
    const tooltip = tooltipRef.current
    const margin = { top: 20, right: 30, bottom: 40, left: 50 }
    const width = container.clientWidth - margin.left - margin.right
    const height = 300 - margin.top - margin.bottom

    d3.select(svgRef.current).selectAll("*").remove()

    const svg = d3
      .select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    const parseDate = d3.timeParse("%Y-%m-%d")
    const data = priceTrendsData.data
      .map((d) => {
        const parsedDate = parseDate(d.date)
        return parsedDate ? { date: parsedDate, price: d.price } : null
      })
      .filter((d): d is { date: Date; price: number } => d !== null)
      .sort((a, b) => a.date.getTime() - b.date.getTime())

    const x = d3
      .scaleTime()
      .domain(d3.extent(data, (d) => d.date) as [Date, Date])
      .range([0, width])

    const y = d3
      .scaleLinear()
      .domain([d3.min(data, (d) => d.price)! - 20, d3.max(data, (d) => d.price)! + 20])
      .range([height, 0])

    // Grid lines
    svg
      .append("g")
      .attr("class", "grid")
      .attr("opacity", 0.1)
      .call(
        d3
          .axisLeft(y)
          .tickSize(-width)
          .tickFormat(() => "")
      )

    // Area under the line
    const area = d3
      .area<{ date: Date; price: number }>()
      .x((d) => x(d.date))
      .y0(height)
      .y1((d) => y(d.price))
      .curve(d3.curveMonotoneX)

    svg.append("path").datum(data).attr("fill", "url(#gradient)").attr("d", area)

    // Gradient
    const gradient = svg
      .append("defs")
      .append("linearGradient")
      .attr("id", "gradient")
      .attr("x1", "0%")
      .attr("x2", "0%")
      .attr("y1", "0%")
      .attr("y2", "100%")

    gradient
      .append("stop")
      .attr("offset", "0%")
      .attr("stop-color", "#3b82f6")
      .attr("stop-opacity", 0.3)

    gradient
      .append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "#3b82f6")
      .attr("stop-opacity", 0)

    // Line
    const line = d3
      .line<{ date: Date; price: number }>()
      .x((d) => x(d.date))
      .y((d) => y(d.price))
      .curve(d3.curveMonotoneX)

    svg
      .append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#3b82f6")
      .attr("stroke-width", 2.5)
      .attr("d", line)

    // Tooltip functions
    const currencySymbol = CURRENCY_INFO[currency].symbol
    const showTooltip = (event: MouseEvent, d: { date: Date; price: number }) => {
      const [mouseX, mouseY] = d3.pointer(event, container)
      const formattedDate = dayjs(d.date).format("MMM DD, YYYY")
      const formattedPrice = `${currencySymbol}${Math.round(d.price)}`

      tooltip.style.opacity = "1"
      tooltip.innerHTML = `
        <div class="text-sm font-semibold">${formattedDate}</div>
        <div class="text-xs text-muted-foreground">${formattedPrice}</div>
      `
      tooltip.style.left = `${mouseX + 10}px`
      tooltip.style.top = `${mouseY - 10}px`
    }

    const hideTooltip = () => {
      tooltip.style.opacity = "0"
    }

    // Points with tooltips
    svg
      .selectAll(".dot")
      .data(data)
      .enter()
      .append("circle")
      .attr("class", "dot")
      .attr("cx", (d) => x(d.date))
      .attr("cy", (d) => y(d.price))
      .attr("r", 4)
      .attr("fill", "#3b82f6")
      .attr("stroke", "#0a0a0f")
      .attr("stroke-width", 2)
      .style("cursor", "pointer")
      .on("mouseover", function (event, d) {
        d3.select(this).attr("r", 6)
        showTooltip(event, d)
      })
      .on("mousemove", function (event, d) {
        showTooltip(event, d)
      })
      .on("mouseout", function () {
        d3.select(this).attr("r", 4)
        hideTooltip()
      })

    // Axes
    svg
      .append("g")
      .attr("transform", `translate(0,${height})`)
      .call(
        d3
          .axisBottom(x)
          .ticks(6)
          .tickFormat((d) => d3.timeFormat("%b %d")(d as Date))
      )
      .attr("color", "#9090a0")

    svg
      .append("g")
      .call(
        d3
          .axisLeft(y)
          .ticks(5)
          .tickFormat((d) => `${currencySymbol}${d}`)
      )
      .attr("color", "#9090a0")

    // Labels
    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", height + 35)
      .attr("text-anchor", "middle")
      .attr("fill", "#9090a0")
      .attr("font-size", "12px")
      .text("Date")

    svg
      .append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -height / 2)
      .attr("y", -35)
      .attr("text-anchor", "middle")
      .attr("fill", "#9090a0")
      .attr("font-size", "12px")
      .text(`Price (${currency})`)

    // Initialize tooltip
    tooltip.style.opacity = "0"
  }, [priceTrendsData, currency, queryKey])

  if (
    !currentSearchParams ||
    !currentSearchParams.originLocationCode ||
    !currentSearchParams.destinationLocationCode ||
    !currentSearchParams.departureDate
  ) {
    return null
  }

  if (isLoading || isFetching) {
    return (
      <Card className="p-6 bg-card border-border">
        <h3 className="font-semibold text-lg mb-4">Price Trends</h3>
        <Skeleton className="h-[300px] w-full" />
      </Card>
    )
  }

  if (error || !priceTrendsData?.data || priceTrendsData.data.length === 0) {
    return (
      <Card className="p-6 bg-card border-border">
        <h3 className="font-semibold text-lg mb-4">Price Trends</h3>
        <p className="text-sm text-muted-foreground">Unable to load price trends</p>
      </Card>
    )
  }

  return (
    <Card className="p-6 bg-card border-border">
      <h3 className="font-semibold text-lg mb-4">Price Trends</h3>
      <div ref={containerRef} className="w-full relative">
        <svg ref={svgRef} className="w-full"></svg>
        <div
          ref={tooltipRef}
          className="absolute pointer-events-none bg-popover text-popover-foreground border border-border rounded-md px-3 py-2 shadow-md z-10 opacity-0 transition-opacity"
          style={{ transform: "translateY(-100%)" }}
        />
      </div>
    </Card>
  )
})

PriceGraph.displayName = "PriceGraph"
