"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Bell, ChevronDown, Menu, User, Settings, LogOut, X, } from "lucide-react";
export function DashboardTopbar({ role, user, searchQuery, onSearchChange, searchPlaceholder, notifications, onOpenMobileMenu, }) {
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [readNotificationIds, setReadNotificationIds] = useState(() => new Set());
    const searchInputRef = useRef(null);
    const containerRef = useRef(null);
    const rolePath = String(role ?? "").trim().toLowerCase().replace(/\s+/g, "-");
    const visibleNotifications = notifications.map((notification) =>
      readNotificationIds.has(notification.id)
        ? { ...notification, unread: false }
        : notification,
    );
    const unreadCount = visibleNotifications.filter((n) => n.unread).length;
    // Support Cmd+K / Ctrl+K shortcut to focus search bar
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                searchInputRef.current?.focus();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);
    // Close popovers on outside click
    useEffect(() => {
        const handleOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setNotificationsOpen(false);
                setProfileOpen(false);
            }
        };
        document.addEventListener("mousedown", handleOutside);
        return () => document.removeEventListener("mousedown", handleOutside);
    }, []);
    return (
      <header
        ref={containerRef}
        className="relative z-40 rounded-[22px] bg-white/82 backdrop-blur-xl border border-white/95 shadow-[0_10px_30px_-10px_rgba(0,40,25,0.06),inset_0_1.5px_2px_rgba(255,255,255,1)] px-4 sm:px-6 py-3 flex items-center justify-between gap-4"
      >
        {/* Left: Mobile Drawer Button + Search Bar with Cmd+K Shortcut */}
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden liquid-btn-glass h-9 w-9 rounded-full flex items-center justify-center text-slate-600 shrink-0 cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="w-4 h-4" />
          </button>

          <div className="relative flex items-center w-full group">
            <Search className="w-4 h-4 text-slate-400 group-focus-within:text-[#009966] transition-colors shrink-0 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full bg-transparent pl-3 pr-16 py-1.5 text-xs sm:text-sm text-[#373435] placeholder:text-slate-400 focus:outline-none"
            />

            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="absolute right-1 h-6 w-6 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100/90 border border-slate-200/80 text-[11px] font-semibold text-slate-400 select-none pointer-events-none shrink-0">
                <span>⌘</span>
                <span>K</span>
              </kbd>
            )}
          </div>
        </div>

        {/* Right: Messages, Notifications Badge, and User Profile Dropdown */}
        <div className="flex items-center gap-2 sm:gap-3.5">
          {/* Notifications Bell with Crimson Count Pill (matching reference image) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen(!notificationsOpen);
                setProfileOpen(false);
              }}
              className="relative h-9 w-9 rounded-full flex items-center justify-center text-slate-500 hover:text-[#373435] hover:bg-slate-100/80 transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4.5 h-4.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 rounded-full bg-[#ED3237] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white shadow-2xs">
                  {unreadCount}
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-3 w-80 rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-xl z-50 animate-glass-fade-up">
                <div className="flex items-center justify-between border-b border-slate-200/70 pb-2">
                  <span className="text-xs font-bold text-[#373435]">
                    Clinical Notifications
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#ED3237]/10 text-[#ED3237]">
                    {unreadCount} Unread
                  </span>
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {visibleNotifications.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      className={`p-3 rounded-xl border text-xs space-y-0.5 ${
                        item.unread
                          ? "bg-[#009966]/5 border-[#009966]/25"
                          : "bg-white/75 border-slate-200/60"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-bold text-[#373435]">{item.title}</p>
                        <span className="text-[10px] text-slate-400 shrink-0">
                          {item.time}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-slate-200/70 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setReadNotificationIds((current) =>
                        new Set([
                          ...current,
                          ...notifications.map((item) => item.id),
                        ]),
                      )
                    }
                    disabled={unreadCount === 0}
                    className="text-[11px] font-semibold text-[#009966] hover:text-[#007A52] disabled:text-slate-400 disabled:cursor-not-allowed"
                  >
                    Mark all as read
                  </button>
                  <Link
                    href={`/${rolePath}/notifications`}
                    onClick={() => setNotificationsOpen(false)}
                    className="text-[11px] font-semibold text-[#009966] hover:text-[#007A52]"
                  >
                    View all notifications
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Pill (Avatar + Name + @handle + Chevron) */}
          <div className="relative pl-1 sm:pl-2 border-l border-slate-200/70">
            <button
              type="button"
              onClick={() => {
                setProfileOpen(!profileOpen);
                setNotificationsOpen(false);
              }}
              className="flex items-center gap-2.5 py-1 px-1.5 rounded-full hover:bg-white/80 transition-colors cursor-pointer"
            >
              <div className="relative w-9 h-9 rounded-full overflow-hidden bg-slate-200 ring-2 ring-white shadow-xs shrink-0">
                <Image
                  src={user.avatarUrl}
                  alt={user.name}
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>

              <div className="hidden sm:block text-left leading-tight">
                <p className="text-xs font-bold text-[#373435]">{user.name}</p>
                <p className="text-[11px] text-slate-400 font-medium">
                  {user.handle}
                </p>
              </div>

              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${profileOpen ? "rotate-180 text-[#009966]" : ""}`}
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-3 w-60 rounded-2xl border border-slate-200 bg-white p-2.5 space-y-2 shadow-xl z-50 animate-glass-fade-up">
                <div className="px-3 py-2 border-b border-slate-200/70">
                  <p className="text-xs font-bold text-[#373435]">
                    {user.name}
                  </p>
                  <p className="text-[11px] text-[#009966] font-semibold">
                    {user.roleLabel}
                  </p>
                </div>

                <div className="pt-1 border-t border-slate-200/70 space-y-0.5 text-xs font-semibold">
                  <Link
                    href={`/${rolePath}/profile`}
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-600 hover:bg-white/80 hover:text-[#373435]"
                  >
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span>Profile</span>
                  </Link>
                  <Link
                    href={`/${rolePath}/settings`}
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-600 hover:bg-white/80 hover:text-[#373435]"
                  >
                    <Settings className="w-3.5 h-3.5 text-slate-400" />
                    <span>Settings</span>
                  </Link>
                  <Link
                    href="/auth/login"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-[#ED3237] hover:bg-rose-50/70"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    );
}
