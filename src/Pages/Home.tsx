import WeatherDayComponent from "@/Components/WeatherDayComponent";

function Home() {
  return (
    <main className="px-10">
      <article className="h-screen flex justify-center items-center gap-5">
        <WeatherDayComponent />
        <WeatherDayComponent />
        <WeatherDayComponent />
        <WeatherDayComponent />
        <WeatherDayComponent />
        <WeatherDayComponent />
        <WeatherDayComponent />
      </article>
    </main>
  );
};

export default Home;