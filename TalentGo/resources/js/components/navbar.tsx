import { Bell } from "lucide-react"

const Navbar = () => {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-end border-b bg-white px-6">
      <div className="flex items-center gap-2">
        <Bell className="h-6 w-6 text-gray-600" />
        <div className="text-right">
          <p className="text-sm font-medium">Budi Santoso</p>
          <p className="text-xs text-gray-500">Hiring Manager</p>
        </div>
        <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold">BS</div>
      </div>
    </header>
  )
}

export default Navbar