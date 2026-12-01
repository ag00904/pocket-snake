// Playable snake species, modelled loosely on their real-world traits.
// spd: land speed, swim: swim speed, hp: toughness, ven: strike damage (hits per strike), heat: body-heat comfort shift,
// girth: body thickness, grow: growth rate, home: native biome index (see BIOMES in world.js).
export const SPECIES = [
  { id: 'python', name: 'Ball Python', sci: 'Python regius', pal: 'python', lvl: 1, home: 2,
    fact: 'A calm West African constrictor that squeezes its prey.',
    spd: 1, swim: .9, hp: 1.25, ven: 1, girth: 1.05, grow: 1, heat: 0,
    ability: { id: 'constrict', name: 'Constrict', desc: 'Coils around the target: double damage, and you can swallow deer while still a Juvenile.', cd: 6 } },
  { id: 'rattler', name: 'Western Diamondback', sci: 'Crotalus atrox', pal: 'rattler', lvl: 2, home: 1,
    fact: 'A desert pit viper that senses body heat and warns with its rattle.',
    spd: 1, swim: .7, hp: 1, ven: 2, girth: 1, grow: .9, heat: 12, sense: 2,
    ability: { id: 'rattle', name: 'Rattle', desc: 'A buzzing warning: predators nearby turn and flee.', cd: 10 } },
  { id: 'cobra', name: 'King Cobra', sci: 'Ophiophagus hannah', pal: 'cobra', lvl: 4, home: 0,
    fact: 'The longest venomous snake, from the forests of India and Southeast Asia.',
    spd: 1.08, swim: .9, hp: 1.05, ven: 2, girth: .95, grow: 1.1, heat: 4, hood: true,
    ability: { id: 'hood', name: 'Hood display', desc: 'Rear up and spread your hood: every predator within 18 m flees.', cd: 12 } },
  { id: 'mamba', name: 'Black Mamba', sci: 'Dendroaspis polylepis', pal: 'blackmamba', lvl: 6, home: 2,
    fact: 'The fastest snake in Africa, with a deadly, fast-acting venom.',
    spd: 1.25, swim: .8, hp: .85, ven: 3, girth: .85, grow: .95, heat: 10,
    ability: { id: 'burst', name: 'Burst', desc: 'Four seconds of top speed that costs no stamina.', cd: 14 } },
  { id: 'anaconda', name: 'Green Anaconda', sci: 'Eunectes murinus', pal: 'anaconda', lvl: 9, home: 3,
    fact: 'The heaviest snake on Earth, an ambush hunter of Amazon rivers.',
    spd: .9, swim: 1.7, hp: 1.5, ven: 1, girth: 1.3, grow: 1.35, heat: 2,
    ability: { id: 'ambush', name: 'Water ambush', desc: 'While in water you are hidden, and your next strike grabs anything in reach.', cd: 8 } },
];
export const speciesById = id => SPECIES.find(s => s.id === id) || SPECIES[0];
