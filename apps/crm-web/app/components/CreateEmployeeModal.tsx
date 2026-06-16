import { useEmployeeStore } from "~/store/useEmployeeStore"

export default function CreateEmployeeModal() {
  const isModalOpen = useEmployeeStore((state) => state.isModalOpen)
  const setModalOpen = useEmployeeStore((state) => state.setModalOpen)

  return (
    <div className={`${isModalOpen ? 'block' : 'hidden'} absolute w-full h-full bg-blue-500`}>
      <button className="text-white" onClick={() => { setModalOpen(false) }}>X</button>
      New Employee
    </div>
  )
}

