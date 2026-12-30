
import { useAuthActions } from "@/hooks/use-auth-actions";
import {
  Chat01Icon,
  DashboardSquare01Icon,
  Logout01Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { NavLink } from "react-router";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

const nav_pages = [
  { name: "Dashboard", href: "/admin", icon: DashboardSquare01Icon },
  { name: "Chat", href: "/admin/chat", icon: Chat01Icon },
  { name: "Profile", href: "/admin/profile", icon: UserCircleIcon },
  { name: "Tasks", href: "/admin/tasks", icon: DashboardSquare01Icon },
];

const Navbar = () => {

    const { logout } = useAuthActions();

  return (
    <header className="shadow-md border-b">
        <nav className="p-4 flex gap-4">
            {nav_pages.map((page) => (
            <NavLink
                className={({ isActive }) =>
                cn(
                    "flex items-center gap-2",
                    isActive ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
                )
                }
                end 
                key={page.href} 
                to={page.href}
                >
                <HugeiconsIcon icon={page.icon} aria-hidden="true" />
                <span>{page.name}</span>
            </NavLink>
            ))}
            <Button onClick={logout} className="ml-auto">
                <HugeiconsIcon icon={Logout01Icon} aria-hidden="true" />
                Sign Out
            </Button>
        </nav>
    </header>
    );
}

export default Navbar
