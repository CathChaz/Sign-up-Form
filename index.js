document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");
  const inputs = {
    fullName: document.getElementById("fullName"),
    email: document.getElementById("email"),
    password: document.getElementById("password"),
    confirm: document.getElementById("confirmPassword"),
  };

  const errors = {
    name: document.getElementById("nameError"),
    email: document.getElementById("emailError"),
    password: document.getElementById("passwordError"),
    confirm: document.getElementById("confirmError"),
  };

  const BLOCKED_DOMAINS = [
    "tempmail.com",
    "mailinator.com",
    "10minutemail.com",
  ];

  // Validation Rules
  const validateName = (value) => {
    if (value.length < 3) return "Name must be at least 3 characters.";
    if (/\d/.test(value)) return "Name cannot contain numbers.";
    if (value.trim().split(/\s+/).length < 2)
      return "Please enter your first and last name.";
    return null;
  };

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Please enter a valid email address.";
    const domain = value.split("@")[1];
    if (BLOCKED_DOMAINS.includes(domain))
      return "This email provider is not allowed.";
    return null;
  };

  const validatePassword = (value) => {
    if (value.length < 8) return "Password must be at least 8 characters.";
    if (!/[A-Z]/.test(value))
      return "Must contain at least 1 uppercase letter.";
    if (!/[a-z]/.test(value))
      return "Must contain at least 1 lowercase letter.";
    if (!/[0-9]/.test(value)) return "Must contain at least 1 number.";
    if (!/[!@#$%^&*.,><?/]/.test(value))
      return "Must contain at least 1 special character.";
    return null;
  };

  const validateConfirm = (value, passwordValue) => {
    if (value !== passwordValue) return "Passwords do not match.";
    return null;
  };

  // UI Helper
  const setStatus = (input, errorEl, errorMessage) => {
    if (errorMessage) {
      input.classList.add("invalid");
      input.classList.remove("valid");
      errorEl.textContent = errorMessage;
      // Force reflow/repaint to ensure transition plays if wanted, though CSS handles opacity
    } else {
      input.classList.remove("invalid");
      input.classList.add("valid");
      errorEl.textContent = ""; // clear text
    }
  };

  // Event Listeners
  inputs.fullName.addEventListener("input", () => {
    setStatus(
      inputs.fullName,
      errors.name,
      validateName(inputs.fullName.value),
    );
  });

  inputs.email.addEventListener("input", () => {
    setStatus(inputs.email, errors.email, validateEmail(inputs.email.value));
  });

  inputs.password.addEventListener("input", () => {
    setStatus(
      inputs.password,
      errors.password,
      validatePassword(inputs.password.value),
    );
    // Re-validate confirm password if it has value
    if (inputs.confirm.value) {
      setStatus(
        inputs.confirm,
        errors.confirm,
        validateConfirm(inputs.confirm.value, inputs.password.value),
      );
    }
  });

  inputs.confirm.addEventListener("input", () => {
    setStatus(
      inputs.confirm,
      errors.confirm,
      validateConfirm(inputs.confirm.value, inputs.password.value),
    );
  });

  // Form Submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Run all validations
    const nameErr = validateName(inputs.fullName.value);
    const emailErr = validateEmail(inputs.email.value);
    const passErr = validatePassword(inputs.password.value);
    const confirmErr = validateConfirm(
      inputs.confirm.value,
      inputs.password.value,
    );

    setStatus(inputs.fullName, errors.name, nameErr);
    setStatus(inputs.email, errors.email, emailErr);
    setStatus(inputs.password, errors.password, passErr);
    setStatus(inputs.confirm, errors.confirm, confirmErr);

    if (!nameErr && !emailErr && !passErr && !confirmErr) {
      alert("Signup Successful!");
      // Here you would typically send data to a server
      form.reset();
      // Remove valid classes
      Object.values(inputs).forEach((input) => input.classList.remove("valid"));
    }
  });
});
