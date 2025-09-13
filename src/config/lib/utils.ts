import { faker } from '@faker-js/faker'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

type Message = {
  from: { id: string; name: string; avatarUrl: string }
  content: { message: string; timestamp: Date }
}

type MessageGroup = {
  from: { id: string; name: string; avatarUrl: string }
  messages: { message: string; timestamp: Date }[]
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const toSlug = (str: string) =>
  str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

export const fakeDirectMessage = (length: number) => {
  return Array.from({ length }).map(() => {
    const name = faker.person.fullName()

    return {
      name,
      slug: toSlug(name),
      available: faker.datatype.boolean(),
      avatarUrl: faker.image.avatarGitHub(),
    }
  })
}

export const fakeMessages = (length: number) => {
  const messages = []
  let lastTimestamp = new Date('2025-08-22T03:00:00').getTime()

  for (let i = 0; i < length; i++) {
    const name = 'Rafael Pereira'

    const chance = faker.number.int({ min: 1, max: 100 })

    if (chance < 80) {
      const interval = faker.number.int({ min: 1, max: 15 }) * 60 * 1000
      lastTimestamp += interval
    } else {
      const back = faker.number.int({ min: 1, max: 3 })
      const hour = faker.number.int({ min: 8, max: 22 })
      const d = new Date()
      d.setDate(d.getDate() - back)
      d.setHours(hour, faker.number.int({ min: 0, max: 59 }), 0, 0)
      lastTimestamp = d.getTime()
    }

    const timestamp = new Date(lastTimestamp)

    messages.push({
      from: {
        name,
        avatarUrl: faker.image.avatarGitHub(),
      },
      content: {
        message: faker.lorem.paragraph(),
        timestamp,
      },
    })
  }

  console.log(messages)

  return messages.sort(
    (a, b) => a.content.timestamp.getTime() - b.content.timestamp.getTime(),
  )
}

export const groupMessages = (
  messages: Message[],
  gapMinutes = 1,
): MessageGroup[] => {
  if (!messages.length) return []

  const groups: MessageGroup[] = []
  let currentGroup: MessageGroup = {
    from: messages[0].from,
    messages: [messages[0].content],
  }

  for (let i = 1; i < messages.length; i++) {
    const prev = messages[i - 1]
    const msg = messages[i]
    const diff =
      (new Date(msg.content.timestamp).getTime() - new Date(prev.content.timestamp).getTime()) /
      1000 /
      60 // minutes

    if (msg.from.id === prev.from.id && diff <= gapMinutes) {
      currentGroup.messages.push(msg.content)
    } else {
      groups.push(currentGroup)
      currentGroup = {
        from: msg.from,
        messages: [msg.content],
      }
    }
  }

  groups.push(currentGroup)
  return groups
}

export const formatMessageDate = (date: Date) => {
  const today = new Date()
  const yesterday = new Date()
  yesterday.setDate(today.getDate() - 1)

  const isToday = date.toDateString() === today.toDateString()
  const isYesterday = date.toDateString() === yesterday.toDateString()

  if (isToday) return 'Hoje'
  if (isYesterday) return 'Ontem'

  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

export const groupByDay = (groups: ReturnType<typeof groupMessages>) => {
  const days: { date: string; label: string; groups: typeof groups }[] = []

  groups.forEach((group) => {
    const dateKey = new Date(group.messages[0].timestamp).toDateString()
    let dayBlock = days.find((d) => d.date === dateKey)

    if (!dayBlock) {
      dayBlock = {
        date: dateKey,
        label: formatMessageDate(new Date(group.messages[0].timestamp)),
        groups: [],
      }
      days.push(dayBlock)
    }

    dayBlock.groups.push(group)
  })

  return days
}
