'use client'

import { useState } from 'react'

type PackingGroup = {
  heading: string
  items: string[]
}

type InfoSection = {
  title: string
  body: string
  tip: string
  packing?: PackingGroup[]
}

const PACKING_GROUPS: PackingGroup[] = [
  {
    heading: 'Clothing',
    items: [
      'Moisture-wicking base layers',
      'Thermal tops and bottoms',
      'Fleece jacket or warm mid-layer',
      'Waterproof and windproof jacket',
      'Trekking trousers',
      'Comfortable trekking shirts',
      'Warm down jacket',
      'Warm hat, gloves and neck covering',
      'Comfortable underwear and trekking socks',
      'Lightweight clothing for lower elevations',
    ],
  },
  {
    heading: 'Footwear',
    items: [
      'Comfortable, well-broken-in trekking boots',
      'Lightweight sandals or camp shoes',
      'Extra pairs of trekking socks',
    ],
  },
  {
    heading: 'Personal Items',
    items: [
      'Sunscreen and lip balm with sun protection',
      'Sunglasses',
      'Personal toiletries',
      'Quick-drying towel',
      'Hand sanitiser',
      'Personal medication and basic first-aid supplies',
      'Wet wipes and tissues',
    ],
  },
  {
    heading: 'Trekking Equipment',
    items: [
      'Comfortable daypack',
      'Duffel bag, if required by the trekking arrangement',
      'Reusable water bottle',
      'Water purification tablets or filter',
      'Headlamp with spare batteries',
      'Trekking poles',
      'Power bank and charging cables',
      'Camera or mobile phone',
      'Passport and permit documents',
      'Travel insurance information',
    ],
  },
]

function buildSections({
  tripTitle,
  slug,
  maxAltitude,
  kind,
}: {
  tripTitle: string
  slug: string
  maxAltitude?: number | null
  kind: 'treks' | 'tours' | 'helicopter-tours'
}): InfoSection[] {
  const isAnnapurnaCircuit = /annapurna-circuit/i.test(slug) || /annapurna circuit/i.test(tripTitle)
  const altText = maxAltitude ? `${maxAltitude.toLocaleString('en-US')} m` : 'high altitude'

  if (isAnnapurnaCircuit) {
    return [
      {
        title: 'Best Time to Go',
        body: 'Spring (March – May) and autumn (September – November) are the best times to trek the Annapurna Circuit. In spring the weather is normally good and there are beautiful views of the lower levels of the trek as the flowers are in full bloom. Autumn offers great views of the mountains, pleasant trekking temperatures and generally good weather. Although it is possible to trek in winter, this may be impacted by heavy snowfall and there can also be difficult conditions at Thorong La. Obviously the monsoon season should also be avoided as there is frequent rain and visibility can be poor. There is also a risk of landslides on a few parts of the trek.',
        tip: 'Spring and autumn are the peak seasons so book your trek and accommodation well in advance.',
      },
      {
        title: 'Trekking Difficulty',
        body: 'The Annapurna Circuit is a medium to challenging trek. It involves lengthy walking days and a diverse landscape. The most challenging part of the trek is undoubtedly the ascent and descent of Thorong La Pass (5,416 m) which is at a high altitude and often has unpredictable weather. Some days of trekking involve a large amount of ascending and descending and so a reasonable level of fitness is needed. Although not essential, previous trekking experience would be beneficial. However, as long as you are adequately prepared and heed your guide’s advice, then this is not strictly necessary.',
        tip: 'Build up your walking endurance prior to the trek and maintain a comfortable pace for the duration of the walk.',
      },
      {
        title: 'Accommodation and Food',
        body: 'Accommodation consists of teahouses and lodges. Whilst the rooms are usually simple, they are generally comfortable. These will usually have twin beds and shared bathrooms. Food is also served in the teahouses and will largely comprise of dal bhat (lentils and rice), noodles, soup, rice, potatoes and pasta along with eggs and similar items. As you ascend to more elevated regions, the food choice is likely to be more restricted as supplies have to be transported to these more isolated villages.',
        tip: 'Take some of your own snacks with you and have some spare cash for food, drinks and any other services you may need.',
      },
      {
        title: 'Permits and Entry Requirements',
        body: 'To trek in the Annapurna Conservation Area, trekkers must obtain the Annapurna Conservation Area Permit (ACAP). This permit is mandatory for the Annapurna Circuit Trek and can be arranged through a registered trekking company or obtained through the official National Trust for Nature Conservation (NTNC) permit system. Your trekking company can assist with the application and necessary documentation. Permit fees and trekking regulations may change, so it is important to confirm the latest requirements before departure. You should carry your permit and identification throughout the trek, as they may be checked at different checkpoints along the route.',
        tip: 'Get the necessary documentation to your trekking company well in advance to avoid any delays.',
      },
      {
        title: 'Culture and History',
        body: 'Along the Annapurna Circuit there are a variety of communities which each have very different cultures and lifestyles. Typically, the lower regions are inhabited by people from Gurung and other Himalayan communities. Manang and Mustang are largely Tibetan in culture. Throughout the trek you will come across traditional stone buildings, Buddhist monasteries, prayer flags, mani walls and chortens. Muktinath is a key place of pilgrimage for both Hindus and Buddhists.',
        tip: 'Observe local customs, ask for permission before taking photographs of people and walk clockwise around any Buddhist places of worship.',
      },
      {
        title: 'Travel Insurance',
        body: 'As the Annapurna Circuit Trek reaches an altitude of 5,416 m, it is generally advised that trekkers obtain suitable travel insurance. Coverage for trekking at the highest point on the trek and for emergency medical assistance (including helicopter evacuation where appropriate) should be included. Often standard travel insurance will not include high altitude trekking or emergency evacuation so it is vital that you check your insurance thoroughly before purchasing. In addition to a digital version, you should also carry a paper copy of your insurance information with you on the trek.',
        tip: 'Make sure your policy actually covers trekking above 5,000 m and emergency evacuation.',
      },
      {
        title: 'Altitude Sickness and Acclimatization',
        body: 'People can suffer from altitude sickness and this can occur as they ascend to higher altitudes (particularly over 3,000 m). Typical symptoms include headaches, light-headedness, sickness and tiredness as well as sleeping difficulties. There is also a rest day in Manang on the trek to Thorong La Pass to allow your body to acclimatize. Despite this, there is still a risk of altitude sickness and so it should never be ignored. If you are feeling unwell then inform your guide immediately. He or she will then be able to advise whether you should rest or descend.',
        tip: 'Move slowly, keep well hydrated, don’t rush up to high altitude and stop ascending if you’re suffering from any concerning altitude symptoms.',
      },
      {
        title: 'Physical Fitness and Preparation',
        body: 'Good fitness levels will contribute to an enjoyable trek on the Annapurna Circuit. You will need to be able to walk for several hours on a fairly rugged track and will also undertake a good deal of both uphill and downhill walking. Good cardiovascular exercise, hill walking and so on will all aid your preparation. Furthermore, it is a good idea to practise walking with the backpack that you will be using on the trek. This will help you to adapt and will in turn make lengthy walking days more easily achievable.',
        tip: 'Start your preparation several weeks prior to the trek and build up your walking time gradually.',
      },
      {
        title: 'Transportation',
        body: 'The journey to Dharapani is by car. From here, trekking takes place in the Annapurna region. Thorong La Pass is crossed and then Jomsom is reached. From here, a domestic flight is taken to Pokhara and then a car journey is made back to Kathmandu. Obviously, travel times will depend on road, traffic and weather conditions. Likewise, flights from Jomsom are highly dependent on the weather.',
        tip: 'Keep some flexibility in your travel schedule in the event of road delays or flight cancellations.',
      },
      {
        title: 'Communication and Internet',
        body: 'While mobile phone reception is generally good in many of the villages along the Annapurna Circuit, in some more isolated locations it can be poor or even non-existent. Some teahouses will provide internet (Wi-Fi) although again this is likely to be at a slow speed and for an additional fee. It is wise to inform family and friends that you may not always have access to communication. Prior to leaving Kathmandu, it is a good idea to download all essential maps and travel related information.',
        tip: 'Keep your important documents and your offline maps saved on your phone.',
      },
      {
        title: 'Drinking Water and Hygiene',
        body: 'Proper hydration is important on the trek. Although there is access to water in teahouses and local shops, appropriate water treatment will usually be necessary. Alternatively, you could bring your own reusable water container and either water purification tablets or a filter. Alongside this, good sanitation practice is also important in order to help avoid common illnesses. This includes washing your hands before meals and using hand sanitiser.',
        tip: 'Don’t drink untreated water and take a reusable bottle with you which has a suitable water purification method.',
      },
      {
        title: 'Packing List',
        body: 'Packing the right gear will help make the Annapurna Circuit Trek safer and more comfortable. Your clothing should be suitable for the warmer lower sections as well as the colder high-altitude areas. Avoid carrying unnecessary items, as a heavy backpack can make long walking days more challenging.',
        packing: PACKING_GROUPS,
        tip: 'Pack for the season and for the weather you expect to encounter. Test your trekking boots prior to departure to avoid blisters and general discomfort on the trail.',
      },
      {
        title: 'Safety and Emergency Information',
        body: 'Ensuring your safety is of the utmost importance. Always adhere to your guide’s advice, remain with your trek group and avoid undertaking risky behaviour, particularly on the often steep and exposed track. Weather conditions can change rapidly, especially in the high altitude areas such as Thorong La Pass. Your guide will be monitoring the trek group and will be in an ideal position to assess whether or not it is safe to continue based upon the prevailing weather and track conditions. In an emergency situation, contact your guide by telephone as soon as possible.',
        tip: 'Keep your emergency contacts, your travel insurance details and any essential medication to hand.',
      },
      {
        title: 'Money and Personal Expenses',
        body: 'Throughout the Annapurna region, the currency is Nepalese Rupees. Although there are a few villages containing small shops and facilities, ATM access is greatly restricted, particularly in more isolated regions. Consequently, it is advisable to withdraw a suitable amount of cash from an ATM in either Kathmandu or Pokhara to fund your personal expenses. You will also need to budget for additional costs such as refreshments, hot drinks, internet, recharging, hot water and gratuities.',
        tip: 'Take plenty of Nepalese rupees with you in small notes before you start the trek.',
      },
      {
        title: 'Trekking Guide and Porter',
        body: 'Your trekking guide will be able to provide information regarding the track, culture and other aspects of your trek. They will also be able to manage and resolve any issues that may arise. A porter can carry your main belongings so that you can travel with a lighter rucksack. Both a guide and porter are integral to ensuring that your trek is both more comfortable and well organised. If you intend on employing a porter then it is important that you discuss with your trek company how much luggage you will be taking and the permitted weight.',
        tip: 'Take your own daypack with your daily bits and keep your main luggage within the agreed weight limit.',
      },
      {
        title: 'Photography and Drone Regulations',
        body: 'There are numerous opportunities for photography along the Annapurna Circuit, for example of the mountains, villages, monasteries and local people. Always seek permission before taking photographs of individuals, religious events and/or private property. The operation of drones is also governed by both national and local rules in Nepal. Further permissions may additionally be necessary. Drones must not be flown near airports, or in or around prohibited or delicate areas without the correct permissions.',
        tip: 'Check the current drone regulations and get the necessary permissions before bringing a drone or operating one.',
      },
    ]
  }

  return [
    {
      title: 'Best Time to Go',
      body: `Spring (March – May) and autumn (September – November) are the best seasons for ${tripTitle}. Spring brings clear skies and blooming hillsides, while autumn offers crisp mountain visibility and comfortable daytime temperatures. Winter is possible with warmer layers and extra care around high passes, while monsoon brings frequent rain and reduced visibility.`,
      tip: 'Spring and autumn are peak seasons, so book your trip and flights well in advance.',
    },
    {
      title: kind === 'treks' ? 'Trekking Difficulty' : 'Activity Level',
      body:
        kind === 'treks'
          ? `${tripTitle} reaches ${altText} and involves consecutive days of uphill and downhill walking on mountain trails. A reasonable level of fitness and steady pacing make the journey enjoyable. Previous trekking experience is helpful but not essential when properly prepared and guided.`
          : `${tripTitle} is designed for comfortable travel with light walking between sights and viewpoints. Comfortable shoes and light layers make every day relaxed and enjoyable.`,
      tip: 'Build walking endurance ahead of departure and maintain a comfortable, steady pace.',
    },
    {
      title: 'Accommodation and Food',
      body:
        kind === 'treks'
          ? 'Accommodation on the trail consists of comfortable mountain teahouses and lodges, typically with twin beds and shared bathrooms at higher elevations. Meals include dal bhat (lentils and rice), soups, noodles, potatoes, pasta, and eggs. Menu variety becomes simpler at higher, more remote villages.'
          : 'Stay in well-located hotels in Kathmandu and destination towns with breakfast included, plus quality local restaurants and optional cultural dining experiences.',
      tip: 'Bring a few favourite snacks and spare Nepalese Rupees for extra drinks, hot water, or charging.',
    },
    {
      title: 'Permits and Entry Requirements',
      body: `Most visitors obtain a Nepal tourist visa on arrival at Tribhuvan International Airport in Kathmandu (passport valid 6+ months). All required National Park, Conservation Area, TIMS, or Restricted Area permits for ${tripTitle} are arranged through The Next Horizon before departure. Carry your permit and ID at checkpoints along the route.`,
      tip: 'Share your passport details and documents well in advance to avoid any permit delays.',
    },
    {
      title: 'Culture and History',
      body: 'Nepal’s trails and towns are home to diverse Himalayan communities, ancient monasteries, stone villages, prayer flags, mani walls, and sacred shrines shared by Buddhists and Hindus alike. Respecting local traditions deepens every encounter along the way.',
      tip: 'Observe local customs, ask permission before photographing people, and walk clockwise around Buddhist stupas and mani walls.',
    },
    {
      title: 'Travel Insurance',
      body:
        kind === 'treks'
          ? `Because ${tripTitle} reaches ${altText}, comprehensive travel insurance covering trekking at your route’s maximum elevation, medical care, and emergency helicopter evacuation is essential. Standard policies often exclude high-altitude trekking, so verify your coverage carefully and carry both digital and paper copies.`
          : 'Comprehensive travel insurance covering trip cancellations, baggage delays, and medical emergencies is strongly recommended for all visitors to Nepal.',
      tip: 'Verify your policy explicitly covers your trip’s maximum altitude and emergency evacuation.',
    },
    {
      title: 'Altitude Sickness and Acclimatization',
      body: 'Altitude sickness can occur above 3,000 m with symptoms such as headache, dizziness, nausea, fatigue, or poor sleep. Proper pacing, hydration, and scheduled acclimatization days help your body adjust safely. Never ignore symptoms — inform your guide immediately if you feel unwell.',
      tip: 'Move slowly, stay well hydrated, and stop ascending if you experience concerning altitude symptoms.',
    },
    {
      title: 'Physical Fitness and Preparation',
      body: 'Regular cardiovascular exercise, brisk hill walking, and practising with your daypack in the weeks before departure make long days on the trail or sightseeing feel far more comfortable.',
      tip: 'Start preparing several weeks before your trip and gradually build up your walking time.',
    },
    {
      title: 'Transportation',
      body: 'Transfers between Kathmandu, trailheads, and regional hubs use private vehicles and domestic flights depending on the route. Travel times depend on road, traffic, and mountain weather conditions.',
      tip: 'Keep a little buffer time in your travel schedule for possible road delays or weather-related flight changes.',
    },
    {
      title: 'Communication and Internet',
      body: 'Mobile reception is available in many towns and villages, though remote high valleys can be patchy or offline. Teahouses often offer paid Wi-Fi at modest speeds. Download offline maps and important documents before leaving Kathmandu.',
      tip: 'Keep essential travel documents and offline maps saved on your phone.',
    },
    {
      title: 'Drinking Water and Hygiene',
      body: 'Staying properly hydrated is crucial at elevation. Bring a reusable bottle along with purification tablets or a filter rather than relying on untreated water. Wash your hands before meals and carry hand sanitiser.',
      tip: 'Avoid untreated tap or stream water and always use a reliable purification method.',
    },
    {
      title: 'Packing List',
      body: `Packing smart layers keeps you comfortable across warm lower valleys and cold high-altitude mornings on ${tripTitle}. Avoid overpacking so your bag stays light and easy to manage.`,
      packing: PACKING_GROUPS,
      tip: 'Pack for the season and break in your trekking boots before departure to avoid blisters.',
    },
    {
      title: 'Safety and Emergency Information',
      body: 'Your safety always comes first. Follow your guide’s advice, stay with the group, and take extra care on steep or exposed sections. Mountain weather can shift quickly; your guide monitors conditions continuously and will decide when to pause or turn back.',
      tip: 'Keep emergency contacts, travel insurance details, and essential medications within easy reach.',
    },
    {
      title: 'Money and Personal Expenses',
      body: 'Nepalese Rupees (NPR) are used throughout the country. ATMs are common in Kathmandu and Pokhara but limited or unavailable in remote mountain villages. Withdraw enough cash beforehand for drinks, Wi-Fi, device charging, hot showers, and tips.',
      tip: 'Carry plenty of Nepalese Rupees in smaller denominations before leaving the city.',
    },
    {
      title: 'Trekking Guide and Porter',
      body: 'Your licensed Nepali guide leads the route, shares cultural and mountain knowledge, and handles day-to-day logistics and safety. Porters carry main luggage so you walk with just a light daypack. Confirm luggage weight limits with our team beforehand.',
      tip: 'Carry daily essentials in your own daypack and keep main luggage within the agreed weight limit.',
    },
    {
      title: 'Photography and Drone Regulations',
      body: 'Nepal offers unforgettable photography of peaks, monasteries, villages, and landscapes. Always ask permission before photographing individuals, ceremonies, or private homes. Drones require official permits and are restricted near airports and protected areas.',
      tip: 'Check current drone regulations and secure the required permissions before flying a drone.',
    },
  ]
}

export function KnowBeforeYouGo({
  tripTitle,
  slug,
  maxAltitude,
  kind,
}: {
  tripTitle: string
  slug: string
  maxAltitude?: number | null
  kind: 'treks' | 'tours' | 'helicopter-tours'
}) {
  const sections = buildSections({ tripTitle, slug, maxAltitude, kind })
  const [openIdx, setOpenIdx] = useState<Set<number>>(() => new Set([0]))

  const allOpen = openIdx.size === sections.length

  const toggleOne = (idx: number) => {
    setOpenIdx((prev) => {
      const next = new Set(prev)
      if (next.has(idx)) next.delete(idx)
      else next.add(idx)
      return next
    })
  }

  const toggleAll = () => {
    if (allOpen) setOpenIdx(new Set())
    else setOpenIdx(new Set(sections.map((_, i) => i)))
  }

  return (
    <section id="know-before-you-go" aria-labelledby="h-know-before" className="kbyg-section">
      <div className="kbyg-head">
        <div>
          <span className="section-kicker">Useful Information</span>
          <h2 id="h-know-before">Know Before You Go</h2>
        </div>
        <button type="button" className="kbyg-toggle-all" onClick={toggleAll}>
          {allOpen ? 'Collapse All' : 'Expand All'}
        </button>
      </div>

      <div className="kbyg-accordion">
        {sections.map((sec, idx) => {
          const isOpen = openIdx.has(idx)
          return (
            <div key={sec.title} className={`kbyg-item${isOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className="kbyg-trigger"
                aria-expanded={isOpen}
                onClick={() => toggleOne(idx)}
              >
                <span className="kbyg-trigger-title">
                  <span className="kbyg-num">{String(idx + 1).padStart(2, '0')}</span>
                  {sec.title}
                </span>
                <span className="kbyg-icon" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {isOpen ? (
                <div className="kbyg-panel">
                  <p>{sec.body}</p>
                  {sec.packing ? (
                    <div className="kbyg-packing-grid">
                      {sec.packing.map((group) => (
                        <div key={group.heading} className="kbyg-packing-card">
                          <h4>{group.heading}</h4>
                          <ul>
                            {group.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  <div className="kbyg-tip">
                    <strong>Tip:</strong> {sec.tip}
                  </div>
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
    </section>
  )
}
