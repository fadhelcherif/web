/** @format */

import React from 'react';
import Image from 'next/image';
import { cn } from '@/utils/cn';

type Props = {
  iconName: string;
} & React.HTMLProps<HTMLDivElement>;

export default function WeatherIcon({ iconName, className, ...rest }: Props) {
  // Construct the icon URL
  const iconUrl = `https://openweathermap.org/img/wn/${iconName}@2x.png`; 
  // ⚠️ Notice: use "img/wn/" not "img/w/" (OpenWeather uses "wn"!)

  return (
    <div {...rest} className={cn('relative w-20 h-20', className)}>
      <Image
        src={iconUrl}
        alt="Weather icon"
        width={100}
        height={100}
        unoptimized // optional: bypass Next.js optimization
      />
    </div>
  );
}
