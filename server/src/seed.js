import Section from './models/Section.js';

// Default website copy. Inserted only when a section is missing, so edits
// made directly in MongoDB are never overwritten on restart.
// The mission and Greater Blessing text is the organization's own wording; keep it verbatim.
export const defaultSections = [
  {
    key: 'mission',
    order: 1,
    eyebrow: 'Our Mission · West Branch, MI',
    title: 'Safe, affordable housing for every neighbor.',
    paragraphs: [
      'We are a nonprofit organization located in West Branch, MI that aims to ensure access to affordable, safe housing for all members in our community.',
    ],
    image: {
      src: '/images/volunteers-build.jpg',
      alt: 'Volunteers in hard hats building a wooden frame together',
    },
  },
  {
    key: 'greaterBlessing',
    order: 2,
    eyebrow: 'Greater Blessings Program',
    title: 'Helping neighbors stay in the homes they love.',
    paragraphs: [
      'THE GREATER BLESSING PROGRAM is designed to help low income homeowners, often the elderly and handicapped, do basic health and safety repairs to their homes. In many cases these repairs allow the homeowner to stay in a house that they might otherwise be forced to leave.',
      'The program allows for repairs costing up to $5,000 in materials and professional labor. Most of the work is done by volunteers working with the homeowner. There are no loan documents with this program. Instead, the homeowner is asked to repay the costs, over time and with no interest charged, on terms they can afford. Their payments stay in the community to assist other families and the homeowner gets the Greater Blessing of giving back.',
    ],
    highlights: [
      { label: 'Up to $5,000', text: 'in materials and professional labor' },
      { label: '0% interest', text: 'repaid over time, on terms the homeowner can afford' },
      { label: 'Volunteer-built', text: 'most of the work is done alongside the homeowner' },
    ],
    link: {
      href: 'https://fullercenter.org/manual-greater-blessing-program-overview/',
      label: 'Read the full program overview',
    },
  },
  {
    key: 'reuseStore',
    order: 3,
    eyebrow: 'The ReUse Store',
    title: 'Good things, given a second home.',
    paragraphs: [
      'Our ReUse Store is filled with gently used furniture, home goods, and one-of-a-kind finds donated by people in our community.',
      'Stop by to shop, or bring in items you no longer need. Every purchase and donation helps support our housing work in the community.',
    ],
    image: {
      src: '/images/store-exterior.jpg',
      alt: 'Front entrance of The Fuller Center ReUse Store',
    },
  },
  {
    key: 'getInvolved',
    order: 4,
    eyebrow: 'Get Involved',
    title: 'There is a place for you on the crew.',
    paragraphs: [
      'No experience is needed to make a difference. Whether you can swing a hammer, sort donations, or share what we do with a neighbor, your time helps families stay safe at home.',
    ],
    highlights: [
      { label: 'Volunteer', text: 'Join a repair day or lend a hand at the ReUse Store.' },
      { label: 'Donate', text: 'Give furniture and household items, or support a project directly.' },
      { label: 'Apply', text: 'Homeowners can reach out to ask about the Greater Blessings Program.' },
    ],
  },
];

export async function seedContent() {
  const ops = defaultSections.map((section) => ({
    updateOne: {
      filter: { key: section.key },
      update: { $setOnInsert: section },
      upsert: true,
    },
  }));
  const result = await Section.bulkWrite(ops);
  if (result.upsertedCount) console.log(`Seeded ${result.upsertedCount} content section(s)`);
}
