import { ChevronDownIcon, HashIcon } from "lucide-react"
import { Button } from "./ui/button"

export function Header() {
  return (
    <header className="w-full bg-zinc-900 border-b">
      <div className="py-4 pl-3 pr-2">
        <div className="flex items-center">
          <Button type="button" variant="ghost" className="px-2">
            <HashIcon className="size-5 " />
            <h2 className="text-xl relative -top-[1px]">acct-midtech</h2>
            <ChevronDownIcon className="size-3 ml-1" />
          </Button>

          <p className="ml-5">Account channel for the MidTech Corp Qppo...</p>
        </div>
      </div>
    </header>
  )
}