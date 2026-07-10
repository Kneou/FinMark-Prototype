window.addEventListener('DOMContentLoaded', () => {
  const role = localStorage.getItem('role');
  const email = localStorage.getItem('email');
  const fullname = localStorage.getItem('fullname') || email;

  if (!role || !email) {
    window.location.href = 'index.html';
    return;
  }

  const welcome = document.getElementById('welcomeUser');
  if (welcome) {
    welcome.innerHTML = `Welcome back, <strong>${role}</strong> (${fullname}) 👋`;
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to sign out?')) {
        localStorage.clear();
        window.location.href = 'index.html';
      }
    });
  }

  const menuItems = document.querySelectorAll('.sidebar li');
  menuItems.forEach((item) => {
    item.addEventListener('click', () => {
      menuItems.forEach((li) => li.classList.remove('active'));
      item.classList.add('active');
    });
  });

  const cards = document.querySelectorAll('.card');
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      card.style.transform = 'scale(0.97)';
      setTimeout(() => {
        card.style.transform = 'scale(1)';
      }, 150);
    });
  });

  const notifications = document.querySelectorAll('.panel ul li');
  notifications.forEach((item) => {
    item.addEventListener('click', () => alert(item.innerText));
  });

  const rows = document.querySelectorAll('table tr');
  rows.forEach((row) => {
    row.addEventListener('mouseenter', () => {
      row.style.background = '#eef4ff';
    });
    row.addEventListener('mouseleave', () => {
      row.style.background = '';
    });
  });

  const clock = document.getElementById('clock');
  const updateClock = () => {
    if (clock) clock.textContent = new Date().toLocaleString();
  };
  updateClock();
  setInterval(updateClock, 1000);

  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity .6s';
    document.body.style.opacity = '1';
  }, 100);
});