import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { memo, type FC } from "react"

interface FlightListSkeletonProps {
  count?: number
}

export const FlightListSkeleton: FC<FlightListSkeletonProps> = memo<FlightListSkeletonProps>(
  ({ count = 3 }: FlightListSkeletonProps) => {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-48" />
        {[...Array(count)].map((_, i) => (
          <Card key={i} className="p-6 bg-card border-border">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-10 h-10 rounded-lg" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-center space-y-2">
                    <Skeleton className="h-8 w-16 mx-auto" />
                    <Skeleton className="h-4 w-12 mx-auto" />
                  </div>

                  <div className="flex-1 flex flex-col items-center gap-1">
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="w-full h-px" />
                    <Skeleton className="h-5 w-16" />
                  </div>

                  <div className="text-center space-y-2">
                    <Skeleton className="h-8 w-16 mx-auto" />
                    <Skeleton className="h-4 w-12 mx-auto" />
                  </div>
                </div>
              </div>

              <div className="flex md:flex-col items-center md:items-end gap-3">
                <div className="text-right space-y-2">
                  <Skeleton className="h-9 w-24" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <Skeleton className="h-10 w-full md:w-24" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    )
  }
)

FlightListSkeleton.displayName = "FlightListSkeleton"
