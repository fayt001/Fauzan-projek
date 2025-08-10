import React from 'react'
import { AppSidebar } from './app-sidebar'
import Navbar from './navbar'
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarInset, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from './ui/sidebar'
import { Home, Briefcase, LogOut } from 'lucide-react'
import { ScrollArea } from './ui/scroll-area'
import { NavMain } from './nav-main'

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

const Layout = ({children}: {children: React.ReactNode}) => {
  return (
    <SidebarProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar className="bg-slate-900 text-white border-none" variant="sidebar" collapsible="offcanvas" side="left">
          <SidebarHeader>
            <div className="flex items-center p-4 h-16 border-b border-slate-700">
              <h1 className="text-xl font-bold text-white">TalentGO</h1>
            </div>
          </SidebarHeader>
          <SidebarContent className="p-2">
            <NavMain items={data.navMain} />
          </SidebarContent>
          <SidebarFooter className="p-2 border-t border-slate-700">
            <NavMain items={data.navFooter} />
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <Navbar/>
          <ScrollArea className="flex-1">
            <div className="p-6 max-w-7xl mx-auto">
              {children}
            </div>
          </ScrollArea>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

export default Layout