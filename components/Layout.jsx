
        import React, { useEffect, useState } from "react";
import {
  Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem,
  Input, Button, Avatar, Badge, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem,
  Switch, Tooltip, Card, CardHeader, CardBody, Chip
} from "@heroui/react";
import { NavLink, Link } from "react-router-dom";
import {
  HomeIcon,
  FolderIcon,
  PuzzlePieceIcon,
  Cog6ToothIcon,
  LifebuoyIcon,
  ChevronDownIcon,
  SunIcon,
  MoonIcon
} from "@heroicons/react/24/outline";
import NotificationsDropdown from "./NotificationsDropdown";
import GlobalSearchBar from "./GlobalSearchBar";
        export default function Layout({ children }) {
  const [theme, setTheme] = useState(() => {
  if (typeof window !== 'undefined') {
  return window.localStorage.getItem('theme') || 'dark';
  }
  return 'dark';
  });

  useEffect(() => {
  const root = document.documentElement;
  if (theme === 'light') root.setAttribute('data-theme', 'light');
  else root.removeAttribute('data-theme');
  if (typeof window !== 'undefined') window.localStorage.setItem('theme', theme);
  }, [theme]);

  const handleThemeToggle = (isSelected) => {
  setTheme(isSelected ? 'dark' : 'light');
  };
        return (
            <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-4">
    {/* Sidebar */}
    <aside className="hidden lg:flex flex-col sticky top-0 h-screen p-4 bg-[var(--color-background)] border-r border-[var(--color-border)]">
    <div className="flex items-center gap-3 px-3 py-2">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
    <span className="text-sm font-bold text-[var(--color-primary)]">TF</span>
    </div>
    <span className="text-xl font-semibold text-[var(--color-text)]">TaskFlow</span>
    </div>

    <nav className="mt-6 flex-1 flex flex-col gap-1">
    <NavLink to="/" exact activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-surface)] transition-colors">
    <HomeIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">Home</span>
    </NavLink>
    <NavLink to="/projects" activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-surface)] transition-colors">
    <FolderIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">Projects</span>
    </NavLink>
    <NavLink to="/integrations" activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-surface)] transition-colors">
    <PuzzlePieceIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">Integrations</span>
    <Chip size="sm" className="ml-auto rounded-md bg-[var(--color-accent)]/20 text-[var(--color-accent)]">New</Chip>
    </NavLink>
    <NavLink to="/settings" activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-surface)] transition-colors">
    <Cog6ToothIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">Settings</span>
    </NavLink>
    <NavLink to="/help" activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-surface)] transition-colors">
    <LifebuoyIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">Help</span>
    </NavLink>
    </nav>

    <Card className="mt-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardHeader className="pb-0">
    <p className="text-sm font-semibold text-[var(--color-text)]">Tip</p>
    </CardHeader>
    <CardBody>
    <p className="text-xs text-[var(--color-text)]/80">Use Ctrl K to open global search quickly.</p>
    </CardBody>
    </Card>
    </aside>

    {/* Main area */}
    <div className="flex flex-col min-h-screen">
    {/* Header/Navbar */}
    <Navbar maxWidth="full" className="sticky top-0 z-40 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)] px-4">
    <NavbarContent justify="start" className="lg:hidden">
    <NavbarMenuToggle className="text-[var(--color-text)]" />
    <NavbarBrand>
    <Link to="/" className="text-[var(--color-text)] font-semibold">TaskFlow</Link>
    </NavbarBrand>
    </NavbarContent>

    <NavbarContent justify="center" className="max-w-xl w-full hidden md:flex">
    <GlobalSearchBar onSearch={(q) => console.log("search:", q)} />
    </NavbarContent>

    <NavbarContent justify="end" className="items-center gap-3">
    <Switch
    size="sm"
    isSelected={theme === 'dark'}
    onValueChange={handleThemeToggle}
    color="secondary"
    thumbIcon={({isSelected, className}) => (
    isSelected ? <MoonIcon className={className + ' text-[var(--color-text)]'} /> : <SunIcon className={className + ' text-[var(--color-text)]'} />
    )}
    />

    <NotificationsDropdown />

    <Dropdown>
    <DropdownTrigger>
    <Button className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] px-2">
    <div className="flex items-center gap-2">
    <Avatar name="TU" className="w-7 h-7" />
    <ChevronDownIcon className="w-4 h-4 text-[var(--color-text)]" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[180px] border border-[var(--color-border)]" }}>
    <DropdownItem key="profile" className="rounded-lg text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="rounded-lg text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" className="rounded-lg text-[var(--color-text)]" color="danger">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarContent>

    <NavbarMenu className="bg-[var(--color-background)] border-t border-[var(--color-border)] lg:hidden">
    <NavbarMenuItem>
    <Link to="/" className="text-[var(--color-text)]">Home</Link>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <Link to="/projects" className="text-[var(--color-text)]">Projects</Link>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <Link to="/integrations" className="text-[var(--color-text)]">Integrations</Link>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <Link to="/settings" className="text-[var(--color-text)]">Settings</Link>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <Link to="/help" className="text-[var(--color-text)]">Help</Link>
    </NavbarMenuItem>
    </NavbarMenu>
    </Navbar>

    <main className="flex-1 p-4 bg-[var(--color-background)]">
    {children}
    </main>
    </div>
    </div>
    </div>
        );
        }
