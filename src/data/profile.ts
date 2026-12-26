// 生年月日。年齢はすべてここから決まるので、手で書き換える必要はありません。
// ・サイト本文の {age} … ページを開いた日の満年齢を自動で計算
// ・index.html の %BIRTH_YEAR% … 検索・SNS向け説明文。年が変わっても古くならない「生まれ年」を表示
export const BIRTH = { year: 2008, month: 9, day: 9 };

export function calculateAge(birth = BIRTH, now = new Date()) {
  const age = now.getFullYear() - birth.year;
  const month = now.getMonth() + 1;
  const beforeBirthday =
    month < birth.month || (month === birth.month && now.getDate() < birth.day);
  return beforeBirthday ? age - 1 : age;
}
