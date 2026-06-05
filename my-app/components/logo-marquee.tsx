import {
  ClaudeAIWordmark,
  CursorWordmark,
  GithubWordmark,
  GoogleWordmark,
  GrokWordmark,
  OpenAIWordmark,
  ReplicateWordmark,
} from "@aliimam/logos"

import { Marquee } from "@/components/ui/marquee"

export function LogoMarquee() {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden border-y bg-background py-16">
      <main className="w-full">
        <Marquee gap={"80px"} speed={25} fade={true}>
          <OpenAIWordmark size={100} className="text-foreground fill-current opacity-70 transition-opacity hover:opacity-100" />
          <ClaudeAIWordmark size={100} className="text-foreground fill-current opacity-70 transition-opacity hover:opacity-100" />
          <ReplicateWordmark size={100} className="text-foreground fill-current opacity-70 transition-opacity hover:opacity-100" />
          <CursorWordmark size={100} className="text-foreground fill-current opacity-70 transition-opacity hover:opacity-100" />
          <GithubWordmark size={100} className="text-foreground fill-current opacity-70 transition-opacity hover:opacity-100" />
          <GrokWordmark size={100} className="text-foreground fill-current opacity-70 transition-opacity hover:opacity-100" />
          <GoogleWordmark className="mr-20 text-foreground fill-current opacity-70 transition-opacity hover:opacity-100" size={100} />
        </Marquee>
      </main>
    </div>
  )
}
