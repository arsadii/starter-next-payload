'use client'

import { SignInButton, SignUpButton, UserButton, useAuth } from '@clerk/nextjs'
import { Menu } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import * as React from 'react'

import { Logo } from '@/components/logo'
import { ThemeSwitcher } from '@/components/theme-switcher'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from 'cn'

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/design-system', label: 'Design System' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const { isLoaded, isSignedIn } = useAuth()

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
            {navigation.map((item) => {
              const active =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-sm transition-colors hover:text-foreground',
                    active ? 'font-medium text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <div className="hidden items-center gap-2 sm:flex">
            {isLoaded && !isSignedIn ? (
              <>
                <SignInButton mode="modal">
                  <Button variant="ghost">Sign in</Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button>Get started</Button>
                </SignUpButton>
              </>
            ) : null}
            {isLoaded && isSignedIn ? (
              <>
                <Button variant="ghost" render={<Link href="/dashboard" />}>
                  Dashboard
                </Button>
                <UserButton />
              </>
            ) : null}
          </div>

          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="sm:hidden" aria-label="Open menu">
                  <Menu className="size-4" />
                </Button>
              }
            />
            <SheetContent side="right" className="w-72 p-6">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="flex flex-col gap-6">
                <Logo />
                <nav className="flex flex-col gap-4" aria-label="Mobile">
                  {navigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-sm font-medium text-muted-foreground hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="flex flex-col gap-2">
                  {isLoaded && !isSignedIn ? (
                    <>
                      <SignInButton mode="modal">
                        <Button variant="outline">Sign in</Button>
                      </SignInButton>
                      <SignUpButton mode="modal">
                        <Button>Get started</Button>
                      </SignUpButton>
                    </>
                  ) : null}
                  {isLoaded && isSignedIn ? (
                    <>
                      <Button variant="outline" render={<Link href="/dashboard" />}>
                        Dashboard
                      </Button>
                      <div className="flex items-center justify-between rounded-lg border p-3">
                        <span className="text-sm text-muted-foreground">Account</span>
                        <UserButton />
                      </div>
                    </>
                  ) : null}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
