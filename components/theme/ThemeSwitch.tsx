'use client'

import { Fragment, useRef, useState, useSyncExternalStore } from 'react'
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Radio,
  RadioGroup,
  Transition,
} from '@headlessui/react'
import { DarkModeSwitch } from './DarkModeSwitch'
import { Monitor, Moon, Sun } from './icons'
import { useTheme } from './ThemeContext'
import { useOuterClick } from '../util/useOuterClick'
import { Theme } from './ThemeContext'

const darkQuery = '(prefers-color-scheme: dark)'

const subscribeSystemDark = (onChange: () => void) => {
  const mediaQuery = window.matchMedia(darkQuery)
  mediaQuery.addEventListener('change', onChange)
  return () => mediaQuery.removeEventListener('change', onChange)
}

const ThemeSwitch = () => {
  const { theme, setTheme, mounted } = useTheme()
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const menubarRef = useRef<HTMLDivElement | null>(null)
  const systemDark = useSyncExternalStore(
    subscribeSystemDark,
    () => window.matchMedia(darkQuery).matches,
    () => false,
  )
  // the icon always shows the theme in effect, derived instead of synced in effects
  const darkModeChecked = theme === Theme.SYSTEM ? systemDark : theme === Theme.DARK

  useOuterClick(menubarRef, () => setMenuOpen(false))

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme)
    setMenuOpen(false)
  }

  if (!mounted) {
    // Before hydration React does not know the saved theme yet, but themeScript has
    // already set the `dark` class on <html>: render both static icons and let CSS show
    // the right one. Same wrappers and size as the real switch, so nothing shifts when
    // it takes over after mount.
    return (
      <div className="mr-5" aria-hidden="true">
        <div className="relative mt-1 inline-block text-left">
          <button type="button" tabIndex={-1}>
            <div className="dark:hidden">
              <DarkModeSwitch checked={false} onChange={() => {}} size={24} />
            </div>
            <div className="hidden dark:block">
              <DarkModeSwitch checked onChange={() => {}} size={24} />
            </div>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div ref={menubarRef} className="mr-5">
      <Menu as="div" className="relative mt-1 inline-block text-left">
        <MenuButton aria-label={'theme'}>
          <DarkModeSwitch
            checked={darkModeChecked}
            // the icon only opens the menu; the theme changes when an option is picked
            onChange={() => {}}
            onClick={() => setMenuOpen(!menuOpen)}
            size={24}
          />
        </MenuButton>
        <Transition
          show={menuOpen}
          as={Fragment}
          enter="transition-all ease-out duration-300"
          enterFrom="opacity-0 scale-95 translate-y-[-10px]"
          enterTo="opacity-100 scale-100 translate-y-0"
          leave="transition-all ease-in duration-200"
          leaveFrom="opacity-100 scale-100 translate-y-0"
          leaveTo="opacity-0 scale-95 translate-y-[10px]"
        >
          <MenuItems className="absolute right-0 z-50 mt-2 w-32 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:bg-gray-800">
            <RadioGroup value={theme} onChange={handleThemeChange}>
              <div className="p-1">
                <Radio value={Theme.LIGHT}>
                  <MenuItem>
                    {({ focus }) => (
                      <button
                        onClick={() => handleThemeChange(Theme.LIGHT)}
                        className={`${
                          focus
                            ? 'bg-gray-100 dark:bg-gray-600'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-600'
                        } group flex w-full items-center rounded-md px-2 py-2 text-sm hover:text-primary-500 dark:hover:text-primary-500`}
                      >
                        <Sun className="h-6 w-6" />
                        <span className="ml-2">{'light'}</span>
                      </button>
                    )}
                  </MenuItem>
                </Radio>
                <Radio value={Theme.DARK}>
                  <MenuItem>
                    {({ focus }) => (
                      <button
                        onClick={() => handleThemeChange(Theme.DARK)}
                        className={`${
                          focus
                            ? 'bg-gray-100 dark:bg-gray-600'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-600'
                        } group flex w-full items-center rounded-md px-2 py-2 text-sm hover:text-primary-500 dark:hover:text-primary-500`}
                      >
                        <Moon className="h-6 w-6" />
                        <span className="ml-2">{'dark'}</span>
                      </button>
                    )}
                  </MenuItem>
                </Radio>
                <Radio value={Theme.SYSTEM}>
                  <MenuItem>
                    {({ focus }) => (
                      <button
                        onClick={() => handleThemeChange(Theme.SYSTEM)}
                        className={`${
                          focus
                            ? 'bg-gray-100 dark:bg-gray-600'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-600'
                        } group flex w-full items-center rounded-md px-2 py-2 text-sm hover:text-primary-500 dark:hover:text-primary-500`}
                      >
                        <Monitor className="h-6 w-6" />
                        <span className="ml-2">{'system'}</span>
                      </button>
                    )}
                  </MenuItem>
                </Radio>
              </div>
            </RadioGroup>
          </MenuItems>
        </Transition>
      </Menu>
    </div>
  )
}

export default ThemeSwitch
