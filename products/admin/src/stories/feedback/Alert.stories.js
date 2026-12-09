/** FEEDBACK / Alert → DsAlert (inline, severity-tinted) */
import DsAlert from '../../components/DsAlert.vue'

export default {
  id: 'eventpipe-admin-components-feedback-status-alert', title: 'Design System/Components/Feedback & Status/Alert',
  component: DsAlert,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
An alert is a message that sits in the page, right next to the thing it's about. You get a severity icon, a title and a description, and the color follows the severity.

## Design
There are five severities, which are default, success, info, warning and error. Success is green, info is blue, warning is yellow and error is red. Each of those four gets a soft \`background.*\` surface, a border in the \`background.*-bold\` step of the same hue, and the \`text.*\` accent color on its icon and title.

Default is the odd one out, with no hue and no icon, only the plain surface and border. The description stays in the subtle text color everywhere but on error, where it goes the danger color too.

**Toast** is colored by the same convention.

## Rules
- Use an alert for a form-level error, an inline warning or a note that's tied to one section.
- A page-wide announcement is a **Banner**.
- Feedback that goes away without being dismissed is a **Toast**.

## Implementation
The file is \`DsAlert.vue\`, and \`severity\` takes \`default\`, \`success\`, \`info\`, \`warning\` or \`error\`.

\`\`\`vue
<ds-alert severity="error" title="…" description="…" />
\`\`\`

You can pass the description as a prop or put it in the default slot, which is how the **Form error summary** example gets its list. There's also an \`action\` slot, and it sits on the right.

Error and warning come out with \`role="alert"\`, and the other three with \`role="status"\`. In this Storybook the sign-up and login screens use it for their "Check the highlighted fields" error.
` } } },
}

const DEMO = 'display:flex;flex-direction:column;gap:12px;max-width:560px'

export const Severities = {
  render: () => ({
    components: { DsAlert },
    template: `
      <div style="${DEMO}">
        <ds-alert severity="error" title="Payment failed" description="Your payment could not be processed. Please check your payment method and try again." />
        <ds-alert severity="warning" title="Your subscription will expire in 3 days." description="Renew now to avoid service interruption or upgrade to a paid plan to continue using the service." />
        <ds-alert severity="success" title="Payment successful" description="Your payment of $29.99 has been processed. A receipt has been sent to your email address." />
        <ds-alert severity="info" title="New feature available" description="We've added dark mode support. You can enable it in your account settings." />
      </div>`,
  }),
}

export const WithAction = {
  render: () => ({
    components: { DsAlert },
    template: `
      <div style="${DEMO}">
        <ds-alert title="Dark mode is now available" description="Enable it under your profile settings to get started.">
          <template #action>
            <q-btn unelevated no-caps label="Enable" style="background:var(--ds-color-text);color:#fff;border-radius:var(--ds-radius-pill);font-weight:600;padding:6px 18px" />
          </template>
        </ds-alert>
      </div>`,
  }),
}

/** A form-level error above a form. It lists the field errors below it. */
export const FormErrorSummary = {
  name: 'Form error summary',
  render: () => ({
    components: { DsAlert },
    template: `
      <div style="${DEMO}">
        <ds-alert severity="error" title="Check the highlighted fields">
          <ul><li>Enter a valid email address.</li><li>Enter your password.</li></ul>
        </ds-alert>
      </div>`,
  }),
}
