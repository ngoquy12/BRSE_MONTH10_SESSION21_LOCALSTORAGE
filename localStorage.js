// localStorage là nơi lưu trữ dữ liệu dài hạn nằm trên trình duyệt
// Có thể hiểu là dữ liệu được lưu lên thì không bị mất đi, trừ khi xóa
// 1. Thao tác lưu dữ liệu lên local
localStorage.setItem("fullName", "Nguyễn Văn A")
localStorage.setItem("age", 40)

// Lưu dữ liệu theo dạng mảng
const users = [
    {
        id: 1,
        name: "Nam"
    }
]

const student = {
    id: 1,
    name: "An"
}

// JSON.stringify(): Chuyển kiểu dữ liệu của JS sang JSON

localStorage.setItem("users", JSON.stringify(users))
localStorage.setItem("student", JSON.stringify(student))

// Câp nhật (ghi đè lại giá trị cũ)
localStorage.setItem("fullName", "Nguyễn Văn B")

// 2. Thao tác đọc dữ liệu
const fullName =  localStorage.getItem("fullName")
console.log("fullName: ", fullName);

const age =  localStorage.getItem("age")
console.log("age: ", age);

const keyNotFound = localStorage.getItem("abc")
console.log("keyNotFound: ", keyNotFound);

// Chuyển đổi từ kiểu JSON sang kiểu JS (JSON.parse)
const userLocals = JSON.parse(localStorage.getItem("users"))
console.log("userLocals: ", userLocals);

// 3. Thao tác xóa dữ liệu
localStorage.removeItem("age")
localStorage.removeItem("student")

// Xóa tất cả dữ liệu trên local
localStorage.clear()