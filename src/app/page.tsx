/** @format */
"use client";

import { useState } from "react";
import Navbar from "@/components/navbar";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { parseISO, format, fromUnixTime } from "date-fns";
import Container from "@/components/container";
import WeatherIcon from "@/components/WeatherIcon";
import { getDayOrNightIcon } from "@/utils/getDayorNightIcon";
import { metersToKilometers } from "@/utils/meterstokilometers";
import WeatherDetails from "@/components/WeatherDetails";
import ForecastWeatherDetail from "@/components/ForecastWeatherDetail";


// --- Interfaces ---
interface WeatherDetail {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  visibility?: number;
  wind?: {
    speed: number;
  };
  weather: {
    id: number;
    main: string;
    description: string;
    icon: string;
  }[];
  dt_txt: string;
}

interface WeatherData {
  cod: string;
  list: WeatherDetail[];
  city: {
    name: string;
    sunrise: number;
    sunset: number;
  };
}

// --- Utility functions ---
function convertKelvinToCelsius(kelvin: number): number {
  return Math.round(kelvin - 273.15);
}


// --- Component ---
export default function Home() {
  const [place] = useState("Tunis");

  const { isLoading, data } = useQuery<WeatherData>({
    queryKey: ["weatherData", place],
    queryFn: async () => {
      const { data } = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${place}&appid=${process.env.NEXT_PUBLIC_WEATHER_KEY}&cnt=56`
      );
      return data;
    },
  });


  console.log("data", data);

  if (isLoading)
    return (
      <div className="flex items-center min-h-screen justify-center">
        <p className="animate-bounce">Loading...</p>
      </div>
    );

  if (!data) return null;

  const firstData = data.list[0];

  // --- get one forecast per day (from 3-hour intervals) ---
  const firstDataForEachDate = data.list.filter((item, index) => index % 8 === 0);

  return (
    <div className="flex flex-col gap-4 bg-gray-100 min-h-screen">
      <Navbar location={data.city.name} />
      <main className="px-3 max-w-7xl mx-auto flex flex-col gap-9 w-full pb-10 pt-4">
        <section className="space-y-4">
          <div className="space-y-2 text-center">
            <h2 className="flex gap-1 text-2xl items-end justify-center">
              <p>{format(parseISO(firstData.dt_txt), "EEEE")}</p>
              <p>{format(parseISO(firstData.dt_txt), "dd.MM.yyyy")}</p>
            </h2>

            <Container className="gap-10 px-6 items-center">
              {/* main weather icon */}
              <div className="flex flex-col items-center">
                <WeatherIcon
                  iconName={getDayOrNightIcon(
                    firstData.weather[0].icon,
                    firstData.dt_txt
                  )}
                />
                <p className="text-sm">{firstData.weather[0].description}</p>
              </div>

              <div className="flex flex-col px-4">
                <span className="text-5xl">
                  {convertKelvinToCelsius(firstData.main.temp)}°
                </span>
                <p className="text-xs space-x-1 whitespace-nowrap">
                  <span>
                    Feels like {convertKelvinToCelsius(firstData.main.feels_like)}°
                  </span>
                </p>
                <p className="text-xs space-x-2">
                  <span>{convertKelvinToCelsius(firstData.main.temp_min)}°↓ </span>
                  <span>{convertKelvinToCelsius(firstData.main.temp_max)}°↑</span>
                </p>
              </div>

            {/* time  and weather  icon */}
                  <div className="flex gap-10 sm:gap-16 overflow-x-auto w-full justify-between pr-3">
                    {data?.list.map((d, i) => (
                      <div
                        key={i}
                        className="flex flex-col justify-between gap-2 items-center text-xs font-semibold "
                      >
                        <p className="whitespace-nowrap">
                          {format(parseISO(d.dt_txt), "h:mm a")}
                        </p>

                        {/* <WeatherIcon iconName={d.weather[0].icon} /> */}
                        <WeatherIcon
                          iconName={getDayOrNightIcon(
                            d.weather[0].icon,
                            d.dt_txt
                          )}
                        />
                        <p>{convertKelvinToCelsius(d?.main.temp ?? 0)}°</p>
                      </div>
                    ))}
                  </div>
                </Container>
              </div>
              <div className=" flex gap-4">
                {/* left  */}
                <Container className="w-fit  justify-center flex-col px-4 items-center ">
                  <p className=" capitalize text-center">
                    {firstData?.weather[0].description}{" "}
                  </p>
                  <WeatherIcon
                    iconName={getDayOrNightIcon(
                      firstData?.weather[0].icon ?? "",
                      firstData?.dt_txt ?? ""
                    )}
                  />
                </Container>
                <Container className="bg-yellow-300/80  px-6 gap-4 justify-between overflow-x-auto">
                  <WeatherDetails
                    visability={metersToKilometers(
                      firstData?.visibility ?? 10000
                    )}
                    airPressure={`${firstData?.main.pressure} hPa`}
                    humidity={`${firstData?.main.humidity}%`}
                    sunrise={format(fromUnixTime(data?.city.sunrise ?? 1702949452), "H:mm")}
                    sunset={format(fromUnixTime(data?.city.sunset ?? 1702517657), "H:mm")}
                    windSpeed={`${(firstData?.wind?.speed ?? 1.64)} km/h`}
                  />
                </Container>
                {/* right  */}
              </div>
            </section>

            {/* 7 day forcast data  */}
            <section className="flex w-full flex-col gap-4  ">
              <p className="text-2xl">Forecast (7 days)</p>
              {firstDataForEachDate.map((d, i) => (
                <ForecastWeatherDetail
                  key={i}
                  description={d?.weather[0].description ?? ""}
                  weatehrIcon={d?.weather[0].icon ?? "01d"}
                  date={d ? format(parseISO(d.dt_txt), "dd.MM") : ""}
                  day={format(parseISO(d.dt_txt), "EEEE")}
                  feels_like={d?.main.feels_like ?? 0}
                  temp={d?.main.temp ?? 0}
                  temp_max={d?.main.temp_max ?? 0}
                  temp_min={d?.main.temp_min ?? 0}
                  airPressure={`${d?.main.pressure} hPa `}
                  humidity={`${d?.main.humidity}% `}
                  sunrise={format(
                    fromUnixTime(data?.city.sunrise ?? 1702517657),
                    "H:mm"
                  )}
                  sunset={format(
                    fromUnixTime(data?.city.sunset ?? 1702517657),
                    "H:mm"
                  )}
                  visability={`${metersToKilometers(d?.visibility ?? 5 )} `}
                  windSpeed={`${(d?.wind?.speed ?? 1.64)} km/h`}
                />
              ))}
            </section>
      </main>
    </div>
  );
}
