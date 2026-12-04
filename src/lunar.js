/**
 * Astronomically accurate Vietnamese Lunar Calendar (Âm lịch Việt Nam, UTC+7)
 * ported directly from DynamicNotiCore's Swift implementation (Jean Meeus / Hồ Ngọc Đức).
 */

const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

function positiveMod(a, n) {
  const r = a % n;
  return r >= 0 ? r : r + n;
}

export function jdFromDate(dd, mm, yy) {
  const a = Math.floor((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  let jd =
    dd +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045;
  if (jd < 2299161) {
    jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
  }
  return jd;
}

function newMoon(k) {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const dr = Math.PI / 180;

  let jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);

  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;

  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));

  const deltat =
    T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;

  return jd1 + C1 - deltat;
}

function getNewMoonDay(k, timeZone) {
  return Math.floor(newMoon(k) + 0.5 + timeZone / 24);
}

function sunLongitude(jdn) {
  const T = (jdn - 2451545.0) / 36525;
  const T2 = T * T;
  const dr = Math.PI / 180;
  const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
  let L = (L0 + DL) * dr;
  L = L - Math.PI * 2 * Math.floor(L / (Math.PI * 2));
  return L;
}

function getSunLongitude(dayNumber, timeZone) {
  return Math.floor((sunLongitude(dayNumber - 0.5 - timeZone / 24) / Math.PI) * 6);
}

function getLunarMonth11(yy, timeZone) {
  const off = jdFromDate(31, 12, yy) - 2415021;
  const k = Math.floor(off / 29.530588853);
  let nm = getNewMoonDay(k, timeZone);
  if (getSunLongitude(nm, timeZone) >= 9) {
    nm = getNewMoonDay(k - 1, timeZone);
  }
  return nm;
}

function getLeapMonthOffset(a11, timeZone) {
  const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0;
  let i = 1;
  let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  do {
    last = arc;
    i += 1;
    arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  } while (arc !== last && i < 14);
  return i - 1;
}

function getSpecialHoliday(day, month, isLeap) {
  if (isLeap) return null;
  const key = `${month}-${day}`;
  const map = {
    "1-1": "Tết Nguyên Đán",
    "1-2": "Mùng 2 Tết",
    "1-3": "Mùng 3 Tết",
    "1-15": "Rằm Tháng Giêng",
    "3-10": "Giỗ Tổ Hùng Vương",
    "4-15": "Lễ Phật Đản",
    "5-5": "Tết Đoan Ngọ",
    "7-15": "Lễ Vu Lan",
    "8-15": "Tết Trung Thu",
    "12-23": "Ông Công Ông Táo"
  };
  if (map[key]) return map[key];
  if (day === 1) return "Ngày Mùng 1";
  if (day === 15) return "Ngày Rằm";
  return null;
}

export function getVietnameseLunarDate(date = new Date()) {
  // Always evaluate date components in Vietnam time (UTC+7)
  const vnTime = new Date(date.getTime() + (7 * 60 + date.getTimezoneOffset()) * 60000);
  const dd = vnTime.getDate();
  const mm = vnTime.getMonth() + 1;
  const yy = vnTime.getFullYear();
  const tz = 7.0;

  const dayNumber = jdFromDate(dd, mm, yy);
  const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = getNewMoonDay(k + 1, tz);
  if (monthStart > dayNumber) {
    monthStart = getNewMoonDay(k, tz);
  }

  let a11 = getLunarMonth11(yy, tz);
  let b11 = a11;
  let lunarYear;
  if (a11 >= monthStart) {
    lunarYear = yy;
    a11 = getLunarMonth11(yy - 1, tz);
  } else {
    lunarYear = yy + 1;
    b11 = getLunarMonth11(yy + 1, tz);
  }

  const lunarDay = dayNumber - monthStart + 1;
  const diff = Math.floor((monthStart - a11) / 29);
  let isLeapMonth = false;
  let lunarMonth = diff + 11;

  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, tz);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) isLeapMonth = true;
    }
  }

  if (lunarMonth > 12) lunarMonth -= 12;
  const adjustedYear = lunarMonth >= 11 && diff < 4 ? lunarYear - 1 : lunarYear;

  const yearCanChi = `${CAN[positiveMod(adjustedYear + 6, 10)]} ${CHI[positiveMod(adjustedYear + 8, 12)]}`;
  const dayCanChi = `${CAN[positiveMod(dayNumber + 9, 10)]} ${CHI[positiveMod(dayNumber + 1, 12)]}`;
  const dayStr = lunarDay <= 10 ? `Mùng ${lunarDay}` : `${lunarDay}`;
  const leapSuffix = isLeapMonth ? " (Nhuận)" : "";

  return {
    day: lunarDay,
    month: lunarMonth,
    year: adjustedYear,
    isLeapMonth,
    yearCanChi,
    dayCanChi,
    shortDateString: `${dayStr}/${lunarMonth}${leapSuffix}`,
    specialDayName: getSpecialHoliday(lunarDay, lunarMonth, isLeapMonth)
  };
}
