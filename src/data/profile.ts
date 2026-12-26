// 生年月日。サイト本文の {age} と、index.html の %AGE%（検索・SNS向け説明文）の
// 両方がこの日付から計算した満年齢に置き換わります。
export const BIRTH = { year: 2008, month: 9, day: 9 };

export function calculateAge(birth = BIRTH, now = new Date()) {
  const age = now.getFullYear() - birth.year;
  const month = now.getMonth() + 1;
  const beforeBirthday =
    month < birth.month || (month === birth.month && now.getDate() < birth.day);
  return beforeBirthday ? age - 1 : age;
}
