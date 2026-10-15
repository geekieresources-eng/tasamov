export type FieldType = "text" | "textarea" | "date" | "number" | "bool" | "image" | "video" | "url" | "select" | "slug";
export type FieldDef = { name: string; label: string; type: FieldType; options?: string[]; required?: boolean; hint?: string };
export type TableDef = { table: string; label: string; titleField: string; fields: FieldDef[]; readOnly?: boolean; order?: string; notice?: string };

const pub: FieldDef = { name: "published", label: "Published (visible on website)", type: "bool" };
const order: FieldDef = { name: "sort_order", label: "Display order", type: "number" };

export const ADMIN_TABLES: TableDef[] = [
  { table: "events", label: "Events", titleField: "title", order: "event_date", fields: [
    { name: "title", label: "Title", type: "text", required: true }, { name: "slug", label: "URL slug", type: "slug", required: true },
    { name: "category", label: "Category", type: "text" }, { name: "status", label: "Status", type: "select", options: ["upcoming", "ongoing", "completed"] },
    { name: "event_date", label: "Date", type: "date" }, { name: "start_time", label: "Start time", type: "text" }, { name: "end_time", label: "End time", type: "text" },
    { name: "venue", label: "Venue", type: "text" }, { name: "location", label: "Location", type: "text" },
    { name: "description", label: "Description", type: "textarea" }, { name: "cover_url", label: "Featured image", type: "image" },
    { name: "video_url", label: "Video (upload or YouTube/Vimeo link)", type: "video" }, { name: "registration_url", label: "Registration link", type: "url" },
    { name: "contact_person", label: "Contact person", type: "text" }, pub] },
  { table: "programmes", label: "Programmes", titleField: "title", order: "sort_order", fields: [
    { name: "title", label: "Title", type: "text", required: true }, { name: "slug", label: "URL slug", type: "slug", required: true },
    { name: "category", label: "Category", type: "text" }, { name: "location", label: "Location", type: "text" }, { name: "programme_date", label: "Date", type: "date" },
    { name: "summary", label: "Short description", type: "textarea" }, { name: "body", label: "Full description", type: "textarea" },
    { name: "cover_url", label: "Cover image", type: "image" }, { name: "beneficiaries", label: "Number of beneficiaries (only if verified)", type: "number" },
    { name: "featured", label: "Feature on homepage (Love in Action)", type: "bool" }, order, pub] },
  { table: "photo_albums", label: "Photo Albums", titleField: "title", order: "album_date", fields: [
    { name: "title", label: "Title", type: "text", required: true }, { name: "slug", label: "URL slug", type: "slug", required: true },
    { name: "category", label: "Category", type: "select", options: ["Outreach Programmes", "Widow Support", "Children & Orphans", "Evangelism", "Medical Outreach", "Community Development", "Empowerment", "Special Events"] },
    { name: "description", label: "Description", type: "textarea" }, { name: "cover_url", label: "Cover image", type: "image" },
    { name: "album_date", label: "Date", type: "date" }, { name: "location", label: "Location", type: "text" }, pub] },
  { table: "photos", label: "Photos", titleField: "title", order: "created_at",
    notice: "Before publishing: confirm consent, protect children's identities, avoid sensitive or exploitative imagery. Show people with dignity, not pity.",
    fields: [
    { name: "file_url", label: "Photo", type: "image", required: true }, { name: "title", label: "Title", type: "text" },
    { name: "caption", label: "Caption", type: "text" }, { name: "alt_text", label: "Alt text (describe the image)", type: "text" },
    { name: "album_id", label: "Album", type: "select" }, { name: "event_id", label: "Event", type: "select" },
    { name: "category", label: "Category", type: "text" }, { name: "location", label: "Location", type: "text" }, { name: "taken_on", label: "Date", type: "date" },
    { name: "photo_consent", label: "Photo consent obtained", type: "bool" }, { name: "guardian_consent_required", label: "Guardian consent required", type: "bool" },
    { name: "guardian_consent_obtained", label: "Guardian consent obtained", type: "bool" }, { name: "sensitive", label: "Sensitive content", type: "bool" }, pub] },
  { table: "videos", label: "Videos", titleField: "title", order: "video_date", fields: [
    { name: "title", label: "Title", type: "text", required: true }, { name: "video_url", label: "Video (upload or YouTube/Vimeo link)", type: "video", required: true },
    { name: "description", label: "Description", type: "textarea" }, { name: "thumbnail_url", label: "Thumbnail", type: "image" },
    { name: "category", label: "Category", type: "text" }, { name: "event_id", label: "Event", type: "select" }, { name: "video_date", label: "Date", type: "date" }, pub] },
  { table: "stories", label: "Stories", titleField: "title", order: "story_date",
    notice: "Only publish names, photos or details of beneficiaries with consent. Take special care with children and vulnerable persons.",
    fields: [
    { name: "title", label: "Title", type: "text", required: true }, { name: "slug", label: "URL slug", type: "slug", required: true },
    { name: "person_name", label: "Person name (only with consent)", type: "text" }, { name: "location", label: "Location", type: "text" }, { name: "story_date", label: "Date", type: "date" },
    { name: "category", label: "Category", type: "select", options: ["Restoration", "Hope", "Empowerment", "Widowhood Support", "Children", "Community Impact"] },
    { name: "summary", label: "Summary", type: "textarea" }, { name: "body", label: "Full narrative", type: "textarea" },
    { name: "before_text", label: "Before", type: "textarea" }, { name: "after_text", label: "After", type: "textarea" },
    { name: "cover_url", label: "Featured image", type: "image" }, { name: "video_url", label: "Video testimony (upload or link)", type: "video" },
    { name: "programme_id", label: "Related programme", type: "select" }, { name: "consent_obtained", label: "Consent obtained", type: "bool" }, pub] },
  { table: "testimonials", label: "Testimonials", titleField: "name", order: "sort_order", fields: [
    { name: "name", label: "Name", type: "text", required: true }, { name: "role", label: "Role / context", type: "text" },
    { name: "quote", label: "Testimony", type: "textarea", required: true }, { name: "photo_url", label: "Photo", type: "image" },
    { name: "video_url", label: "Video (upload or link)", type: "video" }, { name: "consent_obtained", label: "Consent obtained", type: "bool" }, order, pub] },
  { table: "blog_posts", label: "Blog", titleField: "title", order: "published_at", fields: [
    { name: "title", label: "Title", type: "text", required: true }, { name: "slug", label: "URL slug", type: "slug", required: true },
    { name: "category", label: "Category", type: "select", options: ["News", "Outreach", "Announcements", "Testimonies", "Community Impact", "Evangelism", "Humanitarian Work", "Events"] },
    { name: "author", label: "Author", type: "text" }, { name: "published_at", label: "Publication date", type: "date" },
    { name: "excerpt", label: "Excerpt", type: "textarea" }, { name: "body", label: "Content", type: "textarea" },
    { name: "cover_url", label: "Featured image", type: "image" }, { name: "video_url", label: "Video (upload or link)", type: "video" },
    { name: "seo_description", label: "SEO description", type: "text" }, pub] },
  { table: "impact_statistics", label: "Impact Statistics", titleField: "label", order: "sort_order", fields: [
    { name: "label", label: "Label", type: "text", required: true }, { name: "value", label: "Value (use verified figures only)", type: "text" }, order, pub] },
  { table: "team_members", label: "Team", titleField: "name", order: "sort_order", fields: [
    { name: "name", label: "Name", type: "text", required: true }, { name: "position", label: "Position", type: "text" },
    { name: "responsibility", label: "Ministry responsibility", type: "text" }, { name: "bio", label: "Short biography", type: "textarea" },
    { name: "photo_url", label: "Photograph", type: "image" }, order, pub] },
  { table: "partners", label: "Partners", titleField: "name", order: "sort_order", fields: [
    { name: "name", label: "Organisation name", type: "text", required: true }, { name: "logo_url", label: "Logo", type: "image" },
    { name: "website", label: "Website", type: "url" }, { name: "description", label: "Description", type: "textarea" }, order, pub] },
  { table: "volunteers", label: "Volunteers", titleField: "full_name", order: "created_at", readOnly: true, fields: [
    { name: "full_name", label: "Name", type: "text" }, { name: "email", label: "Email", type: "text" }, { name: "phone", label: "Phone", type: "text" },
    { name: "location", label: "Location", type: "text" }, { name: "area_of_interest", label: "Interest", type: "text" }, { name: "skills", label: "Skills", type: "text" },
    { name: "availability", label: "Availability", type: "text" }, { name: "motivation", label: "Motivation", type: "text" }, { name: "status", label: "Status", type: "text" }] },
  { table: "partnership_requests", label: "Partnership Requests", titleField: "organisation", order: "created_at", readOnly: true, fields: [
    { name: "organisation", label: "Organisation", type: "text" }, { name: "contact_name", label: "Contact", type: "text" }, { name: "email", label: "Email", type: "text" },
    { name: "phone", label: "Phone", type: "text" }, { name: "organisation_type", label: "Type", type: "text" }, { name: "partnership_type", label: "Partnership", type: "text" },
    { name: "message", label: "Message", type: "text" }, { name: "status", label: "Status", type: "text" }] },
  { table: "donation_records", label: "Donations", titleField: "donor_name", order: "created_at", readOnly: true, fields: [
    { name: "donor_name", label: "Donor", type: "text" }, { name: "email", label: "Email", type: "text" }, { name: "amount", label: "Amount", type: "text" },
    { name: "currency", label: "Currency", type: "text" }, { name: "frequency", label: "Frequency", type: "text" }, { name: "designation", label: "Designation", type: "text" },
    { name: "method", label: "Method", type: "text" }, { name: "status", label: "Status", type: "text" }] },
  { table: "contact_messages", label: "Messages", titleField: "name", order: "created_at", readOnly: true, fields: [
    { name: "name", label: "Name", type: "text" }, { name: "email", label: "Email", type: "text" }, { name: "phone", label: "Phone", type: "text" },
    { name: "subject", label: "Subject", type: "text" }, { name: "message", label: "Message", type: "text" }, { name: "status", label: "Status", type: "text" }] },
];

export const RELATION_SOURCES: Record<string, { table: string; label: string }> = {
  album_id: { table: "photo_albums", label: "title" },
  event_id: { table: "events", label: "title" },
  programme_id: { table: "programmes", label: "title" },
};
