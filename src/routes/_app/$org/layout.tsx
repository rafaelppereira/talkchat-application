import { Header } from '@/components/header'
import { ListChannels } from '@/components/list-channels'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/$org/layout')({
  component: AppLayout,
})

export function AppLayout() {
  return (
    <main className="min-h-screen h-screen flex">
      <ListChannels />

      <div className="flex-1 flex flex-col min-h-0">
        <Header />

        <Outlet />
      </div>
    </main>
  )
}
