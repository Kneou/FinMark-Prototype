// Fetch latest orders and render a table into #ordersContainer
function renderOrders(orders) {
  const container = document.getElementById('ordersContainer');
  if (!container) return;

  if (!orders || orders.length === 0) {
    container.innerHTML = '<p>No orders available.</p>';
    return;
  }

  const rows = orders.map(order => `
    <tr>
      <td>${order.order_id}</td>
      <td>${order.user_id}</td>
      <td>₱${Number(order.order_total).toLocaleString()}</td>
      <td>${order.status}</td>
      <td>${new Date(order.created_at).toLocaleString()}</td>
      <td><button class="delete-order-btn" data-order-id="${order.order_id}">Delete</button></td>
    </tr>
  `).join('');

  container.innerHTML = `
    <table class="orders-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>User ID</th>
          <th>Total</th>
          <th>Status</th>
          <th>Created</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;

  container.querySelectorAll('.delete-order-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const orderId = Number(button.dataset.orderId);
      if (orderId > 0) {
        deleteOrder(orderId);
      }
    });
  });
}

async function deleteOrder(orderId) {
  if (!confirm('Delete order #' + orderId + '?')) {
    return;
  }

  try {
    const response = await fetch('/api/delete_order.php?id=' + orderId, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await response.json();

    if (!data || !data.success) {
      alert(data.message || 'Failed to delete the order.');
      return;
    }

    alert('Order deleted: #' + orderId);
    fetchOrders();
  } catch (err) {
    console.error('Failed to delete order', err);
    alert('Unable to delete order.');
  }
}

async function fetchOrders() {
  try {
    const response = await fetch('/api/orders.php');
    const data = await response.json();

    if (!data || !data.success) {
      renderOrders([]);
      return;
    }

    renderOrders(data.orders || []);
  } catch (err) {
    console.error('Failed to fetch orders', err);
    const c = document.getElementById('ordersContainer');
    if (c) c.innerHTML = '<p>Unable to load orders.</p>';
  }
}

async function createOrder() {
  const userIdInput = document.getElementById('orderUserId');
  const orderTotalInput = document.getElementById('orderTotal');
  const statusInput = document.getElementById('orderStatus');

  const userId = Number(userIdInput?.value || 0);
  const orderTotal = Number(orderTotalInput?.value || 0);
  const status = statusInput?.value || 'pending';

  if (!userId || userId <= 0) {
    alert('Please enter a valid user ID.');
    return;
  }

  if (!orderTotal || orderTotal <= 0) {
    alert('Please enter a valid order amount.');
    return;
  }

  try {
    const response = await fetch('/api/create_order.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId, order_total: orderTotal, status }),
    });

    const data = await response.json();
    if (!data || !data.success) {
      alert(data.message || 'Failed to create the order.');
      return;
    }

    alert('Order created: #' + data.order.order_id);
    fetchOrders();
    clearOrderForm();
  } catch (err) {
    console.error('Failed to create order', err);
    alert('Unable to create order.');
  }
}

function clearOrderForm() {
  const fields = ['orderUserId', 'orderTotal', 'orderStatus', 'orderNotes'];
  fields.forEach((id) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.value = '';
  });

  const status = document.getElementById('orderStatus');
  if (status) status.value = 'pending';
}

document.addEventListener('DOMContentLoaded', () => {
  fetchOrders();

  const createOrderBtn = document.getElementById('createOrderBtn');
  if (createOrderBtn) {
    createOrderBtn.addEventListener('click', createOrder);
  }

  const refreshOrdersBtn = document.getElementById('refreshOrdersBtn');
  if (refreshOrdersBtn) {
    refreshOrdersBtn.addEventListener('click', fetchOrders);
  }

  const cancelOrderBtn = document.getElementById('cancelOrderBtn');
  if (cancelOrderBtn) {
    cancelOrderBtn.addEventListener('click', clearOrderForm);
  }
});
