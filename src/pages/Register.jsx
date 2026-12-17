
export default function Register() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-5">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-slate-900">
          Create Account
        </h1>

        <p className="mt-2 text-slate-500">
          Join SmartClinic today.
        </p>

        <form className="mt-8 space-y-4">
          <input
            placeholder="Full Name"
            className="w-full rounded-lg border border-slate-300 p-3"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full rounded-lg border border-slate-300 p-3"
          />

          <input
            type="password"
            placeholder="Create Password"
            className="w-full rounded-lg border border-slate-300 p-3"
          />

          <button
            type="button"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  )
}
