"use client"

import * as React from "react"
import {
  Bot,
  GalleryVerticalEnd,
  SquareTerminal,
} from "lucide-react"

import { NavMain } from "@/components/ui/sidebar/nav-main"
import { NavUser } from "@/components/ui/sidebar/nav-user"
import { TeamSwitcher } from "@/components/ui/sidebar/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSubButton,
  SidebarRail,
} from "@/components/ui/sidebar/sidebar"
import { Link } from "react-router"

const data = {
  user: {
    name: "Jamie",
    email: "phillipsja97@gmail.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
  ],
  navMain: [
    {
      title: "Radarr",
      url: "/radarr",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Dashboard",
          url: "/radarr/dashboard",
        },
        {
          title: "Movies",
          url: "/radarr/movies",
        },
        {
          title: "Blocklist",
          url: "/radarr/blocklist",
        },
      ],
    },
    {
      title: "Sonarr",
      url: "/sonarr",
      icon: Bot,
      items: [
        {
          title: "Dashboard",
          url: "/sonarr/dashboard",
        },
        {
          title: "Shows",
          url: "/sonarr/shows",
        },
        {
          title: "Blocklist",
          url: "/sonarr/blocklist",
        },
      ],
    }
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuSubButton>
                  <Link to="/home">
                    Home
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuItem>
            </SidebarMenu>
          <NavMain items={data.navMain} />
          </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
