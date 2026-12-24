// 1. forEach() : Dùng để duyệt qua các phần tử của mảng
// Không thể dùng được từ break, continue
// Ví dụ: In ra các phần tử của mảng
const numbers = [1, 2, 3, 4, 2, 5, 6, 2];

// Khi dùng for
for (let i = 0; i < numbers.length; i++) {
  console.log(i);
}

// Dùng forEach()
numbers.forEach(function (element, index) {
  console.log(`Tại vị trí ${index} thì giá trị là: ${element}`);
});

// 2. find(): Dùng để duyệt qua các phần tử của mảng
// Trả về phần tử đầu tiên mà nó tìm thấy, nếu không tìm thấy sẽ trả về undefined

// Tìm kiếm phần tử 2 trong mảng numbers (phần tử đầu tiên)
let findValue = null;

for (let i = 0; i < numbers.length; i++) {
  //    Kiểm tra điều kiện
  if (numbers[i] === 10) {
    // Nếu tìm thấy thì sẽ gắn lại giá trị cho biến findValue và thoát khỏi vòng lặp
    findValue = numbers[i];
    break;
  }
}

// Kiểm tra điều kiện
if (findValue) {
  console.log("Giá trị tìm thấy: ", findValue);
} else {
  console.log("Không tìm thấy giá trị");
}

// Khi dùng find()
const findMethodValue = numbers.find(function (element) {
  return element === 20;
});

console.log("findMethodValue: ", findMethodValue);

// 3. filter(): Dùng để duyệt qua các phần tử mảng
// Trả về 1 mảng mới có các phần tử thỏa mãn điều kiện, nếu không thỏa mãn thì sẽ trả về []

const arrayEmpty = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    // Thêm các phần tử vào 1 mảng rỗng
    arrayEmpty.push(numbers[i]);
  }
}

console.log("Mảng chứa các số chẵn là: ", arrayEmpty);

// Dùng filter
// const result = numbers.filter(function (element) {
//   return element % 2 === 0;
// });

// const result = numbers.filter((element) => {
//   return element % 2 === 0;
// });

const result = numbers.filter((element) => element % 2 === 0);

console.log("result: ", result);

// 4. map(): Dùng để duyệt qua các phần tử của mảng, trả về 1 mảng mới có số lượng phần tử
// bằng với số lượng phần tử của mảng cũ nhưng đã được chỉnh sửa (nếu có)

// Xử lý mảng numbers và trả về 1 mảng mới có các phần tử được nhân đôi

const newNumbers = [];
for (let i = 0; i < numbers.length; i++) {
  newNumbers.push(numbers[i] * 2); // Array prototype
}

console.log("newNumbers: ", newNumbers);

// const newArray = numbers.map(function (element) {
//   return element * 2;
// });

const newArray = numbers.map((element) => element * 2);

console.log("newArray: ", newArray);
