import { Motto } from "@/components/Motto"
import { Profile } from "@/components/Profile"

export function App() {
  return (
    <div className="flex min-h-svh flex-col">
      <Motto />
      <section className="flex flex-col gap-4 bg-accent p-2">
        <Profile />
        <p className="text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} midorin-Linux. All rights reserved.
        </p>
      </section>
    </div>
  )
}

export default App
