export default function LoginPage() {
  return (
    <div className="grid min-h-screen place-items-center p-4">
      <div className="w-full max-w-sm space-y-4 rounded-xl border border-line p-8">
        <p className="rounded-md bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-900">
          Wireframe mockup · not a real sign-in page
        </p>
        <h1 className="text-xl font-bold">Sign in (wireframe)</h1>
        <div className="h-9 w-full rounded-md border border-line bg-zinc-100 px-3 py-2 text-sm text-zinc-500">Email field</div>
        <div className="h-9 w-full rounded-md border border-line bg-zinc-100 px-3 py-2 text-sm text-zinc-500">Password field</div>
        <a href="/home" className="block w-full rounded-md border border-fg py-2 text-center text-sm font-medium">
          Continue
        </a>
      </div>
    </div>
  );
}
