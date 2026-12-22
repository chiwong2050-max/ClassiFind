// Original guide copy for the category pages (country pages and city pages).
// Kept out of the component, but it is plain text in the render output, so it
// still lands in the server-rendered HTML. No sample ads and no invented
// numbers: just what each category covers and how to buy and sell safely.
export type CategoryGuide = { intro: string; tips: string; safety: string };

export const CATEGORY_GUIDES: Record<string, CategoryGuide> = {
  jobs: {
    intro:
      "Jobs covers full-time, part-time, casual and remote roles, apprenticeships and one-off gigs advertised by Australian employers and small businesses. Ads usually list the role, location, hours, pay and how to apply.",
    tips:
      "For a strong ad, put the job title in the headline, describe the duties and hours, state the pay or range, and explain how to apply. If you are job hunting, read the whole ad, ask about the contract, and check the employer before sharing personal documents.",
    safety:
      "Never pay a fee to get a job, and do not send bank details, ID scans or deposits to someone you have not verified.",
  },
  services: {
    intro:
      "Services connects you with local tradespeople, cleaners, tutors, mechanics, beauty therapists and other Australian providers. Ads describe what the provider does, where they work and how to get a quote.",
    tips:
      "Providers should name the service, their area, availability and how customers can reach them. Customers should compare a few ads, ask what is included in the quote, and confirm the final price before work starts.",
    safety:
      "Check that a provider has a business name, phone number or address, and keep a record of messages and receipts.",
  },
  "books-music-and-games": {
    intro:
      "Books, Music & Games covers novels, textbooks, vinyl, instruments, board games and consoles sold or swapped by people across Australia. Ads usually show the title, condition, edition and price.",
    tips:
      "Include the exact title, author, artist or console, condition notes such as marks or missing pieces, and clear photos. Buyers should ask about editions, region codes and disc condition before agreeing on a price.",
    safety:
      "Check discs, cartridges and instruments before paying, and be wary of sellers who push crypto, gift cards or bank transfers without a receipt.",
  },
  electronics: {
    intro:
      "Electronics covers phones, laptops, TVs, cameras, consoles, headphones and small appliances from sellers around Australia. Ads should show the model, age, condition, accessories and price.",
    tips:
      "Good ads include the exact model number, age, condition, what is included such as charger or box, and photos of any damage. Buyers should ask whether the item is unlocked, tested and still under warranty.",
    safety:
      "Test the device before paying: switch it on, check the screen, ports and battery, and make sure it is not locked or reported stolen.",
  },
  fashion: {
    intro:
      "Fashion covers clothing, shoes, bags, jewellery and accessories for every style and budget, sold by individuals and small Australian retailers. Ads usually list the brand, size, condition and price.",
    tips:
      "Include the brand, size, measurements, condition and clear photos taken in daylight. Buyers should ask about stains, alterations, authenticity and whether returns are possible before paying.",
    safety:
      "Check items for flaws in person, and for higher-value pieces ask for proof of purchase and avoid deals that demand payment by gift card or crypto.",
  },
  "home-and-garden": {
    intro:
      "Home & Garden covers furniture, tools, plants, appliances, garden equipment and building materials for sale around Australia. Ads usually describe the item, dimensions, condition and whether pickup is needed.",
    tips:
      "Measure first and put dimensions, material, condition and pickup location in the ad. Buyers should check the item in person where possible and confirm whether delivery or help with loading is included.",
    safety:
      "Inspect tools and appliances before paying, wear gloves when moving sharp or heavy items, and arrange help for pickups.",
  },
  "sports-and-leisure": {
    intro:
      "Sports & Leisure covers bikes, gym gear, camping equipment, surfboards, fishing tackle and outdoor gear from sellers around Australia. Ads usually list the item, size, condition and price.",
    tips:
      "Include the brand, size, age, condition and any missing parts, plus photos of wear. Buyers should check safety-critical items such as helmets, harnesses and bike frames carefully before paying.",
    safety:
      "Inspect the item in person, check brakes, straps and fittings, and skip ads that ask for deposits by crypto or gift card.",
  },
  pets: {
    intro:
      "Pets covers puppies, kittens, birds, fish and reptiles from breeders and rehomers, plus supplies such as cages, beds and food. Ads should describe the animal, age, temperament, vaccinations and price.",
    tips:
      "Buyers should ask to see the animal with its parent or carer, ask about vaccination, microchipping and registration, and never buy on photos alone. Sellers should be honest about age, health and temperament, and screen buyers rather than accept the first offer.",
    safety:
      "Never pay a deposit for an animal you have not seen, and check that breeders or rehomers are genuine. Local rules on restricted animals still apply.",
  },
  "baby-and-kids": {
    intro:
      "Baby & Kids covers prams, car seats, cots, clothes, toys and maternity items from families around Australia. Ads usually list the brand, age, condition and price.",
    tips:
      "Include the brand, model, age, condition and any recalls in the ad. Buyers should check car seats and cots against current safety standards and ask for the manual or receipt where possible.",
    safety:
      "Inspect straps, harnesses and frames before paying, and be careful with used car seats or cots that may be damaged or past their safety date.",
  },
  furniture: {
    intro:
      "Furniture covers sofas, desks, beds, tables, shelving and storage sold by people across Australia. Ads usually list dimensions, material, condition and whether pickup or delivery is needed.",
    tips:
      "Measure your space and add dimensions, material, colour and condition notes to the ad. Buyers should check for stains, wobbles, pests or missing hardware before paying.",
    safety:
      "Inspect furniture in person, meet at a safe pickup location, and bring help for heavy items. Agree on delivery costs before handing over any money.",
  },
  "cars-and-vehicles": {
    intro:
      "Cars & Vehicles covers used cars, utes, motorbikes, caravans, trailers, parts and accessories from sellers around Australia. Ads should include make, model, year, kilometres, registration and service history.",
    tips:
      "Good ads show the VIN or rego, service history, known faults and clear photos. Buyers should check the rego and VIN, arrange an inspection, take a test drive, and confirm the price in writing.",
    safety:
      "Meet in a public place, test drive with the owner present, and never pay a deposit before inspecting the vehicle and paperwork.",
  },
  "real-estate": {
    intro:
      "Real Estate covers rental properties, share houses, rooms for rent, commercial space and land advertised by owners and agents across Australia. Ads usually list rent, bond, bedrooms, features and inspection times.",
    tips:
      "Include the address or area, rent, bond, lease length, features and inspection details. Renters should read the lease, confirm what is included, and inspect the property before paying any money.",
    safety:
      "Never pay a bond or rent before inspecting the property and meeting the owner or agent. Get a written lease and receipts, and avoid cash deposits.",
  },
  "tickets-and-events": {
    intro:
      "Tickets & Events covers concert tickets, sports matches, festivals, theatre and community events from sellers and organisers around Australia. Ads should list the event, date, venue, seat and price.",
    tips:
      "Include the event name, date, seating, ticket type and whether it is transferable. Buyers should check the event's official resale rules and ask for a screenshot of the ticket and receipt.",
    safety:
      "Check the ticket is genuine and transferable before paying, meet in a public place or use an official transfer, and be wary of prices far below face value.",
  },
};

export const FALLBACK_GUIDE: CategoryGuide = {
  intro:
    "Browse ads from individuals and small businesses across Australia, compare what is on offer, and post your own free ad in a few minutes.",
  tips:
    "Write a clear title, describe the item or service honestly, add photos and a fair price, and reply promptly to genuine enquiries.",
  safety:
    "Check the item or service details before paying, and keep a written record of the agreement.",
};
