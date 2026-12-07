export const sectors = [
  {
    slug: 'technology-artificial-intelligence',
    title: 'Technology & Artificial Intelligence',
    image: 'photo-1518770660439-4636190af475',
    alt: 'Close-up of a circuit board with electronic components',
  },
  {
    slug: 'footwear-fashion-lifestyle',
    title: 'Footwear, Fashion & Lifestyle',
    image: 'photo-1603808033192-082d6919d3e1',
    alt: 'Unbranded white sneakers displayed against a warm studio backdrop',
  },
  {
    slug: 'manufacturing-industrial-products',
    title: 'Manufacturing & Industrial Products',
    image: 'photo-1567789884554-0b844b597180',
    alt: 'Industrial equipment on a manufacturing floor',
  },
  {
    slug: 'finance-fintech',
    title: 'Finance & FinTech',
    image: 'photo-1460925895917-afdab827c52f',
    alt: 'Financial charts displayed on a laptop',
  },
  {
    slug: 'healthcare-medtech',
    title: 'Healthcare & MedTech',
    image: 'photo-1576091160399-112ba8d25d1d',
    alt: 'Clinician using a smartphone in a medical setting',
  },
  {
    slug: 'energy-renewable-power',
    title: 'Energy & Renewable Power',
    image: 'photo-1509391366360-2e959784a276',
    alt: 'Rows of solar panels at a solar farm',
  },
  {
    slug: 'logistics-transportation',
    title: 'Logistics & Transportation',
    image: 'photo-1586528116311-ad8dd3c8310d',
    alt: 'Inventory racks inside a distribution warehouse',
  },
  {
    slug: 'real-estate-infrastructure',
    title: 'Real Estate & Infrastructure',
    image: 'photo-1486406146926-c627a92ad1ab',
    alt: 'Modern glass office towers viewed from below',
  },
  {
    slug: 'education-edtech',
    title: 'Education & EdTech',
    image: 'photo-1509062522246-3755977927d7',
    alt: 'Teacher leading a lesson in a classroom',
  },
  {
    slug: 'media-entertainment-digital-content',
    title: 'Media, Entertainment & Digital Content',
    image: 'photo-1492619375914-88005aa9e8fb',
    alt: 'Video editing workstation with footage on multiple screens',
  },
  {
    slug: 'retail-e-commerce',
    title: 'Retail & E-commerce',
    image: 'photo-1441986300917-64674bd600d8',
    alt: 'Interior of a clothing retail store',
  },
  {
    slug: 'agriculture-food',
    title: 'Agriculture & Food',
    image: 'photo-1500382017468-9049fed747ef',
    alt: 'Cultivated farmland in warm evening light',
  },
  {
    slug: 'tourism-hospitality',
    title: 'Tourism & Hospitality',
    image: 'photo-1530789253388-582c481c54b0',
    alt: 'Hot air balloons above a mountain destination',
  },
  {
    slug: 'aerospace-space-technology',
    title: 'Aerospace & Space Technology',
    image: 'photo-1446776811953-b23d57bd21aa',
    alt: 'Earth and its atmosphere viewed from orbit',
  },
  {
    slug: 'automotive-electric-mobility',
    title: 'Automotive & Electric Mobility',
    image: 'photo-1593941707882-a5bba14938c7',
    alt: 'Electric vehicle connected to a charging cable',
  },
  {
    slug: 'biotechnology-life-sciences',
    title: 'Biotechnology & Life Sciences',
    image: 'photo-1532187863486-abf9dbad1b69',
    alt: 'Pipette dispensing a sample in a laboratory',
  },
  {
    slug: 'professional-business-services',
    title: 'Professional & Business Services',
    image: 'photo-1521737711867-e3b97375f902',
    alt: 'Business professionals meeting around a table',
  },
  {
    slug: 'environment-sustainability',
    title: 'Environment & Sustainability',
    image: 'photo-1542601906990-b4d3fb778b09',
    alt: 'Hands planting a young sapling in forest soil',
  },
  {
    slug: 'legaltech-public-technology',
    title: 'LegalTech & Public Technology',
    image: 'photo-1589829545856-d10d557cf95f',
    alt: 'Scales of justice representing the legal sector',
  },
  {
    slug: 'future-emerging-industries',
    title: 'Future & Emerging Industries',
    image: 'photo-1451187580459-43490279c0fa',
    alt: 'Aerial view of a city illuminated at night',
  },
]

export function getSectorImageUrl(image, width = 900) {
  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=78`
}

export function getSectorImageSrcSet(image, widths) {
  return widths
    .map((width) => `${getSectorImageUrl(image, width)} ${width}w`)
    .join(', ')
}
