document.addEventListener('DOMContentLoaded', async () => {
  const role = localStorage.getItem('role') || 'CEO';
  const welcome = document.getElementById('welcomeUser');

  if (welcome) {
    const email = localStorage.getItem('email') || 'guest@finmark.com';
    welcome.innerHTML = `Welcome back, <strong>${role}</strong> (${email}) 👋`;
  }

  try {
    const response = await fetch(`api/dashboard.php?role=${encodeURIComponent(role)}`);
    const data = await response.json();

    if (!data.success) {
      document.getElementById('revenue').textContent = 'N/A';
      document.getElementById('clients').textContent = 'N/A';
      document.getElementById('orders').textContent = 'N/A';
      document.getElementById('uptime').textContent = 'N/A';
      return;
    }

    const metrics = data.metrics || {};

    document.getElementById('revenue').textContent = metrics.revenue !== undefined ? `₱${Number(metrics.revenue).toLocaleString()}` : 'N/A';
    document.getElementById('clients').textContent = metrics.active_clients ?? 'N/A';
    document.getElementById('orders').textContent = metrics.orders_today ?? 'N/A';
    document.getElementById('uptime').textContent = metrics.system_uptime !== undefined ? `${metrics.system_uptime}%` : 'N/A';

    const notificationList = document.querySelector('.panel ul');
    if (notificationList && Array.isArray(data.notifications)) {
      notificationList.innerHTML = data.notifications.map(note => `<li>${note.message}</li>`).join('');
    }
  } catch (err) {
    console.error('Failed to load CEO dashboard data', err);
    document.getElementById('revenue').textContent = 'N/A';
    document.getElementById('clients').textContent = 'N/A';
    document.getElementById('orders').textContent = 'N/A';
    document.getElementById('uptime').textContent = 'N/A';
  }
});