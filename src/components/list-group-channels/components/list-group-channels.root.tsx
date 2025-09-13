import type { ReactNode } from 'react'

interface ListGroupChannelsRootProps {
  title?: string
  children: ReactNode
}

export function ListGroupChannelsRoot({
  children,
}: ListGroupChannelsRootProps) {
  return <div>{children}</div>
}
