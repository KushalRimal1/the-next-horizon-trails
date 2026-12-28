/*
 * Freely licensed photos from Wikimedia Commons, chosen and checked for The Next Horizon.
 * Every photo needs a credit: photographer, licence and a link to the source.
 * The site shows this in image captions and on the /photo-credits page.
 *
 * The seed script downloads these into the CMS media library, so the live site
 * serves its own optimised copies and never depends on Wikimedia being reachable.
 */
export type Photo = {
  key: string
  url: string
  source: string
  title: string
  artist: string
  license: string
  licenseUrl: string
  alt: string
}

export const PHOTOS: Photo[] = [
  {
    "key": "home_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Mount_Everest_Peak_Rising_High_Above_Dusk_Clouds.jpg/3840px-Mount_Everest_Peak_Rising_High_Above_Dusk_Clouds.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mount_Everest_Peak_Rising_High_Above_Dusk_Clouds.jpg",
    "title": "Mount_Everest_Peak_Rising_High_Above_Dusk_Clouds.jpg",
    "artist": "Megaurab09",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Mount Everest rising above a sea of evening clouds"
  },
  {
    "key": "trust",
    "url": "https://upload.wikimedia.org/wikipedia/commons/7/78/Working_yaks_in_Everest_region.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Working_yaks_in_Everest_region.jpg",
    "title": "Working_yaks_in_Everest_region.jpg",
    "artist": "TT4FT",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Yaks resting on a high trail below Ama Dablam in the Everest region"
  },
  {
    "key": "band",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Mountain_pass_2%2C_Nepal.jpg/3840px-Mountain_pass_2%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mountain_pass_2%2C_Nepal.jpg",
    "title": "Mountain_pass_2,_Nepal.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Prayer flags on a high mountain pass in Nepal"
  },
  {
    "key": "about",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Tengboche_Buddhist_Monastery%2C_Nepal.jpg/3840px-Tengboche_Buddhist_Monastery%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Tengboche_Buddhist_Monastery%2C_Nepal.jpg",
    "title": "Tengboche_Buddhist_Monastery,_Nepal.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Tengboche Monastery with Himalayan peaks behind"
  },
  {
    "key": "guides",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Machermo%2C_Hikers%2C_Nepal.jpg/3840px-Machermo%2C_Hikers%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Machermo%2C_Hikers%2C_Nepal.jpg",
    "title": "Machermo,_Hikers,_Nepal.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Trekkers resting outside a teahouse in Machhermo, Everest region"
  },
  {
    "key": "d_everest",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Himalayas%2C_Ama_Dablam%2C_Nepal.jpg/3840px-Himalayas%2C_Ama_Dablam%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Himalayas%2C_Ama_Dablam%2C_Nepal.jpg",
    "title": "Himalayas,_Ama_Dablam,_Nepal.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Ama Dablam above the Khumbu valley"
  },
  {
    "key": "d_annapurna",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Annapurna_Range_Ghandruk.jpg/3840px-Annapurna_Range_Ghandruk.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Annapurna_Range_Ghandruk.jpg",
    "title": "Annapurna_Range_Ghandruk.jpg",
    "artist": "BerryAKC",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The Annapurna range seen from Ghandruk"
  },
  {
    "key": "d_manaslu",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Mt_Manaslu.jpg/3840px-Mt_Manaslu.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mt_Manaslu.jpg",
    "title": "Mt_Manaslu.jpg",
    "artist": "Pratapgrg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Mount Manaslu, the world’s eighth-highest mountain"
  },
  {
    "key": "d_langtang",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Paints_of_sunrise_on_Langtang_National_Park.jpg/3840px-Paints_of_sunrise_on_Langtang_National_Park.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Paints_of_sunrise_on_Langtang_National_Park.jpg",
    "title": "Paints_of_sunrise_on_Langtang_National_Park.jpg",
    "artist": "Q-lieb-in",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Sunrise over the hills of Langtang National Park"
  },
  {
    "key": "d_kathmandu",
    "url": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Boudhanath_stupa%2C_Kathmandu_01.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Boudhanath_stupa%2C_Kathmandu_01.jpg",
    "title": "Boudhanath_stupa,_Kathmandu_01.jpg",
    "artist": "Bernard Gagnon",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Boudhanath Stupa in Kathmandu with prayer flags"
  },
  {
    "key": "d_pokhara",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Tal_Barahi_Temple_on_Phewa_Lake_2496.jpg/3840px-Tal_Barahi_Temple_on_Phewa_Lake_2496.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Tal_Barahi_Temple_on_Phewa_Lake_2496.jpg",
    "title": "Tal_Barahi_Temple_on_Phewa_Lake_2496.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Tal Barahi Temple on Phewa Lake, Pokhara"
  },
  {
    "key": "d_chitwan",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/The_Greater_one_horned_Rhinoceros_1.jpg/3840px-The_Greater_one_horned_Rhinoceros_1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:The_Greater_one_horned_Rhinoceros_1.jpg",
    "title": "The_Greater_one_horned_Rhinoceros_1.jpg",
    "artist": "Prasan Shrestha",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "A greater one-horned rhinoceros in Chitwan"
  },
  {
    "key": "d_lumbini",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Lumbini_World_Heritage_Site-IMG_7327.jpg/3840px-Lumbini_World_Heritage_Site-IMG_7327.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lumbini_World_Heritage_Site-IMG_7327.jpg",
    "title": "Lumbini_World_Heritage_Site-IMG_7327.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The Maya Devi Temple in Lumbini"
  },
  {
    "key": "d_mustang",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Chhoser_Upper_Mustang_%28139%29.jpg/3840px-Chhoser_Upper_Mustang_%28139%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chhoser_Upper_Mustang_%28139%29.jpg",
    "title": "Chhoser_Upper_Mustang_(139).jpg",
    "artist": "Nabin K. Sapkota",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Eroded cliffs and fields at Chhoser, Upper Mustang"
  },
  {
    "key": "ebc_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Everest%2C_Himalayas.jpg/3840px-Everest%2C_Himalayas.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Everest%2C_Himalayas.jpg",
    "title": "Everest,_Himalayas.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Mount Everest and the Khumbu glacier"
  },
  {
    "key": "ebc_lukla",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Lukla_Airport%2C_Nepal.jpg/1920px-Lukla_Airport%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lukla_Airport%2C_Nepal.jpg",
    "title": "Lukla_Airport,_Nepal.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Tenzing-Hillary Airport in Lukla"
  },
  {
    "key": "ebc_phakding",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Phakding_over_the_dudh_kosi_river.jpg/1920px-Phakding_over_the_dudh_kosi_river.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Phakding_over_the_dudh_kosi_river.jpg",
    "title": "Phakding_over_the_dudh_kosi_river.jpg",
    "artist": "Sgroey",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Phakding village beside the Dudh Koshi river"
  },
  {
    "key": "ebc_namche",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Namche_Bazaar_facing_Kongde_Ri_towards_west.jpg/1920px-Namche_Bazaar_facing_Kongde_Ri_towards_west.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Namche_Bazaar_facing_Kongde_Ri_towards_west.jpg",
    "title": "Namche_Bazaar_facing_Kongde_Ri_towards_west.jpg",
    "artist": "Nirojsedhai",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Namche Bazaar in its horseshoe-shaped valley facing Kongde Ri"
  },
  {
    "key": "ebc_view",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Namche_Bazaar_from_Hotel_Everest_View_trail.jpg/1920px-Namche_Bazaar_from_Hotel_Everest_View_trail.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Namche_Bazaar_from_Hotel_Everest_View_trail.jpg",
    "title": "Namche_Bazaar_from_Hotel_Everest_View_trail.jpg",
    "artist": "Rohit Sharma",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Namche Bazaar seen from the trail to Hotel Everest View"
  },
  {
    "key": "ebc_tengboche",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Tengboche_Buddhist_Monastery%2C_Nepal.jpg/1920px-Tengboche_Buddhist_Monastery%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Tengboche_Buddhist_Monastery%2C_Nepal.jpg",
    "title": "Tengboche_Buddhist_Monastery,_Nepal.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Tengboche Monastery in the Everest region"
  },
  {
    "key": "ebc_dingboche",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Dingboche_village.jpg/1920px-Dingboche_village.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Dingboche_village.jpg",
    "title": "Dingboche_village.jpg",
    "artist": "Ummidnp",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Stone-walled fields of Dingboche village"
  },
  {
    "key": "ebc_amadablam",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Ama_Dablam%2C_Nepal.jpg/1920px-Ama_Dablam%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Ama_Dablam%2C_Nepal.jpg",
    "title": "Ama_Dablam,_Nepal.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Ama Dablam towering over the trail"
  },
  {
    "key": "ebc_lobuche",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Lobuche_East_from_the_southeast.jpg/1920px-Lobuche_East_from_the_southeast.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lobuche_East_from_the_southeast.jpg",
    "title": "Lobuche_East_from_the_southeast.jpg",
    "artist": "Theprotrekker",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Lobuche East from the southeast"
  },
  {
    "key": "ebc_gorakshep",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Gorakshep%2C_Everest_Zone%2C_Nepal.jpg/1920px-Gorakshep%2C_Everest_Zone%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Gorakshep%2C_Everest_Zone%2C_Nepal.jpg",
    "title": "Gorakshep,_Everest_Zone,_Nepal.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Gorak Shep and the Khumbu glacier"
  },
  {
    "key": "ebc_ebc",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Way_to_everest_base_camp.jpg/1920px-Way_to_everest_base_camp.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Way_to_everest_base_camp.jpg",
    "title": "Way_to_everest_base_camp.jpg",
    "artist": "Babin Dulal",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Trekkers on the trail to Everest Base Camp"
  },
  {
    "key": "ebc_kp",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Close_Up_View_of_Mount_Everest_from_Kala_Patthar_%285644_m%29_in_2023-IMG-3485.jpg/1920px-Close_Up_View_of_Mount_Everest_from_Kala_Patthar_%285644_m%29_in_2023-IMG-3485.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Close_Up_View_of_Mount_Everest_from_Kala_Patthar_%285644_m%29_in_2023-IMG-3485.jpg",
    "title": "Close_Up_View_of_Mount_Everest_from_Kala_Patthar_(5644_m)_in_2023-IMG-3485.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Close view of Mount Everest from Kala Patthar"
  },
  {
    "key": "ebc_pheriche",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Amazing_Sunset_of_Pheriche.jpg/1920px-Amazing_Sunset_of_Pheriche.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Amazing_Sunset_of_Pheriche.jpg",
    "title": "Amazing_Sunset_of_Pheriche.jpg",
    "artist": "Babin Dulal",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Sunset over the Pheriche valley"
  },
  {
    "key": "ebc_namche2",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Namche_Bazaar_from_above%2C_Nepal.jpg/1920px-Namche_Bazaar_from_above%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Namche_Bazaar_from_above%2C_Nepal.jpg",
    "title": "Namche_Bazaar_from_above,_Nepal.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Namche Bazaar from above"
  },
  {
    "key": "ebc_sunset",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Sunset_view_of_Everest.jpg/1920px-Sunset_view_of_Everest.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sunset_view_of_Everest.jpg",
    "title": "Sunset_view_of_Everest.jpg",
    "artist": "Nir B. Gurung",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Sunset light on Mount Everest"
  },
  {
    "key": "abc_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Mt._Moditse_as_seen_from_Annapurna_Base_Camp-5324.jpg/3840px-Mt._Moditse_as_seen_from_Annapurna_Base_Camp-5324.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mt._Moditse_as_seen_from_Annapurna_Base_Camp-5324.jpg",
    "title": "Mt._Moditse_as_seen_from_Annapurna_Base_Camp-5324.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Mount Moditse seen from Annapurna Base Camp"
  },
  {
    "key": "abc_pokhara",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Phewa_Lake_and_Annapurna_Range%2C_Pokhara.jpg/1920px-Phewa_Lake_and_Annapurna_Range%2C_Pokhara.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Phewa_Lake_and_Annapurna_Range%2C_Pokhara.jpg",
    "title": "Phewa_Lake_and_Annapurna_Range,_Pokhara.jpg",
    "artist": "Sugar.xli",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Phewa Lake with the Annapurna range behind, Pokhara"
  },
  {
    "key": "abc_ulleri",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Ulleri-18-Annapurna_Sued-2013-gje.jpg/1920px-Ulleri-18-Annapurna_Sued-2013-gje.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Ulleri-18-Annapurna_Sued-2013-gje.jpg",
    "title": "Ulleri-18-Annapurna_Sued-2013-gje.jpg",
    "artist": "Gerd Eichmann",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Annapurna South seen from Ulleri village"
  },
  {
    "key": "abc_ghorepani",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Ghorepani-12-Dorfstupa-2013-gje.jpg/1920px-Ghorepani-12-Dorfstupa-2013-gje.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Ghorepani-12-Dorfstupa-2013-gje.jpg",
    "title": "Ghorepani-12-Dorfstupa-2013-gje.jpg",
    "artist": "Gerd Eichmann",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The village stupa in Ghorepani"
  },
  {
    "key": "abc_poonhill",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Annapurna-I%2C_Annapurna_South_and_Himchuli_from_Ghorepani_Poonhill.jpg/1920px-Annapurna-I%2C_Annapurna_South_and_Himchuli_from_Ghorepani_Poonhill.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Annapurna-I%2C_Annapurna_South_and_Himchuli_from_Ghorepani_Poonhill.jpg",
    "title": "Annapurna-I,_Annapurna_South_and_Himchuli_from_Ghorepani_Poonhill.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Annapurna I, Annapurna South and Hiunchuli from Poon Hill"
  },
  {
    "key": "abc_tadapani",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Ghorepani-Tadapani-10-Rastplatz-2013-gje.jpg/1920px-Ghorepani-Tadapani-10-Rastplatz-2013-gje.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Ghorepani-Tadapani-10-Rastplatz-2013-gje.jpg",
    "title": "Ghorepani-Tadapani-10-Rastplatz-2013-gje.jpg",
    "artist": "Gerd Eichmann",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Trekkers among rhododendron trees between Ghorepani and Tadapani"
  },
  {
    "key": "abc_chhomrong",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Tea_House_during_Annapurna_Base_Camp_trek%2C_Chhomrong_Hill-2991.jpg/1920px-Tea_House_during_Annapurna_Base_Camp_trek%2C_Chhomrong_Hill-2991.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Tea_House_during_Annapurna_Base_Camp_trek%2C_Chhomrong_Hill-2991.jpg",
    "title": "Tea_House_during_Annapurna_Base_Camp_trek,_Chhomrong_Hill-2991.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "A teahouse on Chhomrong hill"
  },
  {
    "key": "abc_bamboo",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Machapuchare_Himal-3797.jpg/1920px-Machapuchare_Himal-3797.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Machapuchare_Himal-3797.jpg",
    "title": "Machapuchare_Himal-3797.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Machapuchare (Fishtail) at dusk"
  },
  {
    "key": "abc_deurali",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/On_the_way_to_Machhapuchhre_Base_Camp_1.jpg/1920px-On_the_way_to_Machhapuchhre_Base_Camp_1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:On_the_way_to_Machhapuchhre_Base_Camp_1.jpg",
    "title": "On_the_way_to_Machhapuchhre_Base_Camp_1.jpg",
    "artist": "Jodhani.micky",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "alt": "The trail to Machapuchare Base Camp"
  },
  {
    "key": "abc_abc",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Annapurna_Base_Camp_with_snow.jpg/1920px-Annapurna_Base_Camp_with_snow.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Annapurna_Base_Camp_with_snow.jpg",
    "title": "Annapurna_Base_Camp_with_snow.jpg",
    "artist": "Samdesherpa",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Annapurna Base Camp in snow"
  },
  {
    "key": "abc_sunset",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Sunset_on_Machhapuchhre_from_Annapurna_base_camp.jpg/1920px-Sunset_on_Machhapuchhre_from_Annapurna_base_camp.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sunset_on_Machhapuchhre_from_Annapurna_base_camp.jpg",
    "title": "Sunset_on_Machhapuchhre_from_Annapurna_base_camp.jpg",
    "artist": "Nirojsedhai",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Sunset on Machapuchare from Annapurna Base Camp"
  },
  {
    "key": "abc_jhinu",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Jhinu_Danda_Bridge_%28Kadoorie_Bridge%29-1.jpg/1920px-Jhinu_Danda_Bridge_%28Kadoorie_Bridge%29-1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Jhinu_Danda_Bridge_%28Kadoorie_Bridge%29-1.jpg",
    "title": "Jhinu_Danda_Bridge_(Kadoorie_Bridge)-1.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The suspension bridge at Jhinu Danda"
  },
  {
    "key": "abc_pano",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Annapurna_Massif-IMG_5221-Pano.jpg/3840px-Annapurna_Massif-IMG_5221-Pano.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Annapurna_Massif-IMG_5221-Pano.jpg",
    "title": "Annapurna_Massif-IMG_5221-Pano.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Panorama of the Annapurna massif"
  },
  {
    "key": "man_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Manaslu_range.jpg/3840px-Manaslu_range.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Manaslu_range.jpg",
    "title": "Manaslu_range.jpg",
    "artist": "Samdesherpa",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The Manaslu range"
  },
  {
    "key": "man_jagat",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Yaru_Bagar_to_Jagat%2C_Gorkha_District%2C_Manaslu_Trek%2C_Nepal_%2839995998083%29.jpg/1920px-Yaru_Bagar_to_Jagat%2C_Gorkha_District%2C_Manaslu_Trek%2C_Nepal_%2839995998083%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Yaru_Bagar_to_Jagat%2C_Gorkha_District%2C_Manaslu_Trek%2C_Nepal_%2839995998083%29.jpg",
    "title": "Yaru_Bagar_to_Jagat,_Gorkha_District,_Manaslu_Trek,_Nepal_(39995998083).jpg",
    "artist": "Jay Ramji from UK",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "alt": "The trail from Yaru Bagar to Jagat, Manaslu trek"
  },
  {
    "key": "man_budhi",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Budhi_Gandaki%2C_Yaru_Bagar_to_Jagat%2C_Gorkha_District%2C_Manaslu_Trek%2C_Nepal_%2832019507937%29.jpg/1920px-Budhi_Gandaki%2C_Yaru_Bagar_to_Jagat%2C_Gorkha_District%2C_Manaslu_Trek%2C_Nepal_%2832019507937%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Budhi_Gandaki%2C_Yaru_Bagar_to_Jagat%2C_Gorkha_District%2C_Manaslu_Trek%2C_Nepal_%2832019507937%29.jpg",
    "title": "Budhi_Gandaki,_Yaru_Bagar_to_Jagat,_Gorkha_District,_Manaslu_Trek,_Nepal_(32019507937).jpg",
    "artist": "Jay Ramji from UK",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "alt": "The Budhi Gandaki river gorge on the Manaslu trek"
  },
  {
    "key": "man_lho",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Lho_%286344117781%29.jpg/1920px-Lho_%286344117781%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lho_%286344117781%29.jpg",
    "title": "Lho_(6344117781).jpg",
    "artist": "David Wilkinson from Seattle, Washington, U.S.A.",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "alt": "Lho village and its monastery"
  },
  {
    "key": "man_sama",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Samagaun_Village_Manaslu_Circuit_04.jpg/1920px-Samagaun_Village_Manaslu_Circuit_04.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Samagaun_Village_Manaslu_Circuit_04.jpg",
    "title": "Samagaun_Village_Manaslu_Circuit_04.jpg",
    "artist": "Nabin K. Sapkota",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Samagaun village below the Manaslu range"
  },
  {
    "key": "man_bc",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Mt_Manaslu_from_Manaslu_basecamp.jpg/1920px-Mt_Manaslu_from_Manaslu_basecamp.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mt_Manaslu_from_Manaslu_basecamp.jpg",
    "title": "Mt_Manaslu_from_Manaslu_basecamp.jpg",
    "artist": "Udhabkc",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Mount Manaslu seen from Manaslu Base Camp"
  },
  {
    "key": "man_samdo",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Samdo_Village_63.jpg/1920px-Samdo_Village_63.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Samdo_Village_63.jpg",
    "title": "Samdo_Village_63.jpg",
    "artist": "Nabin K. Sapkota",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Samdo village in the upper Budhi Gandaki valley"
  },
  {
    "key": "man_phedi",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Dharmasala_%28Larke_Phedi%29_before_Larke_Pass_%28Larkya_La%29%2C_Manaslu_Circuit%2C_Nepal.jpg/1920px-Dharmasala_%28Larke_Phedi%29_before_Larke_Pass_%28Larkya_La%29%2C_Manaslu_Circuit%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Dharmasala_%28Larke_Phedi%29_before_Larke_Pass_%28Larkya_La%29%2C_Manaslu_Circuit%2C_Nepal.jpg",
    "title": "Dharmasala_(Larke_Phedi)_before_Larke_Pass_(Larkya_La),_Manaslu_Circuit,_Nepal.jpg",
    "artist": "Sunuwargr",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Dharamsala (Larke Phedi) below the Larkya La pass"
  },
  {
    "key": "man_larkya",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Larkya_Glacier_Lake_and_Himalayan_Panorama_near_Larke_Pass%2C_Manaslu_Conservation_Area.jpg/1920px-Larkya_Glacier_Lake_and_Himalayan_Panorama_near_Larke_Pass%2C_Manaslu_Conservation_Area.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Larkya_Glacier_Lake_and_Himalayan_Panorama_near_Larke_Pass%2C_Manaslu_Conservation_Area.jpg",
    "title": "Larkya_Glacier_Lake_and_Himalayan_Panorama_near_Larke_Pass,_Manaslu_Conservation_Area.jpg",
    "artist": "Sunuwargr",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Glacial lake and Himalayan peaks near the Larkya La pass"
  },
  {
    "key": "man_bimthang",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/A_Trekker_and_Manaslu_Range_seen_in_background_from_Bimthang%2C_Manang.jpg/1920px-A_Trekker_and_Manaslu_Range_seen_in_background_from_Bimthang%2C_Manang.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:A_Trekker_and_Manaslu_Range_seen_in_background_from_Bimthang%2C_Manang.jpg",
    "title": "A_Trekker_and_Manaslu_Range_seen_in_background_from_Bimthang,_Manang.jpg",
    "artist": "Mohan K. Duwal",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "A trekker with the Manaslu range behind, Bimthang"
  },
  {
    "key": "man_dharapani",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/The_Marsyangdi_river_at_Dharapani_-_Annapurna_Circuit%2C_Nepal_-_panoramio.jpg/1920px-The_Marsyangdi_river_at_Dharapani_-_Annapurna_Circuit%2C_Nepal_-_panoramio.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:The_Marsyangdi_river_at_Dharapani_-_Annapurna_Circuit%2C_Nepal_-_panoramio.jpg",
    "title": "The_Marsyangdi_river_at_Dharapani_-_Annapurna_Circuit,_Nepal_-_panoramio.jpg",
    "artist": "Sergey Ashmarin",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "alt": "The Marsyangdi river at Dharapani"
  },
  {
    "key": "man_sunrise",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Sunrise_Manaslu.jpg/1920px-Sunrise_Manaslu.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sunrise_Manaslu.jpg",
    "title": "Sunrise_Manaslu.jpg",
    "artist": "Nirojsedhai",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Sunrise on Mount Manaslu"
  },
  {
    "key": "ac_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Gangapurna_glacier_and_lake.jpg/3840px-Gangapurna_glacier_and_lake.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Gangapurna_glacier_and_lake.jpg",
    "title": "Gangapurna_glacier_and_lake.jpg",
    "artist": "Roman Yahodka",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Gangapurna glacier and lake above Manang"
  },
  {
    "key": "ac_bridge",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Caravan_crossing_a_hanging_bridge_-_Annapurna_Circuit%2C_Nepal_-_panoramio.jpg/1920px-Caravan_crossing_a_hanging_bridge_-_Annapurna_Circuit%2C_Nepal_-_panoramio.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Caravan_crossing_a_hanging_bridge_-_Annapurna_Circuit%2C_Nepal_-_panoramio.jpg",
    "title": "Caravan_crossing_a_hanging_bridge_-_Annapurna_Circuit,_Nepal_-_panoramio.jpg",
    "artist": "Sergey Ashmarin",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "alt": "A mule caravan crossing a suspension bridge on the Annapurna Circuit"
  },
  {
    "key": "ac_chame",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/VIew_from_Chame%2C_Manang.jpg/1920px-VIew_from_Chame%2C_Manang.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:VIew_from_Chame%2C_Manang.jpg",
    "title": "VIew_from_Chame,_Manang.jpg",
    "artist": "Bishwas12",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The view from Chame, Manang"
  },
  {
    "key": "ac_pisang",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Upper_Pisang_-_Manang%2C_Annapurna_Consercvation_Area%2C_Nepal.jpg/1920px-Upper_Pisang_-_Manang%2C_Annapurna_Consercvation_Area%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Upper_Pisang_-_Manang%2C_Annapurna_Consercvation_Area%2C_Nepal.jpg",
    "title": "Upper_Pisang_-_Manang,_Annapurna_Consercvation_Area,_Nepal.jpg",
    "artist": "Anil Bhatta",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Upper Pisang village in the Manang valley"
  },
  {
    "key": "ac_manang",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Manang_village.jpg/1920px-Manang_village.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Manang_village.jpg",
    "title": "Manang_village.jpg",
    "artist": "Schutz",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "alt": "Manang village"
  },
  {
    "key": "ac_lake",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Gangapurna-lake.jpg/1920px-Gangapurna-lake.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Gangapurna-lake.jpg",
    "title": "Gangapurna-lake.jpg",
    "artist": "Himalayanecologicaltrekking",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Gangapurna Lake near Manang"
  },
  {
    "key": "ac_yak",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/On_the_way_to_Yak_kharka%2C_Manang.jpg/1920px-On_the_way_to_Yak_kharka%2C_Manang.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:On_the_way_to_Yak_kharka%2C_Manang.jpg",
    "title": "On_the_way_to_Yak_kharka,_Manang.jpg",
    "artist": "Aditya Pal",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The trail to Yak Kharka, Manang"
  },
  {
    "key": "ac_thorong",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Thorong_La_Pass.jpg/1920px-Thorong_La_Pass.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Thorong_La_Pass.jpg",
    "title": "Thorong_La_Pass.jpg",
    "artist": "Vaupk12",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Prayer flags at the Thorong La pass"
  },
  {
    "key": "ac_muktinath",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Muktinath_Temple_%281%29.jpg/1920px-Muktinath_Temple_%281%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Muktinath_Temple_%281%29.jpg",
    "title": "Muktinath_Temple_(1).jpg",
    "artist": "Faj2323",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Muktinath Temple"
  },
  {
    "key": "ac_kagbeni",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Kagbeni_Mustang-WLV-0741.jpg/1920px-Kagbeni_Mustang-WLV-0741.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Kagbeni_Mustang-WLV-0741.jpg",
    "title": "Kagbeni_Mustang-WLV-0741.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Kagbeni village in Mustang"
  },
  {
    "key": "ac_jomsom",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Mustang_jomsom.jpg/1920px-Mustang_jomsom.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mustang_jomsom.jpg",
    "title": "Mustang_jomsom.jpg",
    "artist": "Utsab Raj Giri",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Jomsom in the Kali Gandaki valley"
  },
  {
    "key": "ac_pokhara",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Pokhara_phewa_lake.jpg/1920px-Pokhara_phewa_lake.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pokhara_phewa_lake.jpg",
    "title": "Pokhara_phewa_lake.jpg",
    "artist": "Nir gurung",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Phewa Lake, Pokhara"
  },
  {
    "key": "ac_pano",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Annapurna_Massif_Panorama.jpg/3840px-Annapurna_Massif_Panorama.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Annapurna_Massif_Panorama.jpg",
    "title": "Annapurna_Massif_Panorama.jpg",
    "artist": "Dmitry A. Mottl",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "alt": "Panorama of the Annapurna massif from the north"
  },
  {
    "key": "lt_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Mt._Gangchempo_6387_m-_Kyanjin_Gompa_Lantang_Valley-IMG_2731.jpg/3840px-Mt._Gangchempo_6387_m-_Kyanjin_Gompa_Lantang_Valley-IMG_2731.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mt._Gangchempo_6387_m-_Kyanjin_Gompa_Lantang_Valley-IMG_2731.jpg",
    "title": "Mt._Gangchempo_6387_m-_Kyanjin_Gompa_Lantang_Valley-IMG_2731.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Mount Gangchempo above Kyanjin Gompa, Langtang valley"
  },
  {
    "key": "lt_syabru",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Syabrubesi%2C_Langtang.JPG/1920px-Syabrubesi%2C_Langtang.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Syabrubesi%2C_Langtang.JPG",
    "title": "Syabrubesi,_Langtang.JPG",
    "artist": "Rameshjarvis",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Syabrubesi, the gateway to the Langtang valley"
  },
  {
    "key": "lt_forest",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Path_through_Pine_Forest_Langtang.JPG/1920px-Path_through_Pine_Forest_Langtang.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Path_through_Pine_Forest_Langtang.JPG",
    "title": "Path_through_Pine_Forest_Langtang.JPG",
    "artist": "Ananda Raj Devkota",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "alt": "A path through pine forest in Langtang"
  },
  {
    "key": "lt_village",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Langtang_Village%2C_February_2026.jpg/1920px-Langtang_Village%2C_February_2026.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Langtang_Village%2C_February_2026.jpg",
    "title": "Langtang_Village,_February_2026.jpg",
    "artist": "Deodar16",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0",
    "alt": "Langtang village"
  },
  {
    "key": "lt_kyanjin",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Kyanjin_Gompa_Village_Rasuwa.jpg/1920px-Kyanjin_Gompa_Village_Rasuwa.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Kyanjin_Gompa_Village_Rasuwa.jpg",
    "title": "Kyanjin_Gompa_Village_Rasuwa.jpg",
    "artist": "Pustam.EGR",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Kyanjin Gompa village"
  },
  {
    "key": "lt_ri",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Kyanjin_Ri_2024.jpg/1920px-Kyanjin_Ri_2024.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Kyanjin_Ri_2024.jpg",
    "title": "Kyanjin_Ri_2024.jpg",
    "artist": "Nabin K. Sapkota",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Kyanjin Ri viewpoint"
  },
  {
    "key": "lt_lirung",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Majestic_Himalayas_-_Luri_Himal_and_Langtang_Lirung%28By_Saroj_Pandey%29.jpg/1920px-Majestic_Himalayas_-_Luri_Himal_and_Langtang_Lirung%28By_Saroj_Pandey%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Majestic_Himalayas_-_Luri_Himal_and_Langtang_Lirung%28By_Saroj_Pandey%29.jpg",
    "title": "Majestic_Himalayas_-_Luri_Himal_and_Langtang_Lirung(By_Saroj_Pandey).jpg",
    "artist": "Saroj Pandey",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Luri Himal and Langtang Lirung"
  },
  {
    "key": "lt_syabru2",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Settlements_at_Syabrubesi%2C_Langtang.JPG/1920px-Settlements_at_Syabrubesi%2C_Langtang.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Settlements_at_Syabrubesi%2C_Langtang.JPG",
    "title": "Settlements_at_Syabrubesi,_Langtang.JPG",
    "artist": "Rameshjarvis",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Houses in Syabrubesi"
  },
  {
    "key": "ktm_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Patan_Durbar_Square-2644.jpg/3840px-Patan_Durbar_Square-2644.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Patan_Durbar_Square-2644.jpg",
    "title": "Patan_Durbar_Square-2644.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Patan Durbar Square"
  },
  {
    "key": "ktm_thamel",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Kathmandu%2C_Nepal%2C_Thamel_streets.jpg/1920px-Kathmandu%2C_Nepal%2C_Thamel_streets.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Kathmandu%2C_Nepal%2C_Thamel_streets.jpg",
    "title": "Kathmandu,_Nepal,_Thamel_streets.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Shops and streets in Thamel, Kathmandu"
  },
  {
    "key": "ktm_durbar",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Kathmandu_Durbar_Square%2C_Shiva_Parvati_Temple%2C_Nepal_%28edit%29.jpg/1920px-Kathmandu_Durbar_Square%2C_Shiva_Parvati_Temple%2C_Nepal_%28edit%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Kathmandu_Durbar_Square%2C_Shiva_Parvati_Temple%2C_Nepal_%28edit%29.jpg",
    "title": "Kathmandu_Durbar_Square,_Shiva_Parvati_Temple,_Nepal_(edit).jpg",
    "artist": "Vyacheslav Argenberg (edit: UnpetitproleX)",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Shiva Parvati Temple in Kathmandu Durbar Square"
  },
  {
    "key": "ktm_swayambhu",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Swayambhunath_temple_-_an_ancient_religious_architecture_of_Nepal.jpg/1920px-Swayambhunath_temple_-_an_ancient_religious_architecture_of_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Swayambhunath_temple_-_an_ancient_religious_architecture_of_Nepal.jpg",
    "title": "Swayambhunath_temple_-_an_ancient_religious_architecture_of_Nepal.jpg",
    "artist": "Nirmal Dulal",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Swayambhunath Stupa above Kathmandu"
  },
  {
    "key": "ktm_pashupati",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Pashupatinath_Temple-2020.jpg/1920px-Pashupatinath_Temple-2020.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pashupatinath_Temple-2020.jpg",
    "title": "Pashupatinath_Temple-2020.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Pashupatinath Temple on the Bagmati river"
  },
  {
    "key": "ktm_boudha",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Boudha_Stupa_2018_04.jpg/1920px-Boudha_Stupa_2018_04.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Boudha_Stupa_2018_04.jpg",
    "title": "Boudha_Stupa_2018_04.jpg",
    "artist": "Nabin K. Sapkota",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Boudhanath Stupa"
  },
  {
    "key": "ktm_bhaktapur",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Bhaktapur_Durbar_Square_7.jpg/1920px-Bhaktapur_Durbar_Square_7.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Bhaktapur_Durbar_Square_7.jpg",
    "title": "Bhaktapur_Durbar_Square_7.jpg",
    "artist": "Janak Bhatta",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Bhaktapur Durbar Square"
  },
  {
    "key": "pok_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/The_Annapurna_range_from_Pokhara.jpg/3840px-The_Annapurna_range_from_Pokhara.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:The_Annapurna_range_from_Pokhara.jpg",
    "title": "The_Annapurna_range_from_Pokhara.jpg",
    "artist": "Jmhullot",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "alt": "The Annapurna range from Pokhara"
  },
  {
    "key": "pok_barahi",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Taal_Barahi_Temple_-_Pokhara_-_02.jpg/1920px-Taal_Barahi_Temple_-_Pokhara_-_02.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Taal_Barahi_Temple_-_Pokhara_-_02.jpg",
    "title": "Taal_Barahi_Temple_-_Pokhara_-_02.jpg",
    "artist": "Maesi64",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0",
    "alt": "Tal Barahi Temple on Phewa Lake"
  },
  {
    "key": "pok_pagoda",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/World_Peace_Pagoda%2C_Pokhara_by_Y7.jpg/1920px-World_Peace_Pagoda%2C_Pokhara_by_Y7.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:World_Peace_Pagoda%2C_Pokhara_by_Y7.jpg",
    "title": "World_Peace_Pagoda,_Pokhara_by_Y7.jpg",
    "artist": "Yallu007",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The World Peace Pagoda above Pokhara"
  },
  {
    "key": "pok_lake",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Phewa_Lake_in_Pokhara_%2815715573565%29.jpg/1920px-Phewa_Lake_in_Pokhara_%2815715573565%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Phewa_Lake_in_Pokhara_%2815715573565%29.jpg",
    "title": "Phewa_Lake_in_Pokhara_(15715573565).jpg",
    "artist": "Jean-Marie Hullot from France",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "alt": "Boats on Phewa Lake, Pokhara"
  },
  {
    "key": "chi_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Greater_one-horned_rhinoceros_at_Chitwan.jpg/3840px-Greater_one-horned_rhinoceros_at_Chitwan.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Greater_one-horned_rhinoceros_at_Chitwan.jpg",
    "title": "Greater_one-horned_rhinoceros_at_Chitwan.jpg",
    "artist": "Aditya Pal",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "A greater one-horned rhinoceros at Chitwan"
  },
  {
    "key": "chi_park",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Chitwan_National_Park_%28Rapti_River%29.jpg/1920px-Chitwan_National_Park_%28Rapti_River%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chitwan_National_Park_%28Rapti_River%29.jpg",
    "title": "Chitwan_National_Park_(Rapti_River).jpg",
    "artist": "Silu0211",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The Rapti River in Chitwan National Park"
  },
  {
    "key": "chi_canoe",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Sunset_at_Chitwan_%282473386442%29.jpg/1920px-Sunset_at_Chitwan_%282473386442%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sunset_at_Chitwan_%282473386442%29.jpg",
    "title": "Sunset_at_Chitwan_(2473386442).jpg",
    "artist": "Steve Hicks from Liverpool, UK",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "alt": "Sunset over the river at Chitwan"
  },
  {
    "key": "chi_birds",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/White-rumped_vulture_in_Chitwan_National_Park.jpg/1920px-White-rumped_vulture_in_Chitwan_National_Park.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:White-rumped_vulture_in_Chitwan_National_Park.jpg",
    "title": "White-rumped_vulture_in_Chitwan_National_Park.jpg",
    "artist": "Mildeep",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "A white-rumped vulture in flight, Chitwan National Park"
  },
  {
    "key": "lum_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Lumbini_Maya_Devi_Temple_1.jpg/3840px-Lumbini_Maya_Devi_Temple_1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lumbini_Maya_Devi_Temple_1.jpg",
    "title": "Lumbini_Maya_Devi_Temple_1.jpg",
    "artist": "Rangan Datta Wiki",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The Maya Devi Temple in Lumbini"
  },
  {
    "key": "lum_pillar",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Maya_Devi_Temple_and_Ashoka_Pillar%2C_Lumbini%2C_Rupandehi%2C_Nepal.jpg/1920px-Maya_Devi_Temple_and_Ashoka_Pillar%2C_Lumbini%2C_Rupandehi%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Maya_Devi_Temple_and_Ashoka_Pillar%2C_Lumbini%2C_Rupandehi%2C_Nepal.jpg",
    "title": "Maya_Devi_Temple_and_Ashoka_Pillar,_Lumbini,_Rupandehi,_Nepal.jpg",
    "artist": "Shadow Ayush",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The Maya Devi Temple and Ashoka Pillar, Lumbini"
  },
  {
    "key": "lum_monastery",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Thai_Monastery_12.jpg/1920px-Thai_Monastery_12.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Thai_Monastery_12.jpg",
    "title": "Thai_Monastery_12.jpg",
    "artist": "Ricky Partel",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The Thai Monastery in Lumbini’s monastic zone"
  },
  {
    "key": "mus_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/ACAP_Upper_Mustang_Tangye.jpg/3840px-ACAP_Upper_Mustang_Tangye.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:ACAP_Upper_Mustang_Tangye.jpg",
    "title": "ACAP_Upper_Mustang_Tangye.jpg",
    "artist": "Patricia Sauer",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Tangye village and canyons in Upper Mustang"
  },
  {
    "key": "mus_jomsom",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Jomsom_Airport%2C_Mustang%2C_Nepal.jpg/1920px-Jomsom_Airport%2C_Mustang%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Jomsom_Airport%2C_Mustang%2C_Nepal.jpg",
    "title": "Jomsom_Airport,_Mustang,_Nepal.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Jomsom Airport in Mustang"
  },
  {
    "key": "mus_kagbeni",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Kagbeni_Mustang_District_Nepal.jpg/1920px-Kagbeni_Mustang_District_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Kagbeni_Mustang_District_Nepal.jpg",
    "title": "Kagbeni_Mustang_District_Nepal.jpg",
    "artist": "Saddam19",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Kagbeni village in Mustang"
  },
  {
    "key": "mus_chele",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/View_on_Gyakar_%28edited%29.jpg/1920px-View_on_Gyakar_%28edited%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:View_on_Gyakar_%28edited%29.jpg",
    "title": "View_on_Gyakar_(edited).jpg",
    "artist": "Jmhullot (edits: UnpetitproleX, Ari)",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "alt": "The village of Gyakar in Upper Mustang"
  },
  {
    "key": "mus_tsarang",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Monastery_of_Tsarang_Mustang.jpg/1920px-Monastery_of_Tsarang_Mustang.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Monastery_of_Tsarang_Mustang.jpg",
    "title": "Monastery_of_Tsarang_Mustang.jpg",
    "artist": "Pratapgrg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "The monastery at Tsarang, Mustang"
  },
  {
    "key": "mus_lo",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Mustang-Lo_Manthang-14-Dachausflug-2015-gje.jpg/1920px-Mustang-Lo_Manthang-14-Dachausflug-2015-gje.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mustang-Lo_Manthang-14-Dachausflug-2015-gje.jpg",
    "title": "Mustang-Lo_Manthang-14-Dachausflug-2015-gje.jpg",
    "artist": "Gerd Eichmann",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Rooftops of Lo Manthang, Upper Mustang"
  },
  {
    "key": "mus_cave",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Niphu_Cave_Monastery%2C_Upper_Mustang%2C_Nepal.jpg/1920px-Niphu_Cave_Monastery%2C_Upper_Mustang%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Niphu_Cave_Monastery%2C_Upper_Mustang%2C_Nepal.jpg",
    "title": "Niphu_Cave_Monastery,_Upper_Mustang,_Nepal.jpg",
    "artist": "Afzal Khan Visuals",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Niphu cave monastery, Upper Mustang"
  },
  {
    "key": "mus_muktinath",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/At_Muktinath_Temple_by_Subash_Khatiwada.jpg/1920px-At_Muktinath_Temple_by_Subash_Khatiwada.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:At_Muktinath_Temple_by_Subash_Khatiwada.jpg",
    "title": "At_Muktinath_Temple_by_Subash_Khatiwada.jpg",
    "artist": "Subash Khatiwada",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Pilgrims at Muktinath Temple"
  },
  {
    "key": "mus_jomsom2",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Jomsom_from_View_Tower.jpg/1920px-Jomsom_from_View_Tower.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Jomsom_from_View_Tower.jpg",
    "title": "Jomsom_from_View_Tower.jpg",
    "artist": "Saddam19",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Jomsom from the view tower"
  },
  {
    "key": "mus_ghami",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Mustang-Ghami-Ueberblick-12-2015-gje.jpg/1920px-Mustang-Ghami-Ueberblick-12-2015-gje.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mustang-Ghami-Ueberblick-12-2015-gje.jpg",
    "title": "Mustang-Ghami-Ueberblick-12-2015-gje.jpg",
    "artist": "Gerd Eichmann",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Ghami village in Upper Mustang"
  },
  {
    "key": "heli_ev_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Helicopter_at_Mount_Everest.jpg/3840px-Helicopter_at_Mount_Everest.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Helicopter_at_Mount_Everest.jpg",
    "title": "Helicopter_at_Mount_Everest.jpg",
    "artist": "Dailyhelifly",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "A helicopter landed below the Everest massif"
  },
  {
    "key": "heli_lukla",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Lukla_Airport%2C_Runway%2C_Helicopter%2C_Nepal.jpg/1920px-Lukla_Airport%2C_Runway%2C_Helicopter%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lukla_Airport%2C_Runway%2C_Helicopter%2C_Nepal.jpg",
    "title": "Lukla_Airport,_Runway,_Helicopter,_Nepal.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "A helicopter on the runway at Lukla"
  },
  {
    "key": "heli_abc_hero",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Annapurna_Base_Camp_%289%29.JPG/3840px-Annapurna_Base_Camp_%289%29.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Annapurna_Base_Camp_%289%29.JPG",
    "title": "Annapurna_Base_Camp_(9).JPG",
    "artist": "Bijaya2043",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "alt": "Snow peaks above Annapurna Base Camp"
  },
  {
    "key": "post_seasons",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Panorama_from_poonhill-2019-BJ.jpg/3840px-Panorama_from_poonhill-2019-BJ.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Panorama_from_poonhill-2019-BJ.jpg",
    "title": "Panorama_from_poonhill-2019-BJ.jpg",
    "artist": "Bijay Chaurasia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Panorama of Dhaulagiri and Annapurna from Poon Hill"
  },
  {
    "key": "post_altitude",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Gorakshep%2C_Everest_Zone%2C_Nepal.jpg/3840px-Gorakshep%2C_Everest_Zone%2C_Nepal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Gorakshep%2C_Everest_Zone%2C_Nepal.jpg",
    "title": "Gorakshep,_Everest_Zone,_Nepal.jpg",
    "artist": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "alt": "Gorak Shep in the Everest region"
  },
  {
    "key": "post_packing",
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Pheriche.jpg/3840px-Pheriche.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pheriche.jpg",
    "title": "Pheriche.jpg",
    "artist": "Babin Dulal",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "alt": "Pheriche in the Everest region"
  }
]

export const photoByKey = Object.fromEntries(PHOTOS.map((p) => [p.key, p])) as Record<string, Photo>
