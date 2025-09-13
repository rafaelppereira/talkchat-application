import { api } from '@/config/lib/axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { v4 } from 'uuid'

interface UseCreateMessageData {
  message: string
}

interface UseCreateMessageQuery {
  channelId: string
}

export function useCreateMessage({ channelId }: UseCreateMessageQuery) {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: async ({ message }: UseCreateMessageData) => {
      const randomId = v4()

      await api.post('/messages', {
        id: randomId,
        channelId,
        from: {
          id: '4368690d-fe78-4b84-b5f8-2aa3e65216a9',
          name: 'Rafael Pereira',
          avatarUrl: 'https://github.com/rafaelppereira.png',
        },
        content: {
          message,
          timestamp: new Date().toISOString(),
        },
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['get-messages-channel', channelId],
        exact: true,
      })
    },
  })

  return mutation
}
