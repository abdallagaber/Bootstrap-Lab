document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registrationForm");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const age = document.getElementById("age");
  const successMessage = document.getElementById("successMessage");

  function validatePasswordMatch() {
    if (password.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity("Passwords do not match");
      return false;
    } else {
      confirmPassword.setCustomValidity("");
      return true;
    }
  }

  function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
      email.setCustomValidity("Please enter a valid email address");
      return false;
    } else {
      email.setCustomValidity("");
      return true;
    }
  }

  function validatePhone() {
    const phonePattern = /^[0-9]{10,15}$/;
    if (phone.value && !phonePattern.test(phone.value)) {
      phone.setCustomValidity("Phone number must be 10-15 digits");
      return false;
    } else {
      phone.setCustomValidity("");
      return true;
    }
  }

  function validateAge() {
    const ageValue = parseInt(age.value);
    if (ageValue < 18 || ageValue > 120) {
      age.setCustomValidity("Age must be between 18 and 120");
      return false;
    } else {
      age.setCustomValidity("");
      return true;
    }
  }

  confirmPassword.addEventListener("input", function () {
    validatePasswordMatch();
  });

  password.addEventListener("input", function () {
    if (confirmPassword.value) {
      validatePasswordMatch();
    }
  });

  email.addEventListener("input", function () {
    validateEmail();
  });

  phone.addEventListener("input", function () {
    validatePhone();
  });

  age.addEventListener("input", function () {
    validateAge();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    event.stopPropagation();

    const isPasswordMatch = validatePasswordMatch();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isAgeValid = validateAge();

    form.classList.add("was-validated");

    if (
      form.checkValidity() &&
      isPasswordMatch &&
      isEmailValid &&
      isPhoneValid &&
      isAgeValid
    ) {
      const formData = {
        fullName: document.getElementById("fullName").value,
        email: email.value,
        phone: phone.value,
        age: age.value,
        gender: document.getElementById("gender").value,
        password: password.value,
      };

      successMessage.classList.remove("d-none");

      console.log("Registration Data:", formData);

      setTimeout(function () {
        form.reset();
        form.classList.remove("was-validated");
        successMessage.classList.add("d-none");
      }, 3000);
    }
  });
});

const products = [
  {
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    name: "Product 1",
    stock: 25,
    price: 10000,
  },
  {
    img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400",
    name: "Product 2",
    stock: 40,
    price: 30000,
  },
  {
    img: "https://images.unsplash.com/photo-1588508065123-287b28e013da?w=400",
    name: "Product 3",
    stock: 20,
    price: 20000,
  },
  {
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
    name: "Product 4",
    stock: 25,
    price: 10000,
  },
  {
    img: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400",
    name: "Product 5",
    stock: 40,
    price: 30000,
  },
  {
    img: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400",
    name: "Product 6",
    stock: 20,
    price: 20000,
  },
  {
    img: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=400",
    name: "Product 7",
    stock: 20,
    price: 20000,
  },
  {
    img: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=400",
    name: "Product 8",
    stock: 20,
    price: 20000,
  },
];

function displayProducts() {
  const container = document.getElementById("productsContainer");

  products.forEach((product, index) => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-3";

    const card = document.createElement("div");
    card.className = "card h-100";

    card.innerHTML = `
            <img src="${product.img}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: cover;">
            <div class="card-body bg-light">
              <h5 class="card-title">${product.name}</h5>
              <p class="card-text mb-1">
                <span class="text-success fw-bold">Price:</span>
                <span class="text-success">$${product.price}</span>
              </p>
              <p class="card-text text-muted">Stock: ${product.stock}</p>
            </div>
          `;

    col.appendChild(card);
    container.appendChild(col);
  });
}

displayProducts();
