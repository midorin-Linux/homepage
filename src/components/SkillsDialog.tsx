import { Separator } from "@base-ui/react"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button.tsx"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog.tsx"
import { SKILLS } from "@/data/skills"

export function SkillsDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button className="px-4 py-6" />}>
        もっと知りたい
        <ArrowRightIcon />
      </DialogTrigger>
      <DialogContent className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl">
        <DialogHeader className="border-b px-6 py-5 pr-14">
          <DialogTitle className="font-mono text-lg tracking-wide">
            Information
          </DialogTitle>
          <DialogDescription className="font-normal">
            普段やっているものの一覧です
          </DialogDescription>
        </DialogHeader>
        <dl className="flex flex-col gap-8 overflow-y-auto px-6 py-6">
          {SKILLS.map(({ label, items }) => (
            <div key={label} className="flex flex-col gap-3">
              <dt className="flex items-baseline justify-between font-mono text-sm font-medium tracking-wider text-foreground">
                {label}
                <span className="text-xs font-normal text-muted-foreground">
                  {items.length}
                </span>
              </dt>
              <Separator className="h-px w-full bg-foreground/15" />
              <dd className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="border border-border bg-muted/60 px-3 py-1.5 font-mono text-sm leading-none text-foreground transition-colors hover:border-foreground/40 hover:bg-muted"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </DialogContent>
    </Dialog>
  )
}
