export default function LoginPage() {
  return (
    <div className="grid min-h-screen place-items-center p-4">
      <form className="w-full max-w-sm space-y-4 rounded-xl border border-line p-8">
        <h1 className="text-xl font-bold">Sign in to Tevico</h1>
        <input className="w-full rounded-md border border-line px-3 py-2 text-sm" placeholder="Email" />
        <input type="password" className="w-full rounded-md border border-line px-3 py-2 text-sm" placeholder="Password" />
        <button type="button" className="w-full rounded-md border border-fg py-2 text-sm font-medium">
          Continue
        </button>
      </form>
    </div>
  );
}
