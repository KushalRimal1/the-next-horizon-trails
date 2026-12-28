'use client'

import { useState } from 'react'

type FaqItem = {
  id?: string | number | null
  question: string
  answer: string
}

type FaqCategory = {
  name: string
  items: FaqItem[]
}

function buildAnnapurnaCircuitCategories(): FaqCategory[] {
  return [
    {
      name: 'Basic Information',
      items: [
        {
          question: 'Why should I trek with The Next Horizon?',
          answer:
            'Our qualified trekking guides, alongside our organisation and support, ensure that your Annapurna Circuit Trek is enjoyable, safe and distinctive.',
        },
        {
          question: 'Where is the Annapurna Circuit?',
          answer:
            'It is in central Nepal, in the Annapurna Conservation Area. Along the route, a variety of Himalayan environments and village areas can be explored.',
        },
        {
          question: 'How long does it take to trek the Annapurna Circuit?',
          answer:
            'This 14 day programme involves arrival, sightseeing, transport, trekking and then a return trip and Kathmandu exit.',
        },
        {
          question: 'What is the highest point of the trek?',
          answer: 'Thorong La Pass is the highest point at 5,416 m (17,769 ft).',
        },
        {
          question: 'What mountains can I view?',
          answer:
            'Annapurna II, III and IV, Gangapurna, Dhaulagiri and Nilgiri can all be viewed, along with a number of other Himalayan mountains.',
        },
        {
          question: 'What villages are involved?',
          answer:
            'Key village areas in the programme are Dharapani, Chame, Pisang, Manang, Yak Kharka, Thorong Phedi, Muktinath, Lupra and Jomsom.',
        },
        {
          question: 'What is distinctive about this trek?',
          answer:
            'Its stunning mountain backdrops, village areas and variety of environments combined with the testing nature of the Thorong La Pass ascent and descent create a distinctive trek.',
        },
      ],
    },
    {
      name: 'Trek and General Information',
      items: [
        {
          question: 'How tough is this trek?',
          answer:
            'Although not extremely difficult, the Annapurna Circuit Trek involves several hours of walking each day, with regular ascents and descents. The high altitude, particularly around Thorong La Pass, makes the trek more demanding and requires proper acclimatisation and preparation.',
        },
        {
          question: 'Do I need previous trekking knowledge?',
          answer:
            'Although advantageous, it is not strictly necessary. Provided that you are in good health and adequately prepared, even novices can trek successfully.',
        },
        {
          question: 'How many hours per day will I be walking?',
          answer:
            'Typically, you will be walking for 5-7 hours per day. This depends on a number of factors including the exact route, altitude and terrain.',
        },
        {
          question: 'Is there an acclimatization day?',
          answer:
            'Yes. There is an included rest day in Manang which allows your body to acclimatize to the rising altitude.',
        },
        {
          question: 'Is the Thorong La Pass ascent and descent difficult?',
          answer:
            'Indeed, due to the high altitude, cold temperatures and lengthy walking times, this can prove to be a tough section of the trek.',
        },
        {
          question: 'What occurs after I cross Thorong La Pass?',
          answer:
            'Following the pass, you descend to Muktinath and then trek through the Mustang region before heading to Lupra Valley and Jomsom.',
        },
        {
          question: 'Is Lupra Valley part of the trek?',
          answer: 'Yes. Lupra is a village which has a distinctive Bon culture.',
        },
        {
          question: 'Are there ascents and descents on the trek?',
          answer:
            'Yes. There are both ascending and descending parts of the route. Particularly demanding are the ascent to Thorong La Pass and the descent to Muktinath.',
        },
        {
          question: 'How will my guide deal with poor weather?',
          answer:
            'Your guide will analyse the weather and assess the state of the trekking environment so that the programme can be modified accordingly. Your safety will always be their priority.',
        },
      ],
    },
    {
      name: 'Accommodation, Meals and Facilities',
      items: [
        {
          question: 'Where will I be staying?',
          answer:
            'You will be staying in local teahouses and lodges. Rooms are usually basic and may have shared or private bathrooms where available.',
        },
        {
          question: 'What food can I eat?',
          answer:
            'Teahouses provide a variety of dishes such as dal bhat, noodles, fried rice, soup, potatoes, vegetables, eggs and pancakes.',
        },
        {
          question: 'Are vegetarian options available?',
          answer:
            'Most teahouses provide vegetarian food. However, as altitude increases, the range of food may be reduced.',
        },
        {
          question: 'Where can I get drinking water?',
          answer:
            'Water can be obtained from teahouses in bottled, boiled and filtered forms. It is suggested that you bring your own reusable water bottle and water purification tablets.',
        },
        {
          question: 'Is there internet access?',
          answer:
            'Many teahouses provide internet access for a fee. However, in more outlying areas this can be slow or inconsistent.',
        },
        {
          question: 'Is there an option to charge my phone and camera?',
          answer:
            'Yes. Charging is available at a number of teahouses for an additional charge. It is advisable to bring a power bank with you.',
        },
      ],
    },
    {
      name: 'Health, Safety and Altitude',
      items: [
        {
          question: 'How do I prepare for high altitude trekking?',
          answer:
            'Enhance your general fitness through activities such as walking, hiking, cycling and climbing stairs. Furthermore, walk at a steady speed.',
        },
        {
          question: 'Can altitude sickness affect me?',
          answer:
            'Yes. This is potentially an issue and is most likely to occur around Thorong Phedi and Thorong La Pass. Good acclimatisation is crucial.',
        },
        {
          question: 'What are the typical symptoms of altitude sickness?',
          answer:
            'These can include headaches, nausea, light-headedness, tiredness, poor appetite and trouble sleeping.',
        },
        {
          question: 'What actions should I take if I suffer from altitude sickness?',
          answer:
            'Notify your guide without delay. Do not continue ascending and either obtain medical advice or descend if your symptoms are severe.',
        },
        {
          question: 'Do I require travel insurance?',
          answer:
            'Yes. Insurance should cover high altitude trekking, as well as medical and helicopter rescue treatment up to the relevant altitude.',
        },
        {
          question: 'Can I be rescued by helicopter?',
          answer:
            'Depending on the weather, area and availability, helicopter rescue may be organised. This requires holding appropriate insurance cover.',
        },
      ],
    },
    {
      name: 'Guides, Porters and Trekking Support',
      items: [
        {
          question: 'Do I require a trekking guide?',
          answer:
            'Whilst this depends on current governmental requirements and your nationality, an experienced guide is highly beneficial, providing expert navigational and safety support.',
        },
        {
          question: 'Is it possible to employ a porter?',
          answer:
            'Yes. This can be organised so that you are able to trek comfortably with just a daypack.',
        },
        {
          question: 'What should I put in my daypack?',
          answer:
            'Items to include are water, snacks, thermal clothing, waterproofs, personal medication and valuables.',
        },
        {
          question: 'Will my guide support me?',
          answer:
            'Yes. Your guide advises you on the route, continually assesses conditions, and supports you throughout the trek including crossing Thorong La Pass.',
        },
      ],
    },
    {
      name: 'Permits, Booking and Travel',
      items: [
        {
          question: 'What permits are needed?',
          answer:
            'An Annapurna Conservation Area Permit (ACAP) is required in order to enter the Annapurna Conservation Area.',
        },
        {
          question: 'Can The Next Horizon help me organise permits?',
          answer: 'Yes. We handle permit arrangements as part of your trek preparation.',
        },
        {
          question: 'How do I book onto the trek?',
          answer:
            'Please contact us to book the Annapurna Circuit programme. Share your ideal travel dates and preferred package.',
        },
        {
          question: 'Can I book both private and group treks?',
          answer:
            'Yes. Both private and small-group treks can be organised to suit your requirements and timescale.',
        },
        {
          question: 'Can the 14 day programme be adapted?',
          answer:
            'Yes. The programme can be altered to suit your time availability, fitness and travel preferences.',
        },
        {
          question: 'Is it possible to fly between Kathmandu and Pokhara?',
          answer:
            'Yes. You can fly (approximately 25-30 minutes) or drive (around 6-8 hours) between Kathmandu and Pokhara.',
        },
      ],
    },
    {
      name: 'Season and Weather',
      items: [
        {
          question: 'When is the best time to trek?',
          answer:
            'Spring (March - May) and autumn (September - November) are favourable times to trek with clear mountain views and pleasant weather.',
        },
        {
          question: 'Can I trek in winter?',
          answer:
            'Yes. However, it can be snowy and extremely cold, so appropriate winter gear and careful planning are required.',
        },
        {
          question: 'Can I trek in the monsoon?',
          answer:
            'Yes, though frequent rain can obscure mountain views, make trails slippery, and increase landslide risk in lower sections.',
        },
        {
          question: 'What temperature is experienced around Thorong La Pass?',
          answer:
            'It can drop significantly below freezing, particularly early in the morning and in winter. Warm layered clothing is essential.',
        },
      ],
    },
    {
      name: 'Preparation and Equipment',
      items: [
        {
          question: 'What should I include in my pack?',
          answer:
            'Essentials include multi-layered clothing, waterproof jacket, sturdy trekking boots, gloves, sunglasses, trekking poles, reusable water bottle, and a comfortable daypack.',
        },
        {
          question: 'Are trekking poles essential?',
          answer:
            'They are highly recommended as they aid stability and help ease strain on your knees during steep ascents and descents.',
        },
        {
          question: 'Do I need to bring a sleeping bag?',
          answer:
            'A warm sleeping bag is advised for extra comfort during cold nights, especially at higher altitudes.',
        },
        {
          question: 'How far in advance should I prepare for my trek?',
          answer:
            'At least 4-6 weeks prior to your trek date, build stamina with regular walking, hiking, and stair climbing.',
        },
      ],
    },
    {
      name: 'Local Culture',
      items: [
        {
          question: 'What local communities live in the Annapurna area?',
          answer:
            'Lower valleys are home to Gurung, Magar, and Thakali communities, while upper regions such as Manang and Mustang feature rich Tibetan Buddhist and Bon heritage.',
        },
      ],
    },
  ]
}

function buildGenericCategories(tripTitle: string): FaqCategory[] {
  return [
    {
      name: 'Basic Information',
      items: [
        {
          question: `Why should I book ${tripTitle} with The Next Horizon?`,
          answer:
            'Our qualified local Nepali guides, clear pricing, and dedicated planning ensure your journey is safe, comfortable, and memorable from start to finish.',
        },
        {
          question: `Can I customize the ${tripTitle} itinerary?`,
          answer:
            'Yes. Every itinerary can be adapted to match your dates, pace, hotel preferences, or extra sightseeing days.',
        },
        {
          question: 'What makes this route special?',
          answer:
            'It combines iconic Himalayan scenery, warm local hospitality, and well-paced days designed by experienced Nepal trip planners.',
        },
      ],
    },
    {
      name: 'Trek and General Information',
      items: [
        {
          question: `How demanding is ${tripTitle}?`,
          answer:
            'Daily walking hours and elevation vary by route. With steady pacing, reasonable fitness, and guidance from our team, the trip is rewarding and well-managed.',
        },
        {
          question: 'Do I need previous trekking experience?',
          answer:
            'Previous experience helps on longer or higher treks, though healthy first-time travellers can complete most routes with proper preparation.',
        },
        {
          question: 'How will my guide handle changing weather?',
          answer:
            'Your guide continuously monitors mountain weather and trail conditions and adjusts timing or plans whenever needed to keep safety first.',
        },
      ],
    },
    {
      name: 'Accommodation, Meals and Facilities',
      items: [
        {
          question: 'Where will I stay and what food is available?',
          answer:
            'City stays use comfortable hotels with breakfast included. On treks, you stay in local teahouses serving dal bhat, noodles, soups, potatoes, vegetables, eggs, and vegetarian options.',
        },
        {
          question: 'Where can I get drinking water?',
          answer:
            'Bottled, boiled, or filtered water is available at hotels and teahouses. Bring a reusable bottle and water purification tablets or a filter.',
        },
        {
          question: 'Are internet and phone charging available?',
          answer:
            'Many hotels and teahouses offer Wi-Fi and device charging (sometimes for a small extra fee on the trail). Bringing a power bank is always wise.',
        },
      ],
    },
    {
      name: 'Health, Safety and Altitude',
      items: [
        {
          question: 'Can altitude sickness affect me?',
          answer:
            'On routes above 3,000 m, altitude sickness can occur. Proper pacing, hydration, and scheduled acclimatization help prevent symptoms — always tell your guide immediately if you feel unwell.',
        },
        {
          question: 'Do I need travel insurance?',
          answer:
            'Yes. Comprehensive travel insurance covering medical emergencies, cancellations, and helicopter evacuation up to your trip’s maximum altitude is strongly recommended.',
        },
        {
          question: 'Can helicopter rescue be arranged if needed?',
          answer:
            'Yes, subject to weather, location, and availability. Active insurance covering emergency evacuation is required.',
        },
      ],
    },
    {
      name: 'Guides, Porters and Trekking Support',
      items: [
        {
          question: 'Do I get a guide and porter?',
          answer:
            'Yes. Our licensed Nepali guide oversees navigation, culture, and safety throughout the trip, and porters carry main luggage so you only carry a light daypack.',
        },
        {
          question: 'What should I pack in my daypack?',
          answer:
            'Carry water, snacks, warm and waterproof layers, personal medications, sunglasses, sunscreen, and valuables.',
        },
      ],
    },
    {
      name: 'Permits, Booking and Travel',
      items: [
        {
          question: 'Can The Next Horizon arrange permits?',
          answer:
            'Yes. All required National Park, Conservation Area, TIMS, or Restricted Area permits are arranged in advance by our Kathmandu team.',
        },
        {
          question: 'Can I book a private or small-group departure?',
          answer:
            'Yes. Discounts are determined strictly by the size of your own group — we never add outside members to a private booking.',
        },
        {
          question: 'How do I confirm my booking?',
          answer:
            'Send us an inquiry with your preferred dates and group size. Our planners will reply with availability, a clear USD quote, and an adjustable itinerary.',
        },
      ],
    },
    {
      name: 'Season and Weather',
      items: [
        {
          question: 'When is the best time to go?',
          answer:
            'Spring (March - May) and autumn (September - November) offer the clearest skies and best overall conditions. Winter and monsoon trips are possible on selected routes.',
        },
        {
          question: 'What temperatures should I expect?',
          answer:
            'Days are mild in lower valleys while mornings and evenings at higher elevations drop sharply — sometimes below freezing on high passes.',
        },
      ],
    },
    {
      name: 'Preparation and Equipment',
      items: [
        {
          question: 'What essentials should I pack?',
          answer:
            'Layered clothing, waterproof shell, sturdy broken-in boots, gloves, warm hat, sunglasses, reusable water bottle, and a comfortable daypack.',
        },
        {
          question: 'How far in advance should I prepare?',
          answer:
            'Aim to build stamina over 4-6 weeks prior to departure with regular walking, hill hikes, or stair climbing.',
        },
      ],
    },
    {
      name: 'Local Culture',
      items: [
        {
          question: 'What cultural etiquette should I follow?',
          answer:
            'Greet locals warmly with "Namaste," ask permission before taking portraits, dress modestly around temples and monasteries, and walk clockwise around Buddhist stupas and mani walls.',
        },
      ],
    },
  ]
}

export function PackageFaqs({
  faqs,
  tripTitle,
  slug,
}: {
  faqs?: FaqItem[] | null
  tripTitle: string
  slug?: string
}) {
  const isAnnapurnaCircuit =
    (slug && /annapurna-circuit/i.test(slug)) || /annapurna circuit/i.test(tripTitle)

  const categories: FaqCategory[] = isAnnapurnaCircuit
    ? buildAnnapurnaCircuitCategories()
    : faqs?.length
      ? [{ name: 'Trip Specific Questions', items: faqs }, ...buildGenericCategories(tripTitle)]
      : buildGenericCategories(tripTitle)

  const [openKeys, setOpenKeys] = useState<Set<string>>(() => new Set(['0-0']))

  const allKeys = categories.flatMap((c, ci) => c.items.map((_, ii) => `${ci}-${ii}`))
  const allOpen = allKeys.length > 0 && allKeys.every((k) => openKeys.has(k))

  const toggleOne = (key: string) => {
    setOpenKeys((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const toggleAll = () => {
    if (allOpen) setOpenKeys(new Set())
    else setOpenKeys(new Set(allKeys))
  }

  return (
    <section id="faqs" aria-labelledby="h-faqs" className="kbyg-section">
      <div className="kbyg-head">
        <div>
          <span className="section-kicker">Questions</span>
          <h2 id="h-faqs">Frequently Asked Questions (FAQs)</h2>
        </div>
        <button type="button" className="kbyg-toggle-all" onClick={toggleAll}>
          {allOpen ? 'Collapse All' : 'Expand All'}
        </button>
      </div>

      <div className="faq-cats-wrap">
        {categories.map((cat, ci) => (
          <div key={cat.name} className="faq-cat-block">
            <div className="faq-cat-header">
              <h3 className="faq-cat-heading">{cat.name}</h3>
              <span className="faq-cat-count">
                {cat.items.length} {cat.items.length === 1 ? 'Q' : 'Qs'}
              </span>
            </div>
            <div className="kbyg-accordion">
              {cat.items.map((item, ii) => {
                const key = `${ci}-${ii}`
                const isOpen = openKeys.has(key)
                return (
                  <div
                    key={item.id ?? `${key}-${item.question}`}
                    className={`kbyg-item${isOpen ? ' is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="kbyg-trigger"
                      aria-expanded={isOpen}
                      onClick={() => toggleOne(key)}
                    >
                      <span className="kbyg-trigger-title">{item.question}</span>
                      <span className="kbyg-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen ? (
                      <div className="kbyg-panel">
                        <p style={{ marginBottom: 0 }}>{item.answer}</p>
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
