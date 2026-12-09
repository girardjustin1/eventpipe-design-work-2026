// Sidebar order. Storybook 11 reads this from main.js (`storySorts`), not from
// preview parameters. Story first, product second: the case study, then each
// product in full, in the order its own team browsed it.
export const STORY_ORDER = [
  'Start here', ['Overview', 'In 60 seconds', 'How to read this'],
  'Case study', ['The problem', 'My role', 'Two products, one platform', 'Process', 'Design decisions', 'Banner Lab', 'Results & learnings'],
  'Presto Booking', [
      'Start Here', ['Overview', 'How to browse', 'Run and check', 'Booking modes', 'Architecture & Conventions', "What's new"],
      'Design System', [
        'Foundations', [
          'Colors', 'Palette', 'Color Contrast', 'Typography', 'Icons', 'Imagery',
          'Spacing', 'Border Radius', 'Elevation', 'Breakpoints', 'Motion',
        ],
        'Components', [
          'Actions', ['Button', 'Dialog', 'Modal', 'Side Panel', 'Backdrop'],
          'Forms', [
            'Text Field', 'Text Area', 'Select', 'Autocomplete', 'Checkbox', 'Checkbox Tree',
            'Radio Group', 'Choice Chips', 'Switch', 'Date Picker', 'Time Picker',
            'Slider', 'Range', 'Rating', 'Quantity Stepper', 'Phone Field', 'Transfer List',
          ],
          'Feedback & Status', ['Alert', 'Banner', 'Badge', 'Toast', 'Progress', 'Skeleton'],
          'Layout & Structure', [
            'Box', 'Card', 'Container', 'Grid', 'Stack', 'Divider', 'Section Header',
            'List', 'List Item', 'Accordion', 'Tabs', 'Table',
          ],
          'Media & Visuals', ['Avatar', 'Icon', 'Image List', 'Display Ad', 'Hero Banner', 'Rating'],
          'Typography & Content', ['Typography', 'Chip', 'Amenity', 'Tooltip'],
        ],
        'App Chrome', ['Global Nav & Cart', 'Cart Flyout', 'Cart Behavior', 'Added To Cart', 'Page Frame', 'Mobile'],
        'Event Themes', ['Overview', 'Frostline Pond Hockey Invitational', 'Redstone Mesa Lacrosse Invitational', 'Port Ellery Half Marathon', 'Voltline Robotics Championship', 'Lumen Valley Lantern Festival', 'Kestrel Field Air & Space Expo'],
      ],
      // Each step: Overview, the page in each booking mode, Mobile, then the Parts it's built from.
      'User Journey', [
        'Journey map', 'Build Spec',
        '01 · Landing', ['Overview', 'Book Reservation', 'Group Block', 'Mobile', 'Parts', ['Teams Booking Widget', 'Core Booking Widget']],
        '02 · Browse Hotels', [
          'Overview', 'Book Reservation', 'Group Block', 'Mobile',
          'Parts', [
            // Grouped by page region: top bar, left rail, results, right rail, footer.
            'Top Bar', ['Breadcrumbs', 'Results Toolbar'],
            'Left Rail', ['Filter Rail', 'Search & Filters', 'Hotel Map'],
            'Results', ['Hotel Listing Card', 'Availability Dialog', 'Forms'],
            'Right Rail', ['Display Ads', ['160×600', '160×320', '120×600']],
            'Footer', ['Pagination'],
          ],
        ],
        '03 · Hotel Details', [
          'Overview', 'Book Reservation', 'Group Block', 'Mobile',
          'Parts', [
            // Both mode folders list their parts in the SAME order.
            'Book Reservation', ['Rooms', 'Room Card', 'Room Booking Dialog', 'Price Details'],
            'Group Block', ['Rooms', 'Room Card', 'Room Booking Dialog'],
            'Photo Gallery', 'Detail Tabs', 'Hotel Summary Header', 'Amenities', 'Policies & Property',
          ],
        ],
        '04 · Checkout', [
          'Overview', 'Book Reservation', 'Group Block', 'Mobile',
          'Parts', [
            'Book Reservation', ['Review Order', 'Contact Info', 'Reservation Guests', 'Payment', 'Review Reservation'],
            'Group Block', ['Review Order', 'Contact Info', 'Review Reservation'],
            'Reservation Summary',
          ],
        ],
        '05 · Confirmation', ['Overview', 'Book Reservation', 'Group Block', 'Mobile'],
        '06 · Manage Booking', ['Overview', 'Account'],
      ],
      // What a page does when something is empty, slow, wrong, full or out of time.
      'Edge Cases', [
        'Overview',
        '02 · Browse Hotels', ['Result States', ['Book Reservation', 'Group Block', ['Full Results', 'Partial Results', 'No Results', 'Error', 'Loading']], 'Empty States', 'Loading States'],
        '03 · Hotel Details', ['Sold Out Room Card', 'Fee Limit'],
        '04 · Checkout', ['Form Errors', 'Teams Block', 'Fee Limit', 'Hold Timer'],
        'Cart',
      ],
      // Work tied to a Linear design ticket, newest first.
      'Design Requests', [
        'Overview',
        'Team Name Qualifiers', [
          'Overview',
          'Book Reservation', ['Booking Widget', 'Add a Team', 'Team Name Select', 'Checkout Contact & Qualifiers', 'Order Rail Summary', 'Confirmation'],
          'Group Block', ['Booking Widget', 'Add a Team', 'Contact & Teams', 'Group Block Details', 'Confirmation'],
        ],
        'Custom Fees',
      ],
      // Ideas we are trying out. A concept until it becomes a request.
      'Eventpipe Labs', ['Overview', 'Checkout All at Once', 'Booking Widget Ideas', 'Room Card Cart Ideas'],
      // Replaced work, kept so old links still open.
      'Archive',
  ],
  'EventPipe Admin', [
      'Start Here', ['Overview', 'How to browse', 'Architecture & Conventions'],
      'Design System', [
        // Tokens in the order a screen is built: colour, type, symbols,
        // then space and shape, then behaviour.
        'Foundations', [
          'Overview',
          'Palette', 'Colors', 'Typography', 'Icons', 'Logos', 'Imagery',
          'Spacing', 'Border Radius', 'Elevation', 'Breakpoints', 'Motion',
        ],
        'Components', [
          'Overview',
          'Actions', 'Navigation', 'Forms', 'Feedback & Status',
          'Layout & Structure', 'Media & Visuals', 'Typography & Content',
          // Charts: ordered by chart type, then shared building blocks, then
          // the renderer research (experimental) last.
          'Charts', [
            'Overview', 'Line', 'Area', 'Bar', 'Bar List', 'Stacked Bar', 'Donut', 'Sparkline', 'Metric Card',
            'Shared Elements', ['Chart Card', 'Header', 'Legend', 'Tooltip', 'States', 'Data Table'],
            'Research', ['Renderer Comparison'],
          ],
        ],
        'App Chrome', ['App Shell', 'App Bar', 'Page Header', 'Save Bar'],
      ],
      'App Screens', [
        'Admin Pages', [
          '01 Users', '02 Events', '03 Pickup Reports', '04 Reports', '05 Hotels',
          '06 Hotel Brands', '07 Amenities', '08 Room Types', '09 Venues', '10 Event Companies',
          '11 Companies', '12 Requests', '14 Admin Tools', '15 Pipe Tools', '16 Webhooks',
          '17 Company Settings', 'Drafts',
        ],
        // Sign up ∕ Login (formerly Account) — the EventPipe log in, merged with
        // Account V1 on 2026-10-01; renamed the same day. The "∕" is U+2215, not
        // "/", which Storybook would read as a folder separator.
        // The full flow first, then the left-rail treatments, then every
        // right-panel screen. Staff Sign-in is separate, in Labs.
        'Sign up ∕ Login', [
          'Overview',
          'Full flow',
          'Left rail',
          'Right panel', ['Sign up', 'Log in', 'MFA methods', 'Forgot password'],
        ],
      ],
      // Most recent request first, oldest last, by the date each one started.
      'Design Requests', [
        'Overview',
        // Single-Team Add and Delete (P-REQ-190) — started 2026-11-07.
        'Single-Team Add and Delete', [
          'Overview',
          'Prototype',
          'Screens', ['01 · Compliance List', '02 · Team Edit · Create Mode', '03 · Team Edit · Delete', '04 · Event Activity Logs', '05 · Event Reconciliation'],
          'Components', [
            'Add-Update Teams Button', 'Event Field', 'Team Details Form', 'Team Edit Header',
            'Delete Team Placement', 'Delete Confirmation Modal', 'Auto-Generated Note', 'Activity Log Entry', 'Delete Success Message',
          ],
        ],
        // Team Name Qualifiers — started 2026-10-07. The admin Registration Settings
        // half of the request; the guest checkout is built in another repo.
        'Team Name Qualifiers', [
          'Overview',
          'Screens', ['Registration Settings'],
          'Components', ['Qualifier Panel', 'Expiration Field'],
        ],
        // GB Reminder Controls (REQ-192/193/194) — started 2026-09-09.
        'GB Reminder Controls', [
          'Introduction',
          'Requirements Coverage',
          // Concepts sit above the built screens — they are the open
          // questions, and burying them under settled work is how they stop
          // getting looked at. Same reasoning as Aug 19.
          'Concepts',
          'Screens', [
            '01 · Edit Event — Email Settings',
            '02 · Registration Settings',
          ],
          // Components in the order of the screens they belong to.
          'Components', [
            'Email Settings',
            'Registration Settings',
          ],
          'References',
          // Sept 10 · full duplicate of the folder above, taken at b430c96
          // and holding Evan's 09/09 review edits, so the version he
          // reviewed stays browsable and the links already in REQ-192/193/194
          // keep resolving. Same internal ordering as the parent.
          'Sept 10', [
            'Introduction',
            'Requirements Coverage',
            'Concepts',
            'Screens', [
              '01 · Edit Event — Email Settings',
              '02 · Registration Settings',
            ],
            'Components', [
              'Email Settings',
              'Registration Settings',
            ],
            'References',
          ],
        ],
        // Aug 19 — started 2026-08-19. A full duplicate of Teams Mgmt Comms Phase 2,
        // taken at 55e7672 and kept as a separate sandbox so edits there cannot
        // disturb the delivered Phase 2 screens. Same internal ordering as Phase 2.
        'Aug 19', [
          'Requirements Coverage',
          // Concepts sit above the built screens: they are the open
          // questions, and burying them under the settled work is how they
          // stop getting looked at.
          'Concepts',
          'First-Time Setup', [
            'Notification Preferences',
            'Default Emails',
          ],
          'Screens', [
            'Notification Preferences',
            'Company Settings',
            'Event Registration Settings',
            'Team Detail',
          ],
          'Components', [
            // Shared first: it holds the reusable pieces the screen-specific
            // groups below all draw on.
            'Shared',
            'Notification Preferences',
            'Company Settings',
            'Event Registration Settings',
            'Team Detail',
          ],
        ],
        // Multiple Secondary Fees (REQ-141/142/146) — started 2026-08-11.
        'Multiple Secondary Fees', [
          'Requirements Coverage',
          // Screens first (the proposal), then the current-state baseline
          // they're read against.
          'Screens', [
            '01 · Event Fees',
            '02 · Hotel Sync Settings',
            '03 · Housing Company Policies',
            '04 · Reservation Summary',
          ],
          'References',
        ],
        // Teams Mgmt Comms Phase 2 — started 2026-08-05.
        'Teams Mgmt Comms Phase 2', [
          'Requirements Coverage',
          'First-Time Setup', [
            'Notification Preferences',
            'Default Emails',
          ],
          'Screens', [
            'Notification Preferences',
            'Company Settings',
            'Event Registration Settings',
            'Team Detail',
          ],
          // Components are grouped by the screen they belong to, in the same
          // order as Screens above, so the two halves of the sidebar read
          // against each other.
          'Components', [
            'Notification Preferences',
            'Company Settings',
            'Event Registration Settings',
            'Team Detail',
          ],
        ],
        // Customized Page Revamp — started 2026-07-16.
        'Customized Page Revamp', [
          'Customized Event Site Edits 072426',
          'References', [
            '01 · Live Event Edit',
            '02 · Customize (Edit)',
            '03 · Customize (View)',
          ],
          'Archive', [
            'Customize Event Site',
            'Cole Concept #1',
          ],
        ],
        // Teams Mgmt Comms Phase 1 — started 2026-07-07. Formerly "REQ-113
        // Communications | Email Template Editor".
        'Teams Mgmt Comms Phase 1', [
          'V1 · Notifications Preferences',
          'V2 · Configured Template',
          'Components',
        ],
      ],
      '*',
      // Experimental work lives under Eventpipe Labs: Staff Sign-in and Payments
      // joined Bulk Reservation Edit here on 2026-10-01.
      'Eventpipe Labs', [
        'Overview',
        'Bulk Reservation Edit',
        // Staff Sign-in — the platform staff sign-in and account security from
        // Linear REQ-191 (Login refactor and MFA). Flows are
        // launch scope, one per ticket; authenticator apps are scheduled for
        // later (REQ-173) and kept in their own group so they never read as
        // launch scope. Moved into Eventpipe Labs on 2026-10-01; it is not part of
        // the Account section.
        'Staff Sign-in', [
          'Flows', [
            '01 · Sign in',
            '02 · Email code',
            '03 · Forgot & set password',
            '04 · Account security',
            '05 · MFA is coming',
          ],
          'Emails',
          'Later · Authenticator app', [
            'Challenge',
            'Setup',
            'Recovery codes',
          ],
          'Concepts',
        ],
        // Payments — moved into Eventpipe Labs on 2026-10-01.
        'Payments', [
          'Screens', [
            '01 · Login',
            '02 · Dashboard',
            '03 · Balances',
            '04 · Transactions',
            '05 · Disputes',
            '06 · Developer',
            '07 · Merchant Application',
            // Concepts, not specified product — no requirements exist for
            // these five areas anywhere in Linear (checked 2026-09-29).
            '08 · Unbuilt Areas', [
              'Customers',
              'Payment Links',
              'Products',
              'Subscriptions',
              'Invoicing',
            ],
          ],
          'Components',
        ],
        // Producer Portal — moved into Eventpipe Labs on 2026-11-18.
        'Producer Portal', ['Overview'],
      ],
  ],
]
