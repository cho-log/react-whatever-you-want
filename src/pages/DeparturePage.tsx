import { useQuery } from "@tanstack/react-query";
import { getDepartures } from "../api/flightsInformation";

export default function DeparturePage() {
    const { data, isPending, isError } = useQuery<FlightResponse>({
        queryKey: ["flights", "departures"],
        queryFn: getDepartures,
    });

    if (isPending) return <p>출발 항공기편을 조회중입니다...</p>
    if (isError) return <p>출발 항공기편 정보를 불러오지 못했습니다...</p>

    const flights = data.response.body.items;

    return (
        <main className="p-8">
            <h1 className="mb-4 text-2xl font-bold">출발 항공편</h1>
            <p className="mb-4">조회된 항공편 건수:{data.response.body.totalCount}</p>

            <table className="w-full border-collapse text-left">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-3">항공사</th>
                        <th className="border p-3">편명</th>
                        <th className="border p-3">출발 예정 시간</th>
                        <th className="border p-3">도착지</th>
                        <th className="border p-3">상태</th>
                    </tr>
                </thead>
                <tbody>
                    {flights.map((flight,index)=>(
                        <tr key={`${flight.flightId}-${flight.scheduleDateTime}-${index}`}>
                            <td className="border p-3">{flight.airline}</td>
                            <td className="border p-3">{flight.flightId}</td>
                            <td className="border p-3">{formatFlightTime(flight.scheduleDateTime)}</td>
                            <td className="border p-3">{flight.airport}</td>
                            <td className="border p-3">{flight.remark}</td>
                        </tr>
                    )
                )}
                </tbody>
            </table>
        </main>
    );
    
}

type Flight = {
    airline: string;
    flightId: string;
    scheduleDateTime: string;
    airport: string;
    remark: string;

}

type FlightResponse = {
    response: {
        body: {
            totalCount: number;
            items: Flight[];
        };
    };
};


function formatFlightTime(value:string){
    const year=value.slice(2,4);
    const month=value.slice(4,6);
    const day=value.slice(6,8);
    const hour=value.slice(8,10);
    const minutes=value.slice(10,12);

    return `${year}년 ${month}/${day} ${hour}:${minutes}`;
}

