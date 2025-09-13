import type { ReactNode } from "react"

interface ListGroupChannelsTitleProps {
  children: ReactNode
}

export function ListGroupChannelsTitle({ children }: ListGroupChannelsTitleProps) {
  return (
    <h4 className="text-sm font-medium">{children}</h4>
  )
}