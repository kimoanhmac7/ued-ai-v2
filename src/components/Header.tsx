import React, { useState } from 'react';
import { ChevronDown, Menu, UserRound, X } from 'lucide-react';
import { ASSETS, NAV_ITEMS, NavItem, SITE_INFO } from '../data/uedData';

interface HeaderProps {
  activeSection: string;
  onNavigate: (href: string, moduleId?: string) => void;
  onOpenResearcherProfile: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onOpenResearcherProfile,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const handleItemClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    e.preventDefault();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onNavigate(item.href);
  };

  const handleSubItemClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    targetId: string,
    moduleId?: string
  ) => {
    e.preventDefault();
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onNavigate(targetId, moduleId);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#102B46]/12 shadow-[0_1px_6px_rgba(16,43,70,0.05)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[58px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Brand: Logo UED gốc + UED AI */}
        <a
          href="#trang-chu"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#trang-chu');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B82]"
          aria-label="UED AI — Trang chủ"
        >
          <img
            src={ASSETS.logo}
            alt="Logo Trường Đại học Sư phạm – Đại học Đà Nẵng"
            className="h-9 w-9 sm:h-10 sm:w-10 object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="text-lg sm:text-[19px] font-extrabold tracking-tight text-[#164B82] uppercase whitespace-nowrap">
            {SITE_INFO.brand}
          </span>
        </a>

        {/* Nhóm bên phải: điều hướng máy tính + biểu tượng thông tin người thực hiện + nút menu di động */}
        <div className="flex items-center gap-3 lg:gap-4">
          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-5 xl:gap-6"
            aria-label="Điều hướng chính"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const hasDropdown = Boolean(item.subItems && item.subItems.length > 0);
              const isDropdownOpen = openDropdown === item.id;

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => hasDropdown && setOpenDropdown(item.id)}
                  onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                >
                  <div className="flex items-center">
                    <a
                      href={item.href}
                      onClick={(e) => handleItemClick(e, item)}
                      className={`relative py-1.5 inline-flex items-center gap-1 text-[12px] font-semibold tracking-[0.03em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B82] ${
                        isActive
                          ? 'text-[#164B82]'
                          : 'text-[#102B46]/85 hover:text-[#164B82]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isDropdownOpen ? 'rotate-180 text-[#164B82]' : 'text-[#102B46]/50'
                          }`}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#D9A62E] transition-transform duration-200 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </a>
                  </div>

                  {/* Dropdown mở rộng cho 12 phân hệ trong tương lai */}
                  {hasDropdown && isDropdownOpen && (
                    <div className="absolute right-0 top-full pt-1 w-72 z-50">
                      <div className="bg-white border border-[#102B46]/15 shadow-[0_10px_24px_rgba(16,43,70,0.12)] py-1.5">
                        <div className="px-4 py-1.5 border-b border-[#102B46]/8 text-[10px] font-bold uppercase tracking-[0.1em] text-[#102B46]/50">
                          Cấu trúc phân hệ liên kết
                        </div>
                        {item.subItems!.map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={(e) =>
                              handleSubItemClick(e, sub.targetId, sub.moduleId)
                            }
                            className="w-full text-left px-4 py-2 hover:bg-[#F7F6F2] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <span className="text-[12.5px] font-medium text-[#102B46] leading-snug">
                              {sub.label}
                            </span>
                            {sub.status === 'active' ? (
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#164B82] bg-[#D9A62E]/25 px-1.5 py-0.5 shrink-0">
                                Đã triển khai
                              </span>
                            ) : (
                              sub.status === 'developing' && (
                                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#164B82]/75 shrink-0">
                                  Đang phát triển
                                </span>
                              )
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Biểu tượng thông tin người thực hiện (góc trên bên phải, cạnh menu) */}
          <div className="relative group shrink-0">
            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                setMobileMenuOpen(false);
                onOpenResearcherProfile();
              }}
              title="Thông tin người thực hiện"
              aria-label="Thông tin người thực hiện"
              className="w-9 h-9 rounded-full bg-[#E7F1FF] hover:bg-[#D5E7FF] border-[1.5px] border-[#6DA6F2] hover:border-[#1854A6] text-[#1854A6] shadow-[0_4px_10px_-3px_rgba(24,84,166,0.32)] hover:shadow-[0_7px_16px_-4px_rgba(24,84,166,0.42)] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B82]"
            >
              <UserRound className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" strokeWidth={2} aria-hidden="true" />
            </button>
            <span
              role="tooltip"
              className="pointer-events-none hidden sm:block absolute right-0 top-full mt-2 px-2.5 py-1 rounded-lg bg-[#102B46] text-white text-[11px] font-semibold whitespace-nowrap shadow-md opacity-0 translate-y-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-y-0 z-50"
            >
              Thông tin người thực hiện
            </span>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#102B46] hover:text-[#164B82] hover:bg-[#F7F6F2] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.8} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#102B46]/10 bg-white max-h-[calc(100vh-58px)] overflow-y-auto">
          <nav className="px-4 py-3 space-y-1" aria-label="Điều hướng di động">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const hasDropdown = Boolean(item.subItems && item.subItems.length > 0);
              const isExpanded = mobileExpanded === item.id;

              return (
                <div key={item.id} className="border-b border-[#102B46]/8 last:border-b-0">
                  <div className="flex items-center justify-between">
                    <a
                      href={item.href}
                      onClick={(e) => handleItemClick(e, item)}
                      className={`flex-1 py-3 text-[13px] font-semibold uppercase tracking-[0.04em] flex items-center gap-2 ${
                        isActive ? 'text-[#164B82]' : 'text-[#102B46]'
                      }`}
                    >
                      {isActive && (
                        <span
                          className="inline-block w-2 h-0.5 bg-[#D9A62E]"
                          aria-hidden="true"
                        />
                      )}
                      {item.label}
                    </a>
                    {hasDropdown && (
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded(isExpanded ? null : item.id)
                        }
                        className="w-10 h-10 flex items-center justify-center text-[#102B46]/70"
                        aria-label={`Mở danh mục con ${item.label}`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {hasDropdown && isExpanded && (
                    <div className="pb-2.5 pl-4 space-y-1 bg-[#F7F6F2]/70">
                      {item.subItems!.map((sub) => (
                        <button
                          key={sub.label}
                          type="button"
                          onClick={(e) =>
                            handleSubItemClick(e, sub.targetId, sub.moduleId)
                          }
                          className="w-full text-left py-2 px-3 text-[12.5px] text-[#102B46]/85 hover:text-[#164B82] flex items-center justify-between gap-2"
                        >
                          <span>{sub.label}</span>
                          {sub.status === 'active' ? (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#164B82] bg-[#D9A62E]/25 px-1.5 py-0.5 shrink-0">
                              Đã triển khai
                            </span>
                          ) : (
                            sub.status === 'developing' && (
                              <span className="text-[10px] uppercase tracking-wider text-[#164B82]/70 shrink-0">
                                Đang phát triển
                              </span>
                            )
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
