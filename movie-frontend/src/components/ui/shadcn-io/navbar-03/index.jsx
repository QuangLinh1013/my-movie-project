/* eslint-disable no-unused-vars */
'use client';;
import * as React from 'react';
import { useEffect, useState, useRef, useId } from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../admin/sigin/AuthContext.jsx";
import { Input, InputGroup } from '@/components/ui/input';
import { MagnifyingGlassIcon } from '@heroicons/react/16/solid'
import { SearchIcon, UserCircle, Bell } from 'lucide-react';
import { ModeToggle } from '@/components/dark mode/mode-toggle.jsx';
import GenreMenu from './GenreMenu.jsx';
import SearchBar from '../navbar-03/SearchBar.jsx';
import UserDropdown from '../navbar-03/UserDropdown.jsx';
import NotificationBell from '../navbar-03/NotificationBell.jsx';

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

// Simple logo component for the navbar
const Logo = (props) => {
  return (
    <svg
              width="2em"
              height="2em"
              viewBox="0 0 64 64"
              role="img"
              aria-label="Movie M logo"
              xmlns="http://www.w3.org/2000/svg"
              className="text-red-600"
            >
              {/* Solid red rounded 'M' */}
              <path
                d="M8 8 C12 8 16 20 20 32 L32 18 L44 32 C48 20 52 8 56 8 L56 56 L44 56 L44 36 L32 52 L20 36 L20 56 L8 56 Z"
                fill="#dc2626"
              />

              {/* Film perforations (white) */}
              <g fill="#ffffff" fillOpacity="0.18">
                <circle cx="12" cy="18" r="1.6" />
                <circle cx="12" cy="26" r="1.6" />
                <circle cx="12" cy="34" r="1.6" />
                <circle cx="12" cy="42" r="1.6" />
                <circle cx="52" cy="18" r="1.6" />
                <circle cx="52" cy="26" r="1.6" />
                <circle cx="52" cy="34" r="1.6" />
                <circle cx="52" cy="42" r="1.6" />
              </g>
              {/* Subtle inner highlight */}
              <path
                d="M14 10 C18 22 22 28 32 18"
                stroke="#ffffff"
                strokeOpacity="0.08"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
  );
};
//Hamburger icon component
const HamburgerIcon = ({
  className,
  ...props
}) => (
  <svg
    className={cn('pointer-events-none', className)}
    width={16}
    height={16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <path
      d="M4 12L20 12"
      className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]" />
    <path
      d="M4 12H20"
      className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45" />
    <path
      d="M4 12H20"
      className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]" />
  </svg>
);

// Default navigation links
const defaultNavigationLinks = [
  { href: '/home', label: 'Trang Chủ' },
  { href: '/tv', label: 'Truyền Hình' },
  { href: '/chieurap', label: 'Phim Chiếu Rạp' },
  { href: '#', label: 'Thể Loại' },
];

export const Navbar03 = React.forwardRef((
  {
    className,
    logo = <Logo />,
    logoHref = '#',
    navigationLinks = defaultNavigationLinks,
    signInText = 'Sign up',
    signInHref = '#signin',
    ctaText = 'Get Started',
    ctaHref = '#get-started',
    onSignInClick ,
    onCtaClick,
    onClick,
    searchPlaceholder = 'Search...',
    searchValue,
    onSearchChange,
    ...props
  
  },
  ref
) => {
  const id = useId();
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkWidth = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        setIsMobile(width < 768); // 768px is md breakpoint
      }
    };

    checkWidth();

    const resizeObserver = new ResizeObserver(checkWidth);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  // Combine refs
  const combinedRef = React.useCallback((node) => {
    containerRef.current = node;
    if (typeof ref === 'function') {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  }, [ref]);
  return (
    <header
      ref={combinedRef}
      className={cn(
        'sticky top-0 z-50 w-full border-b border-white/10 bg-black/70 px-4 md:px-6',
        className
      )}
      {...props}>
      <div
        className="w-full flex h-20 items-center justify-between gap-2">
        {/* Left side */}
        <div className="flex items-center gap-2">
          {/* Mobile menu trigger */}
          {isMobile && (
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  className="group h-9 w-9 hover:bg-accent hover:text-accent-foreground"
                  variant="ghost"
                  size="icon">
                  <HamburgerIcon />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="start" className="w-64 p-1">
                <NavigationMenu className="max-w-none">
                  <NavigationMenuList className="flex-col items-start gap-0">
                    {navigationLinks.map((link, index) => {
                      const isActive =
                        link.href &&
                        link.href.startsWith('/') &&
                        (location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href)));
                      return (
                        <NavigationMenuItem key={index} className="w-full">   
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              if (link.href && link.href.startsWith('/')) {
                                navigate(link.href);
                              }
                            }}
                            className={cn(
                              'flex w-full items-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground cursor-pointer no-underline',
                              isActive && 'bg-accent text-accent-foreground'
                            )}>
                            {link.label}
                          </button>
                        </NavigationMenuItem>
                      );
                    })}
                  </NavigationMenuList>
                </NavigationMenu>
              </PopoverContent>
            </Popover>
          )}
          {/* Main nav */}
          <div className="flex items-center gap-6">
            
            <button
              onClick={(e) => e.preventDefault()} 
              className="flex items-center space-x-2 text-primary hover:text-primary/90 transition-colors cursor-pointer">
              <div className="text-2xl ">
                {logo}
              </div>
              <span className="hidden font-medium text-2xl sm:inline-block">MovieFlix</span>
            </button>
            {/* Navigation menu */}
            {!isMobile && (
              <NavigationMenu className="flex">
                <NavigationMenuList className="gap-1 ">
                  {navigationLinks.map((link, index) => {
                    const isActive =
                      link.href &&
                      link.href.startsWith('/') &&
                      (location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href)));
                    return (
                      <NavigationMenuItem key={index} className="shrink-0 whitespace-nowrap">
                        {link.label === "Thể Loại" ? (
                          <GenreMenu />
                        ) : (
                          <NavigationMenuLink
                        
                          href={link.href}
                          onClick={(e) => {
                            e.preventDefault();
                            if (link.href && link.href.startsWith('/')) {
                              navigate(link.href);
                            }
                          }}
                          className={cn(
                            'relative inline-flex h-10 items-center justify-center px-4 py-2 text-1xl font-medium whitespace-nowrap cursor-pointer transition-colors',
                            '!bg-transparent hover:!bg-transparent focus:!bg-transparent focus-visible:!bg-transparent  hover:text-red-500',
                            'data-[active]:!bg-transparent data-[state=open]:!bg-transparent',
                            'before:absolute before:bottom-0 before:left-0 before:right-0 before:h-0.5',
                            'before:bg-red-500 before:scale-x-0 before:transition-transform before:duration-300',
                            'hover:before:scale-x-80',
                            isActive && 'text-red-500 before:scale-x-80'
                          )}
                          data-active={isActive}>
                          {link.label}
                        </NavigationMenuLink>
                        )}
                      </NavigationMenuItem>
                    );
                  })}
                </NavigationMenuList>
              </NavigationMenu>
            )}
          </div>
        </div>
        {/* Right side */}
        {/* <div className="flex items-center gap-3">
          //Nut sign up
          <Button
            variant="ghost"
            size="sm"
            className="text-sm font-medium hover:bg-accent hover:text-accent-foreground"
            onClick={(e) => {
              e.preventDefault();
              if (onSignInClick) onSignInClick();
            }}>
            {signInText}
          </Button>
          //Nút getstated
          <Button
            size="sm"
            className="text-sm font-medium px-4 h-9 rounded-md shadow-sm"
            onClick={(e) => {
              e.preventDefault();
              if (onCtaClick) onCtaClick();
            }}>
            {ctaText}
          </Button>
        </div> */}
          
        <div className="flex items-center gap-8 ml-12 ">

            {/* Ô tìm kiếm: Ẩn trên mobile, hiện trên PC */}
            {/* w-auto: Để nó tự co giãn, hoặc dùng w-[200px] nếu muốn cố định nhưng nhỏ hơn */}
            <div className="hidden md:block w-auto lg:w-[350px]  ">
                <SearchBar />
            </div>
             <div> <NotificationBell className="w-7 h-7 text-gray-300 hover:text-white cursor-pointer" /> </div>

            {/* Cụm User Dropdown */}
            {/* Không cần div bao ngoài nữa, hoặc nếu cần chỉnh margin thì thêm vào */}
            <UserDropdown />

        </div>
       
      </div>
    </header>
  );
});

Navbar03.displayName = 'Navbar03';

export { Logo, HamburgerIcon };