import { ListGroupChannels } from './list-group-channels'
import { Button } from './ui/button'

import { ListFilterIcon, SearchIcon } from 'lucide-react'
import { Input } from './ui/input'
import { useListChannels } from '@/features/api/use-list-channels'
import { fakeDirectMessage } from '@/config/lib/utils'

const switchChannelGroupType = {
  channel: ListGroupChannels.Options,
  directMessage: ListGroupChannels.DirectMessages,
}

export function ListChannels() {
  const { data: listChannelsData, isPending: isPendingListChannelsData } =
    useListChannels()

  return (
    <div className="w-72 h-full bg-zinc-900 flex flex-col border-r">
      <div className="px-5 py-4">
        <div className="flex items-center justify-between">
          <img src="/logo.svg" alt="Logo do TalkChat" className="h-6" />

          <Button size="icon" variant="ghost">
            <ListFilterIcon className="size-5" />
          </Button>
        </div>

        <div className="flex items-center mt-5 mb-3">
          <div className="size-9 shrink-0 flex items-center justify-center rounded-l-md bg-zinc-800">
            <SearchIcon className="size-4" />
          </div>

          <Input placeholder="Pesquisar..." className="rounded-l-none" />
        </div>
      </div>

      <div className="space-y-8  flex-1 overflow-y-auto px-5 pb-4">
        {isPendingListChannelsData ? (
          <h1>Carregando</h1>
        ) : (
          listChannelsData?.map((item, i) => {
            const GenericComponent = switchChannelGroupType[item.type]

            return (
              <ListGroupChannels.Root key={i}>
                <ListGroupChannels.Title>{item.title}</ListGroupChannels.Title>

                <GenericComponent channels={item.options} directMessages={fakeDirectMessage(6)} />
              </ListGroupChannels.Root>
            )
          })
        )}
      </div>
    </div>
  )
}
