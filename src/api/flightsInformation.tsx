//인천 공항 여객편 주간 운항 api 기본 주소
const BASE_URL=
"https://apis.data.go.kr/B551177/StatusOfPassengerFlightsDSOdp";


async function requestFlightsInformation(operation: string){
    const url=new URL(`${BASE_URL}/${operation}`);
    const KEY=import.meta.env.VITE_FLIGHT_API_KEY;

    if(!KEY){
        throw new Error("인증키가 설정되지 않았습니다.");
    }
    url.searchParams.set("serviceKey",KEY);
    url.searchParams.set("type","json");
    
    const response =await fetch(url);

    if(!response.ok){
        throw new Error(`항공편 조회 실패`);
    }

    return response.json();
}

export function getDepartures(){
    return requestFlightsInformation("getPassengerDeparturesDSOdp")
}

export function getArrivals(){
    return requestFlightsInformation("getPassengerArrivalsDSOdp")
}
