import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';

interface FormData {
  name: string;
  email: string;
}

export default function RhfErrorHandling() {
  const { register, handleSubmit, formState: {errors}, } = useForm<FormData>({
    defaultValues: { name: '', email: '' },
  });

  const [successName, setSuccessName] = useState<string>('');

  const onSubmit: SubmitHandler<FormData> = (data) => {
    console.log(data);
    setSuccessName(data.name);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">6. React Hook Form: Error Handling</h2>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit, () => setSuccessName(''))}
        noValidate
        className="max-w-sm space-y-3 rounded-lg border p-4"
      >
        {/* field nama */}
        <div className="space-y-1">
          <label htmlFor="name" className="text-sm font-medium">
            Nama
          </label>
          <input
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            id="name"
            {...register('name', {
              required: 'Nama wajib diisi',
              minLength: {
                value: 7,
                message: 'Nama minimal 7 karakter',
              },
            })}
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
          <input
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            id="email"
            {...register('email', {
              required: 'Email wajib diisi',
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Format email tidak valid",
              },
            })}
            className="w-full rounded-md border px-3 py-2 aria-invalid:border-red-500"
          />

          {errors.email && (
            <p id="name-error" role="alert" className="text-sm text-red-500">
              {errors.email.message}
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
        <p className="font-semibold text-green-800">Nilai form</p>
        <pre className="mt-2 overflow-x-auto text-sm">data valid, hallo, {successName}</pre>
      </div>
    </div>
  );
}
