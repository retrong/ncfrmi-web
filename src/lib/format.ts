const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Africa/Lagos",
});

/** "2025-11-20" → "20 November 2025" */
export function formatDate(iso: string) {
  return dateFormatter.format(new Date(`${iso}T12:00:00Z`));
}
