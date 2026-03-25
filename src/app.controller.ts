import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Access Service</title>
  <style>
    :root { color-scheme: light; }
    body {
      margin: 0;
      font-family: Segoe UI, sans-serif;
      background: linear-gradient(135deg, #f4f7ff 0%, #eefaf3 100%);
      min-height: 100vh;
      display: grid;
      place-items: center;
    }
    .card {
      width: min(92vw, 560px);
      background: #fff;
      border-radius: 16px;
      box-shadow: 0 14px 30px rgba(16, 24, 40, 0.12);
      padding: 28px;
      text-align: center;
    }
    h1 { margin: 0 0 8px; }
    p { margin: 0 0 22px; color: #475467; }
    .actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    a {
      text-decoration: none;
      padding: 10px 18px;
      border-radius: 10px;
      font-weight: 600;
      border: 1px solid #d0d5dd;
      color: #101828;
      background: #fff;
    }
    a.primary { background: #1570ef; color: #fff; border-color: #1570ef; }
  </style>
</head>
<body>
  <main class="card">
    <h1>Access Management Service</h1>
    <p>Chọn chức năng để chuyển trang.</p>
    <div class="actions">
      <a class="primary" href="/login">Login</a>
      <a href="/register">Register</a>
    </div>
  </main>
</body>
</html>`;
  }

  @Get('login')
  getLoginPage(): string {
    return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Login</title>
  <style>
    body { margin: 0; font-family: Segoe UI, sans-serif; background: #f2f4f7; display: grid; place-items: center; min-height: 100vh; }
    .box { background: #fff; width: min(92vw, 440px); padding: 24px; border-radius: 12px; box-shadow: 0 10px 24px rgba(16,24,40,.12); }
    label { display: block; margin: 10px 0 6px; font-weight: 600; }
    input { width: 100%; box-sizing: border-box; padding: 10px; border-radius: 8px; border: 1px solid #d0d5dd; }
    button { margin-top: 14px; width: 100%; padding: 10px; border: 0; border-radius: 8px; background: #1570ef; color: #fff; font-weight: 700; }
    .top { margin-bottom: 12px; }
    .top a { text-decoration: none; color: #1570ef; }
    .helper { margin-top: 14px; display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
    .helper a { color: #1570ef; text-decoration: none; font-size: 14px; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(16, 24, 40, 0.5); display: none; place-items: center; }
    .modal-backdrop.show { display: grid; }
    .modal { background: #fff; width: min(92vw, 420px); border-radius: 12px; padding: 18px; box-shadow: 0 16px 28px rgba(16,24,40,.22); }
    .modal h3 { margin: 0 0 8px; }
    .modal p { margin: 0 0 14px; white-space: pre-wrap; word-break: break-word; }
    .modal .ok { width: 100%; border: 0; border-radius: 8px; padding: 10px; font-weight: 700; background: #1570ef; color: #fff; }
  </style>
</head>
<body>
  <div class="box">
    <div class="top"><a href="/">← Trang chủ</a></div>
    <h2>Login</h2>
    <form id="f">
      <label>Email</label>
      <input name="email" type="email" required />
      <label>Password</label>
      <input name="password" type="password" required />
      <button type="submit">Đăng nhập</button>
    </form>
    <div class="helper">
      <a href="/forgot-password">Quên mật khẩu?</a>
      <a href="/register">Chưa có tài khoản? Đăng ký</a>
    </div>
  </div>
  <div id="modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-hidden="true">
    <div class="modal">
      <h3 id="modalTitle">Thông báo</h3>
      <p id="modalMessage"></p>
      <button id="modalClose" class="ok" type="button">Đóng</button>
    </div>
  </div>
  <script>
    const f = document.getElementById('f');
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const modalClose = document.getElementById('modalClose');

    const showModal = (title, message) => {
      modalTitle.textContent = title;
      modalMessage.textContent = message;
      modal.classList.add('show');
      modal.setAttribute('aria-hidden', 'false');
    };

    const hideModal = () => {
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
    };

    modalClose.addEventListener('click', hideModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) hideModal();
    });

    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(f).entries());
      const res = await fetch('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        showModal('Đăng nhập thất bại', json.message || 'Có lỗi xảy ra.');
        return;
      }
      localStorage.setItem('accessToken', json.accessToken);
      localStorage.setItem('user', JSON.stringify(json.user));
      setTimeout(() => window.location.href = '/dashboard', 500);
    });
  </script>
</body>
</html>`;
  }

  @Get('register')
  getRegisterPage(): string {
    return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Đăng ký</title>
  <style>
    body { margin: 0; font-family: Segoe UI, sans-serif; background: #f2f4f7; display: grid; place-items: center; min-height: 100vh; }
    .box { background: #fff; width: min(92vw, 440px); padding: 24px; border-radius: 12px; box-shadow: 0 10px 24px rgba(16,24,40,.12); }
    label { display: block; margin: 10px 0 6px; font-weight: 600; }
    input { width: 100%; box-sizing: border-box; padding: 10px; border-radius: 8px; border: 1px solid #d0d5dd; }
    button { margin-top: 14px; width: 100%; padding: 10px; border: 0; border-radius: 8px; background: #16a34a; color: #fff; font-weight: 700; cursor: pointer; }
    button:hover { background: #15803d; }
    .top { margin-bottom: 12px; }
    .top a { text-decoration: none; color: #1570ef; }
    .helper { margin-top: 14px; text-align: center; }
    .helper a { color: #1570ef; text-decoration: none; font-size: 14px; }
    .warning { background: #fef3c7; border: 1px solid #fbbf24; color: #92400e; padding: 12px; border-radius: 8px; margin-bottom: 14px; font-size: 14px; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(16, 24, 40, 0.5); display: none; place-items: center; }
    .modal-backdrop.show { display: grid; }
    .modal { background: #fff; width: min(92vw, 420px); border-radius: 12px; padding: 18px; box-shadow: 0 16px 28px rgba(16,24,40,.22); }
    .modal h3 { margin: 0 0 8px; }
    .modal p { margin: 0 0 14px; white-space: pre-wrap; word-break: break-word; }
    .modal .ok { width: 100%; border: 0; border-radius: 8px; padding: 10px; font-weight: 700; background: #16a34a; color: #fff; }
  </style>
</head>
<body>
  <div class="box">
    <div class="top"><a href="/">← Trang chủ</a></div>
    <h2>Đăng ký tài khoản</h2>
    <div class="warning">⚠️ Đăng ký chỉ dành cho <strong>học sinh (Student)</strong>. Nếu bạn cần tài khoản admin hoặc thủ thư (librarian), vui lòng liên hệ quản trị viên.</div>
    <form id="f">
      <label>Email</label>
      <input name="email" type="email" required />
      <label>Username</label>
      <input name="username" type="text" required />
      <label>Password</label>
      <input name="password" type="password" minlength="6" required />
      <label>Họ</label>
      <input name="firstName" type="text" required />
      <label>Tên</label>
      <input name="lastName" type="text" required />
      <button type="submit">Đăng ký</button>
    </form>
    <div class="helper">
      <a href="/login">Đã có tài khoản? Đăng nhập</a>
    </div>
  </div>
  <div id="modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-hidden="true">
    <div class="modal">
      <h3 id="modalTitle">Thông báo</h3>
      <p id="modalMessage"></p>
      <button id="modalClose" class="ok" type="button">Đóng</button>
    </div>
  </div>
  <script>
    const f = document.getElementById('f');
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const modalClose = document.getElementById('modalClose');

    const showModal = (title, message, callback = null) => {
      modalTitle.textContent = title;
      modalMessage.textContent = message;
      modal.classList.add('show');
      modal.setAttribute('aria-hidden', 'false');
      if (callback) {
        modalClose.onclick = () => {
          hideModal();
          callback();
        };
      } else {
        modalClose.onclick = hideModal;
      }
    };

    const hideModal = () => {
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
    };

    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(f).entries());
      const res = await fetch('/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        showModal('Đăng ký thất bại', json.message || 'Có lỗi xảy ra.');
        return;
      }
      showModal('Đăng ký thành công ✓', 'Tài khoản ' + (json.user?.email || '') + ' đã được tạo với vai trò Học sinh.\\n\\nBây giờ bạn có thể đăng nhập.', () => {
        window.location.href = '/login';
      });
      f.reset();
    });
  </script>
</body>
</html>`;
  }

  @Get('forgot-password')
  getForgotPasswordPage(): string {
    return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Quên mật khẩu</title>
  <style>
    body { margin: 0; font-family: Segoe UI, sans-serif; background: #f2f4f7; display: grid; place-items: center; min-height: 100vh; }
    .box { background: #fff; width: min(92vw, 440px); padding: 24px; border-radius: 12px; box-shadow: 0 10px 24px rgba(16,24,40,.12); }
    label { display: block; margin: 10px 0 6px; font-weight: 600; }
    input { width: 100%; box-sizing: border-box; padding: 10px; border-radius: 8px; border: 1px solid #d0d5dd; }
    button { margin-top: 14px; width: 100%; padding: 10px; border: 0; border-radius: 8px; background: #f79009; color: #fff; font-weight: 700; }
    .top { margin-bottom: 12px; }
    .top a { text-decoration: none; color: #1570ef; }
    .hint { margin-top: 12px; color: #475467; font-size: 14px; }
  </style>
</head>
<body>
  <div class="box">
    <div class="top"><a href="/login">← Về trang Login</a></div>
    <h2>Quên mật khẩu</h2>
    <form id="f">
      <label>Email</label>
      <input name="email" type="email" required />
      <button type="submit">Gửi yêu cầu đặt lại</button>
    </form>
    <p class="hint">Demo: hệ thống sẽ hiển thị thông báo thành công.</p>
  </div>
  <script>
    const f = document.getElementById('f');
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Nếu email tồn tại, link đặt lại mật khẩu sẽ được gửi.');
      f.reset();
    });
  </script>
</body>
</html>`;
  }

  @Get('dashboard')
  getDashboardPage(): string {
    return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dashboard</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: Segoe UI, sans-serif;
      background: linear-gradient(135deg, #f4f7ff 0%, #eefaf3 100%);
      min-height: 100vh;
      padding: 20px;
    }
    .navbar {
      background: #fff;
      padding: 16px 24px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(16,24,40,.08);
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    .navbar h2 { margin: 0; color: #101828; }
    .navbar .actions { display: flex; gap: 12px; }
    .navbar button {
      background: #ef4444;
      color: #fff;
      border: none;
      padding: 8px 16px;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }
    .layout { display: grid; grid-template-columns: 280px 1fr; gap: 24px; max-width: 1200px; margin: 0 auto; }
    .sidebar {
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(16,24,40,.08);
      padding: 24px;
      height: fit-content;
    }
    .sidebar h3 { margin: 0 0 16px; color: #101828; font-size: 16px; }
    .menu { display: flex; flex-direction: column; gap: 8px; }
    .menu-item {
      display: block;
      padding: 12px 16px;
      border-radius: 8px;
      text-decoration: none;
      color: #475467;
      font-weight: 600;
      border: 1px solid transparent;
      transition: all 0.2s;
      cursor: pointer;
      background: none;
      border: none;
      text-align: left;
      width: 100%;
    }
    .menu-item:hover { background: #f3f4f6; color: #1570ef; }
    .menu-item.active { background: #dbeafe; color: #1570ef; border-color: #1570ef; }
    .menu-divider { height: 1px; background: #e5e7eb; margin: 12px 0; }
    .content {
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 10px 24px rgba(16,24,40,.12);
      padding: 32px;
    }
    section { display: none; }
    section.active { display: block; }
    h2 { margin-bottom: 24px; }
    .info-group {
      margin-bottom: 20px;
      padding-bottom: 20px;
      border-bottom: 1px solid #e5e7eb;
    }
    .info-group:last-child { border-bottom: none; margin-bottom: 0; }
    .label { font-weight: 600; color: #475467; font-size: 14px; margin-bottom: 4px; }
    .value { color: #101828; font-size: 16px; }
    .badges {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 8px;
    }
    .badge {
      display: inline-block;
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
    }
    .badge.admin { background: #fee2e2; color: #b91c1c; }
    .badge.librarian { background: #fef3c7; color: #b45309; }
    .badge.student { background: #dbeafe; color: #1e40af; }
    .permissions-list {
      list-style: none;
      margin-top: 8px;
    }
    .permissions-list li {
      padding: 6px 0;
      color: #475467;
      font-size: 14px;
    }
    .permissions-list li:before {
      content: "✓ ";
      color: #16a34a;
      font-weight: 700;
      margin-right: 6px;
    }
    .loading { text-align: center; color: #475467; }
    @media (max-width: 768px) {
      .layout { grid-template-columns: 1fr; }
      .sidebar { padding: 16px; }
      .menu { flex-direction: row; flex-wrap: wrap; }
      .menu-item { flex: 1; min-width: 120px; }
    }
  </style>
</head>
<body>
  <div class="navbar">
    <h2>Quản lý thư viện</h2>
    <div class="actions">
      <span id="userNameDisplay" style="color: #475467; font-weight: 600;"></span>
      <button id="logoutBtn">Đăng xuất</button>
    </div>
  </div>

  <div class="layout">
    <div class="sidebar">
      <h3>🗂️ MENU</h3>
      <div class="menu">
        <button class="menu-item active" data-section="profile">👤 Hồ sơ cá nhân</button>
        <button class="menu-item" data-section="access-requests">📄 Yêu cầu truy cập</button>
        <button class="menu-item" data-section="books">📚 Sách</button>
        <div class="menu-divider" id="adminMenuDivider" style="display: none;"></div>
        <button class="menu-item" id="usersMenuBtn" data-section="users" style="display: none;">👥 Quản lý tài khoản</button>
      </div>
    </div>

    <div class="content">
      <!-- Section: Profile -->
      <section id="profile" class="active">
        <h2>Hồ sơ cá nhân</h2>
        <div id="loading" style="text-align: center; color: #475467;">
          <p>Đang tải thông tin...</p>
        </div>
        <div id="profileContent" style="display: none;">
          <div class="info-group">
            <div class="label">Email</div>
            <div class="value" id="userEmail">-</div>
          </div>
          <div class="info-group">
            <div class="label">Tên đăng nhập</div>
            <div class="value" id="userUsername">-</div>
          </div>
          <div class="info-group">
            <div class="label">Họ và tên</div>
            <div class="value" id="userFullName">-</div>
          </div>
          <div class="info-group">
            <div class="label">Vai trò</div>
            <div class="badges" id="userRoles"></div>
          </div>
          <div class="info-group">
            <div class="label">Quyền hạn</div>
            <ul class="permissions-list" id="userPermissions"></ul>
          </div>
        </div>
      </section>

      <!-- Section: Access Requests -->
      <section id="access-requests">
        <h2>Yêu cầu truy cập</h2>
        <p style="color: #475467;">Chức năng này sẽ sớm có sẵn.</p>
      </section>

      <!-- Section: Books -->
      <section id="books">
        <h2>📚 Sách</h2>
        <p style="color: #475467;">Chức năng này sẽ sớm có sẵn.</p>
      </section>

      <!-- Section: Users Management -->
      <section id="users">
        <h2>👥 Quản lý tài khoản</h2>
        <p><a href="/admin/users" style="color: #1570ef; text-decoration: none; font-weight: 600;">Mở trang quản lý tài khoản →</a></p>
      </section>
    </div>
  </div>

  <script>
    const token = localStorage.getItem('accessToken');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const logoutBtn = document.getElementById('logoutBtn');
    const loading = document.getElementById('loading');
    const profileContent = document.getElementById('profileContent');
    const userNameDisplay = document.getElementById('userNameDisplay');
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('section');
    const usersMenuBtn = document.getElementById('usersMenuBtn');
    const adminMenuDivider = document.getElementById('adminMenuDivider');

    const roleColors = {
      admin: 'admin',
      librarian: 'librarian',
      student: 'student'
    };

    const permissionLabels = {
      'books.view': 'Xem sách',
      'books.manage': 'Quản lý sách',
      'system.manage': 'Quản lý hệ thống'
    };

    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      window.location.href = '/';
    });

    // Menu navigation
    menuItems.forEach(item => {
      item.addEventListener('click', () => {
        const section = item.dataset.section;
        menuItems.forEach(m => m.classList.remove('active'));
        item.classList.add('active');
        sections.forEach(s => s.classList.remove('active'));
        document.getElementById(section).classList.add('active');
      });
    });

    async function loadUserInfo() {
      if (!token) {
        window.location.href = '/login';
        return;
      }

      try {
        const res = await fetch('/users/me', {
          headers: { 'Authorization': 'Bearer ' + token }
        });

        if (!res.ok) throw new Error('Lỗi tải thông tin người dùng');

        const userData = await res.json();

        userNameDisplay.textContent = userData.firstName + ' ' + userData.lastName;
        document.getElementById('userEmail').textContent = userData.email || '-';
        document.getElementById('userUsername').textContent = userData.username || '-';
        document.getElementById('userFullName').textContent = \`\${userData.firstName || ''} \${userData.lastName || ''}\`.trim() || '-';

        const rolesContainer = document.getElementById('userRoles');
        const isAdmin = userData.roles && userData.roles.some(r => r.name === 'admin');

        if (isAdmin) {
          usersMenuBtn.style.display = 'block';
          adminMenuDivider.style.display = 'block';
        }

        if (userData.roles && userData.roles.length > 0) {
          rolesContainer.innerHTML = userData.roles
            .map(role => \`<span class="badge \${roleColors[role.name] || 'student'}">\${role.name.toUpperCase()}</span>\`)
            .join('');
        } else {
          rolesContainer.innerHTML = '<span style="color: #475467;">Chưa có vai trò</span>';
        }

        const permContainer = document.getElementById('userPermissions');
        if (userData.roles && userData.roles.length > 0) {
          const permissions = new Set();
          userData.roles.forEach(role => {
            if (role.permissions) {
              role.permissions.forEach(perm => permissions.add(perm.name));
            }
          });
          permContainer.innerHTML = Array.from(permissions)
            .map(perm => \`<li>\${permissionLabels[perm] || perm}</li>\`)
            .join('');
        } else {
          permContainer.innerHTML = '<li style="color: #999;">Không có quyền hạn</li>';
        }

        loading.style.display = 'none';
        profileContent.style.display = 'block';
      } catch (err) {
        loading.innerHTML = '<p style="color: #ef4444;">❌ ' + err.message + '</p>';
      }
    }

    loadUserInfo();
  </script>
</body>
</html>`;
  }

  @Get('admin/users')
  getAdminUsersPage(): string {
    return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Quản lý Tài khoản</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: Segoe UI, sans-serif;
      background: linear-gradient(135deg, #f4f7ff 0%, #eefaf3 100%);
      min-height: 100vh;
      padding: 20px;
    }
    .navbar {
      background: #fff;
      padding: 16px 24px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(16,24,40,.08);
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    .navbar h2 { margin: 0; color: #101828; }
    .navbar .actions { display: flex; gap: 12px; }
    .navbar button {
      background: #ef4444;
      color: #fff;
      border: none;
      padding: 8px 16px;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }
    .navbar a {
      color: #1570ef;
      text-decoration: none;
      padding: 8px 16px;
      border-radius: 8px;
      border: 1px solid #1570ef;
      font-weight: 600;
    }
    .container { max-width: 1280px; margin: 0 auto; }
    .card {
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 10px 24px rgba(16,24,40,.12);
      padding: 24px;
    }
    .header-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 18px;
      gap: 12px;
      flex-wrap: wrap;
    }
    .header-row h3 {
      color: #101828;
      font-size: 18px;
    }
    .search-bar {
      margin-bottom: 20px;
      display: flex;
      gap: 12px;
    }
    .search-bar input {
      flex: 1;
      padding: 10px 14px;
      border: 1px solid #d0d5dd;
      border-radius: 8px;
      font-size: 14px;
    }
    .search-bar button {
      background: #1570ef;
      color: #fff;
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }
    .section-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }
    .role-section {
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      overflow: hidden;
      background: #fff;
    }
    .role-header {
      padding: 12px 14px;
      background: #f8fafc;
      border-bottom: 1px solid #e5e7eb;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .role-header h4 {
      font-size: 15px;
      color: #101828;
    }
    .role-header span {
      font-size: 12px;
      color: #475467;
      font-weight: 700;
    }
    .table-wrap {
      overflow: auto;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
    }
    th {
      background: #f3f4f6;
      padding: 12px;
      text-align: left;
      font-weight: 600;
      border-bottom: 1px solid #e5e7eb;
    }
    td {
      padding: 12px;
      border-bottom: 1px solid #e5e7eb;
    }
    tr:last-child td { border-bottom: none; }
    .stt {
      color: #475467;
      font-weight: 700;
      width: 56px;
    }
    .role-select,
    .status-select {
      width: 170px;
      padding: 6px 8px;
      border: 1px solid #d0d5dd;
      border-radius: 8px;
      background: #fff;
      color: #101828;
      font-size: 13px;
    }
    .status-active {
      border-color: #86efac;
      background: #f0fdf4;
      color: #166534;
      font-weight: 700;
    }
    .status-inactive {
      border-color: #fca5a5;
      background: #fff1f2;
      color: #9f1239;
      font-weight: 700;
    }
    .status-locked {
      border-color: #f97316;
      background: #fff7ed;
      color: #9a3412;
      font-weight: 700;
    }
    .admin-role-label {
      display: inline-block;
      padding: 6px 10px;
      border-radius: 8px;
      background: #111827;
      color: #fff;
      font-size: 12px;
      font-weight: 700;
    }
    .admin-status-label {
      display: inline-block;
      padding: 6px 10px;
      border-radius: 8px;
      background: #e5e7eb;
      color: #344054;
      font-size: 12px;
      font-weight: 700;
    }
    .lock-note {
      color: #7f1d1d;
      font-weight: 600;
      font-size: 12px;
      line-height: 1.3;
    }
    .lock-note.empty {
      color: #98a2b3;
      font-weight: 500;
    }
    .loading { text-align: center; color: #475467; padding: 40px; }
    .error { background: #fee2e2; color: #b91c1c; padding: 16px; border-radius: 8px; margin-bottom: 20px; }
    .no-data { text-align: center; color: #999; padding: 40px; }
    .saving {
      display: inline-block;
      margin-left: 8px;
      color: #1570ef;
      font-size: 12px;
      font-weight: 700;
    }
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.45);
      display: none;
      place-items: center;
      z-index: 1000;
    }
    .modal-backdrop.show { display: grid; }
    .modal {
      width: min(92vw, 460px);
      background: #fff;
      border-radius: 14px;
      box-shadow: 0 24px 48px rgba(15, 23, 42, 0.25);
      padding: 18px;
    }
    .modal h4 {
      margin-bottom: 8px;
      color: #101828;
    }
    .modal p {
      margin-bottom: 14px;
      color: #475467;
      font-size: 14px;
    }
    .lock-options {
      display: grid;
      gap: 10px;
      margin-bottom: 12px;
    }
    .lock-options label {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #101828;
      font-size: 14px;
      font-weight: 600;
    }
    .modal input[type="number"] {
      width: 100%;
      border: 1px solid #d0d5dd;
      border-radius: 8px;
      padding: 9px 10px;
      margin-top: 4px;
    }
    .modal-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
      margin-top: 12px;
    }
    .modal-actions button {
      border: 0;
      border-radius: 8px;
      padding: 9px 14px;
      font-weight: 700;
      cursor: pointer;
    }
    .btn-cancel {
      background: #e5e7eb;
      color: #111827;
    }
    .btn-confirm {
      background: #1570ef;
      color: #fff;
    }
    .hint {
      font-size: 12px;
      color: #667085;
      margin-top: 6px;
    }
  </style>
</head>
<body>
  <div class="navbar">
    <h2>Quản lý Tài khoản</h2>
    <div class="actions">
      <a href="/dashboard">← Dashboard</a>
      <button id="logoutBtn">Đăng xuất</button>
    </div>
  </div>
  <div class="container">
    <div class="card">
      <div id="error" style="display: none;" class="error"></div>
      <div id="loading" class="loading">
        <p>Đang tải danh sách tài khoản...</p>
      </div>
      <div id="content" style="display: none;">
        <div class="header-row">
          <h3>Danh sách tài khoản theo vai trò</h3>
          <span id="savingIndicator" class="saving" style="display: none;">Đang cập nhật...</span>
        </div>
        <div class="search-bar">
          <input id="searchInput" type="text" placeholder="Tìm kiếm theo email hoặc username..." />
          <button id="searchBtn">Tìm kiếm</button>
        </div>
        <div class="section-grid" id="sectionsContainer"></div>
        <div id="noData" class="no-data" style="display: none;">Không có dữ liệu</div>
      </div>
    </div>
  </div>

  <div id="lockModal" class="modal-backdrop" aria-hidden="true">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="lockModalTitle">
      <h4 id="lockModalTitle">Thiết lập khóa tài khoản</h4>
      <p>Chọn kiểu khóa cho tài khoản này:</p>
      <div class="lock-options">
        <label>
          <input type="radio" name="lockType" value="permanent" checked />
          Khóa vĩnh viễn
        </label>
        <label>
          <input type="radio" name="lockType" value="days" />
          Khóa theo số ngày
        </label>
        <div>
          <input id="lockDaysInput" type="number" min="1" value="7" disabled />
          <div class="hint">Chỉ nhập khi chọn "Khóa theo số ngày".</div>
        </div>
      </div>
      <div class="modal-actions">
        <button id="lockCancelBtn" class="btn-cancel" type="button">Hủy</button>
        <button id="lockConfirmBtn" class="btn-confirm" type="button">Xác nhận</button>
      </div>
    </div>
  </div>

  <script>
    const token = localStorage.getItem('accessToken');
    const loading = document.getElementById('loading');
    const content = document.getElementById('content');
    const error = document.getElementById('error');
    const logoutBtn = document.getElementById('logoutBtn');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const sectionsContainer = document.getElementById('sectionsContainer');
    const noData = document.getElementById('noData');
    const savingIndicator = document.getElementById('savingIndicator');
    const lockModal = document.getElementById('lockModal');
    const lockDaysInput = document.getElementById('lockDaysInput');
    const lockCancelBtn = document.getElementById('lockCancelBtn');
    const lockConfirmBtn = document.getElementById('lockConfirmBtn');
    let allUsers = [];
    let rolesByName = {};

    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      window.location.href = '/';
    });

    const statusNames = {
      active: 'Đang hoạt động',
      inactive: 'Ngừng hoạt động',
      locked: 'Bị khóa'
    };

    const roleConfigs = [
      { key: 'student', title: 'Student' },
      { key: 'librarian', title: 'Librarian' },
      { key: 'admin', title: 'Admin' },
    ];

    const editableRoleNames = ['student', 'librarian'];

    const getRoleKey = (user) => {
      const roles = (user.roles || []).map(r => r.name);
      if (roles.includes('admin')) return 'admin';
      if (roles.includes('librarian')) return 'librarian';
      return 'student';
    };

    const getRoleOptionsHtml = (selectedRole) => {
      return editableRoleNames
        .filter((name) => !!rolesByName[name])
        .map((name) => {
          const selected = selectedRole === name ? 'selected' : '';
          const label = name === 'student' ? 'Student' : 'Librarian';
          return '<option value="' + name + '" ' + selected + '>' + label + '</option>';
        })
        .join('');
    };

    const getLockNote = (user) => {
      if (user.status !== 'locked') {
        return '<span class="lock-note empty">Không khóa</span>';
      }

      if (user.lockPermanent) {
        return '<span class="lock-note">Khóa vĩnh viễn</span>';
      }

      if (user.lockUntil) {
        const until = new Date(user.lockUntil);
        const now = new Date();
        const diffMs = until.getTime() - now.getTime();
        const daysLeft = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
        return '<span class="lock-note">Khóa đến ' + until.toLocaleDateString('vi-VN') + ' (' + daysLeft + ' ngày)</span>';
      }

      return '<span class="lock-note">Khóa (chưa có hạn)</span>';
    };

    const setStatusSelectColor = (select, status) => {
      select.classList.remove('status-active', 'status-inactive', 'status-locked');
      if (status === 'active') select.classList.add('status-active');
      if (status === 'inactive') select.classList.add('status-inactive');
      if (status === 'locked') select.classList.add('status-locked');
    };

    async function loadUsers() {
      if (!token) {
        window.location.href = '/login';
        return;
      }

      try {
        const usersPromise = fetch('/users', {
          headers: { 'Authorization': 'Bearer ' + token }
        });
        const rolesPromise = fetch('/roles', {
          headers: { 'Authorization': 'Bearer ' + token }
        });

        const [res, rolesRes] = await Promise.all([usersPromise, rolesPromise]);

        if (!res.ok) {
          if (res.status === 403) {
            throw new Error('Bạn không có quyền truy cập trang này (yêu cầu admin)');
          }
          throw new Error('Lỗi tải danh sách tài khoản');
        }

        if (!rolesRes.ok) {
          throw new Error('Lỗi tải danh sách vai trò');
        }

        allUsers = await res.json();
        const roles = await rolesRes.json();
        rolesByName = {};
        roles.forEach((role) => {
          rolesByName[role.name] = role;
        });

        renderTablesByRole(allUsers);
        loading.style.display = 'none';
        content.style.display = 'block';
      } catch (err) {
        error.textContent = '❌ ' + err.message;
        error.style.display = 'block';
        loading.style.display = 'none';
      }
    }

    function renderTablesByRole(users) {
      sectionsContainer.innerHTML = '';
      if (users.length === 0) {
        noData.style.display = 'block';
        return;
      }
      noData.style.display = 'none';

      roleConfigs.forEach(config => {
        const roleUsers = users.filter(user => getRoleKey(user) === config.key);

        const section = document.createElement('section');
        section.className = 'role-section';
        section.innerHTML =
          '<div class="role-header">' +
            '<h4>' + config.title + '</h4>' +
            '<span>' + roleUsers.length + ' tài khoản</span>' +
          '</div>' +
          '<div class="table-wrap">' +
            '<table>' +
              '<thead>' +
                '<tr>' +
                  '<th class="stt">STT</th>' +
                  '<th>Email</th>' +
                  '<th>Username</th>' +
                  '<th>Họ và tên</th>' +
                  '<th>Vai trò</th>' +
                  '<th>Trạng thái</th>' +
                  '<th>Ghi chú khóa</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody id="tbody-' + config.key + '"></tbody>' +
            '</table>' +
          '</div>';

        sectionsContainer.appendChild(section);
        const tbody = section.querySelector('#tbody-' + config.key);

        if (roleUsers.length === 0) {
          const row = document.createElement('tr');
          row.innerHTML = '<td colspan="7" class="no-data">Không có tài khoản</td>';
          tbody.appendChild(row);
          return;
        }

        roleUsers.forEach((user, index) => {
          const row = document.createElement('tr');
          const selectedStatus = user.status || 'active';
          const currentRole = getRoleKey(user);
          const roleCell = currentRole === 'admin'
            ? '<span class="admin-role-label">Admin</span>'
            : '<select class="role-select" data-user-id="' + user.id + '" data-current-role="' + currentRole + '">' + getRoleOptionsHtml(currentRole) + '</select>';
          const statusCell = currentRole === 'admin'
            ? '<span class="admin-status-label">' + (statusNames[selectedStatus] || selectedStatus) + '</span>'
            : '<select class="status-select" data-user-id="' + user.id + '" data-current="' + selectedStatus + '">' +
                '<option value="active" ' + (selectedStatus === 'active' ? 'selected' : '') + '>Đang hoạt động</option>' +
                '<option value="inactive" ' + (selectedStatus === 'inactive' ? 'selected' : '') + '>Ngừng hoạt động</option>' +
                '<option value="locked" ' + (selectedStatus === 'locked' ? 'selected' : '') + '>Bị khóa</option>' +
              '</select>';

          row.innerHTML =
            '<td class="stt">' + (index + 1) + '</td>' +
            '<td>' + user.email + '</td>' +
            '<td>' + user.username + '</td>' +
            '<td>' + ((user.firstName || '') + ' ' + (user.lastName || '')) + '</td>' +
            '<td>' + roleCell + '</td>' +
            '<td>' + statusCell + '</td>' +
            '<td>' + getLockNote(user) + '</td>';
          tbody.appendChild(row);

          const statusSelect = row.querySelector('.status-select');
          if (statusSelect) {
            setStatusSelectColor(statusSelect, selectedStatus);
          }
        });
      });

      bindRoleEvents();
      bindStatusEvents();
    }

    function openLockModal() {
      return new Promise((resolve) => {
        const lockTypeInputs = document.querySelectorAll('input[name="lockType"]');
        const resetHandlers = () => {
          lockConfirmBtn.onclick = null;
          lockCancelBtn.onclick = null;
          lockModal.onclick = null;
        };

        lockTypeInputs.forEach((input) => {
          input.onchange = () => {
            lockDaysInput.disabled = input.value !== 'days' || !input.checked;
          };
        });

        lockModal.classList.add('show');
        lockModal.setAttribute('aria-hidden', 'false');

        lockConfirmBtn.onclick = () => {
          const selectedType = document.querySelector('input[name="lockType"]:checked').value;
          if (selectedType === 'permanent') {
            resetHandlers();
            lockModal.classList.remove('show');
            lockModal.setAttribute('aria-hidden', 'true');
            resolve({ lockPermanent: true });
            return;
          }

          const lockDays = Number(lockDaysInput.value);
          if (!Number.isInteger(lockDays) || lockDays <= 0) {
            alert('Số ngày khóa không hợp lệ.');
            return;
          }

          resetHandlers();
          lockModal.classList.remove('show');
          lockModal.setAttribute('aria-hidden', 'true');
          resolve({ lockDays, lockPermanent: false });
        };

        const closeModal = () => {
          resetHandlers();
          lockModal.classList.remove('show');
          lockModal.setAttribute('aria-hidden', 'true');
          resolve(null);
        };

        lockCancelBtn.onclick = closeModal;
        lockModal.onclick = (event) => {
          if (event.target === lockModal) closeModal();
        };
      });
    }

    async function updateRole(userId, roleName) {
      const role = rolesByName[roleName];
      if (!role) {
        alert('Không tìm thấy role hợp lệ.');
        return false;
      }

      savingIndicator.style.display = 'inline-block';
      try {
        const res = await fetch('/users/' + userId, {
          method: 'PATCH',
          headers: {
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ roleIds: [role.id] })
        });

        if (!res.ok) {
          throw new Error('Lỗi cập nhật vai trò');
        }

        await loadUsers();
        return true;
      } catch (err) {
        alert('Lỗi: ' + err.message);
        return false;
      } finally {
        savingIndicator.style.display = 'none';
      }
    }

    async function updateStatus(userId, nextStatus, lockOptions) {
      const payload = { status: nextStatus };

      if (nextStatus === 'locked' && lockOptions) {
        payload.lockPermanent = !!lockOptions.lockPermanent;
        if (lockOptions.lockDays) {
          payload.lockDays = lockOptions.lockDays;
        }
      }

      if (nextStatus !== 'locked') {
        payload.lockPermanent = false;
      }

      savingIndicator.style.display = 'inline-block';
      try {
        const res = await fetch('/users/' + userId, {
          method: 'PATCH',
          headers: {
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (!res.ok) {
          throw new Error('Lỗi cập nhật trạng thái');
        }

        await loadUsers();
        return true;
      } catch (err) {
        alert('Lỗi: ' + err.message);
        return false;
      } finally {
        savingIndicator.style.display = 'none';
      }
    }

    function bindRoleEvents() {
      const roleSelects = document.querySelectorAll('.role-select');
      roleSelects.forEach((select) => {
        select.addEventListener('change', async (event) => {
          const target = event.target;
          const userId = target.dataset.userId;
          const previousRole = target.dataset.currentRole;
          const nextRole = target.value;

          const ok = await updateRole(userId, nextRole);
          if (!ok) {
            target.value = previousRole;
            return;
          }

          target.dataset.currentRole = nextRole;
        });
      });
    }

    function bindStatusEvents() {
      const selects = document.querySelectorAll('.status-select');
      selects.forEach(select => {
        select.addEventListener('change', async (event) => {
          const target = event.target;
          const userId = target.dataset.userId;
          const previousStatus = target.dataset.current;
          const nextStatus = target.value;
          setStatusSelectColor(target, nextStatus);

          let lockOptions = null;
          if (nextStatus === 'locked') {
            lockOptions = await openLockModal();
            if (!lockOptions) {
              target.value = previousStatus;
              setStatusSelectColor(target, previousStatus);
              return;
            }
          }

          const ok = await updateStatus(userId, nextStatus, lockOptions);
          if (!ok) {
            target.value = previousStatus;
            setStatusSelectColor(target, previousStatus);
            return;
          }

          target.dataset.current = nextStatus;
        });
      });
    }

    searchBtn.addEventListener('click', () => {
      const query = searchInput.value.toLowerCase();
      const filtered = allUsers.filter(user =>
        user.email.toLowerCase().includes(query) ||
        user.username.toLowerCase().includes(query)
      );
      renderTablesByRole(filtered);
      if (filtered.length === 0) {
        noData.style.display = 'block';
      }
    });

    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') searchBtn.click();
    });

    loadUsers();
  </script>
</body>
</html>`;
  }

  @Get('health')
  getHealth() {
    return this.appService.getHealth();
  }
}
