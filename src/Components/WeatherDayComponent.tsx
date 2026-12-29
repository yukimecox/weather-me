const WeatherDayComponent = () => {
  return (
    <article className="h-4/5 w-1/7 @container">
      <div className="bg-lightblue-base h-full grid grid-rows-[50fr_49fr_1fr]">
        <section className="flex justify-between p-3">
          <div className="bg-yellow-base rounded-full size-16"></div>
          <section className="flex flex-col text-xl/5 font-bold text-white">
            <span>Mon 3</span>
            <span>Sunny</span>
          </section>
        </section>
        <section 
          className="
            section-tilt
            bg-grey-base text-white text-2xl font-bold flex justify-between items-start px-1.5
          "
        >
          <p className="mt-[calc(50cqw+0.5rem)]">13°</p>
          <p className="mt-7">24°</p>
        </section>
        <footer className="bg-yellow-base"></footer>
      </div>
    </article>
  );
};

export default WeatherDayComponent;