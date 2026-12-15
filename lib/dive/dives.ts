import type { DiveMode, DivePack, PublicDivePack } from '@/lib/dive/types';
import { MODE_CONFIG, UNLIMITED_PROMPTS_PER_DIVE } from '@/lib/dive/types';
import { getDailyPackById } from '@/lib/dive/daily';
import { getMinecraftPackById } from '@/lib/dive/minecraft';
import { getPokemonPackById } from '@/lib/dive/pokemon';
import { getSportsPackById } from '@/lib/dive/sports';
import { getLongShotPackById } from '@/lib/dive/long-shot';
import { getOikPackById } from '@/lib/dive/one-in-a-krillion';
import { getStrangerThingsPackById } from '@/lib/dive/stranger-things';
import { getFarflungPackById } from '@/lib/dive/farflung';
import { getAnimalPackById } from '@/lib/dive/animal';
import { getSciencePackById } from '@/lib/dive/science';
import { getMedicalPackById } from '@/lib/dive/medical';
import { getGreatApePackById } from '@/lib/dive/great-ape';
import { getWonderhopPackById } from '@/lib/dive/wonderhop';
import { getGeographyPackById } from '@/lib/dive/geography';
import { getCountriesPackById } from '@/lib/dive/countries';
import { getSpacePackById } from '@/lib/dive/space';
import { getMoviesPackById } from '@/lib/dive/movies';
import { getFoodPackById } from '@/lib/dive/food';
import { getHistoryPackById } from '@/lib/dive/history';
import { getMusicPackById } from '@/lib/dive/music';
import { getGridironPackById } from '@/lib/dive/gridiron';
import { getSoccerPackById } from '@/lib/dive/soccer';
import { getPremierLeaguePackById } from '@/lib/dive/premier-league';
import { getChampionsLeaguePackById } from '@/lib/dive/champions-league';
import { getBasketballPackById } from '@/lib/dive/basketball';
import { getPlainPackById } from '@/lib/dive/plain';
import { getDoomscrollPackById } from '@/lib/dive/doomscroll';
import { getUnkrillionPackById } from '@/lib/dive/unkrillion';
import { getUnkrillionUnlimitedPackById } from '@/lib/dive/unkrillion-unlimited';
import { getTckPackById } from '@/lib/dive/too-clever';
import { getBiblePackById } from '@/lib/dive/bible';
import { getUfcPackById } from '@/lib/dive/ufc';
import { getBrawlStarsPackById } from '@/lib/dive/brawl-stars';
import { getFortnitePackById } from '@/lib/dive/fortnite';
import { getHungerGamesPackById } from '@/lib/dive/hunger-games';
import { getChristmasPackById } from '@/lib/dive/christmas';
import { getFratPackById } from '@/lib/dive/frat';
import { getCurryillionPackById } from '@/lib/dive/curryillion';
import { getZebraPackById } from '@/lib/dive/zebra';
import { getBaseballPackById } from '@/lib/dive/baseball';
import { getDeltarunePackById } from '@/lib/dive/deltarune';
import { getMarvelPackById } from '@/lib/dive/marvel';
import { getEastAsianFoodPackById } from '@/lib/dive/east-asian-food';
import { getEastAsianFoodOrDrinkPackById } from '@/lib/dive/east-asian-food-or-drink';
import { getVariantDailyPackById } from '@/lib/dive/variant-daily';

import classic1 from '@/data/dives/classic-1.json';
import classic2 from '@/data/dives/classic-2.json';
import classic3 from '@/data/dives/classic-3.json';
import classic4 from '@/data/dives/classic-4.json';
import classic5 from '@/data/dives/classic-5.json';

const PACKS: DivePack[] = [
  classic1 as DivePack,
  classic2 as DivePack,
  classic3 as DivePack,
  classic4 as DivePack,
  classic5 as DivePack,
].sort((a, b) => a.diveNumber - b.diveNumber);

for (const pack of PACKS) {
  if (pack.prompts.length !== UNLIMITED_PROMPTS_PER_DIVE) {
    throw new Error(`Dive ${pack.id} must have ${UNLIMITED_PROMPTS_PER_DIVE} prompts`);
  }
}

export function toPublicPack(
  pack: DivePack,
  mode: DiveMode,
  extras?: { date?: string }
): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    date: extras?.date,
    promptSeconds: MODE_CONFIG[mode].promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}

/** Resolve any known pack for server-side judging */
export function resolvePackById(id: string): DivePack | null {
  const unlimited = PACKS.find((p) => p.id === id);
  if (unlimited) return unlimited;
  const daily = getDailyPackById(id);
  if (daily) return daily;
  const minecraft = getMinecraftPackById(id);
  if (minecraft) return minecraft;
  const pokemon = getPokemonPackById(id);
  if (pokemon) return pokemon;
  const sports = getSportsPackById(id);
  if (sports) return sports;
  const longShot = getLongShotPackById(id);
  if (longShot) return longShot;
  const oik = getOikPackById(id);
  if (oik) return oik;
  const st = getStrangerThingsPackById(id);
  if (st) return st;
  const farflung = getFarflungPackById(id);
  if (farflung) return farflung;
  const animal = getAnimalPackById(id);
  if (animal) return animal;
  const science = getSciencePackById(id);
  if (science) return science;
  const medical = getMedicalPackById(id);
  if (medical) return medical;
  const greatApe = getGreatApePackById(id);
  if (greatApe) return greatApe;
  const wonderhop = getWonderhopPackById(id);
  if (wonderhop) return wonderhop;
  const geography = getGeographyPackById(id);
  if (geography) return geography;
  const countries = getCountriesPackById(id);
  if (countries) return countries;
  const space = getSpacePackById(id);
  if (space) return space;
  const movies = getMoviesPackById(id);
  if (movies) return movies;
  const food = getFoodPackById(id);
  if (food) return food;
  const history = getHistoryPackById(id);
  if (history) return history;
  const music = getMusicPackById(id);
  if (music) return music;
  const gridiron = getGridironPackById(id);
  if (gridiron) return gridiron;
  const soccer = getSoccerPackById(id);
  if (soccer) return soccer;
  const premierLeague = getPremierLeaguePackById(id);
  if (premierLeague) return premierLeague;
  const championsLeague = getChampionsLeaguePackById(id);
  if (championsLeague) return championsLeague;
  const basketball = getBasketballPackById(id);
  if (basketball) return basketball;
  const plain = getPlainPackById(id);
  if (plain) return plain;
  const doom = getDoomscrollPackById(id);
  if (doom) return doom;
  const unk = getUnkrillionPackById(id);
  if (unk) return unk;
  const unku = getUnkrillionUnlimitedPackById(id);
  if (unku) return unku;
  const tck = getTckPackById(id);
  if (tck) return tck;
  const bible = getBiblePackById(id);
  if (bible) return bible;
  const ufc = getUfcPackById(id);
  if (ufc) return ufc;
  const brawl = getBrawlStarsPackById(id);
  if (brawl) return brawl;
  const fortnite = getFortnitePackById(id);
  if (fortnite) return fortnite;
  const hunger = getHungerGamesPackById(id);
  if (hunger) return hunger;
  const christmas = getChristmasPackById(id);
  if (christmas) return christmas;
  const frat = getFratPackById(id);
  if (frat) return frat;
  const curryillion = getCurryillionPackById(id);
  if (curryillion) return curryillion;
  const zebra = getZebraPackById(id);
  if (zebra) return zebra;
  const baseball = getBaseballPackById(id);
  if (baseball) return baseball;
  const deltarune = getDeltarunePackById(id);
  if (deltarune) return deltarune;
  const marvel = getMarvelPackById(id);
  if (marvel) return marvel;
  const eastAsianFood = getEastAsianFoodPackById(id);
  if (eastAsianFood) return eastAsianFood;
  const eastAsianFoodOrDrink = getEastAsianFoodOrDrinkPackById(id);
  if (eastAsianFoodOrDrink) return eastAsianFoodOrDrink;
  return getVariantDailyPackById(id);
}

export function listDivePacks(): DivePack[] {
  return PACKS;
}

export function getDivePack(idOrNumber: string | number = 'classic-1'): DivePack {
  if (typeof idOrNumber === 'number') {
    return PACKS.find((p) => p.diveNumber === idOrNumber) ?? PACKS[0];
  }
  return PACKS.find((p) => p.id === idOrNumber) ?? PACKS[0];
}

export function getNextDivePack(currentId: string): DivePack {
  const idx = PACKS.findIndex((p) => p.id === currentId);
  if (idx < 0) return PACKS[0];
  return PACKS[(idx + 1) % PACKS.length];
}

export function getDivePackCount(): number {
  return PACKS.length;
}
