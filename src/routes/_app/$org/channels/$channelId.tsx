import { ChannelMessageInput } from '@/components/channel-message-input'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { groupByDay, groupMessages } from '@/config/lib/utils'
import { useGetMessagesChannel } from '@/features/api/use-get-messages-channel'
import { createFileRoute, useParams } from '@tanstack/react-router'
import { MoreVerticalIcon } from 'lucide-react'
import { useEffect, useRef } from 'react'

import ReactMarkdown from 'react-markdown'

export const Route = createFileRoute('/_app/$org/channels/$channelId')({
  component: RouteComponent,
})

const linkifyMessage = (text: string) => {
  // Regex simples para URLs https
  const urlRegex = /(https?:\/\/[^\s]+)/g
  return text.replace(urlRegex, (url) => `[${url}](${url})`)
}

function RouteComponent() {
  const { channelId } = useParams({ from: '/_app/$org/channels/$channelId' })

  const { data: messagesData, isPending: isPendingGetMessagesChannel } =
    useGetMessagesChannel({ channelId })

  const groupedMessages = messagesData ? groupMessages(messagesData) : []
  const groupedByDay = groupByDay(groupedMessages)

  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = scrollRef.current
    if (el) {
      el.scrollTop = el.scrollHeight
    }
  }, [groupedByDay])

  return (
    <div className="flex-1 flex flex-col bg-zinc-800 bg-default min-h-0">
      <div className="flex-1 p-2 flex flex-col min-h-0">
        <div
          ref={scrollRef}
          className="bg-zinc-900/80 backdrop-blur-lg  py-4 rounded-sm flex-1 overflow-y-auto flex flex-col "
        >
          {isPendingGetMessagesChannel ? (
            <div>
              <Skeleton className="size-10 rounded-md" />
            </div>
          ) : groupedByDay.length > 0 ? (
            groupedByDay.map((day, di) => (
              <div key={di} className="flex flex-col gap-2 ">
                <div className="flex items-center select-none">
                  <div className="flex-1 h-px bg-zinc-700" />

                  <span className="text-xs text-zinc-400 font-medium border px-2 py-1 rounded-full">
                    {day.label}
                  </span>

                  <div className="flex-1 h-px bg-zinc-700" />
                </div>

                {day.groups.map((group, gi) => (
                  <div key={gi} className="flex gap-4 px-4 py-2">
                    <img
                      alt={group.from.name}
                      src={group.from.avatarUrl}
                      className="size-10 rounded-md select-none pointer-events-none"
                    />

                    <div className="flex-1 flex flex-col gap-1">
                      <div className="flex items-end gap-2">
                        <h2 className="text-md font-bold">{group.from.name}</h2>
                        <span className="text-sm text-muted-foreground">
                          {new Date(
                            group.messages[0].timestamp,
                          ).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>

                      {group.messages.map((msg, j) => (
                        <div
                          key={j}
                          className={`
                            relative flex justify-between items-start gap-2
                            ${j === 0 ? '' : 'group transition-all rounded-md'}
                          `}
                        >
                          {j !== 0 && (
                            <span className="absolute -left-[3.3rem] top-[2px] text-sm text-muted-foreground opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all">
                              {new Date(msg.timestamp).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                          )}

                          
                          <ReactMarkdown
                            components={{
                              a: (
                                props: React.AnchorHTMLAttributes<HTMLAnchorElement>,
                              ) => (
                                <a
                                  {...props}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-400 underline hover:text-blue-300"
                                />
                              ),
                            }}
                          >
                            {linkifyMessage(msg.message)}
                          </ReactMarkdown>

                          {j !== 0 && (
                            <Button
                              size="icon"
                              variant="secondary"
                              className="size-8 opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all"
                            >
                              <MoreVerticalIcon className="size-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))
          ) : (
            <div className="px-4 py-2">
              <h2 className="text-2xl font-medium">
                Canal sem mensagens, inicia a conversa
              </h2>
              <p className="text-muted-foreground mt-2">
                Os canais ajudam a manter o foco em um assunto específico.
                Escolha um modelo para começar ou veja todos.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="py-5 px-3 bg-zinc-900/80 ">
        <ChannelMessageInput disabled={isPendingGetMessagesChannel} />
      </div>
    </div>
  )
}
