// The three sections of the unified app. Email and Survey are the existing
// pages, published next to this app, shown in same-origin frames with their
// code untouched (PLAN.md Phase 2, "fast first" option chosen by the owner).
export type ToolId = 'whatsapp' | 'email' | 'survey'

export interface Tool {
  id: ToolId
  label: string
  /** Tab text on narrow screens (phones), where the full labels do not fit. */
  short: string
  description: string
  /** Relative to the app's own page (the site's main address); undefined for the native WhatsApp section. */
  frameSrc?: string
  /** An element that only exists on the real page, used to detect a missing page (e.g. a 404). */
  readySelector?: string
}

export const TOOLS: Tool[] = [
  { id: 'whatsapp', label: 'WhatsApp Report', short: 'WhatsApp', description: 'Daily report image for the WhatsApp group' },
  { id: 'email', label: 'Email Reports', short: 'Email', description: 'Daily, outstanding and monthly email reports', frameSrc: './legacy/daily-email/', readySelector: '#demoBtn' },
  { id: 'survey', label: 'Customer Survey', short: 'Survey', description: 'Match requesters to a customer directory', frameSrc: './legacy/customer-survey/', readySelector: '#ticketSample' },
]

export function toolFromHash(hash: string): ToolId {
  const id = hash.replace(/^#\/?/, '').split(/[?/]/)[0]
  return TOOLS.some((tool) => tool.id === id) ? (id as ToolId) : 'whatsapp'
}
