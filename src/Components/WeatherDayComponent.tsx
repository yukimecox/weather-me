import type { WeatherDay } from "@/Services/weatherApi";
import { convertToDayOfWeekNumberShorthand } from "@/Utils/convertToDayOfWeekNumberShorthand";
import { convertWeatherCodeToName } from "@/Utils/convertWeatherCodeToName";
import { temperaturePosYShift } from "@/Utils/temperaturePosYShift";

const WeatherDayComponent = ({ date, weather_code, temp_max, temp_min }: WeatherDay) => {
  return (
    <article className="h-4/5 w-1/7 @container">
      <div className="bg-lightblue-base h-full grid grid-rows-[50fr_49fr_1fr]">
        <section className="flex justify-between p-3">
          <div className="bg-yellow-base rounded-full size-16 shrink-0"></div>
          <section className="flex min-w-0 flex-col font-bold text-white text-right">
            <span className="text-2xl/6 pb-2">{convertToDayOfWeekNumberShorthand(date)}</span>
            <span className="text-xl/5">{convertWeatherCodeToName(weather_code)}</span>
          </section>
        </section>
        <section 
          className="
            section-tilt
            bg-grey-base text-white text-3xl font-bold 
            flex justify-between items-start px-1.5
          "
        >
          <p style={temperaturePosYShift(1)}>{temp_min.toFixed(0)}°</p>
          <p style={temperaturePosYShift(0.3)}>{temp_max.toFixed(0)}°</p>
        </section>
        <footer className="bg-yellow-base"></footer>
      </div>
    </article>
  );
};

export default WeatherDayComponent;