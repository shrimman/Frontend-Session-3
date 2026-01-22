import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { ThemeProvider } from "../context/ThemeContext";
import { Outlet } from 'react-router-dom';

export default function Layout() {

  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <ThemeProvider>
          <main>
            <Navbar />
            <SidebarTrigger />
            <Outlet />
          </main>
        </ThemeProvider>
      </SidebarProvider>
    </>
  )
}

