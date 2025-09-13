import { cn } from '@/config/lib/utils'
import { Link, useLocation } from '@tanstack/react-router'

interface DirectMessageProps {
  name: string
  slug: string
  avatarUrl: string
  available: boolean
}

interface ListGroupChannelsDirectMessagesProps {
  directMessages: DirectMessageProps[]
}

export function ListGroupChannelsDirectMessages({
  directMessages,
}: ListGroupChannelsDirectMessagesProps) {
  const { pathname } = useLocation()

  return (
    <div className="mt-2">
      {directMessages.map((directMessage, i) => {
        const redirectTo = `/rafaelppereira/channels/${directMessage.slug}`
        const isCurrentRoute = pathname.includes(directMessage.slug)

        return (
          <Link
            key={i}
            to={redirectTo}
            title={`Ir para o canal: ${directMessage.name}`}
          >
            <div
              className={cn(
                'flex items-center gap-2 py-1 px-2 hover:bg-zinc-800 transition-colors rounded-md',
                isCurrentRoute &&
                  'bg-primary hover:brightness-90 hover:bg-primary',
              )}
            >
              <div className="relative">
                <img
                  src={directMessage.avatarUrl}
                  alt={directMessage.name}
                  className="size-5 rounded-xs"
                />

                {directMessage.available && (
                  <div className="size-[0.60rem] border-2 border-zinc-900 bg-emerald-500 rounded-full absolute -right-1 -bottom-1" />
                )}
              </div>
              <h4 className="font-medium">{directMessage.name}</h4>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
