import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';

interface FormData {
  name: string;
  email: string;
}


export default function RhfHandleSubmit() {


    const { register, handleSubmit } = useForm<FormData>({
      defaultValues: { name: '', email: '' },
    });

    const [submittedData, setSubmittedData] = useState<FormData | null>(null)


    const onSubmit:SubmitHandler<FormData> = (data) => {
      console.log(data)
      setSubmittedData(data)
    }

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold">4. React Hook Form: register</h2>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="max-w-sm space-y-3 rounded-lg border p-4"
        >
          {/* field nama */}
          <div className="space-y-1">
            <label htmlFor="name" className="text-sm font-medium">
              Nama
            </label>
            <input id="name" {...register('name')} className="w-full rounded-md border px-3 py-2" />
          </div>

          {/* field email */}
          <div className="space-y-1">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              id="email"
              {...register('email')}
              className="w-full rounded-md border px-3 py-2"
            />
          </div>

          <button
            type="submit"
            className="cursor-pointer rounded-md bg-gray-900 px-4 py-2 text-white"
          >
            Submit
          </button>
        </form>

        <div aria-live="polite" className="max-w-sm">
          <p className="font-semibold text-green-800">Nilai form</p>
          <pre className="mt-2 overflow-x-auto text-sm">{submittedData ? JSON.stringify(submittedData, null, 2) : "Belum ada data"}</pre>
        </div>
      </div>
    );
}
