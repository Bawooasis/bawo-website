import {
  Activity,
  Building2,
  Calendar,
  Check,
  AlertCircle,
  FileWarning,
  Inbox,
  Pencil,
  ShieldAlert,
  Star,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import GroupEditor, { type GroupEditorInput } from "./GroupEditor";
import SocialMediaPanel from "./SocialMediaPanel";
import CrmPanel from "./CrmPanel";
import {
  AFFILIATE_SOURCE_OPTIONS,
  emptyAffiliateDraft,
  eventHasAffiliateColumns,
  isAffiliateSchemaPendingError,
} from "./eventAffiliate";
import GrowthPanel from "./GrowthPanel";
import EventsPanel from "./events/EventsPanel";
import type { PortalTab } from "./PortalLayout";
import { EmptyState, MetricCard } from "./PortalUi";
import type {
  AdminAction,
  AdminOverview,
  EventAffiliateFields,
  EventAffiliateSource,
  EventSubmission,
  ManagedEvent,
  ManagedEventInput,
  PlatformUser,
} from "./types";

type AdminPortalProps = {
  data: AdminOverview;
  activeTab: PortalTab;
  busy: boolean;
  managedEvents: ManagedEvent[];
  onAction: (action: AdminAction, successMessage: string) => Promise<boolean>;
  onUploadGroupImage: (groupId: string, file: File) => Promise<string>;
  onConnectInstagram: () => Promise<void>;
  onUploadSocialMedia: (contentId: string, file: File) => Promise<void>;
  onQueueSocialPublish: (contentId: string, scheduledFor: string) => Promise<boolean>;
  onScheduleTikTok: (contentId: string, scheduledFor: string) => Promise<boolean>;
  onRefreshManagedEvents: () => Promise<void>;
  onSaveManagedEvent: (
    input: ManagedEventInput,
    eventId?: string,
  ) => Promise<boolean>;
  onDuplicateManagedEvent: (eventId: string) => Promise<boolean>;
  onUploadEventCover: (eventId: string, file: File) => Promise<string | null>;
};

const formatDate = (value: string | null) =>
  value
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(value))
    : "n/a";

const userName = (user: PlatformUser) =>
  user.display_name ||
  [user.first_name, user.last_name].filter(Boolean).join(" ") ||
  user.email ||
  "Unnamed member";

export default function AdminPortal({
  data,
  activeTab,
  busy,
  managedEvents,
  onAction,
  onUploadGroupImage,
  onConnectInstagram,
  onUploadSocialMedia,
  onQueueSocialPublish,
  onScheduleTikTok,
  onRefreshManagedEvents,
  onSaveManagedEvent,
  onDuplicateManagedEvent,
  onUploadEventCover,
}: AdminPortalProps) {
  const [query, setQuery] = useState("");
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [affiliateDraft, setAffiliateDraft] = useState<EventAffiliateFields>(
    emptyAffiliateDraft(),
  );
  const [affiliateNotice, setAffiliateNotice] = useState("");
  const [affiliateSchemaPending, setAffiliateSchemaPending] = useState(false);
  const filteredUsers = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return data.users;
    return data.users.filter((user) =>
      [userName(user), user.email, user.city]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(normalized)),
    );
  }, [data.users, query]);

  const confirmAction = async (
    message: string,
    action: AdminAction,
    successMessage: string,
  ) => {
    if (!window.confirm(message)) return;
    await onAction(action, successMessage);
  };

  const saveGroup = async (
    groupId: string,
    input: GroupEditorInput,
  ): Promise<boolean> => {
    const imageUrl = input.file
      ? await onUploadGroupImage(groupId, input.file)
      : input.imageUrl || null;
    return onAction(
      {
        action: "set_group_state",
        targetId: groupId,
        groupState: { name: input.name, imageUrl },
      },
      "Group name and picture updated.",
    );
  };

  if (activeTab === "growth") {
    return (
      <GrowthPanel
        fallbackUsers={data.metrics.users}
        fallbackListings={data.businessClaims.length}
        fallbackEvents={data.eventSubmissions?.length ?? data.metrics.pendingEvents ?? 0}
      />
    );
  }

  if (activeTab === "overview") {
    const metrics = [
      {
        label: "Members",
        value: data.metrics.users,
        detail: "Registered community accounts",
        icon: UserRound,
        tone: "accent" as const,
      },
      {
        label: "Active groups",
        value: data.metrics.activeGroups,
        detail: "Live community spaces",
        icon: UsersRound,
        tone: "success" as const,
      },
      {
        label: "Group requests",
        value: data.metrics.pendingGroupRequests,
        detail: "Waiting for a decision",
        icon: AlertCircle,
        tone: data.metrics.pendingGroupRequests > 0 ? "warning" as const : "neutral" as const,
      },
      {
        label: "Pending events",
        value: data.metrics.pendingEvents ?? 0,
        detail: "Community & organizer events to review",
        icon: Calendar,
        tone: (data.metrics.pendingEvents ?? 0) > 0 ? "warning" as const : "neutral" as const,
      },
      {
        label: "Business claims",
        value: data.metrics.pendingBusinessClaims,
        detail: "Ownership requests to verify",
        icon: Building2,
        tone: data.metrics.pendingBusinessClaims > 0 ? "warning" as const : "neutral" as const,
      },
      {
        label: "Suspended accounts",
        value: data.metrics.suspendedUsers,
        detail: "Restricted platform access",
        icon: ShieldAlert,
        tone: data.metrics.suspendedUsers > 0 ? "warning" as const : "neutral" as const,
      },
      {
        label: "Pending reports",
        value: data.metrics.pendingReports,
        detail: "Member reports to review",
        icon: FileWarning,
        tone: data.metrics.pendingReports > 0 ? "warning" as const : "neutral" as const,
      },
    ];
    return (
      <>
        <section className="portal-metrics portal-metrics-admin" aria-label="Platform metrics">
          {metrics.map((metric) => (
            <MetricCard
              key={metric.label}
              icon={metric.icon}
              label={metric.label}
              value={Number(metric.value).toLocaleString()}
              detail={metric.detail}
              tone={metric.tone}
            />
          ))}
        </section>
        <section className="portal-panel">
          <div className="portal-panel-heading">
            <div>
              <span className="portal-kicker">Launch queue</span>
              <h2>What needs attention</h2>
            </div>
          </div>
          <div className="portal-queue-grid">
            <div className={(data.metrics.pendingEvents ?? 0) > 0 ? "has-work" : ""}><strong>{data.metrics.pendingEvents ?? 0}</strong><span>pending events</span></div>
            <div className={data.metrics.pendingGroupRequests > 0 ? "has-work" : ""}><strong>{data.metrics.pendingGroupRequests}</strong><span>group requests</span></div>
            <div className={data.metrics.pendingBusinessClaims > 0 ? "has-work" : ""}><strong>{data.metrics.pendingBusinessClaims}</strong><span>business claims</span></div>
            <div className={data.metrics.pendingReports > 0 ? "has-work" : ""}><strong>{data.metrics.pendingReports}</strong><span>member reports</span></div>
          </div>
        </section>
      </>
    );
  }

  if (activeTab === "users") {
    return (
      <section className="portal-panel">
        <div className="portal-panel-heading">
          <div><span className="portal-kicker">Consumer access</span><h2>Members</h2></div>
          <input
            className="portal-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, email, city"
          />
        </div>
        <div className="portal-list">
          {filteredUsers.length === 0 && (
            <EmptyState
              icon={UserRound}
              title="No members found"
              body="Try a different name, email address, or city."
            />
          )}
          {filteredUsers.map((user) => {
            const suspended = user.account_status === "suspended" || Boolean(user.suspended_at);
            return (
              <article className="portal-list-row" key={user.id}>
                <div className="portal-list-main">
                  <strong>{userName(user)}</strong>
                  <span>{user.email || "No email"} · {user.city || "City not set"}</span>
                </div>
                <span className={`portal-status ${suspended ? "is-danger" : "is-success"}`}>
                  {suspended ? "Suspended" : "Active"}
                </span>
                <div className="portal-row-actions">
                  {!user.is_admin && user.role !== "admin" && (
                    <button disabled={busy} onClick={() => confirmAction(
                      `Grant operations access to ${userName(user)}? They will be able to manage users, groups, businesses, and view analytics, but cannot grant other administrators.`,
                      {
                        action: "grant_admin",
                        targetId: user.id,
                        adminLevel: "moderator",
                        permissions: ["manage_users", "manage_groups", "manage_businesses", "view_analytics"],
                      },
                      "Operations access granted.",
                    )}>Grant access</button>
                  )}
                  {suspended ? (
                    <button disabled={busy} onClick={() => confirmAction(
                      `Restore ${userName(user)}?`,
                      { action: "restore_user", targetId: user.id },
                      "Member access restored.",
                    )}>Restore</button>
                  ) : (
                    <button className="is-danger" disabled={busy} onClick={async () => {
                      const reason = window.prompt("Reason for suspension (required):")?.trim();
                      if (!reason) return;
                      await confirmAction(
                        `Suspend ${userName(user)} across the platform?`,
                        { action: "suspend_user", targetId: user.id, reason },
                        "Member suspended and signed-out sessions blocked.",
                      );
                    }}>Suspend</button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  if (activeTab === "groups") {
    return (
      <div className="portal-stack">
        <section className="portal-panel">
          <div className="portal-panel-heading"><div><span className="portal-kicker">Community</span><h2>Groups</h2></div></div>
          <div className="portal-list">
            {data.groups.length === 0 && (
              <EmptyState
                icon={UsersRound}
                title="No groups yet"
                body="Community spaces will appear here once they are created."
              />
            )}
            {data.groups.map((group) => {
              const editing = editingGroupId === group.id;
              return (
                <article className="portal-list-row portal-group-row" key={group.id}>
                  <div className="portal-group-summary">
                    <div className="portal-group-thumb">
                      {group.image_url ? (
                        <img src={group.image_url} alt="" />
                      ) : (
                        <span>{group.name.slice(0, 1).toUpperCase()}</span>
                      )}
                    </div>
                    <div className="portal-list-main">
                      <strong>{group.name}</strong>
                      <span>{group.category || "Uncategorized"} · {group.member_count || 0} members</span>
                    </div>
                  </div>
                  <span className={`portal-status ${group.is_active ? "is-success" : "is-muted"}`}>
                    {group.is_active ? "Active" : "Inactive"}
                  </span>
                  <div className="portal-row-actions">
                    <button
                      disabled={busy}
                      onClick={() => setEditingGroupId(editing ? null : group.id)}
                    >
                      <Pencil aria-hidden /> {editing ? "Close editor" : "Edit"}
                    </button>
                    <button disabled={busy} onClick={() => onAction({
                      action: "set_group_state",
                      targetId: group.id,
                      groupState: { isFeatured: !group.is_featured },
                    }, group.is_featured ? "Group removed from featured." : "Group featured.")}>
                      <Star aria-hidden /> {group.is_featured ? "Unfeature" : "Feature"}
                    </button>
                    <button disabled={busy} onClick={() => confirmAction(
                      `${group.is_active ? "Deactivate" : "Activate"} ${group.name}?`,
                      { action: "set_group_state", targetId: group.id, groupState: { isActive: !group.is_active } },
                      `Group ${group.is_active ? "deactivated" : "activated"}.`,
                    )}>{group.is_active ? "Deactivate" : "Activate"}</button>
                  </div>
                  {editing && (
                    <GroupEditor
                      group={group}
                      busy={busy}
                      onCancel={() => setEditingGroupId(null)}
                      onSave={(input) => saveGroup(group.id, input)}
                    />
                  )}
                </article>
              );
            })}
          </div>
        </section>
        <section className="portal-panel">
          <div className="portal-panel-heading"><div><span className="portal-kicker">Member requests</span><h2>Pending groups</h2></div></div>
          <div className="portal-list">
            {data.groupRequests.length === 0 && (
              <EmptyState
                icon={Inbox}
                title="Queue is clear"
                body="New community group requests will appear here for review."
              />
            )}
            {data.groupRequests.map((request) => (
              <article className="portal-list-row" key={request.id}>
                <div className="portal-list-main"><strong>{request.group_name}</strong><span>{request.description} · {request.votes} votes</span></div>
                <div className="portal-row-actions">
                  <button disabled={busy} onClick={() => confirmAction("Approve this group request?", { action: "review_group_request", targetId: request.id, decision: "approved" }, "Group request approved.")}><Check aria-hidden /> Approve</button>
                  <button className="is-danger" disabled={busy} onClick={() => confirmAction("Reject this group request?", { action: "review_group_request", targetId: request.id, decision: "rejected" }, "Group request rejected.")}><X aria-hidden /> Reject</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (activeTab === "events") {
    const submissions = data.eventSubmissions || [];
    const showSchemaBanner =
      affiliateSchemaPending ||
      (submissions.length > 0 && !eventHasAffiliateColumns(submissions));

    const openAffiliateEditor = (ev: EventSubmission) => {
      setEditingEventId(ev.id);
      setAffiliateDraft(emptyAffiliateDraft(ev));
      setAffiliateNotice("");
    };

    const saveAffiliate = async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!editingEventId) return;
      setAffiliateNotice("");
      const payload: EventAffiliateFields = {
        promoter_ticket_url: affiliateDraft.promoter_ticket_url?.trim() || null,
        promo_code: affiliateDraft.promo_code?.trim() || null,
        promo_code_note: affiliateDraft.promo_code_note?.trim() || null,
        affiliate_source:
          (affiliateDraft.affiliate_source as EventAffiliateSource) || null,
      };
      try {
        const saved = await onAction(
          {
            action: "save_event_affiliate",
            targetId: editingEventId,
            eventAffiliate: payload,
          },
          "Event affiliate details saved.",
        );
        if (saved) {
          setEditingEventId(null);
          setAffiliateNotice("");
        }
      } catch (saveError) {
        const message =
          saveError instanceof Error ? saveError.message : "Unable to save.";
        if (isAffiliateSchemaPendingError(message)) {
          setAffiliateSchemaPending(true);
          setAffiliateNotice(
            "Affiliate fields are ready in Control Center. They will save after the BawoSocial app database migration is deployed.",
          );
          return;
        }
        setAffiliateNotice(message);
      }
    };

    return (
      <div className="events-tab-stack">
        <EventsPanel
          busy={busy}
          events={managedEvents}
          onRefresh={onRefreshManagedEvents}
          onSave={onSaveManagedEvent}
          onDuplicate={onDuplicateManagedEvent}
          onUploadCover={onUploadEventCover}
        />
        <section className="portal-panel">
          <div className="portal-panel-heading">
            <div>
              <span className="portal-kicker">Moderation queue</span>
              <h2>Submitted &amp; created events</h2>
            </div>
          </div>
          {showSchemaBanner && (
          <div className="portal-alert is-warning" role="status">
            Affiliate ticket fields are available here. Saving will activate once
            the BawoSocial app migration adds promoter_ticket_url, promo_code,
            promo_code_note, and affiliate_source. Approve and reject still work.
          </div>
        )}
        {affiliateNotice ? (
          <div className="portal-alert is-warning" role="status">
            {affiliateNotice}
          </div>
        ) : null}
        <div className="portal-list">
          {submissions.length === 0 && (
            <EmptyState
              icon={Calendar}
              title="No submitted events waiting"
              body="Community submissions, events created in the BawoSocial app, and partner events sent from the Partners page will appear here for review."
            />
          )}
          {submissions.map((ev) => (
            <article className="portal-list-row portal-event-row" key={ev.id}>
              <div className="portal-list-main">
                <strong>{ev.title}</strong>
                <span>
                  {ev.provider === "partner" ? "Partner event" : ev.provider === "bawosocial" ? "Created Event" : "Community Tip"} · {ev.venue_name || ev.location || ev.city || "NYC"} · {formatDate(ev.starts_at)}
                </span>
                {(ev.promo_code || ev.affiliate_source || ev.promoter_ticket_url) && (
                  <span className="portal-event-affiliate-summary">
                    {[
                      ev.affiliate_source,
                      ev.promo_code ? `Code ${ev.promo_code}` : null,
                      ev.promoter_ticket_url ? "Promoter link set" : null,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                )}
              </div>
              <span className={`portal-status ${ev.moderation_status === "approved" ? "is-success" : ev.moderation_status === "rejected" ? "is-danger" : "is-warning"}`}>
                {ev.moderation_status}
              </span>
              <div className="portal-row-actions">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    editingEventId === ev.id
                      ? setEditingEventId(null)
                      : openAffiliateEditor(ev)
                  }
                >
                  <Pencil aria-hidden />{" "}
                  {editingEventId === ev.id ? "Close" : "Affiliate"}
                </button>
                {ev.moderation_status !== "approved" && (
                  <button
                    disabled={busy}
                    onClick={() =>
                      confirmAction(
                        `Approve and publish "${ev.title}" to the BawoSocial Events feed?`,
                        { action: "review_event_submission", targetId: ev.id, decision: "approved" },
                        "Event approved and published to the NYC feed.",
                      )
                    }
                  >
                    <Check aria-hidden /> Approve
                  </button>
                )}
                {ev.moderation_status !== "rejected" && (
                  <button
                    className="is-danger"
                    disabled={busy}
                    onClick={() =>
                      confirmAction(
                        `Reject "${ev.title}"?`,
                        { action: "review_event_submission", targetId: ev.id, decision: "rejected" },
                        "Event rejected.",
                      )
                    }
                  >
                    <X aria-hidden /> Reject
                  </button>
                )}
              </div>
              {editingEventId === ev.id && (
                <form className="portal-event-affiliate-form" onSubmit={saveAffiliate}>
                  <div className="portal-form-grid">
                    <label>
                      Promoter ticket URL
                      <input
                        type="url"
                        value={affiliateDraft.promoter_ticket_url || ""}
                        onChange={(change) =>
                          setAffiliateDraft((current) => ({
                            ...current,
                            promoter_ticket_url: change.target.value,
                          }))
                        }
                        placeholder="https://"
                      />
                    </label>
                    <label>
                      Affiliate source
                      <select
                        value={affiliateDraft.affiliate_source || ""}
                        onChange={(change) =>
                          setAffiliateDraft((current) => ({
                            ...current,
                            affiliate_source: change.target
                              .value as EventAffiliateSource,
                          }))
                        }
                      >
                        {AFFILIATE_SOURCE_OPTIONS.map((option) => (
                          <option key={option.value || "none"} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Promo code
                      <input
                        value={affiliateDraft.promo_code || ""}
                        onChange={(change) =>
                          setAffiliateDraft((current) => ({
                            ...current,
                            promo_code: change.target.value,
                          }))
                        }
                        placeholder="Optional code"
                        maxLength={64}
                      />
                    </label>
                    <label>
                      Promo code note
                      <input
                        value={affiliateDraft.promo_code_note || ""}
                        onChange={(change) =>
                          setAffiliateDraft((current) => ({
                            ...current,
                            promo_code_note: change.target.value,
                          }))
                        }
                        placeholder="Where to show this code"
                        maxLength={240}
                      />
                    </label>
                  </div>
                  <div className="portal-row-actions">
                    <button type="submit" disabled={busy}>
                      Save affiliate fields
                    </button>
                    <button
                      type="button"
                      className="portal-ghost-button"
                      disabled={busy}
                      onClick={() => setEditingEventId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </article>
          ))}
        </div>
      </section>
      </div>
    );
  }

  if (activeTab === "businesses") {
    return (
      <section className="portal-panel">
        <div className="portal-panel-heading"><div><span className="portal-kicker">Directory onboarding</span><h2>Business claims</h2></div></div>
        <div className="portal-list">
          {data.businessClaims.length === 0 && (
            <EmptyState
              icon={Building2}
              title="No claims waiting"
              body="New business ownership requests will appear here for verification."
            />
          )}
          {data.businessClaims.map((claim) => (
            <article className="portal-list-row" key={claim.id}>
              <div className="portal-list-main"><strong>{claim.name}</strong><span>{claim.category || "Explore"} · {claim.city || "NYC"} · {claim.contact || "No contact"}</span></div>
              <span className="portal-status is-warning">{claim.status}</span>
              <div className="portal-row-actions">
                <button disabled={busy} onClick={() => confirmAction("Approve and publish this business listing?", { action: "review_business_claim", targetId: claim.id, decision: "approved" }, "Business approved and listing created.")}><Check aria-hidden /> Approve</button>
                <button className="is-danger" disabled={busy} onClick={() => confirmAction("Reject this business claim?", { action: "review_business_claim", targetId: claim.id, decision: "rejected" }, "Business claim rejected.")}><X aria-hidden /> Reject</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (activeTab === "social") {
    return (
      <SocialMediaPanel
        items={data.socialContent || []}
        connections={data.socialConnections || []}
        publishJobs={data.socialPublishJobs || []}
        busy={busy}
        onAction={onAction}
        onConnectInstagram={onConnectInstagram}
        onUploadMedia={onUploadSocialMedia}
        onQueuePublish={onQueueSocialPublish}
        onScheduleTikTok={onScheduleTikTok}
      />
    );
  }

  if (activeTab === "crm") {
    return <CrmPanel leads={data.crmLeads || []} activities={data.crmActivities || []} busy={busy} onAction={onAction} />;
  }

  const admins = data.users.filter((user) => user.is_admin || user.role === "admin");
  return (
    <div className="portal-stack">
      <section className="portal-panel">
        <div className="portal-panel-heading"><div><span className="portal-kicker">Privileged accounts</span><h2>Administrators</h2></div></div>
        <div className="portal-list">
          {admins.length === 0 && (
            <EmptyState
              icon={ShieldAlert}
              title="No administrators found"
              body="Grant trusted operators access from the Consumers screen."
            />
          )}
          {admins.map((user) => (
            <article className="portal-list-row" key={user.id}>
              <div className="portal-list-main"><strong>{userName(user)}</strong><span>{user.email || "No email"} · {user.admin_level || "admin"}</span></div>
              <span className="portal-status is-success">Admin</span>
              {user.id !== data.currentAdmin.id && <div className="portal-row-actions"><button className="is-danger" disabled={busy} onClick={() => confirmAction(`Revoke administrator access for ${userName(user)}?`, { action: "revoke_admin", targetId: user.id }, "Administrator access revoked.")}>Revoke</button></div>}
            </article>
          ))}
        </div>
      </section>
      <section className="portal-panel">
        <div className="portal-panel-heading"><div><span className="portal-kicker">Immutable record</span><h2>Recent audit activity</h2></div><ShieldAlert aria-hidden /></div>
        <div className="portal-list">
          {data.auditLog.length === 0 && (
            <EmptyState
              icon={Activity}
              title="No activity recorded"
              body="Control Center decisions will appear here as an audit trail."
            />
          )}
          {data.auditLog.map((entry) => (
            <article className="portal-list-row" key={entry.id}>
              <div className="portal-list-main"><strong>{entry.action.split("_").join(" ")}</strong><span>{entry.target_type} · {formatDate(entry.created_at)}{entry.reason ? ` · ${entry.reason}` : ""}</span></div>
              <span className={`portal-status ${entry.outcome === "success" ? "is-success" : "is-danger"}`}>{entry.outcome}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
