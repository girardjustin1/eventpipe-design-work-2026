// Six sample event themes for the same booking site. themeVars in _themes.js
// turns one into CSS variables. Every event, place, company and emblem here is
// invented, and the banners are generated images with no real venue in them.
import frostlineBanner from '../../assets/themes/frostline-banner.jpg'
import frostlineLogo from '../../assets/themes/frostline-logo.png'
import redstoneBanner from '../../assets/themes/redstone-banner.jpg'
import redstoneLogo from '../../assets/themes/redstone-logo.png'
import portElleryBanner from '../../assets/themes/port-ellery-banner.jpg'
import portElleryLogo from '../../assets/themes/port-ellery-logo.png'
import voltlineBanner from '../../assets/themes/voltline-banner.jpg'
import voltlineLogo from '../../assets/themes/voltline-logo.png'
import lumenValleyBanner from '../../assets/themes/lumen-valley-banner.jpg'
import lumenValleyLogo from '../../assets/themes/lumen-valley-logo.png'
import kestrelFieldBanner from '../../assets/themes/kestrel-field-banner.jpg'
import kestrelFieldLogo from '../../assets/themes/kestrel-field-logo.png'

export const CAMPAIGNS = {
  frostline: {
    key: 'frostline',
    label: 'Frostline Pond Hockey Invitational',
    sport: 'Pond hockey',
    brand: 'Northpine Team Travel',
    color: '#0A3A4A',
    tint: '#E3F4F1',
    banner: frostlineBanner,
    logo: frostlineLogo,
    eventName: 'Frostline Pond Hockey Invitational 2027',
    eventDates: 'Fri, 1/22/2027 - Sun, 1/24/2027',
    searchDates: 'Jan 22 - Jan 24',
    cities: ['Loonwater Bay', 'Birch Landing', 'Pinewater'],
    venueLabel: 'Loonwater Bay Ice Fields',
    intro: [
      'Three days of pond hockey on open ice. The Frostline Pond Hockey Invitational brings adult and youth teams to sixteen rinks cleared on the lake, with games from first light until the lanterns come on.',
      'Hosted at the Loonwater Bay Ice Fields in Loonwater Bay, Minnesota, the tournament runs four-on-four brackets in every division. Book your stay here and keep your team a short drive from the ice.',
    ],
    benefits: [
      'Official event hotels near the lake',
      'Team and group rates when available',
      'Rooms for players, coaches and families',
      'Online booking with instant confirmation',
      'Stay together with your team',
      'Close to restaurants and the warming tents',
    ],
    attending: [
      { title: 'Players', text: 'Play four-on-four on natural ice against teams from across the north, minutes from your hotel.' },
      { title: 'Captains & Clubs', text: 'Hold one block for your whole roster and manage every room from one place.' },
      { title: 'Friends & Family', text: 'Watch from the snowbanks, then warm up in town between games.' },
      { title: 'Fans & Spectators', text: 'See sixteen rinks of pond hockey, with the finals played under lights on Sunday.' },
    ],
    eventInfo: { dates: 'January 22–24, 2027', lines: ['Venue: Loonwater Bay Ice Fields – Rinks 1–16', '100 Sample Shore Road', 'Loonwater Bay, Minnesota 55000'] },
    closing: [
      'Spectators are free all weekend. Dress for the cold.',
      'Book early to secure the best available rates and stay close to the ice.',
    ],
  },

  redstone: {
    key: 'redstone',
    label: 'Redstone Mesa Lacrosse Invitational',
    sport: 'Youth lacrosse',
    brand: 'Canyonline Travel',
    color: '#7A2E12',
    tint: '#FBEDE3',
    banner: redstoneBanner,
    logo: redstoneLogo,
    eventName: 'Redstone Mesa Lacrosse Invitational 2027',
    eventDates: 'Fri, 3/19/2027 - Sun, 3/21/2027',
    searchDates: 'Mar 19 - Mar 21',
    cities: ['Redstone Mesa', 'Canyon Springs', 'Sandhill'],
    venueLabel: 'Redstone Mesa Fields',
    intro: [
      'Spring lacrosse in the desert. The Redstone Mesa Lacrosse Invitational brings boys and girls club teams together for three days of pool play and brackets on ten grass fields.',
      'Hosted at Redstone Mesa Fields in Redstone Mesa, Utah, the tournament runs divisions from 10U to high school. Book your stay here and keep your team close to the fields.',
    ],
    benefits: [
      'Official event hotels near the fields',
      'Team and group rates when available',
      'Rooms for players, coaches and families',
      'Online booking with instant confirmation',
      'Stay together with your club or team',
      'Close to restaurants and trailheads',
    ],
    attending: [
      { title: 'Players', text: 'Open the spring season against clubs from across the West, a short ride from your hotel.' },
      { title: 'Coaches & Clubs', text: 'Hold one block for every team in your club and manage it from one place.' },
      { title: 'Friends & Family', text: 'Catch every game, then explore the canyon trails between sessions.' },
      { title: 'Fans & Spectators', text: 'Watch three days of club lacrosse across six age divisions.' },
    ],
    eventInfo: { dates: 'March 19–21, 2027', lines: ['Venue: Redstone Mesa Fields – Fields 1–10', '200 Sample Canyon Road', 'Redstone Mesa, Utah 84000'] },
    closing: [
      'Spectator admission is free. Shade tents line every field.',
      'Book early to secure the best available rates and stay close to the fields.',
    ],
  },

  portEllery: {
    key: 'portEllery',
    label: 'Port Ellery Half Marathon',
    sport: 'Half marathon',
    brand: 'Tidewater Group Travel',
    color: '#12355B',
    tint: '#E6EEF7',
    banner: portElleryBanner,
    logo: portElleryLogo,
    eventName: 'Port Ellery Half Marathon 2027',
    eventDates: 'Sat, 10/2/2027 - Sun, 10/3/2027',
    searchDates: 'Oct 1 - Oct 3',
    cities: ['Port Ellery', 'Gull Harbor', 'Eastpoint'],
    venueLabel: 'Harbor Road Start Line',
    intro: [
      'Thirteen miles along the water. The Port Ellery Half Marathon starts at sunrise on Harbor Road, follows the coast past the lighthouse and finishes back on the waterfront.',
      'Hosted in Port Ellery, Maine, race weekend includes a Saturday expo and a 5K, with the half marathon on Sunday morning. Book your stay here and walk to the start line.',
    ],
    benefits: [
      'Official race hotels near the start line',
      'Club and group rates when available',
      'Rooms for runners, clubs and families',
      'Online booking with instant confirmation',
      'Stay together with your running club',
      'Close to the waterfront and restaurants',
    ],
    attending: [
      { title: 'Runners', text: 'Run a flat, fast coastal course and walk back to your hotel from the finish.' },
      { title: 'Running Clubs', text: 'Hold one block for your whole club and manage every room from one place.' },
      { title: 'Friends & Family', text: 'Cheer from the harbor wall, then spend the afternoon on the waterfront.' },
      { title: 'Volunteers', text: 'Stay close to your station, with early breakfast at the race hotels.' },
    ],
    eventInfo: { dates: 'October 2–3, 2027', lines: ['Start: Harbor Road Start Line', '300 Sample Harbor Road', 'Port Ellery, Maine 04000'] },
    closing: [
      'Bib pickup is at the Saturday expo. There is no race-day pickup.',
      'Book early to secure the best available rates and stay close to the start line.',
    ],
  },

  voltline: {
    key: 'voltline',
    label: 'Voltline Robotics Championship',
    sport: 'Student robotics',
    brand: 'Gridway Travel',
    color: '#1B1464',
    tint: '#E9E8F8',
    banner: voltlineBanner,
    logo: voltlineLogo,
    eventName: 'Voltline Robotics Championship 2027',
    eventDates: 'Thu, 4/15/2027 - Sun, 4/18/2027',
    searchDates: 'Apr 15 - Apr 18',
    cities: ['Brackenmoor', 'Eastfield', 'Millbrook'],
    venueLabel: 'Brackenmoor Arena',
    intro: [
      'A season of building comes down to four days. The Voltline Robotics Championship brings 240 student teams to one arena for qualification matches, playoffs and finals on eight fields.',
      'Hosted at Brackenmoor Arena in Brackenmoor, Ohio, the championship welcomes middle school and high school teams. Book your stay here and keep your students, mentors and robot close to the pits.',
    ],
    benefits: [
      'Official event hotels near the arena',
      'Team and school rates when available',
      'Rooms for students, mentors and families',
      'Online booking with instant confirmation',
      'Stay together with your team',
      'Close to restaurants and the arena shuttle',
    ],
    attending: [
      { title: 'Students', text: 'Compete on eight fields against the best teams of the season, minutes from your hotel.' },
      { title: 'Mentors & Schools', text: 'Hold one block for your whole team and keep students on the same floor.' },
      { title: 'Friends & Family', text: 'Watch every match from the stands, with the pits open to visitors each afternoon.' },
      { title: 'Sponsors & Volunteers', text: 'Keep your staff together and a short walk from the arena floor.' },
    ],
    eventInfo: { dates: 'April 15–18, 2027', lines: ['Venue: Brackenmoor Arena – Fields 1–8', '400 Sample Circuit Drive', 'Brackenmoor, Ohio 44000'] },
    closing: [
      'Spectator seating is free. Safety glasses are required in the pits.',
      'Book early to secure the best available rates and stay close to the arena.',
    ],
  },

  lumenValley: {
    key: 'lumenValley',
    label: 'Lumen Valley Lantern Festival',
    sport: 'Festival',
    brand: 'Lanternway Stays',
    color: '#3B1E54',
    tint: '#F0E9F6',
    banner: lumenValleyBanner,
    logo: lumenValleyLogo,
    eventName: 'Lumen Valley Lantern Festival 2027',
    eventDates: 'Fri, 8/13/2027 - Sun, 8/15/2027',
    searchDates: 'Aug 13 - Aug 15',
    cities: ['Lumen Valley', 'Aspen Hollow', 'Lakeside'],
    venueLabel: 'Lumen Valley Lakeside Grounds',
    intro: [
      'Three evenings of light over the lake. The Lumen Valley Lantern Festival fills the lakeside grounds with music, food and makers by day, and thousands of lanterns at dusk.',
      'Hosted at the Lumen Valley Lakeside Grounds in Lumen Valley, Colorado, the festival runs Friday to Sunday. Book your stay here and take the shuttle to the gates.',
    ],
    benefits: [
      'Official festival hotels near the grounds',
      'Group rates when available',
      'Rooms for groups, families and couples',
      'Online booking with instant confirmation',
      'Stay together with your group',
      'Shuttle stops at every festival hotel',
    ],
    attending: [
      { title: 'Festival Guests', text: 'Spend the day at the lake and the evening under the lanterns, a shuttle ride from your hotel.' },
      { title: 'Groups', text: 'Hold one block for your whole group and manage every room from one place.' },
      { title: 'Families', text: 'Family lantern making runs each afternoon, with an early release at dusk.' },
      { title: 'Vendors & Crew', text: 'Stay near the grounds, with early check-in when the hotel can offer it.' },
    ],
    eventInfo: { dates: 'August 13–15, 2027', lines: ['Venue: Lumen Valley Lakeside Grounds', '500 Sample Lake Road', 'Lumen Valley, Colorado 80000'] },
    closing: [
      'Gates open at 2:00 each afternoon. Lanterns are released at dusk.',
      'Book early to secure the best available rates and stay close to the grounds.',
    ],
  },

  kestrelField: {
    key: 'kestrelField',
    label: 'Kestrel Field Air & Space Expo',
    sport: 'Trade expo',
    brand: 'Skyway Group Housing',
    color: '#1F3A4D',
    tint: '#E8EEF2',
    banner: kestrelFieldBanner,
    logo: kestrelFieldLogo,
    eventName: 'Kestrel Field Air & Space Expo 2027',
    eventDates: 'Thu, 6/10/2027 - Sun, 6/13/2027',
    searchDates: 'Jun 10 - Jun 13',
    cities: ['Kestrel Field', 'Prairie Junction', 'Westmark'],
    venueLabel: 'Kestrel Field Hangar One',
    intro: [
      'Four days of aircraft, spacecraft and the people who build them. The Kestrel Field Air & Space Expo brings 300 exhibitors and 20,000 visitors to the hangars and the flight line.',
      'Hosted at Kestrel Field Hangar One in Kestrel Field, Kansas, the expo runs two trade days and two public days. Book your stay here and stay a short shuttle ride from the gate.',
    ],
    benefits: [
      'Official expo hotels near the airfield',
      'Exhibitor and group rates when available',
      'Rooms for exhibitors, crews and visitors',
      'Online booking with instant confirmation',
      'Hold a block for your whole company',
      'Shuttle stops at every expo hotel',
    ],
    attending: [
      { title: 'Visitors', text: 'Walk the hangars and the flight line, a short shuttle ride from your hotel.' },
      { title: 'Exhibitors', text: 'Hold one block for your booth staff and manage every room from one place.' },
      { title: 'Flight Crews', text: 'Stay near the airfield, with early check-in when the hotel can offer it.' },
      { title: 'Schools & Groups', text: 'Bring a class or a club on the public days and stay together.' },
    ],
    eventInfo: { dates: 'June 10–13, 2027', lines: ['Venue: Kestrel Field Hangar One', '600 Sample Runway Road', 'Kestrel Field, Kansas 67000'] },
    closing: [
      'Trade days are Thursday and Friday. Public days are Saturday and Sunday.',
      'Book early to secure the best available rates and stay close to the airfield.',
    ],
  },
}

export const CAMPAIGN_LIST = Object.values(CAMPAIGNS)
