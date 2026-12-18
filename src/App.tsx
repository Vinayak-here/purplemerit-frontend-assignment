import { Button } from '@/components/ui/button'

// Temporary theme preview, replaced when the first screen is built.
function App() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <div className="flex w-full max-w-[560px] flex-col gap-6 rounded-3xl border bg-card p-12 shadow-md">
        <div className="flex flex-col gap-1 text-center">
          <h1 className="type-subheading-lg">Welcome to Creators.app</h1>
          <p className="type-body text-muted-foreground">
            Please sign in or sign up below.
          </p>
        </div>
        <div className="flex h-14 items-center rounded-lg border border-destructive px-4">
          Input
        </div>
        <p className="type-error text-destructive">Error text</p>
        <Button className="h-12 px-6">Primary button</Button>
        <Button variant="secondary" className="h-12 rounded-xl border-border px-6">
          Social button
        </Button>
      </div>
    </main>
  )
}

export default App
