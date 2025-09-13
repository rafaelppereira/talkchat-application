import { api } from '@/config/lib/axios'
import { useQuery } from '@tanstack/react-query'
import type { ElementType } from 'react'

type ChannelGroupType = 'channel' | 'directMessage'

interface ListChannelsOption {
  type: ChannelGroupType
  title: string
  options?: {
    id: string
    title: string
    icon: ElementType
    countMessages: number
  }[]
}

export function useListChannels() {
  const query = useQuery({
    queryKey: ['list-channels'],
    queryFn: async () => {
      const response = await api.get<ListChannelsOption[]>('/channels')

      return response.data
    },
  })

  return query
}
