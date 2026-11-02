export type PortalMode = "admin" | "business";

export type PortalSession = {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  expires_in?: number;
  user?: {
    id: string;
    email?: string;
  };
};

export type PlatformMetrics = {
  users: number;
  suspendedUsers: number;
  admins: number;
  groups: number;
  activeGroups: number;
  pendingGroupRequests: number;
  pendingBusinessClaims: number;
  pendingEvents?: number;
  pendingReports: number;
};

export type PlatformUser = {
  id: string;
  email: string | null;
  display_name: string | null;
  first_name: string | null;
  last_name: string | null;
  city: string | null;
  is_active: boolean | null;
  account_status: string | null;
  suspended_at: string | null;
  suspension_reason: string | null;
  is_admin: boolean | null;
  role: string | null;
  admin_level: string | null;
  admin_permissions: string[] | null;
  created_at: string | null;
  last_active: string | null;
};

export type PlatformGroup = {
  id: string;
  name: string;
  description: string | null;
  category: string | null;
  member_count: number | null;
  is_public: boolean | null;
  is_featured: boolean | null;
  is_active: boolean | null;
  image_url: string | null;
  cover_image_url: string | null;
  created_at: string | null;
  last_activity: string | null;
};

export type GroupRequest = {
  id: string;
  user_id: string;
  group_name: string;
  description: string;
  status: string;
  votes: number;
  created_at: string;
};

export type EventAffiliateSource =
  | "posh_kickback"
  | "eventbrite_tracking"
  | "shotgun_promoter"
  | "tixr_promoter"
  | "direct_deal"
  | "";

export type EventAffiliateFields = {
  promoter_ticket_url: string | null;
  promo_code: string | null;
  promo_code_note: string | null;
  affiliate_source: EventAffiliateSource | null;
};

export type EventSubmission = {
  id: string;
  provider: string;
  provider_id: string;
  title: string;
  description: string | null;
  starts_at: string;
  ends_at: string | null;
  venue_name: string | null;
  city: string | null;
  location: string | null;
  image_url: string | null;
  url: string | null;
  source: string | null;
  category: string | null;
  status: string | null;
  moderation_status: string;
  is_featured: boolean;
  submitted_by: string | null;
  created_at: string | null;
  /** Optional until the app-repo migration lands */
  promoter_ticket_url?: string | null;
  promo_code?: string | null;
  promo_code_note?: string | null;
  affiliate_source?: EventAffiliateSource | null;
};

export type PanelEventStatus = "draft" | "published" | "hidden" | "expired";

export type ManagedEvent = {
  id: string;
  provider: string | null;
  provider_id: string | null;
  title: string;
  description: string | null;
  starts_at: string;
  ends_at: string | null;
  venue_name: string | null;
  address: string | null;
  location: string | null;
  neighborhood: string | null;
  borough: string | null;
  city: string | null;
  image_url: string | null;
  url: string | null;
  source_url: string | null;
  organizer_name: string | null;
  category: string | null;
  tags: string[];
  is_featured: boolean;
  status: string | null;
  moderation_status: string | null;
  panel_status: PanelEventStatus;
  region: string | null;
  source: string | null;
  submitted_by: string | null;
  created_at: string | null;
  updated_at: string | null;
};

export type ManagedEventInput = {
  title: string;
  description: string | null;
  startsAt: string;
  endsAt: string | null;
  venueName: string | null;
  address: string | null;
  neighborhood: string | null;
  borough: string | null;
  city: string | null;
  imageUrl: string | null;
  ticketUrl: string | null;
  organizerName: string | null;
  category: string | null;
  tags: string[];
  isFeatured: boolean;
  status: PanelEventStatus;
  region?: string | null;
  provider?: string | null;
};

export type BusinessClaim = {
  id: string;
  name: string;
  category: string | null;
  city: string | null;
  contact?: string | null;
  status: string;
  approved_resource_id?: string | null;
  created_at: string | null;
};

export type AuditEntry = {
  id: string;
  actor_user_id: string;
  action: string;
  target_type: string;
  target_id: string;
  outcome: string;
  reason: string | null;
  created_at: string;
};

export type SocialPlatform = "tiktok" | "instagram";
export type SocialContentStatus = "idea" | "scripted" | "ready" | "scheduled" | "published";

export type SocialContentItem = {
  id: string;
  platform: SocialPlatform;
  title: string;
  content_type: "short_video" | "carousel" | "story" | "static" | "live";
  status: SocialContentStatus;
  goal: "awareness" | "engagement" | "downloads" | "leads" | "vendors" | "events";
  hook: string;
  caption: string;
  call_to_action: string;
  owner_name: string;
  scheduled_for: string | null;
  published_at: string | null;
  post_url: string | null;
  drive_asset_url: string | null;
  drive_file_id: string | null;
  media_path: string | null;
  media_type: "image" | "video" | null;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  follows: number;
  link_clicks: number;
  created_at: string;
  updated_at: string;
};

export type SocialConnection = {
  id: string;
  platform: SocialPlatform;
  platform_account_id: string;
  username: string | null;
  account_type: string | null;
  status: "connected" | "expired" | "disconnected" | "error";
  scopes: string[];
  token_expires_at: string | null;
  connected_at: string;
  updated_at: string;
};

export type SocialPublishJob = {
  id: string;
  content_id: string;
  connection_id: string;
  status: "queued" | "publishing" | "published" | "failed" | "cancelled";
  scheduled_for: string;
  media_path: string;
  media_type: "image" | "video";
  platform_post_id: string | null;
  post_url: string | null;
  attempts: number;
  last_error: string | null;
  started_at: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type CrmStage = "researched" | "ready" | "drafted" | "contacted" | "replied" | "meeting" | "proposal" | "partnered" | "not_fit" | "paused";
export type CrmLead = {
  id: string;
  name: string;
  category: "restaurant" | "retail" | "entertainment" | "influencer" | "agency" | "professional" | "sponsor" | "other";
  stage: CrmStage;
  priority: "high" | "medium" | "low";
  score: number | null;
  email: string | null;
  phone: string | null;
  city: string | null;
  borough: string | null;
  website_url: string | null;
  instagram_handle: string | null;
  follower_count: number | null;
  contact_name: string | null;
  contact_role: string | null;
  owner_name: string | null;
  source: string;
  source_detail: string | null;
  offer: string | null;
  next_action: string | null;
  next_action_at: string | null;
  last_contact_at: string | null;
  last_reply_at: string | null;
  notes: string | null;
  emails_drafted: number;
  emails_sent: number;
  created_at: string;
  updated_at: string;
};

export type CrmActivity = {
  id: string;
  lead_id: string;
  activity_type: "note" | "email_drafted" | "email_sent" | "reply_received" | "call" | "meeting" | "proposal_sent" | "status_change";
  channel: "email" | "phone" | "instagram" | "in_person" | "system" | null;
  subject: string | null;
  details: string | null;
  occurred_at: string;
  created_at: string;
};

export type AdminOverview = {
  currentAdmin: {
    id: string;
    email: string | null;
    displayName: string | null;
    adminLevel: string | null;
    permissions: string[];
  };
  metrics: PlatformMetrics;
  users: PlatformUser[];
  groups: PlatformGroup[];
  groupRequests: GroupRequest[];
  businessClaims: BusinessClaim[];
  eventSubmissions?: EventSubmission[];
  socialContent: SocialContentItem[];
  socialConnections: SocialConnection[];
  socialPublishJobs: SocialPublishJob[];
  crmLeads: CrmLead[];
  crmActivities: CrmActivity[];
  auditLog: AuditEntry[];
};

export type VendorOverview = {
  account: {
    id: string;
    email: string | null;
  };
  metrics: {
    listings: number;
    pendingClaims: number;
    trackedClicks: number | null;
    plan: string | null;
  };
  claims: BusinessClaim[];
  listings: Array<{
    id: string;
    name: string;
    category?: string | null;
    borough?: string | null;
    neighborhood?: string | null;
    image_url?: string | null;
    is_active?: boolean | null;
  }>;
};

export type AdminAction = {
  action:
    | "overview"
    | "suspend_user"
    | "restore_user"
    | "grant_admin"
    | "revoke_admin"
    | "set_group_state"
    | "review_group_request"
    | "review_business_claim"
    | "review_event_submission"
    | "save_event_affiliate"
    | "save_social_content"
    | "archive_social_content"
    | "start_instagram_connection"
    | "create_social_upload"
    | "queue_social_publish"
    | "retry_social_publish"
    | "schedule_tiktok_reminder"
    | "save_crm_lead"
    | "set_crm_stage"
    | "log_crm_activity"
    | "archive_crm_lead";
  targetId?: string;
  reason?: string;
  adminLevel?: "admin" | "moderator";
  permissions?: string[];
  groupState?: {
    isActive?: boolean;
    isFeatured?: boolean;
    name?: string;
    imageUrl?: string | null;
  };
  decision?: "approved" | "rejected";
  eventAffiliate?: EventAffiliateFields;
  socialContent?: {
    platform: SocialPlatform;
    title: string;
    contentType: SocialContentItem["content_type"];
    status: SocialContentStatus;
    goal: SocialContentItem["goal"];
    hook: string;
    caption: string;
    callToAction: string;
    ownerName: string;
    scheduledFor: string | null;
    publishedAt: string | null;
    postUrl: string | null;
    driveAssetUrl: string | null;
    views: number;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    follows: number;
    linkClicks: number;
  };
  returnUrl?: string;
  socialUpload?: {
    fileName: string;
    mimeType: string;
    fileSize: number;
  };
  socialPublish?: {
    scheduledFor: string;
  };
  crmLead?: {
    name: string;
    category: CrmLead["category"];
    stage: CrmStage;
    priority: CrmLead["priority"];
    score: number | null;
    email: string | null;
    phone: string | null;
    city: string | null;
    borough: string | null;
    websiteUrl: string | null;
    instagramHandle: string | null;
    followerCount: number | null;
    contactName: string | null;
    contactRole: string | null;
    ownerName: string | null;
    source: string;
    sourceDetail: string | null;
    offer: string | null;
    nextAction: string | null;
    nextActionAt: string | null;
    notes: string | null;
  };
  crmStage?: CrmStage;
  crmActivity?: {
    activityType: "note" | "email_drafted" | "email_sent" | "reply_received" | "call" | "meeting" | "proposal_sent";
    channel: "email" | "phone" | "instagram" | "in_person" | "system" | null;
    subject: string | null;
    details: string | null;
    occurredAt: string;
  };
};

export type VendorClaimInput = {
  businessName: string;
  category: string;
  city: string;
  email: string;
  phone: string;
  website: string;
  message: string;
};
