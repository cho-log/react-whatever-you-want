import type { Population } from '../api/population';
import calculateNonResidentPopulation from '../utils/calculateNonResidentPopulation';

//장소 정보, 순위 props
export default function PopulationCard({ population, rank }: { population: Population; rank?: number }) {
  const { minPopulation, maxPopulation } = calculateNonResidentPopulation(population);

  return (
    <div className="population-card">
      {rank !== undefined && <p>{rank}위</p>}
      <p className="place-name">{population.AREA_NM}</p>
      <p className="congestion">{population.AREA_CONGEST_LVL}</p>
      <p className="population-count">
        {minPopulation.toLocaleString()}명 ~ {maxPopulation.toLocaleString()}명
      </p>
    </div>
  );
}
