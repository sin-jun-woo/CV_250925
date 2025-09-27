// 일일 지출 내역을 담은 숫자 배열을 'dailyExpenses'라는 상수에 할당합니다.
// 0은 지출이 없는 날, 0보다 큰 숫자는 지출이 있는 날의 금액을 의미합니다.
const dailyExpenses = [
  12000, 15000, 0, 0, 8000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
];

// 'dailyExpenses' 배열에 대해 some() 메서드를 사용합니다.
// some() 메서드는 배열의 요소 중 하나라도 주어진 조건을 만족하면 true를 반환하고, 그렇지 않으면 false를 반환합니다.
// 여기서는 'expense > 0' (지출액이 0보다 큰가?) 라는 조건을 확인합니다.
// 배열에 12000, 15000, 8000과 같이 0보다 큰 값이 있으므로, some() 메서드는 true를 반환합니다.
// 따라서 'challengeSuccess' 상수는 true 값을 갖게 됩니다.
const challengeSuccess = dailyExpenses.some((expense) => expense > 0);

// if-else 조건문을 사용하여 'challengeSuccess' 변수의 값에 따라 다른 메시지를 출력합니다.
// 'challengeSuccess'가 true이므로 if 블록 안의 코드가 실행됩니다.
if (challengeSuccess) {
  // 콘솔에 "챌린지 실패 : 지출이 있습니다." 라는 메시지를 출력합니다.
  console.log("챌린지 실패 : 지출이 있습니다.");
} else {
  // 만약 'challengeSuccess'가 false였다면 (즉, 모든 지출이 0이었다면) 이 코드가 실행됩니다.
  console.log("챌린지 성공 : 지출이 없습니다.");
}
