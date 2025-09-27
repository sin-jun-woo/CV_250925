// 학생들의 이름과 키 정보를 담은 객체들의 배열을 'students' 상수에 할당합니다.
const students = [
  { name: "김야구", height: 170 },
  { name: "이축구", height: 180 },
  { name: "박수영", height: 172 },
  { name: "정체조", height: 178 },
  { name: "최농구", height: 175 },
  { name: "송배구", height: 182 },
  { name: "이복싱", height: 163 },
  { name: "박농구", height: 171 },
  { name: "김야구", height: 173 },
  { name: "이수영", height: 180 },
];

// students 배열에서 findIndex() 메서드를 사용합니다.
// findIndex()는 주어진 조건을 만족하는 '첫 번째' 요소의 '인덱스(위치)'를 반환합니다.
// 여기서는 'student.height >= 175' (학생의 키가 175 이상인가?) 라는 조건을 확인합니다.
// 배열에서 이 조건을 처음으로 만족하는 학생은 5번째 요소인 { name: "최농구", height: 175 } 입니다.
// 배열의 인덱스는 0부터 시작하므로, 이 요소의 인덱스는 4입니다.
// 따라서 'index' 상수는 4 값을 갖게 됩니다.
const index = students.findIndex((student) => student.height >= 175);

// 콘솔에 "임시 주장의 이름 : "이라는 문자열과 함께, 찾은 학생의 이름을 출력합니다.
// students[index]는 students[4]와 같으므로, { name: "최농구", height: 175 } 객체를 가리킵니다.
// .name을 사용하여 이 객체의 name 속성 값인 "최농구"를 가져옵니다.
console.log("임시 주장의 이름 : ", students[index].name);
