export interface NavItem {
  id: string;
  label: string;
  href: string;
  index: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", href: "#about", index: "01" },
  { id: "projects", label: "Projects", href: "#projects", index: "02" },
  { id: "skills", label: "Skills", href: "#skills", index: "03" },
  { id: "experience", label: "Experience", href: "#experience", index: "04" },
  { id: "achievements", label: "Achievements", href: "#achievements", index: "05" },
  { id: "contact", label: "Contact", href: "#contact", index: "06" },
];
