import { useState } from "react"
import z from "zod"
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Input } from "@/components/ui/input";


const registrationSchema = z.object({
  name:z.string().min(3, "Nama minimal 3 karakter"),
  email:z.email("Format email tidak valid"),
  password:z.string().min(8, "Password minimal 8 karakter")
})

type RegistrationFormData = z.infer<typeof registrationSchema>

type SafeResult = Pick<RegistrationFormData, "name" | "email">

export default function ZodRhfIntegration() {
  const [result, setResult] = useState<SafeResult | null>(null)

    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm<RegistrationFormData>({
      resolver:zodResolver(registrationSchema),
      defaultValues: { name: '', email: '', password:"" },
    });

    const onSubmit:SubmitHandler<RegistrationFormData> = (data) => {
      const safeData:SafeResult = {name:data.name, email:data.email}
      console.log('Registration successful', safeData);
      setResult(safeData)
    }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">7. Zod + React Hook Form</h2>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit, () => setResult(null))}
        noValidate
        className="max-w-sm space-y-3 rounded-lg border p-4"
      >
        {/* field nama */}
        <div className="space-y-1">
          <label htmlFor="name" className="text-sm font-medium">
            Nama
          </label>
          <Input
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            id="name"
            {...register('name')}
            className="w-full rounded-md border px-3 py-2 aria-invalid:border-red-500"
          />

          {errors.name && (
            <p id="name-error" role="alert" className="text-sm text-red-500">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* field email */}
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <Input
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            id="email"
            {...register('email')}
            className="w-full rounded-md border px-3 py-2 aria-invalid:border-red-500"
          />

          {errors.email && (
            <p id="name-error" role="alert" className="text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* field password */}
        <div className="space-y-1">
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>
          <Input
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'password-error' : undefined}
            id="password"
            type="password"
            {...register('password')}
            className="w-full rounded-md border px-3 py-2 aria-invalid:border-red-500"
          />

          {errors.password && (
            <p id="password-error" role="alert" className="text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="cursor-pointer rounded-md bg-gray-900 px-4 py-2 text-white"
        >
          Submit
        </button>
      </form>

      <div aria-live="polite">
        {result && (
          <div className="max-w-sm rounded-lg border-gre bg-green-50 p-4">
            <p className="font-semibold text-green-800">Validasi berhasil</p>
            <pre className="mt-2 overflow-x-auto text-sm">{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
