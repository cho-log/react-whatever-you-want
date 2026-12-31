import type { Population } from '../api/population';
import calculateNonResidentPopulation from '../utils/calculateNonResidentPopulation';

//장소 정보, 순위 props
export default function PopulationCard({ population, rank }: { population: Population; rank?: number }) {
  const { minPopulation, maxPopulation } = calculateNonResidentPopulation(population);

  return (
    <>
      {rank === undefined && <p>{rank}위</p>}
      <p>{population.AREA_NM}</p>
      <p>{population.AREA_CONGEST_LVL}</p>
      <p>
        {minPopulation.toLocaleString()}명 ~ {maxPopulation.toLocaleString()}명
      </p>
    </>
  );
}
