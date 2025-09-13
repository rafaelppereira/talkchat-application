import { Header } from '@/components/header'
import { ListChannels } from '@/components/list-channels'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className="min-h-screen h-screen flex">
      <ListChannels />

      <div className="flex-1 flex flex-col">
        <Header />

        <Outlet />
      </div>
    </main>
  )
}
