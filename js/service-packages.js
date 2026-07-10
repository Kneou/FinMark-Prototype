// Fetch latest service packages and render a table into #packagesContainer
function renderServicePackages(packages) {
  const container = document.getElementById('packagesContainer');
  if (!container) return;

  if (!packages || packages.length === 0) {
    container.innerHTML = '<p>No service packages available.</p>';
    return;
  }

  const rows = packages.map(pkg => `
    <tr>
      <td>${pkg.package_id}</td>
      <td>${pkg.name}</td>
      <td>${pkg.service_type}</td>
      <td>${pkg.industry}</td>
      <td>₱${Number(pkg.price).toLocaleString()}</td>
      <td>${pkg.status}</td>
      <td>${pkg.duration || ''}</td>
      <td>${new Date(pkg.created_at).toLocaleString()}</td>
      <td><button class="delete-package-btn" data-package-id="${pkg.package_id}">Delete</button></td>
    </tr>
  `).join('');

  container.innerHTML = `
    <table class="orders-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Type</th>
          <th>Industry</th>
          <th>Price</th>
          <th>Status</th>
          <th>Duration</th>
          <th>Created</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;

  container.querySelectorAll('.delete-package-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const packageId = Number(button.dataset.packageId);
      if (packageId > 0) {
        deleteServicePackage(packageId);
      }
    });
  });
}

async function deleteServicePackage(packageId) {
  if (!confirm('Delete service package #' + packageId + '?')) {
    return;
  }

  try {
    const response = await fetch('/api/delete_service_package.php?id=' + packageId, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await response.json();

    if (!data || !data.success) {
      alert(data.message || 'Failed to delete the package.');
      return;
    }

    alert('Package deleted: #' + packageId);
    fetchServicePackages();
  } catch (err) {
    console.error('Failed to delete package', err);
    alert('Unable to delete package.');
  }
}

async function fetchServicePackages() {
  try {
    const response = await fetch('/api/service_packages.php');
    const data = await response.json();

    if (!data || !data.success) {
      renderServicePackages([]);
      return;
    }

    renderServicePackages(data.packages || []);
  } catch (err) {
    console.error('Failed to fetch packages', err);
    const c = document.getElementById('packagesContainer');
    if (c) c.innerHTML = '<p>Unable to load packages.</p>';
  }
}

async function createServicePackage() {
  const nameInput = document.getElementById('orderName');
  const typeInput = document.getElementById('orderType');
  const industryInput = document.getElementById('industry');
  const descriptionInput = document.getElementById('orderDescription');
  const featuresInput = document.getElementById('keyFeatures');
  const orderTotalInput = document.getElementById('orderTotal');
  const statusInput = document.getElementById('orderStatus');
  const durationInput = document.getElementById('orderDuration');

  const serviceName = nameInput?.value.trim();
  const serviceType = typeInput?.value || '';
  const industry = industryInput?.value || '';
  const description = descriptionInput?.value.trim();
  const keyFeatures = featuresInput?.value.trim();
  const price = Number(orderTotalInput?.value || 0);
  const status = statusInput?.value || 'pending';
  const duration = durationInput?.value.trim();

  if (!serviceName) {
    alert('Please enter a service name.');
    return;
  }

  if (!serviceType) {
    alert('Please select a service type.');
    return;
  }

  if (!industry) {
    alert('Please select an industry.');
    return;
  }

  if (!price || price <= 0) {
    alert('Please enter a valid price.');
    return;
  }

  const payload = {
    name: serviceName,
    service_type: serviceType,
    industry,
    description,
    key_features: keyFeatures,
    price,
    status,
    duration,
  };

  try {
    const response = await fetch('/api/create_service_package.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (!data.success) {
      alert(data.message || 'Failed to create the package.');
      return;
    }

    alert('Package created: ID ' + data.package.package_id);
    fetchServicePackages();
    clearServicePackageForm();
  } catch (err) {
    console.error('Failed to create package', err);
    alert('Unable to create package.');
  }
}

function clearServicePackageForm() {
  const fields = ['orderName', 'orderType', 'industry', 'orderDescription', 'keyFeatures', 'orderTotal', 'orderStatus', 'orderDuration'];
  fields.forEach((id) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.value = '';
  });

  const orderTotal = document.getElementById('orderTotal');
  if (orderTotal) orderTotal.value = '2399';
  const status = document.getElementById('orderStatus');
  if (status) status.value = 'pending';
}

document.addEventListener('DOMContentLoaded', () => {
  fetchServicePackages();

  const createOrderBtn = document.getElementById('createOrderBtn');
  if (createOrderBtn) {
    createOrderBtn.addEventListener('click', createServicePackage);
  }

  const refreshPackagesBtn = document.getElementById('refreshPackagesBtn');
  if (refreshPackagesBtn) {
    refreshPackagesBtn.addEventListener('click', fetchServicePackages);
  }

  const cancelOrderBtn = document.getElementById('cancelOrderBtn');
  if (cancelOrderBtn) {
    cancelOrderBtn.addEventListener('click', clearServicePackageForm);
  }
});
