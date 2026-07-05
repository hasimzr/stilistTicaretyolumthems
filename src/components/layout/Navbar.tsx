"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";;
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import SearchDropdown from "../SearchDropdown";
import {
  ShoppingCart,
  Heart,
  ChevronDown,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  Settings,
  User,
} from "lucide-react";
import { getFileUrl } from "@/utils/file";
import logo from "@/assets/logo.png";
import { useTheme } from "@/context/ThemePreviewProvider";

interface NavbarProps {
  initialTapInfoBarData?: {
    tapınfoBarIsShow: string;
    topInfoBarBgColor: string;
    topInfoBarTextColor: string;
    topInfoBarItems: Array<{ [key: string]: string }>;
  };
}

const Navbar: React.FC<NavbarProps> = ({ initialTapInfoBarData }) => {
  const { themeData } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const defaultTapInfoBar = {
    tapınfoBarIsShow: "true",
    topInfoBarBgColor: "#1a1a2e",
    topInfoBarTextColor: "#ffffffcc",
    topInfoBarItems: [
      {
        itemText_0: "✦ Aynı Gün Kargo",
        itemLink_0: ""
      },
      {
        itemText_1: "Orijinal Ürün Garantisi",
        itemLink_1: ""
      },
      {
        itemText_2: "7/24 Teknik Destek ✦",
        itemLink_2: ""
      }
    ]
  };

  const [tapInfoData, setTapInfoData] = useState(() => {
    const data = initialTapInfoBarData || defaultTapInfoBar;
    return {
      tapınfoBarIsShow: data.tapınfoBarIsShow ?? defaultTapInfoBar.tapınfoBarIsShow,
      topInfoBarBgColor: data.topInfoBarBgColor ?? defaultTapInfoBar.topInfoBarBgColor,
      topInfoBarTextColor: data.topInfoBarTextColor ?? defaultTapInfoBar.topInfoBarTextColor,
      topInfoBarItems: data.topInfoBarItems ?? defaultTapInfoBar.topInfoBarItems,
    };
  });

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'THEME_UPDATE') {
        const { objectId, value } = event.data;
        
        setTapInfoData((prevData: any) => {
          const updated = { ...prevData };
          let isListUpdated = false;

          // 0. Direct array update if the whole list is sent
          if (objectId === "topInfoBarItems") {
            updated["topInfoBarItems"] = Array.isArray(value) ? value : [];
            isListUpdated = true;
          }
          
          // 1. LIST alanlarını kontrol et ve güncelle
          if (!isListUpdated && typeof objectId === "string") {
            const listMatch = objectId.match(/^(itemText|itemLink)_(\d+)$/);
            if (listMatch) {
              const index = parseInt(listMatch[2], 10);
              const list = [...(updated.topInfoBarItems || [])];
              
              // Grow the list to accommodate the new index if it exceeds current length
              while (list.length <= index) {
                list.push({});
              }
              
              list[index] = {
                ...list[index],
                [objectId]: value
              };
              
              updated.topInfoBarItems = list;
              isListUpdated = true;
            }
          }

          // Fallback: search key-by-key in arrays if it didn't match the regex pattern
          if (!isListUpdated) {
            for (const key of Object.keys(updated)) {
              if (Array.isArray(updated[key])) {
                updated[key] = updated[key].map((item: any) => {
                  const newItem = { ...item };
                  Object.keys(newItem).forEach(fieldKey => {
                    if (fieldKey === objectId) {
                      newItem[fieldKey] = value;
                      isListUpdated = true;
                    }
                  });
                  return newItem;
                });
              }
            }
          }
          
          // 2. Tekil (normal) alanları güncelle
          if (!isListUpdated) {
            if (objectId === "tapınfoBarIsShow") updated["tapınfoBarIsShow"] = String(value);
            if (objectId === "topInfoBarBgColor") updated["topInfoBarBgColor"] = value;
            if (objectId === "topInfoBarTextColor") updated["topInfoBarTextColor"] = value;
          }
          
          return updated;
        });
      }
    };
    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const { favoriteCount } = useFavorites();
  const navigate = useRouter();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const getUserInitial = () => {
    if (!user) return "U";
    const name = user.firstName || user.email || "U";
    return name && name[0] ? String(name[0]).toUpperCase() : "U";
  };

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate.push("/");
  };

  // Get dynamic items list and correctly process star formatting
  const validItems = (tapInfoData.topInfoBarItems || [])
    .map((item: any, idx: number) => {
      let textKey = `itemText_${idx}`;
      let text = item[textKey];
      
      // Fallback: search for any key starting with itemText_
      if (text === undefined || text === null || text === "") {
        const foundKey = Object.keys(item).find(k => k.startsWith("itemText_"));
        if (foundKey) {
          textKey = foundKey;
          text = item[foundKey];
        }
      }

      let linkKey = `itemLink_${idx}`;
      let link = item[linkKey];
      if (link === undefined || link === null) {
        const foundLinkKey = Object.keys(item).find(k => k.startsWith("itemLink_"));
        if (foundLinkKey) {
          linkKey = foundLinkKey;
          link = item[foundLinkKey];
        }
      }

      return {
        text: text !== undefined && text !== null ? String(text) : "",
        link: link !== undefined && link !== null ? String(link) : "",
        textKey,
        linkKey
      };
    })
    .filter((x: any) => x.text !== "");

  const totalCount = validItems.length;

  const formattedItems = validItems.map((item, index) => {
    // 1. Clean existing star characters
    let displayText = item.text.trim();
    if (displayText.startsWith("✦")) {
      displayText = displayText.substring(1).trim();
    }
    if (displayText.endsWith("✦")) {
      displayText = displayText.substring(0, displayText.length - 1).trim();
    }

    // 2. Prepend/append stars based on totalCount and index
    if (totalCount === 1) {
      displayText = `✦ ${displayText} ✦`;
    } else if (totalCount === 2) {
      if (index === 0) displayText = `✦ ${displayText}`;
      if (index === 1) displayText = `${displayText} ✦`;
    } else if (totalCount >= 3) {
      if (index === 0) displayText = `✦ ${displayText}`;
      if (index === totalCount - 1) displayText = `${displayText} ✦`;
    }

    // 3. Responsive styling
    let className = "";
    if (totalCount === 3) {
      className = index !== 1 ? "hidden sm:inline" : "";
    } else if (totalCount > 3) {
      className = (index === 0 || index === totalCount - 1) ? "hidden sm:inline" : "";
    }

    return {
      ...item,
      displayText,
      className
    };
  });

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.05)]"
          : "bg-white"
      }`}
    >
      {/* Top announcement bar */}
      {tapInfoData.tapınfoBarIsShow === "true" && (
        <div
          id="tapınfoBarIsShow"
          data-id="tapınfoBarIsShow"
          style={{
            backgroundColor: tapInfoData.topInfoBarBgColor,
            color: tapInfoData.topInfoBarTextColor
          }}
          className="text-xs tracking-wide overflow-hidden transition-colors duration-300"
        >
          {/* Hidden metadata elements for live editing preview */}
          <div style={{ display: 'none' }} aria-hidden="true">
            <span id="topInfoBarBgColor" data-id="topInfoBarBgColor">{tapInfoData.topInfoBarBgColor}</span>
            <span id="topInfoBarTextColor" data-id="topInfoBarTextColor">{tapInfoData.topInfoBarTextColor}</span>
          </div>

          <div className="flex items-center justify-center py-2 px-4 gap-6 flex-wrap">
            {formattedItems.map((item: any, index: number) => {
              return (
                <React.Fragment key={index}>
                  {index > 0 && (
                    <span 
                      className="text-white/40 hidden sm:inline" 
                      style={{ color: tapInfoData.topInfoBarTextColor ? `${tapInfoData.topInfoBarTextColor}40` : undefined }}
                    >
                      |
                    </span>
                  )}
                  <span className={item.className}>
                    {item.link ? (
                      <a href={item.link} data-id={item.linkKey} className="hover:underline">
                        <span data-id={item.textKey}>{item.displayText}</span>
                      </a>
                    ) : (
                      <span data-id={item.textKey}>{item.displayText}</span>
                    )}
                  </span>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}



      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[68px]">
          {/* Logo */}
          <div className="shrink-0">
            <Link href="/" className="flex items-center gap-2.5 group">
              <img
                id="Logo"
                data-id="Logo"
                src={themeData.Logo || logo.src}
                alt={`${themeData.SiteName} Logo`}
                className="w-9 h-9 object-contain group-hover:scale-105 transition-transform duration-500"
              />
              <span id="SiteName" data-id="SiteName" className="text-xl font-bold text-[#1a1a2e] tracking-tight">
                {themeData.SiteName}
              </span>
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <SearchDropdown />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {[
              { href: "/products", label: "Ürünler" },
              { href: "/about", label: "Hakkımızda" },
              { href: "/contact", label: "İletişim" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-[#6b6b7b] hover:text-[#1a1a2e] px-3 py-2 text-[13px] font-medium tracking-wide uppercase transition-colors duration-300 relative group"
              >
                {label}
                <span className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-[#c9a84c] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            ))}

            <div className="w-px h-5 bg-[#e8e6e1] mx-3" />

            {/* Favorites */}
            <button
              onClick={() => navigate.push("/dashboard?tab=favorites")}
              className="relative text-[#6b6b7b] hover:text-[#1a1a2e] p-2.5 rounded-full hover:bg-[#f7f5f0] transition-all duration-300"
              title="Favorilerim"
            >
              <Heart className="w-[18px] h-[18px]" />
              {favoriteCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#c9a84c] text-[#1a1a2e] text-[9px] font-bold rounded-full h-4 w-4 flex items-center justify-center ring-2 ring-white">
                  {favoriteCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative text-[#6b6b7b] hover:text-[#1a1a2e] p-2.5 rounded-full hover:bg-[#f7f5f0] transition-all duration-300"
              title="Sepetim"
            >
              <ShoppingCart className="w-[18px] h-[18px]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#1a1a2e] text-white text-[9px] font-bold rounded-full h-4 w-4 flex items-center justify-center ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {mounted && user ? (
              <div className="relative ml-1">
                <button
                  onClick={toggleUserMenu}
                  className="flex items-center gap-2 text-[#6b6b7b] hover:text-[#1a1a2e] rounded-full px-2 py-1.5 transition-all duration-300 focus:outline-none"
                >
                  {user.avatar ? (
                    <img
                      src={getFileUrl(user.avatar)}
                      alt={user.firstName}
                      className="w-7 h-7 rounded-full ring-2 ring-[#e8e6e1]"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-[#1a1a2e] flex items-center justify-center text-xs font-bold text-white">
                      {getUserInitial()}
                    </div>
                  )}
                  <span className="text-sm font-medium hidden lg:block">
                    {user.firstName}
                  </span>
                  <ChevronDown className="w-3 h-3 text-[#9a9aab]" />
                </button>

                {/* Dropdown */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white border border-[#e8e6e1] rounded-xl shadow-[0_10px_40px_rgba(26,26,46,0.1)] py-1.5 z-50 animate-fadeIn">
                    <div className="px-4 py-2.5 border-b border-[#f0eeea]">
                      <p className="text-sm font-medium text-[#1a1a2e]">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-xs text-[#9a9aab] truncate">
                        {user.email}
                      </p>
                    </div>
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#6b6b7b] hover:text-[#1a1a2e] hover:bg-[#f7f5f0] transition-colors"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#9a9aab]" />
                      Dashboard
                    </Link>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#6b6b7b] hover:text-[#1a1a2e] hover:bg-[#f7f5f0] transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Settings className="w-4 h-4 text-[#9a9aab]" />
                        Admin Paneli
                      </Link>
                    )}
                    <div className="border-t border-[#f0eeea] mt-1 pt-1">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2.5 w-full text-left px-4 py-2.5 text-sm text-[#c9414e] hover:text-[#c9414e] hover:bg-red-50/50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Çıkış Yap
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="ml-2 bg-[#1a1a2e] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#2d2d44] transition-all duration-300 flex items-center gap-2"
              >
                <User className="w-3.5 h-3.5" />
                Giriş Yap
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-1">
            <Link
              href="/cart"
              className="relative text-[#6b6b7b] hover:text-[#1a1a2e] p-2.5 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#1a1a2e] text-white text-[9px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={toggleMenu}
              className="text-[#6b6b7b] hover:text-[#1a1a2e] p-2.5 rounded-lg transition-colors focus:outline-none"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden animate-fadeIn">
          <div className="px-4 pt-3 pb-4 space-y-1 bg-white border-t border-[#f0eeea]">
            <div className="pb-3">
              <SearchDropdown onClose={() => setIsMenuOpen(false)} />
            </div>

            {[
              { href: "/products", label: "Ürünler" },
              { href: "/about", label: "Hakkımızda" },
              { href: "/contact", label: "İletişim" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="block text-[#6b6b7b] hover:text-[#1a1a2e] hover:bg-[#f7f5f0] px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </Link>
            ))}

            <div className="border-t border-[#f0eeea] my-2" />

            <button
              onClick={() => {
                navigate.push("/dashboard?tab=favorites");
                setIsMenuOpen(false);
              }}
              className="flex items-center justify-between w-full text-[#6b6b7b] hover:text-[#1a1a2e] hover:bg-[#f7f5f0] px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              <span className="flex items-center gap-2">
                <Heart className="w-4 h-4" />
                Favorilerim
              </span>
              {favoriteCount > 0 && (
                <span className="bg-[#f7f5f0] text-[#c9a84c] text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {favoriteCount}
                </span>
              )}
            </button>

            {mounted && user ? (
              <>
                <div className="border-t border-[#f0eeea] my-2" />
                <div className="flex items-center gap-3 px-4 py-3">
                  {user.avatar ? (
                    <img
                      src={getFileUrl(user.avatar)}
                      alt={user.firstName + " " + user.lastName}
                      className="w-9 h-9 rounded-full"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-[#1a1a2e] flex items-center justify-center text-sm font-bold text-white">
                      {getUserInitial()}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-medium text-[#1a1a2e]">
                      {user.firstName}
                    </p>
                    <p className="text-xs text-[#9a9aab]">{user.email}</p>
                  </div>
                </div>
                <Link
                  href="/dashboard"
                  className="block text-[#6b6b7b] hover:text-[#1a1a2e] hover:bg-[#f7f5f0] px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="block text-[#6b6b7b] hover:text-[#1a1a2e] hover:bg-[#f7f5f0] px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Admin Paneli
                  </Link>
                )}
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left text-[#c9414e] hover:text-[#c9414e] hover:bg-red-50/50 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
                >
                  Çıkış Yap
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="block text-center bg-[#1a1a2e] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#2d2d44] transition-all mx-2 mt-3"
                onClick={() => setIsMenuOpen(false)}
              >
                Giriş Yap
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
