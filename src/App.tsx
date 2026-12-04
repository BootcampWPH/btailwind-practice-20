import { useState, type ComponentType } from "react"

import BasicForm from "@/materials/01-basic-form"
import ZodSchema from "@/materials/02-zod-schema"
import ZodSafeParse from "@/materials/03-zod-safe-parse"
import RhfRegister from "@/materials/04-rhf-register"
import RhfHandleSubmit from "@/materials/05-rhf-handle-submit"
import RhfErrorHandling from "@/materials/06-rhf-error-handling"
import ZodRhfIntegration from "@/materials/07-zod-rhf-integration"
import MotionBasic from "@/materials/08-motion-basic"
import MotionEnterExit from "@/materials/09-motion-enter-exit"
import { cn } from "@/lib/utils"

interface Material {
  title: string
  duration?: number
  Component: ComponentType
}

const materials: Material[] = [
  { title: "Basic React Form", Component: BasicForm },
  { title: "Zod Schema",  Component: ZodSchema },
  { title: "Zod safeParse", Component: ZodSafeParse },
  { title: "RHF register", Component: RhfRegister },
  { title: "RHF handleSubmit", Component: RhfHandleSubmit },
  { title: "RHF Error Handling", Component: RhfErrorHandling },
  { title: "Zod + RHF", Component: ZodRhfIntegration },
  { title: "Motion Basic", Component: MotionBasic },
  { title: "Enter & Exit", Component: MotionEnterExit },
]

export default function App() {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const activeMaterial = materials[activeIndex]
  const ActiveComponent = activeMaterial.Component

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8">
      <header className="border-b pb-4">
        <h1 className="text-2xl font-bold">Meet 20 — Form Handling + Motion</h1>
        <p className="text-sm text-gray-600">Mentor: Henry Rivardo - Software Engineer</p>
      </header>

      <div className="mt-6 flex flex-col gap-6 md:flex-row">
        <nav aria-label="Daftar materi" className="md:w-60 md:shrink-0">
          <ul className="flex flex-wrap gap-1 md:flex-col">
            {materials.map((material, index) => (
              <li key={material.title}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-current={index === activeIndex ? "page" : undefined}
                  className={cn(
                    "w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm hover:bg-gray-100",
                    index === activeIndex && "bg-gray-900 text-white hover:bg-gray-900",
                  )}
                >
                  {index + 1}. {material.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <main className="min-w-0 flex-1">
          <p className="mb-4 text-sm text-gray-500">
            Materi aktif: {activeMaterial.title} · {activeMaterial.duration} menit
          </p>
          {/* key membuat setiap materi dimulai dengan state yang baru. */}
          <ActiveComponent key={activeMaterial.title} />
        </main>
      </div>
    </div>
  )
}
