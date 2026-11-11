import { cn } from "cn"
import type { ComponentProps } from "react"

export function Shell({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1180px] px-5 md:px-10", className)}
      {...props}
    />
  )
}
