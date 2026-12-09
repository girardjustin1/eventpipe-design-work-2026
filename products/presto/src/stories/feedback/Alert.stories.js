/** FEEDBACK / Alert: Quasar QBanner (inline) */
export default {
  title: 'Design System/Components/Feedback & Status/Alert',
  id: 'presto-booking-components-feedback-status-alert',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
An alert is a message that sits in the page, right next to the thing it's about. The guest gets a severity icon, a title and a description, and the color follows the severity.

## Design
There are five severities, which are default, success, info, warning and error. Success is green, info is blue, warning is yellow and error is red. Each of those four gets a soft \`background.*\` surface, a border in the \`background.*-bold\` step of the same hue, and the \`text.*\` accent color on its icon and title.

Default is the odd one out, with no hue and no icon, only the plain surface and border. The description stays in the subtle text color everywhere but on error, where it goes the danger color too. You can add a button, and the **With Action** example has one sitting on the right as a dark pill.

**Toast** is colored by the same convention.

## Rules
- Use an alert for a form-level error, an inline warning or a note that's tied to one section.
- A page-wide announcement is a **Banner**.
- Feedback that goes away without being dismissed is a **Toast**.

## Implementation
This file has no \`q-banner\`. The page is mapped to Quasar's QBanner, and the examples are plain markup with inline styles.
` } } },
}

// Severity → token map. Each severity is tinted with its hue: `bg` is the soft
// `background.*` surface, `border` the `background.*-bold` step, `accent` the
// `text.*` color (icon + title). Body stays subtle except error (also danger).
const SEV = {
  default: { icon: null,                   accent: 'var(--ds-color-text)',         bg: 'var(--ds-color-surface)',            border: 'var(--ds-color-border)',                  body: 'var(--ds-color-text-subtle)' },
  success: { icon: 'check_circle_outline', accent: 'var(--ds-color-text-success)', bg: 'var(--ds-color-background-success)',  border: 'var(--ds-color-background-success-bold)', body: 'var(--ds-color-text-subtle)' },
  info:    { icon: 'info',                 accent: 'var(--ds-color-text-info)',    bg: 'var(--ds-color-background-info)',     border: 'var(--ds-color-background-info-bold)',    body: 'var(--ds-color-text-subtle)' },
  warning: { icon: 'warning_amber',        accent: 'var(--ds-color-text-warning)', bg: 'var(--ds-color-background-warning)',  border: 'var(--ds-color-background-warning-bold)', body: 'var(--ds-color-text-subtle)' },
  error:   { icon: 'error_outline',        accent: 'var(--ds-color-text-danger)',  bg: 'var(--ds-color-background-danger)',   border: 'var(--ds-color-background-danger-bold)',  body: 'var(--ds-color-text-danger)' },
}

const alert = (severity, title, body, { action } = {}) => {
  const s = SEV[severity]
  const icon = s.icon
    ? `<q-icon name="${s.icon}" size="20px" style="color:${s.accent};margin-top:1px;flex:none" />`
    : ''
  const btn = action
    ? `<q-btn unelevated no-caps label="${action}" style="align-self:center;flex:none;background:var(--ds-color-text);color:#fff;border-radius:var(--ds-radius-pill);font-weight:600;padding:6px 18px" />`
    : ''
  return `
    <div style="display:flex;align-items:flex-start;gap:12px;max-width:560px;padding:14px 16px;background:${s.bg};border:1px solid ${s.border};border-radius:12px;margin-bottom:12px">
      ${icon}
      <div style="flex:1;min-width:0">
        <div style="font-weight:600;font-size:15px;line-height:1.3;color:${s.accent}">${title}</div>
        <div style="font-size:14px;line-height:1.45;color:${s.body};margin-top:2px">${body}</div>
      </div>
      ${btn}
    </div>`
}

export const Severities = {
  render: () => ({ template: `
    <div>
      ${alert('error', 'Payment failed', 'Your payment could not be processed. Please check your payment method and try again.')}
      ${alert('warning', 'Your subscription will expire in 3 days.', 'Renew now to avoid service interruption or upgrade to a paid plan to continue using the service.')}
      ${alert('success', 'Payment successful', 'Your payment of $29.99 has been processed. A receipt has been sent to your email address.')}
      ${alert('info', 'New feature available', "We've added dark mode support. You can enable it in your account settings.")}
    </div>` }),
}

export const WithAction = {
  render: () => ({ template: `
    <div>
      ${alert('default', 'Dark mode is now available', 'Enable it under your profile settings to get started.', { action: 'Enable' })}
    </div>` }),
}
