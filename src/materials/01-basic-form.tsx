import { useState, type FormEvent } from "react"

export default function BasicForm() {


  const [name, setName] = useState<string>('')
  const [submittedName, setSubmittedName] = useState<string>('')


  // buat handle submit (function)
  function handleSubmit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault()

    console.log(name)
    setSubmittedName(name)
    setName("-")
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">1. Basic React Form</h2>
      </div>

      <form onSubmit={handleSubmit} className="max-w-sm space-y-3 rounded-lg border p-4">
        <div>
          <label className="text-sm font-medium">Nama</label>
          <input value={name} onChange={(event) => {
            setName(event.target.value)
          }} id="name" className="w-full rounded-md border px-3 py-2" />
        </div>

        <button type="submit" className="cursor-pointer rounded-md bg-gray-900 px-4 py-2 text-white">Submit</button>
      </form>

      <div className="max-w-sm rounded-lg bg-gray-100 p-4 text-sm">
        <p>Isi state saat ini: {name || "-"}</p>
        <p>Hasil submit : {submittedName || "-"}</p>
      </div>
    </div>
  );
}
