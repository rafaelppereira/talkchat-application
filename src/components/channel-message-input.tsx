import {
  BoldIcon,
  ItalicIcon,
  LinkIcon,
  Loader2Icon,
  SendHorizonalIcon,
  SparkleIcon,
  UnderlineIcon,
} from 'lucide-react'
import { Button } from './ui/button'
import { useRef } from 'react'
import { cn } from '@/config/lib/utils'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateMessage } from '@/features/api/use-create-message'
import { useParams } from '@tanstack/react-router'

interface ChannelMessageInputProps {
  disabled?: boolean
}

const limitMessageLength = 500

const messageSchema = z.object({
  message: z
    .string()
    .min(1, 'A mensagem não pode estar vazia')
    .max(limitMessageLength, `Máximo de ${limitMessageLength} caracteres`),
})

type MessageForm = z.infer<typeof messageSchema>

export function ChannelMessageInput({
  disabled = false,
}: ChannelMessageInputProps) {
  const { channelId } = useParams({ from: '/_app/$org/channels/$channelId' })
  const { mutateAsync: mutateAsyncCreateMessage } = useCreateMessage({ channelId })
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const form = useForm<MessageForm>({
    resolver: zodResolver(messageSchema),
    defaultValues: {
      message: '',
    },
  })

  const message = form.watch('message')

  const insertAtCursor = (before: string, after: string = '') => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart || 0
    const end = textarea.selectionEnd || 0

    const newValue =
      message.slice(0, start) +
      before +
      message.slice(start, end) +
      after +
      message.slice(end)

    form.setValue('message', newValue)

    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + before.length, end + before.length)
    }, 0)
  }

  const onSubmit = async (data: MessageForm) => {
    try {
      await mutateAsyncCreateMessage({ message: data.message })

      form.reset({
        message: '',
      })
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className={cn(
        'bg-zinc-800 border rounded-md flex flex-col cursor-text focus-within:opacity-100 opacity-90 focus-within:border-primary transition-all',
        disabled && 'opacity-70 cursor-not-allowed',
        message.length > limitMessageLength && '!border-red-500',
      )}
      onClick={() => textareaRef.current?.focus()}
    >
      <div className="flex items-center justify-between p-1">
        <div className="flex items-center gap-1">
          <Button
            type="button"
            size="icon"
            variant="secondary"
            onClick={() => insertAtCursor('**', '**')}
            className="size-7 hover:bg-zinc-700"
          >
            <BoldIcon className="size-4" />
          </Button>

          <Button
            type="button"
            size="icon"
            variant="secondary"
            onClick={() => insertAtCursor('_', '_')}
            className="size-7 hover:bg-zinc-700"
          >
            <ItalicIcon className="size-4" />
          </Button>

          <Button
            type="button"
            size="icon"
            variant="secondary"
            onClick={() => insertAtCursor('__', '__')}
            className="size-7 hover:bg-zinc-700"
          >
            <UnderlineIcon className="size-4" />
          </Button>

          <div className="w-px h-6 mx-1 bg-zinc-700" />

          <Button
            type="button"
            size="icon"
            variant="secondary"
            onClick={() => insertAtCursor('[', '](url)')}
            className="size-7 hover:bg-zinc-700"
          >
            <LinkIcon className="size-4" />
          </Button>

          <Button
            type="button"
            size="icon"
            variant="secondary"
            className="size-7 hover:bg-zinc-700"
          >
            <SparkleIcon className="size-4" />
          </Button>
        </div>

        <span
          className={cn(
            'mr-2 text-sm text-muted-foreground',
            message.length > limitMessageLength && 'text-red-500',
          )}
        >
          {message.length}/{limitMessageLength}
        </span>
      </div>

      <div className="px-3 flex">
        <textarea
          rows={3}
          disabled={disabled || form.formState.isSubmitting}
          placeholder="Envie uma mensagem para o canal"
          {...form.register('message')}
          ref={(e) => {
            form.register('message').ref(e)
            textareaRef.current = e
          }}
          className={cn(
            'resize-none p-2 bg-transparent h-14 w-full outline-0 border-0 placeholder:text-muted-foreground',
            disabled && 'cursor-not-allowed',
          )}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              form.handleSubmit(onSubmit)()
            }
          }}
        />
      </div>

      <div className="ml-auto flex flex-col gap-2 items-end p-2">
        <Button
          type="submit"
          size="icon"
          className="text-white"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? (
            <Loader2Icon className="size-4 animate-spin" />
          ) : (
            <SendHorizonalIcon className="size-4" />
          )}
        </Button>

        {message.length > 5 && (
          <p className="text-xs">
            <span className="text-primary underline underline-offset-2">
              Shift + Enter
            </span>{' '}
            para adicionar uma nova linha
          </p>
        )}
      </div>
    </form>
  )
}
