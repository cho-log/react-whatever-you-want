import { useQueries } from '@tanstack/react-query';
import type { Population } from '../api/population';
import { LOCATIONS } from '../constants/locations';
import getPopulation from '../api/population';
import PopulationCard from '../components/PopulationCard';
import calculateNonResidentPopulation from '../utils/calculateNonResidentPopulation';

const RANKING_LIMIT = 20;

export default function Home() {
  const results = useQueries({
    queries: LOCATIONS.map((location) => ({
      queryKey: ['population', location],
      queryFn: () => getPopulation(location),
    })),
  });
  const isError = results.some((result) => result.isError);
  const isPending = results.some((result) => result.isPending);

  if (isError) {
    return <p className="message">실시간 랭킹을 불러오는데 실패했습니다.</p>;
  }
  if (isPending) {
    return <p className="message">실시간 랭킹을 불러오는 중입니다.</p>;
  }

  const populations: Population[] = [];

  results.forEach((result) => {
    const population = result.data?.['SeoulRtd.citydata_ppltn']?.[0];
    if (population === undefined) return;
    populations.push(population);
  });

  if (populations.length === 0) {
    return <p className="message">장소 정보가 없습니다.</p>;
  }

  populations.sort((a, b) => {
    const { maxPopulation: maxPopulationA } = calculateNonResidentPopulation(a);
    const { maxPopulation: maxPopulationB } = calculateNonResidentPopulation(b);
    return maxPopulationB - maxPopulationA;
  });

  return (
    <>
      <h1 className="page-title">실시간 랭킹</h1>
      <p className="updated-at">{populations[0].PPLTN_TIME}기준</p>
      <div className="ranking-list">
        {populations.slice(0, RANKING_LIMIT).map((population, index) => (
          <PopulationCard key={population.AREA_NM} population={population} rank={index + 1} />
        ))}
      </div>
    </>
  );
}
