import {useForm} from "react-hook-form"

interface FormData {
  name:string
  email:string
}

export default function RhfRegister() {

    const {register,watch} = useForm<FormData>({
      defaultValues: {name:"", email:""}
    })

    const values = watch()

    // register("username")

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">4. React Hook Form: register</h2>
      </div>

      <form>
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
      </form>

      <div aria-live="polite" className="max-w-sm">
            <p className="font-semibold text-green-800">Nilai form (lewat watch)</p>
            <pre className="mt-2 overflow-x-auto text-sm">{JSON.stringify(values, null, 2)}</pre>
      </div>
    </div>
  );
}
