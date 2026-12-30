const API_KEY = import.meta.env.VITE_SEOUL_API_KEY;
const API_URL = `http://openapi.seoul.go.kr:8088/${API_KEY}/json/citydata_ppltn/1/5`;

export type Population = {
  AREA_NM: string;
  AREA_CONGEST_LVL: string;
  AREA_PPLTN_MIN: string;
  AREA_PPLTN_MAX: string;
  NON_RESNT_PPLTN_RATE: string; //비상주 인구 비율
  PPLTN_TIME: string; //데이더 기준 시간
};

export default async function getPopulation(location: string) {
  const response = await fetch(`${API_URL}/${encodeURIComponent(location)}`);

  if (!response.ok) {
    throw new Error('정보를 불러오지 못했습니다');
  }

  return response.json();
}
