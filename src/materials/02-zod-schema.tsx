import {z} from "zod"



interface UserInterface {
  name:string
  email:string
}

const dataFromOutside:unknown = {
  name:123,
  email:"invalid-email"
}


const userSchema = z.object({
  name:z.string().min(3, "Nama minimal 3 karakter"),
  email:z.email("Format email tidak valid")
})


type User = z.infer<typeof userSchema>


const exampleUser: User = {
  name: "Henry",
  email: "henry@example.com"
}

const exampleInterfaceUser: UserInterface = exampleUser


const rules = [
  {field: "name", rule: "z.string().min(3)", message:"Nama minimal 3 karakter"},
  {field: "email", rule: "z.email()", message:"format email tidak valid"}
]

export default function ZodSchema() {

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">2. Zod Schema</h2>
      </div>


      <div className="rounded-lg border p-4">
          <h3 className="font-semibold">Contoh data yang sesuai type user</h3>
          <pre className="mt-2 overflow-x-auto rounded bg-gray-100 p-3 text-sm">{JSON.stringify(exampleInterfaceUser, null,2)}</pre>
      </div>
    </div>
  )
}
