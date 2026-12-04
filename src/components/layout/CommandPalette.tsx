import { useEffect } from "react";
import {
  ArrowUpRight,
  Compass,
  Download,
  FolderGit2,
  Mail,
  Moon,
  Sun,
  Terminal,
} from "lucide-react";
import { PortfolioTheme } from "@/hooks/usePortfolioTheme";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { NAV_ITEMS } from "./navigation";
import { profile, projects } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigateSection: (href: string) => void;
  onOpenResume: () => void;
  onToggleTerminal: () => void;
  isTerminalMode: boolean;
  theme: PortfolioTheme;
  onToggleTheme: () => void;
}

const CommandPalette = ({
  open,
  onOpenChange,
  onNavigateSection,
  onOpenResume,
  onToggleTerminal,
  isTerminalMode,
  theme,
  onToggleTheme,
}: CommandPaletteProps) => {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const runAndClose = (action: () => void) => {
    onOpenChange(false);
    window.setTimeout(action, 90);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]">
        <CommandInput
          placeholder="Jump to section, project, or action..."
          className="text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] font-sans"
        />
        <CommandList className="max-h-[360px]">
          <CommandEmpty className="py-8 text-center text-xs font-mono text-[var(--color-text-muted)]">
            No matching command found.
          </CommandEmpty>

          <CommandGroup heading="Navigation">
            {NAV_ITEMS.map((item) => (
              <CommandItem
                key={item.id}
                value={`section ${item.label} ${item.index}`}
                onSelect={() =>
                  runAndClose(() => {
                    if (isTerminalMode) {
                      onToggleTerminal();
                      setTimeout(() => onNavigateSection(item.href), 260);
                    } else {
                      onNavigateSection(item.href);
                    }
                  })
                }
                className="data-[selected=true]:bg-[var(--color-surface-elevated)] data-[selected=true]:text-[var(--color-text)] cursor-pointer"
              >
                <Compass size={15} className="mr-2.5 text-[var(--color-accent-text)]" />
                <span>{item.label}</span>
                <CommandShortcut className="font-mono text-[10px]">
                  {item.index}
                </CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator className="bg-[var(--color-border)]" />

          <CommandGroup heading="Projects">
            {projects.map((p) => (
              <CommandItem
                key={p.title}
                value={`project ${p.title} ${p.category} ${p.tech.join(" ")}`}
                onSelect={() =>
                  runAndClose(() => {
                    const url = p.link || p.github;
                    if (url) window.open(url, "_blank", "noopener,noreferrer");
                  })
                }
                className="data-[selected=true]:bg-[var(--color-surface-elevated)] data-[selected=true]:text-[var(--color-text)] cursor-pointer"
              >
                <FolderGit2
                  size={15}
                  className="mr-2.5 text-[var(--color-text-secondary)]"
                />
                <span>{p.title}</span>
                <span className="ml-2 text-xs text-[var(--color-text-muted)] truncate">
                  {p.category}
                </span>
                <CommandShortcut>
                  <ArrowUpRight size={13} />
                </CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator className="bg-[var(--color-border)]" />

          <CommandGroup heading="Actions & Links">
            <CommandItem
              value="download resume cv cybersecurity fullstack"
              onSelect={() => runAndClose(onOpenResume)}
              className="data-[selected=true]:bg-[var(--color-surface-elevated)] data-[selected=true]:text-[var(--color-text)] cursor-pointer"
            >
              <Download size={15} className="mr-2.5 text-[var(--color-accent-text)]" />
              <span>Download Resume</span>
              <CommandShortcut className="font-mono text-[10px]">
                PDF
              </CommandShortcut>
            </CommandItem>

            <CommandItem
              value="toggle theme light dark mode appearance"
              onSelect={() => runAndClose(onToggleTheme)}
              className="data-[selected=true]:bg-[var(--color-surface-elevated)] data-[selected=true]:text-[var(--color-text)] cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun size={15} className="mr-2.5 text-[var(--color-accent-text)]" />
              ) : (
                <Moon size={15} className="mr-2.5 text-[var(--color-accent-text)]" />
              )}
              <span>
                {theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              </span>
              <CommandShortcut className="font-mono text-[10px]">
                Theme
              </CommandShortcut>
            </CommandItem>

            <CommandItem
              value="toggle terminal mode cli shell"
              onSelect={() => runAndClose(onToggleTerminal)}
              className="data-[selected=true]:bg-[var(--color-surface-elevated)] data-[selected=true]:text-[var(--color-text)] cursor-pointer"
            >
              <Terminal
                size={15}
                className="mr-2.5 text-[var(--color-text-secondary)]"
              />
              <span>
                {isTerminalMode ? "Switch to Portfolio View" : "Open Interactive Terminal"}
              </span>
              <CommandShortcut className="font-mono text-[10px]">
                Ctrl+`
              </CommandShortcut>
            </CommandItem>

            <CommandItem
              value="open github profile"
              onSelect={() =>
                runAndClose(() =>
                  window.open(profile.github, "_blank", "noopener,noreferrer")
                )
              }
              className="data-[selected=true]:bg-[var(--color-surface-elevated)] data-[selected=true]:text-[var(--color-text)] cursor-pointer"
            >
              <ArrowUpRight
                size={15}
                className="mr-2.5 text-[var(--color-text-secondary)]"
              />
              <span>Open GitHub</span>
            </CommandItem>

            <CommandItem
              value="open linkedin profile"
              onSelect={() =>
                runAndClose(() =>
                  window.open(profile.linkedin, "_blank", "noopener,noreferrer")
                )
              }
              className="data-[selected=true]:bg-[var(--color-surface-elevated)] data-[selected=true]:text-[var(--color-text)] cursor-pointer"
            >
              <ArrowUpRight
                size={15}
                className="mr-2.5 text-[var(--color-text-secondary)]"
              />
              <span>Open LinkedIn</span>
            </CommandItem>

            <CommandItem
              value="send email contact"
              onSelect={() =>
                runAndClose(() => {
                  window.location.href = `mailto:${profile.email}`;
                })
              }
              className="data-[selected=true]:bg-[var(--color-surface-elevated)] data-[selected=true]:text-[var(--color-text)] cursor-pointer"
            >
              <Mail
                size={15}
                className="mr-2.5 text-[var(--color-text-secondary)]"
              />
              <span>Email {profile.email}</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </div>
    </CommandDialog>
  );
};

export default CommandPalette;
