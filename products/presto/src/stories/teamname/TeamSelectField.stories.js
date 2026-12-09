// TEAM NAME QUALIFIERS / Book Reservation / Team Name Select — the Team name
// field on the Book Reservation contact step, covering both event setups:
//   • team list SHOWN  → the shared team dropdown (REQ-150 scenario 1)
//   • team list HIDDEN → inline add-team form     (REQ-150 scenario 2)
// plus the qualifiers still asked for a listed team (REQ-151) or no team
// (REQ-158), and the extra confirmation step on "I'm not with a team" (REQ-152).
// Drew's 10/13 feedback: REQ-157, 470–474.
import { ref } from 'vue'
import TeamSelectField from '../../components/teamname/TeamSelectField.vue'

export default {
  title: 'Design Requests/Team Name Qualifiers/Book Reservation/Team Name Select',
  id: 'presto-booking-team-name-qualifiers-book-reservation-team-name-select',
  component: TeamSelectField,
  tags: ['autodocs'],
  argTypes: {
    listHidden: { control: 'boolean', description: 'Event setup: hide the registered-team list (scenario 2).' },
    askAgeDivision: { control: 'boolean', description: 'Event setup: organizer requires Age division.' },
    askGender: { control: 'boolean', description: 'Event setup: organizer requires Gender.' },
  },
  args: { listHidden: false, askAgeDivision: true, askGender: true },
  parameters: { docs: { description: { component: `
## Team Name Select: Book Reservation

The **Team name** field on the Book Reservation contact step. The event's setup
decides which workflow the guest sees:

- **Team list shown** (the shared team dropdown, same as Group Block): type
  right in the field to search, a check mark on the chosen team, no radio buttons
  (REQ-159/160). Footer: **My team isn't listed** and **I'm not with a team**.
- **My team isn't listed**: the dropdown is swapped for the add form
  (REQ-161), with **Pick from the team list instead** to go back (REQ-157).
- **Team list hidden**: no dropdown; the add form *is* the field.

The add form has **no Add Team button**: what the guest types is saved with
the reservation (REQ-162). *Age division* and *Gender* stack vertically
(REQ-163) and are asked for a listed team (REQ-151) **and** for "I'm not with
a team" (REQ-158). **I'm not with a team** asks once more first (REQ-152).

Use the **Event Setup Playground** controls to flip the three settings.
` } } },
}

const render = (start = {}, extra = {}) => (args) => ({
  components: { TeamSelectField },
  setup: () => ({
    args,
    team: ref(start.team || ''),
    age: ref(start.age || ''),
    gender: ref(start.gender || ''),
    extra,
  }),
  template: `<div style="max-width:560px;min-height:${extra.minHeight || 120}px">
    <label style="font-size:0.8125rem;font-weight:600;display:block;margin-bottom:6px">Team name <i style="color:var(--ds-color-text-danger);font-style:normal">*</i></label>
    <team-select-field v-bind="{ ...args, ...extra.props }" v-model="team" v-model:age-division="age" v-model:gender="gender" />
    <p style="margin-top:16px;color:var(--ds-color-text-subtle);font-size:0.8125rem">Saved (team: <strong>{{ team || '—' }}</strong> · age: <strong>{{ age || '—' }}</strong> · gender: <strong>{{ gender || '—' }}</strong>)</p>
  </div>`,
})

/** Flip the event setup with the controls (list hidden · age · gender). */
export const Playground = {
  name: 'Event Setup Playground',
  render: render(),
}

// ── Team list shown (scenario 1) ─────────────────────────────────────────

/** Default: empty; open the dropdown to search and pick a team. */
export const ListShown = {
  name: 'List Shown',
  render: render(),
}

/** REQ-151: a listed team is picked, so the organizer's qualifiers are asked. */
export const ListedTeamDetails = {
  name: 'Listed Team, then Team Details',
  render: render({ team: 'Apex 16 Elite' }),
}

/** REQ-161/157, "My team isn't listed": the add form replaces the dropdown. */
export const NotListed = {
  name: "My Team Isn't Listed",
  render: render({}, { minHeight: 520, props: { initialView: 'add' } }),
}

/** REQ-158: not with a team, but the organizer's qualifiers are still asked. */
export const NoTeamQualifiers = {
  name: 'Not With a Team: Still Asks Qualifiers',
  render: render({ team: "I'm not with a team" }),
}

/** REQ-152: "I'm not with a team" asks once more before accepting it. */
export const NoTeamConfirm = {
  name: 'Not With a Team: Confirm Step',
  render: render({}, { minHeight: 560, props: { initialOpen: true, initialView: 'confirm' } }),
}

// ── Team list hidden (scenario 2) ────────────────────────────────────────

/** REQ-150: no list; the add-team form is the field. */
export const ListHidden = {
  name: 'List Hidden',
  args: { listHidden: true },
  render: render(),
}

/** List hidden + "I'm not with a team" leads to the same confirmation step. */
export const ListHiddenNoTeam = {
  name: 'List Hidden: Not With a Team',
  args: { listHidden: true },
  render: render({}, { props: { initialView: 'confirm' } }),
}

/** List hidden, filled in: no Add Team button; saved with the reservation (REQ-162). */
export const ListHiddenSaved = {
  name: 'List Hidden: Filled In',
  args: { listHidden: true },
  render: render({ team: 'Garden City Aces VBC', age: 'U13', gender: 'Girls' }),
}

// ── Qualifier setup ──────────────────────────────────────────────────────

/** Organizer only requires Age division; Gender is hidden everywhere. */
export const AgeOnly = {
  name: 'Age Division Only',
  args: { askGender: false },
  render: render({ team: 'Apex 16 Elite' }),
}
