import * as React from "react"
import {
  Home,
  Briefcase,
  LogOut,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { ScrollArea } from "@radix-ui/react-scroll-area"

const data = {
  navMain: [
    {
      title: "Dasbor",
      url: "#",
      icon: Home,
      isActive: true,
    },
    {
      title: "Permintaan",
      url: "#",
      icon: Briefcase,
      isActive: false,
    },
  ],
  navFooter: [
    {
      title: "Keluar",
      url: "#",
      icon: LogOut,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar className="bg-white text-white" {...props}>
      <SidebarHeader>
        <div className="flex items-center justify-center p-4">
          <h1 className="text-xl font-bold text-white">TalentGO</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <div className="space-y-1 px-2">
          <NavMain items={data.navMain} />
        </div>
      </SidebarContent>
      <SidebarFooter className="border-t border-slate-700">
        <div className="p-2">
          <NavMain items={data.navFooter} />
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}