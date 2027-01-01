import type { Population } from '../api/population';

//장소 정보 파라미터
export default function calculateNonResidentPopulation(population: Population) {
  const rate = Number(population.NON_RESNT_PPLTN_RATE);
  const minPopulation = Math.round((Number(population.AREA_PPLTN_MIN) * rate) / 100);
  const maxPopulation = Math.round((Number(population.AREA_PPLTN_MAX) * rate) / 100);

  return { minPopulation, maxPopulation };
}
