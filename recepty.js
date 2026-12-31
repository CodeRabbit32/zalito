/* Vestavěné recepty. Gramáže a časy vycházejí z uvedených zdrojů, popisy jsou vlastní.
   Typy kroků: pour, bypass (mají water), wait, stir, swirl, flip, skim, press, custom.
   dur = délka v sekundách. Nový recept přidej na konec s novým, jedinečným id. */
const WAC = { label: 'World AeroPress Championship', url: 'https://worldaeropresschampionship.com/pages/recipes' };
const HG = { label: 'Home Grounds', url: 'https://www.homegrounds.co/coffee-brew-timer/' };
window.RECEPTY = [
  /* ---------- AeroPress ---------- */
  { id: 'ap-hoffmann', method: 'aeropress', name: 'Hoffmann Ultimate', author: 'James Hoffmann',
    coffee: 11, temp: 99, grind: 'Středně jemné', source: { label: 'AeroPrecipe', url: 'https://aeroprecipe.com/recipes/james-hoffmann-aeropress-recipe' },
    note: 'Klasická poloha, papírový filtr. Nic neproplachuj ani nepředehřívej.',
    steps: [
      { type: 'pour', dur: 10, water: 200, text: 'Smoč všechnu kávu' },
      { type: 'custom', dur: 10, label: 'Nasadit píst', text: 'Jen asi 1 cm, aby káva neprotékala' },
      { type: 'wait', dur: 100 }, { type: 'swirl', dur: 10, text: 'Drž tělo i píst' },
      { type: 'wait', dur: 30 }, { type: 'press', dur: 30, text: 'Jemně až na doraz' }] },
  { id: 'ap-wac26', method: 'aeropress', name: 'Mistr světa 2026', author: 'Derlin Roa, Kolumbie',
    coffee: 19, temp: 90, grind: 'Hrubé', source: WAC,
    note: 'Klasická poloha, víčko Flow Control, 1 papírový filtr. Mletí v originále: Comandante C40, 35 kliků. Připrav si 60 g vody o 70 °C na ředění.',
    steps: [
      { type: 'pour', dur: 15, water: 60 }, { type: 'wait', dur: 15 }, { type: 'pour', dur: 15, water: 60 },
      { type: 'wait', dur: 45 }, { type: 'swirl', dur: 15 }, { type: 'press', dur: 10 },
      { type: 'bypass', dur: 10, water: 60, text: 'Voda 70 °C přímo do kávy' }] },
  { id: 'ap-wac25', method: 'aeropress', name: 'Mistr světa 2025', author: 'Némo Pop, Austrálie',
    coffee: 18, temp: 84, grind: 'Středně hrubé', source: WAC,
    note: 'Klasická poloha, víčko Flow Control, 2 papírové filtry. V originále se z kávy odsívá prach (200 µm).',
    steps: [
      { type: 'bypass', dur: 10, water: 70, label: 'Voda do konvičky', text: '50 °C, káva se pak lisuje do ní' },
      { type: 'pour', dur: 15, water: 100, text: 'Smoč všechnu kávu' }, { type: 'wait', dur: 10 },
      { type: 'stir', dur: 10 }, { type: 'wait', dur: 15 }, { type: 'press', dur: 20 }] },
  { id: 'ap-wac24', method: 'aeropress', name: 'Mistr světa 2024', author: 'George Stanica, Rumunsko',
    coffee: 18, temp: 96, grind: 'Hrubé', source: WAC,
    note: 'Obrácená poloha, 1 propláchnutý filtr. Mletí v originále: Comandante C40, 58 kliků.',
    steps: [
      { type: 'pour', dur: 30, water: 50, text: 'Nalij a nech rozkvést' }, { type: 'pour', dur: 15, water: 50 },
      { type: 'stir', dur: 10 }, { type: 'wait', dur: 25 }, { type: 'flip', dur: 15, text: 'Nasaď víčko a otoč na konvičku' },
      { type: 'press', dur: 35, text: 'Vyjde asi 76–79 g kávy' },
      { type: 'bypass', dur: 10, water: 55, text: 'Teplá voda, celkem na 130–135 g' },
      { type: 'bypass', dur: 10, water: 25, text: 'Voda o pokojové teplotě, 20–30 g' }] },
  { id: 'ap-wac19', method: 'aeropress', name: 'Mistryně světa 2019', author: 'Wendelien van Bunnik, Nizozemsko',
    coffee: 30, temp: 92, grind: 'Středně hrubé', source: WAC,
    note: 'Obrácená poloha, 1 propláchnutý filtr. Silný koncentrát, který se ředí.',
    steps: [
      { type: 'pour', dur: 10, water: 100 }, { type: 'stir', dur: 15, text: '20 zamíchání' },
      { type: 'flip', dur: 15, text: 'Víčko, otočit na konvičku' }, { type: 'press', dur: 30, text: 'Vytlač všechnu kávu, asi 60 g' },
      { type: 'bypass', dur: 15, water: 100, text: 'Ochutnej a případně přidej, autorka skončila na 120 g' }] },
  { id: 'ap-wac15', method: 'aeropress', name: 'Mistr světa 2015', author: 'Lukáš Zahradník, Slovensko',
    coffee: 20, temp: 79, grind: 'Střední', source: WAC,
    note: 'Obrácená poloha, papírový filtr. Neředí se.',
    steps: [
      { type: 'pour', dur: 15, water: 60, text: 'Nalij a pořádně rozviř' }, { type: 'wait', dur: 30 },
      { type: 'pour', dur: 10, water: 170, text: 'Pak víčko a otočit' }, { type: 'press', dur: 45 }] },
  { id: 'ap-by18', method: 'aeropress', name: 'Bělorusko 2018', author: 'Národní šampionát',
    coffee: 15, temp: 80, grind: 'Středně hrubé', note: '2 papírové filtry, propláchni horkou vodou.',
    steps: [
      { type: 'pour', dur: 15, water: 50, text: 'Pomalu' }, { type: 'stir', dur: 5 }, { type: 'wait', dur: 10 },
      { type: 'pour', dur: 15, water: 180, text: 'Pomalu' }, { type: 'wait', dur: 20 }, { type: 'stir', dur: 5 },
      { type: 'custom', dur: 5, label: 'Nasadit píst', text: 'Potom plynule stlač' }] },

  /* ---------- French press ---------- */
  { id: 'fp-hoffmann', method: 'frenchpress', name: 'Hoffmann Ultimate', author: 'James Hoffmann',
    coffee: 30, temp: 100, grind: 'Střední', source: HG, note: 'Trpělivost se vyplatí: v šálku skoro žádný kal.',
    steps: [
      { type: 'pour', dur: 20, water: 500 }, { type: 'wait', dur: 220 },
      { type: 'stir', dur: 10, label: 'Rozbít krustu', text: 'Jemně lžící' }, { type: 'skim', dur: 30, text: 'Dvěma lžícemi seber pěnu a plovoucí kávu' },
      { type: 'wait', dur: 260, text: 'Klidně i déle' }, { type: 'press', dur: 15, label: 'Nasadit píst', text: 'Jen k hladině, netlač dolů. Pomalu nalévej' }] },
  { id: 'fp-bluebottle', method: 'frenchpress', name: 'Bez stlačení', author: 'Blue Bottle Coffee',
    coffee: 40, temp: null, grind: 'Středně hrubé', source: { label: 'Blue Bottle', url: 'https://blog.bluebottlecoffee.com/posts/pro-tips-no-press-french-press-brewing-guide' },
    note: 'Nejčistší, ale nejdelší varianta. Konvici předehřej. Teplotu vody zdroj neuvádí.',
    steps: [
      { type: 'pour', dur: 30, water: 60, text: 'Do spirály, pak nech rozkvést' }, { type: 'pour', dur: 30, water: 540 },
      { type: 'wait', dur: 180, text: 'Bez víka' }, { type: 'stir', dur: 20, label: 'Rozbít krustu' }, { type: 'skim', dur: 40 },
      { type: 'wait', dur: 480 }, { type: 'custom', dur: 10, label: 'Nasadit píst', text: 'Netlač' }, { type: 'wait', dur: 110, text: 'Pak nalévej přes sítko, bez stlačení' }] },
  { id: 'fp-lacabra', method: 'frenchpress', name: 'La Cabra', author: 'La Cabra, Dánsko',
    coffee: 24, temp: 93, grind: 'Středně hrubé', source: { label: 'La Cabra', url: 'https://us.lacabra.com/pages/french-press-brew-guide' },
    note: 'Malá konvice. Předehřej ji a propláchni sítko.',
    steps: [
      { type: 'pour', dur: 30, water: 330, text: 'Pak polož víko' }, { type: 'wait', dur: 210 },
      { type: 'stir', dur: 15, label: 'Rozbít krustu', text: '6 zamíchání' }, { type: 'wait', dur: 225 }, { type: 'press', dur: 20, text: 'Pomalu' }] },
  { id: 'fp-ozone', method: 'frenchpress', name: 'Klasika na 4 minuty', author: 'Ozone Coffee',
    coffee: 49, temp: 95, grind: 'Hrubé', source: { label: 'Ozone Coffee', url: 'https://ozonecoffee.co.uk/pages/cafetiere-brew-guide' },
    note: 'Pro litrovou konvici. Předehřej ji i hrnky.',
    steps: [
      { type: 'pour', dur: 30, water: 750, text: 'Smoč všechnu kávu, pak víko' }, { type: 'wait', dur: 210 },
      { type: 'stir', dur: 5, label: 'Rozbít krustu' }, { type: 'wait', dur: 15 }, { type: 'press', dur: 15, text: 'Pomalu a hned nalévej' }] },
  { id: 'fp-hedrick', method: 'frenchpress', name: 'S papírovým filtrem', author: 'Lance Hedrick',
    coffee: 15, temp: 95, grind: 'Jemné', source: HG, note: 'Pod sítko vlož papírový filtr. Čistý šálek pro jednoho.',
    steps: [
      { type: 'pour', dur: 5, water: 225, text: 'Všechno najednou' }, { type: 'stir', dur: 10 }, { type: 'wait', dur: 165 },
      { type: 'press', dur: 60, text: 'Velmi pomalu, asi minutu' }] },
  { id: 'fp-klatch', method: 'frenchpress', name: 'Silný press', author: 'Klatch Coffee',
    coffee: 54, temp: null, grind: 'Středně hrubé', source: { label: 'Klatch Coffee (PDF)', url: 'https://cdn.shopify.com/s/files/1/1607/0925/files/French_Press_-_Brew_Guide.pdf?3079' },
    note: 'Pro litrovou konvici, poměr 1:13. Přesnou teplotu zdroj neuvádí.',
    steps: [
      { type: 'pour', dur: 30, water: 700 }, { type: 'wait', dur: 30 }, { type: 'stir', dur: 5 },
      { type: 'wait', dur: 205 }, { type: 'press', dur: 30 }] },

  /* ---------- V60 ---------- */
  { id: 'v60-hoffmann1', method: 'v60', name: 'Hoffmann na 1 šálek', author: 'James Hoffmann',
    coffee: 15, temp: 100, grind: 'Středně jemné', source: { label: 'AeroPrecipe', url: 'https://aeroprecipe.com/recipes/james-hoffmann-better-1-cup-v60-technique' },
    steps: [
      { type: 'pour', dur: 10, water: 50 }, { type: 'swirl', dur: 5 }, { type: 'wait', dur: 30 },
      { type: 'pour', dur: 15, water: 50 }, { type: 'wait', dur: 10 }, { type: 'pour', dur: 10, water: 50 }, { type: 'wait', dur: 10 },
      { type: 'pour', dur: 10, water: 50 }, { type: 'wait', dur: 10 }, { type: 'pour', dur: 10, water: 50 },
      { type: 'swirl', dur: 5 }, { type: 'wait', dur: 55, label: 'Dokapat' }] },
  { id: 'v60-hoffmann2', method: 'v60', name: 'Hoffmann na 2 šálky', author: 'James Hoffmann',
    coffee: 30, temp: 100, grind: 'Středně jemné', source: HG,
    steps: [
      { type: 'pour', dur: 10, water: 60 }, { type: 'swirl', dur: 5 }, { type: 'wait', dur: 30 },
      { type: 'pour', dur: 30, water: 240 }, { type: 'pour', dur: 30, water: 200, text: 'Pomaleji' },
      { type: 'stir', dur: 5 }, { type: 'swirl', dur: 5 }, { type: 'wait', dur: 95, label: 'Dokapat' }] },
  { id: 'v60-kasuya', method: 'v60', name: 'Metoda 4:6', author: 'Tetsu Kasuya, mistr světa 2016',
    coffee: 20, temp: 92, grind: 'Hrubé', source: HG,
    note: 'První dvě nalití ladí sladkost a kyselost, zbylá tři sílu.',
    steps: [
      { type: 'pour', dur: 10, water: 50 }, { type: 'wait', dur: 35 }, { type: 'pour', dur: 10, water: 70 }, { type: 'wait', dur: 35 },
      { type: 'pour', dur: 10, water: 60 }, { type: 'wait', dur: 30 }, { type: 'pour', dur: 10, water: 60 }, { type: 'wait', dur: 20 },
      { type: 'pour', dur: 10, water: 60 }, { type: 'wait', dur: 40, label: 'Dokapat', text: 'V 3:30 dripper sundej' }] },
  { id: 'v60-winton', method: 'v60', name: 'Pět nalití', author: 'Matt Winton, mistr světa 2021',
    coffee: 20, temp: 93, grind: 'Hrubé', source: HG, note: 'Další nalití začni, když předchozí skoro proteče.',
    steps: [
      { type: 'pour', dur: 10, water: 60 }, { type: 'wait', dur: 20 }, { type: 'pour', dur: 10, water: 60 }, { type: 'wait', dur: 30 },
      { type: 'pour', dur: 10, water: 60 }, { type: 'wait', dur: 20 }, { type: 'pour', dur: 10, water: 60 }, { type: 'wait', dur: 25 },
      { type: 'pour', dur: 10, water: 60 }, { type: 'wait', dur: 65, label: 'Dokapat', text: 'V 3:30 dripper sundej' }] },
  { id: 'v60-hohlmann', method: 'v60', name: 'Každodenní V60', author: 'Benjamin Hohlmann, Kaffeemacher',
    coffee: 18, temp: 93, grind: 'Středně jemné', source: { label: 'Kaffeemacher', url: 'https://kaffeemacher.ch/en/blogs/kaffeewissen/hario-v60' },
    note: 'Mletí má na omak připomínat jemnou polentu. Proteče dřív než ve 2:30? Namel jemněji.',
    steps: [
      { type: 'pour', dur: 10, water: 60 }, { type: 'wait', dur: 20 }, { type: 'pour', dur: 15, water: 70 }, { type: 'wait', dur: 5 },
      { type: 'pour', dur: 15, water: 70 }, { type: 'wait', dur: 25 }, { type: 'pour', dur: 20, water: 100 },
      { type: 'swirl', dur: 5 }, { type: 'wait', dur: 35, label: 'Dokapat' }] },
  { id: 'v60-hedrick', method: 'v60', name: 'One and Done', author: 'Lance Hedrick',
    coffee: 15, temp: 94.5, grind: 'Středně jemné', source: HG, note: 'Mletí nastav tak, aby káva protekla mezi 2:00 a 2:30.',
    steps: [
      { type: 'pour', dur: 10, water: 45 }, { type: 'wait', dur: 20 }, { type: 'pour', dur: 10, water: 45 }, { type: 'wait', dur: 20 },
      { type: 'pour', dur: 15, water: 135, text: 'Jedním tahem' }, { type: 'wait', dur: 60, label: 'Dokapat' }] },

  /* ---------- Chemex ---------- */
  { id: 'cx-hoffmann', method: 'chemex', name: 'Hoffmann na 2 šálky', author: 'James Hoffmann',
    coffee: 30, temp: 100, grind: 'Střední', source: { label: 'Honest Coffee Guide', url: 'https://honestcoffeeguide.com/brew-recipes/james-hoffmann-chemex-recipe/' },
    note: 'Upravená verze jeho receptu na V60.',
    steps: [
      { type: 'pour', dur: 10, water: 80, text: 'Smoč všechnu kávu' }, { type: 'wait', dur: 35 }, { type: 'pour', dur: 30, water: 220, text: 'V kruzích' },
      { type: 'pour', dur: 30, water: 200, text: 'V kruzích' }, { type: 'stir', dur: 5, text: 'Jemně na jednu a pak na druhou stranu' }, { type: 'wait', dur: 145, label: 'Dokapat' }] },
  { id: 'cx-hedrick', method: 'chemex', name: 'Dvojité rozkvetení', author: 'Lance Hedrick',
    coffee: 40, temp: 100, grind: 'Středně hrubé', source: HG, note: 'Mletí v originále asi 900 µm. Podle kávy může téct i výrazně déle.',
    steps: [
      { type: 'pour', dur: 15, water: 100 }, { type: 'wait', dur: 15 }, { type: 'pour', dur: 15, water: 100 }, { type: 'wait', dur: 15 },
      { type: 'pour', dur: 30, water: 200 }, { type: 'wait', dur: 30 }, { type: 'pour', dur: 25, water: 150 }, { type: 'wait', dur: 35 },
      { type: 'pour', dur: 30, water: 100 }, { type: 'wait', dur: 90, label: 'Dokapat' }] },
  { id: 'cx-stumptown', method: 'chemex', name: 'Tři nalití', author: 'Stumptown Coffee',
    coffee: 42, temp: 96, grind: 'Středně hrubé', source: { label: 'Stumptown', url: 'https://www.stumptowncoffee.com/pages/brew-guide-chemex' },
    steps: [
      { type: 'pour', dur: 15, water: 150 }, { type: 'stir', dur: 5, text: 'Ať nezůstane suchá káva' }, { type: 'wait', dur: 25 },
      { type: 'pour', dur: 30, water: 300, text: 'Jemně do spirály' }, { type: 'wait', dur: 30 }, { type: 'pour', dur: 25, water: 250 },
      { type: 'wait', dur: 110, label: 'Dokapat', text: 'Ve 4:00 filtr vyndej' }] },
  { id: 'cx-ozone', method: 'chemex', name: 'Rychlé nalití', author: 'Ozone Coffee',
    coffee: 30, temp: 94, grind: 'Střední', source: { label: 'Ozone Coffee', url: 'https://ozonecoffee.co.uk/pages/brew-guide-chemex' },
    note: 'Všechna voda je uvnitř do minuty a půl.',
    steps: [
      { type: 'pour', dur: 10, water: 50 }, { type: 'wait', dur: 20 }, { type: 'pour', dur: 25, water: 200 }, { type: 'wait', dur: 5 },
      { type: 'pour', dur: 30, water: 250 }, { type: 'wait', dur: 150, label: 'Dokapat' }] },
  { id: 'cx-counter', method: 'chemex', name: 'Malé dávky', author: 'Counter Culture Coffee',
    coffee: 45, temp: 93, grind: 'Středně hrubé', source: { label: 'Counter Culture', url: 'https://counterculturecoffee.com/pages/quick-easy-chemex' },
    note: 'Dolévej, když hladina klesne asi o 1 cm. Rozdělení vody po 1:00 je odhad, zdroj uvádí jen celek.',
    steps: [
      { type: 'pour', dur: 10, water: 100 }, { type: 'wait', dur: 20 }, { type: 'pour', dur: 10, water: 100 }, { type: 'wait', dur: 20 },
      { type: 'pour', dur: 10, water: 100 }, { type: 'wait', dur: 20 }, { type: 'pour', dur: 10, water: 100 }, { type: 'wait', dur: 20 },
      { type: 'pour', dur: 10, water: 100 }, { type: 'wait', dur: 20 }, { type: 'pour', dur: 10, water: 100 }, { type: 'wait', dur: 20 },
      { type: 'pour', dur: 15, water: 150 }, { type: 'wait', dur: 75, label: 'Dokapat' }] },
  { id: 'cx-sprudge', method: 'chemex', name: 'Pozvolné nalévání', author: 'Sprudge',
    coffee: 40, temp: 96, grind: 'Středně hrubé', source: { label: 'Sprudge', url: 'https://sprudge.com/how-to-brew-with-a-chemex-coffee-maker-162034.html' },
    note: 'Po rozkvetení přilévej po 150–200 g tak, abys byl kolem 3:00 na 640 g. Přesné časy nalití jsou odhad.',
    steps: [
      { type: 'pour', dur: 10, water: 80 }, { type: 'wait', dur: 20 }, { type: 'pour', dur: 25, water: 190 }, { type: 'wait', dur: 35 },
      { type: 'pour', dur: 25, water: 190 }, { type: 'wait', dur: 40 }, { type: 'pour', dur: 25, water: 180 }, { type: 'wait', dur: 75, label: 'Dokapat' }] }
];
