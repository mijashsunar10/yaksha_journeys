import type { CategoryKey } from "@/data/catalog";

// General answers. Review with the team and adjust to the company's real policies.
export type Faq = { q: string; a: string };

export const generalFaqs: Faq[] = [
  {
    q: "How do I book a trip with Yaksha Journeys?",
    a: "Send us an enquiry through the form, WhatsApp or email. We reply within 24 hours with a tailored itinerary and price. Once you're happy, a deposit confirms your booking and the balance is paid on arrival in Kathmandu.",
  },
  {
    q: "Do I need a visa for Nepal?",
    a: "Most nationalities can get a tourist visa on arrival at Kathmandu airport or apply online beforehand. Indian citizens do not need a visa. We send a checklist of documents once you book.",
  },
  {
    q: "Can you book my international flights?",
    a: "Yes. Tell us where you're flying from and your dates, and we'll find competitive fares into Kathmandu along with domestic flights to Lukla, Pokhara or Simikot.",
  },
  {
    q: "Is travel insurance required?",
    a: "Yes, for all treks and the Kailash Yatra. Your policy should cover high-altitude trekking and helicopter evacuation up to the maximum altitude of your trip.",
  },
  {
    q: "Can I customise an itinerary or travel privately?",
    a: "Absolutely. Every package can be run as a private trip and adjusted for your dates, pace, budget and interests.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Bank transfer and major cards for the deposit. The balance can be paid in Kathmandu by card, cash or transfer.",
  },
];

export const categoryFaqs: Record<CategoryKey, Faq[]> = {
  trekking: [
    {
      q: "How fit do I need to be?",
      a: "If you can walk 5 to 7 hours a day with a light daypack, you can do most of our treks. For challenging routes we recommend a few weeks of hiking or cardio training before you arrive.",
    },
    {
      q: "What about altitude sickness?",
      a: "Our itineraries include acclimatisation days, and guides check your oxygen levels daily. If symptoms appear, we descend. Safety always comes before the summit.",
    },
    {
      q: "Where do we sleep and eat on the trail?",
      a: "In local teahouses with twin rooms and shared or attached bathrooms. Meals are freshly cooked, with dal bhat, noodles, pasta and more on the menu.",
    },
    {
      q: "Do I need to bring my own gear?",
      a: "We send a packing list after booking. Sleeping bags and down jackets can be rented cheaply in Kathmandu, and a porter carries your main bag.",
    },
  ],
  "nepal-tours": [
    {
      q: "Are these tours suitable for children and older travellers?",
      a: "Yes. Tours are relaxed, use private vehicles and comfortable hotels, and can be paced for families and seniors.",
    },
    {
      q: "What type of hotels do you use?",
      a: "Comfortable 3-star hotels by default, with 4 and 5-star or boutique heritage upgrades available on request.",
    },
    {
      q: "Can I add a short trek or activity?",
      a: "Of course. Paragliding in Pokhara, a mountain flight over Everest or a short hike can be added to any tour.",
    },
  ],
  "kailash-yatra": [
    {
      q: "What documents are needed for Kailash Mansarovar Yatra?",
      a: "A passport valid for at least six months. We arrange the China group visa and Tibet permits, which usually take two to three weeks, so send your documents early.",
    },
    {
      q: "How difficult is the Kailash Parikrama?",
      a: "The 3-day kora reaches 5,630 m at Dolma La pass. Moderate fitness is enough, and ponies and porters can be hired for those who need help.",
    },
    {
      q: "Is vegetarian food provided?",
      a: "Yes, pure vegetarian meals are served throughout the Yatra, prepared by our own cooks.",
    },
    {
      q: "Overland or helicopter: which should I choose?",
      a: "Overland is more affordable and gives a gradual acclimatisation. The helicopter route via Simikot is shorter and suits those with limited time.",
    },
  ],
};
