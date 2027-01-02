import LoadingSkeleton from "@/Components/Skeletons/LoadingSkeleton";
import WeatherDayComponent from "@/Components/WeatherDayComponent";
import { weatherApi } from "@/Services/weatherApi";
import { useQuery } from "@tanstack/react-query";

function Home() {
  const { data: weather, isPending, error } = useQuery({
    queryKey: ["weather"],
    queryFn: ({ signal }) => weatherApi(signal),
    staleTime: Infinity,
    gcTime: Infinity,
    networkMode: "offlineFirst",
    meta: { persist: true }
  });

  return (
    <main className="px-10">
      <article className="h-screen flex justify-center items-center gap-5">
        {isPending && (<LoadingSkeleton />)}
        {(weather && !error)? (
          weather.map((day) => (
            <WeatherDayComponent 
              date={day.date}
              weather_code={day.weather_code}
              temp_max={day.temp_max}
              temp_min={day.temp_min}
            />
          ))
        ) : (
          <p>Cannot load the weather data</p>
        )}
      </article>
    </main>
  );
};

export default Home;