import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { LOCATIONS } from '../constants/locations';
import getPopulation from '../api/population';
import PopulationCard from '../components/PopulationCard';

function SearchResult({ location }: { location: string }) {
  const { data, isPending, isError } = useQuery({
    queryKey: ['population', location],
    queryFn: () => getPopulation(location),
  });

  if (isPending) {
    return <p className="message">장소를 불러오는 중입니다...</p>;
  }

  if (isError) {
    return <p className="message">장소를 불러오지 못했습니다.</p>;
  }

  const population = data?.['SeoulRtd.citydata_ppltn']?.[0];

  if (population === undefined) {
    return <p className="message">장소 정보가 없습니다.</p>;
  }

  return <PopulationCard population={population} />;
}

export default function Search() {
  const [keyword, setKeyword] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const filteredLocations = keyword === '' ? [] : LOCATIONS.filter((location) => location.includes(keyword));

  function handleSearch(event: React.ChangeEvent<HTMLInputElement>) {
    setKeyword(event.target.value);
  }

  function handleSelect(location: string) {
    setSelectedLocation(location);
    setKeyword('');
  }

  return (
    <>
      <h1 className="page-title">장소 검색</h1>
      <input className="search-input" type="search" placeholder="장소 검색" value={keyword} onChange={handleSearch} />
      <ul className="search-results">
        {filteredLocations.map((location) => {
          return (
            <li key={location}>
              <button className="search-results-button" onClick={() => handleSelect(location)}>
                {location}
              </button>
            </li>
          );
        })}
      </ul>
      {selectedLocation !== '' && keyword === '' && <SearchResult location={selectedLocation} />}
    </>
  );
}
