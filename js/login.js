window.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const message = document.getElementById('message');

  const setMessage = (text, color = 'red') => {
    if (!message) return;
    message.style.color = color;
    message.textContent = text;
  };

  const redirectToDashboard = (role) => {
    const targets = {
      CEO: 'CEO/dashboard-ceo.html',
      Finance: 'Finance/dashboard-finance.html',
      Marketing: 'Marketing/dashboard-marketing.html',
      'Data Analyst': 'Analytics/dashboard-analytics.html',
      'IT Administrator': 'IT/dashboard-it.html',
      Employee: 'Employee/dashboard-employee.html'
    };

    window.location.href = targets[role] || 'index.html';
  };

  const validateForm = ({ role, email, password, mfa }) => {
    if (!role) return 'Please select your role.';
    if (!email) return 'Please enter your email.';
    if (!password) return 'Please enter your password.';
    if (!mfa) return 'Please enter your MFA code.';
    return null;
  };

  const login = async (payload) => {
    try {
      const response = await fetch('api/login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!data.success) {
        setMessage(data.message || 'Invalid login credentials.');
        return;
      }

      localStorage.setItem('role', payload.role);
      localStorage.setItem('email', payload.email);
      localStorage.setItem('fullname', data.user.fullname || payload.email);

      setMessage('Login successful. Redirecting...', 'green');
      setTimeout(() => redirectToDashboard(payload.role), 800);
    } catch (error) {
      console.error('Login error', error);
      setMessage('Unable to connect to the login server. Please try again.');
    }
  };

  if (!loginForm) return;

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = {
      role: document.getElementById('role').value,
      email: document.getElementById('email').value.trim(),
      password: document.getElementById('password').value.trim(),
      mfa: document.getElementById('mfa').value.trim()
    };

    const error = validateForm(formData);
    if (error) {
      setMessage(error);
      return;
    }

    setMessage('Signing in...', 'black');
    login(formData);
  });
});