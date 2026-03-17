let products = [
  { id: 1, code: "SP001", name: "Laptop Dell XPS 15", price: 25000000 },
  { id: 2, code: "SP002", name: "iPhone 15 Pro Max", price: 32900000 },
];

const productForm = document.getElementById("product-form");
const productTbody = document.getElementById("product-tbody");
function renderProducts() {
  productTbody.innerHTML = ""; 

  products.forEach((product, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${product.code}</td>
      <td>${product.name}</td>
      <td>${Number(product.price).toLocaleString("vi-VN")}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editProduct(${product.id})">Sửa</button>
          <button class="btn-delete" onclick="deleteProduct(${product.id})">Xóa</button>
        </div>
      </td>
    `;
    productTbody.appendChild(row);
  });
}
function validateData(code, name, price) {
  if (!code || !name || !price) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return false;
  }
  const isDuplicate = products.some((p) => p.code === code);
  if (isDuplicate) {
    alert("Mã sản phẩm đã tồn tại!");
    return false;
  }
  if (name.length < 3) {
    alert("Tên sản phẩm phải có ít nhất 3 ký tự!");
    return false;
  }
  if (isNaN(price) || price < 1000) {
    alert("Giá sản phẩm phải là số dương và tối thiểu 1,000đ!");
    return false;
  }

  return true;
}
productForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const code = document.getElementById("product-code").value.trim();
  const name = document.getElementById("product-name").value.trim();
  const price = parseFloat(document.getElementById("product-price").value);
  if (validateData(code, name, price)) {
    const newProduct = {
      id: Date.now(),
      code: code,
      name: name,
      price: price,
    };
    products.push(newProduct);
    renderProducts();
    productForm.reset();
    alert("Thêm sản phẩm thành công!");
  }
});
function deleteProduct(id) {
  if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
    products = products.filter((p) => p.id !== id);
    renderProducts();
  }
}
function editProduct(id) {
    const product = products.find(p => p.id === id);
    if(product) {
        document.getElementById("product-code").value = product.code;
        document.getElementById("product-name").value = product.name;
        document.getElementById("product-price").value = product.price;
        alert("Thông tin đã được đưa lên form để chỉnh sửa!");
    }
}
renderProducts();