import moment from "moment-jalaali";

export function DateHelper() {
  function getJalaliDateNow(): string {
    const jalaliDate = moment().format("jYYYY-jMM-jDD");
    return jalaliDate;
  }

  function getMiladiDateNow(): string {
    const jalaliDate = moment().format("YYYY-MM-DD");
    return jalaliDate;
  }

  function jalaliToMiladi(date?: string) {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();

    const miladiDate = moment(
      `${date ?? getJalaliDateNow()} ${hours}:${minutes}`,
      "jYYYY/jMM/jDD",
    ).format("YYYY-MM-DDTHH:mm:ss.SSS[Z]");
    return miladiDate;
  }

  function miladiToJalali(date: string) {
    return moment(date).format("jYYYY/jMM/jDD");
  }

  function isLeapYear(year: number): boolean {
    return year % 33 <= 7;
  }

  function getDaysInMonth(month: number, year: number): number {
    const daysInMonth = [0, 31, 31, 31, 31, 31, 31, 30, 30, 30, 31, 30];
    if (month === 12) {
      return isLeapYear(year) ? 30 : 29;
    }
    return daysInMonth[month];
  }

  function getDatesBetween(start: string, end: string): string[] {
    const dates: string[] = [];
    const [startYear, startMonth, startDay] = start.split("/").map(Number);
    const [endYear, endMonth, endDay] = end.split("/").map(Number);

    let currentYear = startYear;
    let currentMonth = startMonth;
    let currentDay = startDay;

    while (
      currentYear < endYear ||
      (currentYear === endYear &&
        (currentMonth < endMonth || (currentMonth === endMonth && currentDay <= endDay)))
    ) {
      dates.push(
        `${currentYear}/${String(currentMonth).padStart(2, "0")}/${String(currentDay).padStart(
          2,
          "0",
        )}`,
      );

      currentDay++;

      if (currentDay > getDaysInMonth(currentMonth, currentYear)) {
        currentDay = 1;
        currentMonth++;

        if (currentMonth > 12) {
          currentMonth = 1;
          currentYear++;
        }
      }
    }

    return dates;
  }

  return { jalaliToMiladi, getJalaliDateNow, getDatesBetween, getMiladiDateNow, miladiToJalali };
}
