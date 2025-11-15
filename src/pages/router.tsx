import { createBrowserRouter, Outlet } from "react-router-dom";
import SidebarWrapper from "../components/SidebarWrapper";
import Breadcrumbs from "../components/breadcrumbs";
import RadarrDashboard from './radarr/dashboard';
import RadarrBlocklist from "./radarr/blocklist";
import RadarrMovies from './radarr/movies'
import SonarrDashboard from './sonarr/dashboard';
import SonarrShows from './sonarr/shows'
import SonarrBlocklist from './sonarr/blocklist'
import { ThemeProvider } from "@/components/theme-provider";
import { AppProvider } from "@/context/AppProvider";
import type React from "react";
import { Button } from "@/components/ui/sidebar/button";
import { GetMovies } from "@/data/radarr"
import MediaDetails from "@/pages/mediaDetails";

// export const loader: LoaderFunction = async ({ params }) => {
//  try {
//    const response = await fetch(`/api/users/${params.userId}/posts`);
//    if (!response.ok) {
//      throw new Error(`Failed to fetch posts for user ${params.userId}`);
//    }
//    const posts: Post[] = await response.json();
//    return { posts };
//  } catch (error) {
//    return { posts: [] };
//  }
// };

export function RootLayout() {
  return (
      <ThemeProvider defaultTheme="dark">
        <AppProvider>
          <SidebarWrapper>
            <section className="m-0 p-2 bg-sidebar">
              <div className="w-full max-w-7xl mx-auto px-1 md:px-8">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-0">
                      <Breadcrumbs />
                      <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-3.5">
                        <Button className="" variant="outline">
                          Filter
                        </Button>
                      </div>
                  </div>
              </div>
            </section>
            <div className="mt-4 ml-4">
              <Outlet />
            </div>
          </SidebarWrapper>
        </AppProvider>
      </ThemeProvider>
  )
};

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            { path: "radarr/dashboard", 
              element: <RadarrDashboard /> 
            },
            { path: "radarr/movies", 
              element: <RadarrMovies />,
              loader: async () => {
                return { movies: await GetMovies() };
              },
            },
            {
              path: "radarr/movies/:id",
              element: <MediaDetails />,
            },
            { path: "radarr/blocklist", 
              element: <RadarrBlocklist/>
            },
            { path: "sonarr/dashboard", 
              element: <SonarrDashboard/> 
            },
            { path: "sonarr/shows", 
              element: <SonarrShows /> 
            },
            { path: "sonarr/blocklist", 
              element: <SonarrBlocklist /> 
            },
        ]
    },
]);