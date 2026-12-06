import avatar from "@/assets/avatar.webp"
import { SkillsDialog } from "@/components/SkillsDialog"
import { SocialIcons } from "@/components/SocialIcons"

export function Profile() {
  return (
    <div className="flex flex-col items-center gap-4 p-4 sm:flex-row sm:items-stretch sm:justify-center lg:py-25">
      <img
        src={avatar}
        alt="アバター画像"
        className="size-48 shrink-0 sm:size-75 sm:self-center"
      />
      <div className="flex flex-col justify-between gap-4 p-2 sm:pl-6">
        <div className="flex flex-col gap-2 p-2">
          <p className="text-2xl text-nowrap">やあさ</p>
          <div className="flex flex-row items-end gap-2">
            <p className="text-accent-foreground">学生趣味コーダー</p>
            <p className="text-sm text-accent-foreground">he/him</p>
          </div>
          <p>
            自分でも何ができるかはわからないですが、多分いろいろできます。
            <br />
            機械学習(分類モデル、言語モデル)とセキュリティなどを好んでやってます。
          </p>
          <div className="flex flex-row items-end justify-center gap-2 pt-2 transition-discrete sm:justify-end">
            <SkillsDialog />
          </div>
          <SocialIcons />
        </div>
      </div>
    </div>
  )
}
