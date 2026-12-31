import {
  Building2,
  Calendar,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Megaphone,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Link2,
  Target,
  UserRound,
  UsersRound,
} from "lucide-react";
import type { ReactNode } from "react";
import type { PortalMode } from "./types";
import SiteCanvas from "../components/SiteCanvas";

export type PortalTab =
  | "overview"
  | "users"
  | "groups"
  | "events"
  | "businesses"
  | "social"
  | "crm"
  | "access"
  | "growth"
  | "dashboard"
  | "listings"
  | "partner";

type PortalLayoutProps = {
  mode: PortalMode;
  activeTab: PortalTab;
  email: string;
  title: string;
  description: string;
  notice: string;
  error: string;
  children: ReactNode;
  onTabChange: (tab: PortalTab) => void;
  onRefresh: () => void;
  onSignOut: () => void;
  onChangePassword?: () => void;
};

const icons = {
  overview: LayoutDashboard,
  users: UserRound,
  groups: UsersRound,
  events: Calendar,
  businesses: Building2,
  social: Megaphone,
  crm: Target,
  access: ShieldCheck,
  dashboard: LayoutDashboard,
  listings: Building2,
  growth: TrendingUp,
  partner: Link2,
};

export default function PortalLayout({
  mode,
  activeTab,
  email,
  title,
  description,
  notice,
  error,
  children,
  onTabChange,
  onRefresh,
  onSignOut,
  onChangePassword,
}: PortalLayoutProps) {
  const tabs: Array<{ id: PortalTab; label: string }> =
    mode === "admin"
      ? [
          { id: "overview", label: "Overview" },
          { id: "users", label: "Consumers" },
          { id: "events", label: "Events" },
          { id: "groups", label: "Groups" },
          { id: "businesses", label: "Businesses" },
          { id: "growth", label: "Growth" },
          { id: "social", label: "Social Media" },
          { id: "crm", label: "Outreach CRM" },
          { id: "access", label: "Access & Audit" },
        ]
      : [
          { id: "dashboard", label: "Dashboard" },
          { id: "listings", label: "Listings & Claims" },
          { id: "partner", label: "Partner link" },
          { id: "growth", label: "Growth" },
        ];

  return (
    <div className={mode === "business" ? "portal-shell bawo-on-canvas" : "portal-shell"}>
      {mode === "business" ? <SiteCanvas /> : null}
      <aside className="portal-sidebar">
        <a href="/" className="portal-brand" aria-label="BawoSocial home">
          <img src="/bawo-logo.png?v=14" alt="" width={512} height={512} decoding="async" />
          <span>
            <strong>BawoSocial</strong>
            <small>{mode === "admin" ? "Control Center" : "Business"}</small>
          </span>
        </a>
        <div className="portal-sidebar-context"><span aria-hidden />NYC launch workspace</div>
        <nav aria-label={`${mode} portal`}>
          {tabs.map(({ id, label }) => {
            const Icon = icons[id];
            return (
              <button
                key={id}
                type="button"
                className={`portal-nav-item ${activeTab === id ? "is-active" : ""}`}
                onClick={() => onTabChange(id)}
              >
                <Icon aria-hidden />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
        <div className="portal-sidebar-footer">
          <a href="/">View JoinBawo.com</a>
          <button type="button" className="portal-nav-item" onClick={onSignOut}>
            <LogOut aria-hidden />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <main className="portal-workspace">
        <header className="portal-topbar">
          <div className="portal-topbar-copy">
            <span className="portal-eyebrow">
              {mode === "admin" ? "NYC launch operations" : "Business workspace"}
            </span>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          <div className="portal-topbar-actions">
            <div className="portal-account">
              <span className="portal-live-indicator"><span aria-hidden />Live</span>
              <span className="portal-account-email">{email}</span>
            </div>
            {onChangePassword ? (
              <button
                type="button"
                className="portal-topbar-change-password"
                onClick={onChangePassword}
                aria-label="Change password"
                title="Change password"
              >
                <KeyRound aria-hidden />
                <span>Change Password</span>
              </button>
            ) : null}
            <button type="button" onClick={onRefresh} aria-label="Refresh portal">
              <RefreshCw aria-hidden />
            </button>
            <button type="button" className="portal-topbar-signout" onClick={onSignOut} aria-label="Sign out">
              <LogOut aria-hidden />
            </button>
          </div>
        </header>
        {error && <div className="portal-alert is-error">{error}</div>}
        {notice && <div className="portal-alert is-success">{notice}</div>}
        <div className="portal-page">{children}</div>
      </main>
    </div>
  );
}
