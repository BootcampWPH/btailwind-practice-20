import { useState, type FormEvent } from "react";
import z from "zod";


const userSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.email('Format email tidak valid'),
});

type User = z.infer<typeof userSchema>

export default function ZodSafeParse() {
  const [name, setName] = useState<string>("")
  const [email, setEmail] = useState<string>("")
  // state untuk validasi
  const [validData, setValidData] = useState<User | null>(null)
  const [errorMessages, setErrorMessages] = useState<string[]>([])

   function handleSubmit(event: FormEvent<HTMLFormElement>) {
     event.preventDefault();

    const result = userSchema.safeParse({name,email})

    if (result.success) {
      setValidData(result.data)
      setErrorMessages([])
    } else {
      setValidData(null)
      setErrorMessages(
        result.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      )
    }
   }


  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">3. Zod safeParse()</h2>
      </div>

      <form onSubmit={handleSubmit} noValidate className="max-w-sm space-y-3 rounded-lg border p-4">
        {/* Nama */}
        <div>
          <label htmlFor="name" className="text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        <button
          type="submit"
          className="cursor-pointer rounded-md bg-gray-900 px-4 py-2 text-white"
        >
          Validate
        </button>
      </form>

      <div aria-live="polite" className="max-w-sm">
        {validData && (
          <div className="rounded-lg border border-green-400 bg-green-50 p-4">
            <p className="font-semibold text-green-800">Success: True</p>
            <pre className="mt-2 overflow-x-auto text-sm">{JSON.stringify(validData, null, 2)}</pre>
          </div>
        )}

        {errorMessages.length > 0 && (
          <div className="rounded-lg border border-red-400 bg-red-50 p-4">
            <p className="font-semibold text-red-800">Success: false</p>
            <ul className="mt-2 list-disc pl-5 text-red-700 text-sm">
              {errorMessages.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
