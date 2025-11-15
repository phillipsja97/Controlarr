import { AppSidebar } from "@/components/ui/sidebar/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar/sidebar"

type LayoutProps = {
  children: React.ReactNode
}

export default function SidebarWrapper({ children }: LayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar collapsible="none" className="h-dvh" />
      <SidebarInset>
          {children}
      </SidebarInset>
    </SidebarProvider>
  )
}