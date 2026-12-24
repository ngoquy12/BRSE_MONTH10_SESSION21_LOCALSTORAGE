const formElement = document.querySelector("#form");
const inputElement = document.querySelector("#input");
const errorElement = document.querySelector("#error");
const listJobElement = document.querySelector("#list-job");

const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

// Bắt sự kiện submit form
formElement.addEventListener("submit", function (event) {
  // Ngăn chặn sự kiện load lại trang trong form
  event.preventDefault();

  //   Validate dữ liệu đầu vào
  if (!inputElement.value.trim()) {
    //   Nếu không có giá trị, thì show lỗi ra
    errorElement.style.display = "block";
  } else {
    errorElement.style.display = "none";

    // Gom tất cả các trường trong form thành 1 đối tượng
    const newJob = {
      id: Math.ceil(Math.random() * 10000000000),
      name: inputElement.value.trim(),
      status: false,
    };

    // Push dữ liệu vào trong mảng
    jobs.unshift(newJob);

    // Clear giá trị trong input
    inputElement.value = "";

    // Lưu dữ liệu lên localStorage
    localStorage.setItem("jobs", JSON.stringify(jobs));

    // Gọi hàm render để cập nhật lại giao diện
    renderListJob();
  }
});

// Hàm hiển thị danh sách công việc
function renderListJob() {
  // Render danh sách công việc ra ngoài giao diện
  const convertHtml = jobs.map(function (job, index) {
    return `
    <div>
        <input type="checkbox" />
        ${job.status ? `<s>${job.name}</s>` : `<span>${job.name}</s>`}
        <button>Sửa</button>
        <button onclick="handleDelete(${index})">Xóa</button>
    </div>
    `;
  });

  // Gắn chuỗi HTML đại diện cho dan sách công việc đã được lấy dữ liệu
  // từ mảng vào trong khối list-job
  // Trước đó cần phải chuyển dổi từ mảng thành chuỗi
  listJobElement.innerHTML = convertHtml.join("");
}

renderListJob();

// Chức năng xóa
function handleDelete(index) {
  // Xác nhận xóa
  const isConfirm = confirm("Bạn có muốn xóa công việc này không?");

  if (isConfirm) {
    // Xóa phần tử theo vị trí
    jobs.splice(index, 1);

    //   Lưu dữ liệu mới lên local
    localStorage.setItem("jobs", JSON.stringify(jobs));

    // Render lại giao diện
    renderListJob();
  }
}
