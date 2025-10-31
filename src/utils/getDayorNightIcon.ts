/** @format */

export function getDayOrNightIcon(
    iconName: string,
    dateTimeString: string
  ): string {
    const hours = new Date(dateTimeString).getHours(); // Get the hour from the date string
  
    const isDayTime = hours >= 6 && hours < 18; // Consider daytime from 6 AM to 6 PM
  
    // Replace the last character 'n' (night) with 'd' (day) if it's daytime
    if (isDayTime) {
      return iconName.replace(/.$/, "d");
    } else {
      // Otherwise, ensure the icon is for nighttime
      return iconName.replace(/.$/, "n");
    }
  }
  