import { api } from '@/config/lib/axios'
import { useQuery } from '@tanstack/react-query'

interface MessageProps {
  id: string
  channelId: string
  from: {
    id: string
    name: string
    avatarUrl: string
  }
  content: {
    message: string
    timestamp: Date
  }
}

interface UseGetMessagesChannelQuery {
  channelId: string
}

export function useGetMessagesChannel({
  channelId,
}: UseGetMessagesChannelQuery) {
  const query = useQuery({
    queryKey: ['get-messages-channel', channelId],
    queryFn: async () => {
      const response = await api.get<MessageProps[]>(`/messages/?channelId=${channelId}`)

      return response.data
    },
  })

  return query
}
