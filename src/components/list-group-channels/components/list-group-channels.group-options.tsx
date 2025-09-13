import { cn } from '@/config/lib/utils'
import { Link, useLocation } from '@tanstack/react-router'
import type { ElementType } from 'react'

import * as LucideIcons from 'lucide-react'

interface ChannelProps {
  id: string
  title: string
  icon: ElementType
  countMessages: number
}

interface ListGroupChannelsOptionsProps {
  channels?: ChannelProps[]
}

export function ListGroupChannelsOptions({
  channels = [],
}: ListGroupChannelsOptionsProps) {
  const { pathname } = useLocation()

  return (
    <div className="mt-2">
      {channels.map((channel, i) => {
        const Icon = (LucideIcons as unknown as Record<string, ElementType>)[String(channel.icon)] || LucideIcons.HelpCircle
        const isMessages = channel.countMessages > 0
        const isCurrentRoute = pathname.includes(channel.id)

        const redirectTo = `/rafaelppereira/channels/${channel.id}`

        return (
          <Link
            key={i}
            to={redirectTo}
            title={`Ir para o canal: ${channel.title}`}
          >
            <div
              className={cn(
                'flex items-center justify-between hover:bg-zinc-800 transition-colors px-2 py-1 rounded-md',
                isCurrentRoute && 'bg-primary hover:brightness-90 hover:bg-primary',
              )}
            >
              <div className="flex items-center">
                <Icon className="size-4 mr-2" />
                <h4>{channel.title}</h4>
              </div>

              {isMessages && (
                <div className="bg-primary font-semibold text-sm text-white size-5 rounded-full flex items-center justify-center">
                  {channel.countMessages}
                </div>
              )}
            </div>
          </Link>
        )
      })}
    </div>
  )
}
