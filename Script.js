/* ==========================================================================
   Front-end-only prototype. All data below lives in memory (window.db) and
   resets on page refresh — there is no server or real database behind
   this. It's built so every button really does something (add/edit/delete,
   register, submit, filter) against that in-memory store, per the brief's
   "ทุกปุ่มหลักต้องสามารถทำงานได้จริง" — just not persisted anywhere yet.
   ========================================================================== */

const db = {
  faculties: [
    { id: 'F01', name: 'คณะวิทยาการจัดการ' },
    { id: 'F02', name: 'คณะครุศาสตร์' },
    { id: 'F03', name: 'คณะวิทยาศาสตร์และเทคโนโลยี' },
  ],
  majors: [
    { id: 'M01', name: 'คอมพิวเตอร์ธุรกิจ', facultyId: 'F01' },
    { id: 'M02', name: 'การบัญชี', facultyId: 'F01' },
    { id: 'M03', name: 'การศึกษาปฐมวัย', facultyId: 'F02' },
    { id: 'M04', name: 'เทคโนโลยีสารสนเทศ', facultyId: 'F03' },
    { id: 'M05', name: 'นิเทศศาสตร์', facultyId: 'F01' },
  ],
  alumni: [
    { id: 'A01', studentId: '63123456', firstName: 'กมลวรรณ', lastName: 'วิริยะกุล', phone: '081-234-5671', email: 'kamonwan@example.com', gradYear: '2565', employmentStatus: 'ทำงานแล้ว', employer: 'บริษัท ดิจิทัล เวนเจอร์ จำกัด', majorId: 'M01', password: '1234' },
    { id: 'A02', studentId: '62098213', firstName: 'ธนกร', lastName: 'ใจดี', phone: '081-234-5672', email: 'thanakorn@example.com', gradYear: '2564', employmentStatus: 'ทำงานแล้ว', employer: 'ธนาคารกรุงไทย', majorId: 'M02', password: '1234' },
    { id: 'A03', studentId: '64045677', firstName: 'ศิริพร', lastName: 'มั่นคง', phone: '081-234-5673', email: 'siriporn@example.com', gradYear: '2566', employmentStatus: 'กำลังหางาน', employer: '-', majorId: 'M03', password: '1234' },
    { id: 'A04', studentId: '61011234', firstName: 'อภิสิทธิ์', lastName: 'รุ่งเรือง', phone: '081-234-5674', email: 'apisit@example.com', gradYear: '2563', employmentStatus: 'ศึกษาต่อ', employer: '-', majorId: 'M04', password: '1234' },
    { id: 'A05', studentId: '63099887', firstName: 'จิรัฏฐ์', lastName: 'พงศ์ไพศาล', phone: '081-234-5675', email: 'jirat@example.com', gradYear: '2565', employmentStatus: 'ทำงานแล้ว', employer: 'บริษัท ทรู คอร์ปอเรชั่น จำกัด', majorId: 'M05', password: '1234' },
    { id: 'A06', studentId: '62055443', firstName: 'วรัญญา', lastName: 'พงษ์ไพบูลย์', phone: '081-234-5676', email: 'waranya@example.com', gradYear: '2564', employmentStatus: 'ทำงานแล้ว', employer: 'บริษัท ปตท. จำกัด (มหาชน)', majorId: 'M02', password: '1234' },
    { id: 'A07', studentId: '65012399', firstName: 'นภัสสร', lastName: 'ทองใบ', phone: '081-234-5677', email: 'napassorn@example.com', gradYear: '2567', employmentStatus: 'กำลังหางาน', employer: '-', majorId: 'M01', password: '1234' },
    { id: 'A08', studentId: '61077321', firstName: 'กิตติศักดิ์', lastName: 'แก้วมณี', phone: '081-234-5678', email: 'kittisak@example.com', gradYear: '2563', employmentStatus: 'ทำงานแล้ว', employer: 'บริษัท ดิจิทัล เวนเจอร์ จำกัด', majorId: 'M04', password: '1234' },
  ],
  news: [
    { id: 'N01', title: 'เสวนาสายอาชีพ IT: เส้นทางสู่ Product Manager ยุค AI', body: 'ศูนย์บริการศิษย์เก่าสัมพันธ์ขอเชิญศิษย์เก่าสายเทคโนโลยีร่วมฟังเสวนาแลกเปลี่ยนประสบการณ์การทำงานในสายผลิตภัณฑ์ดิจิทัล พร้อมเปิดโอกาสสร้างเครือข่ายกับรุ่นพี่ในสายงานเดียวกัน', category: 'อบรม', publishDate: '2569-09-03', status: 'published' },
    { id: 'N02', title: 'โครงการคืนถิ่นสวนดุสิต ชวนรุ่นพี่กลับมาแบ่งปันประสบการณ์', body: 'เปิดรับสมัครศิษย์เก่าที่สนใจร่วมเป็นวิทยากรพิเศษบรรยายให้รุ่นน้องในรายวิชาที่เกี่ยวข้องกับสายอาชีพของตนเอง', category: 'ประชาสัมพันธ์', publishDate: '2569-09-10', status: 'published' },
    { id: 'N03', title: 'ทุนการศึกษาต่อระดับปริญญาโท สำหรับศิษย์เก่าดีเด่น', body: 'มหาวิทยาลัยเปิดรับสมัครทุนศึกษาต่อระดับปริญญาโทให้แก่ศิษย์เก่าที่มีผลงานโดดเด่นด้านวิชาการหรือวิชาชีพ', category: 'ทุน', publishDate: '2569-09-14', status: 'published' },
    { id: 'N04', title: 'บริษัทพันธมิตรเปิดรับสมัครตำแหน่งงานด่วน 20 อัตรา', body: 'บริษัทในเครือข่ายศิษย์เก่าเปิดรับสมัครตำแหน่งงานหลากหลายสายอาชีพ ทั้งสายบัญชี การตลาด และไอที', category: 'งาน', publishDate: '2569-09-18', status: 'published' },
    { id: 'N05', title: 'คอร์ส Reskill/Upskill ด้านดิจิทัลมาร์เก็ตติ้ง รุ่นที่ 4', body: 'เปิดอบรมออนไลน์ฟรีสำหรับศิษย์เก่า เนื้อหาครอบคลุมการตลาดดิจิทัลยุคใหม่และการวิเคราะห์ข้อมูลเบื้องต้น', category: 'อบรม', publishDate: '2569-09-20', status: 'published' },
    { id: 'N06', title: 'แนวทางศึกษาต่อต่างประเทศสำหรับศิษย์เก่าสายมนุษยศาสตร์', body: 'ร่างประกาศฉบับร่างสำหรับทบทวนก่อนเผยแพร่จริง', category: 'เรียนต่อ', publishDate: '2569-09-25', status: 'draft' },
  ],
  events: [
    { id: 'E01', name: 'งานคืนสู่เหย้า "สวนดุสิตรวมใจ" ประจำปีการศึกษา 2569', date: '2569-09-25', location: 'หอประชุมรักตะกนิษฐ', description: 'งานพบปะสังสรรค์ศิษย์เก่าทุกรุ่น พร้อมกิจกรรมมอบรางวัลศิษย์เก่าดีเด่นประจำปี', capacity: 500, status: 'เปิดลงทะเบียน' },
    { id: 'E02', name: 'เสวนาสายอาชีพ IT: เส้นทางสู่ Product Manager ยุค AI', date: '2569-09-03', location: 'ห้องประชุมออนไลน์ (Zoom)', description: 'แลกเปลี่ยนประสบการณ์การทำงานในสายผลิตภัณฑ์ดิจิทัลจากรุ่นพี่ที่ทำงานในบริษัทชั้นนำ', capacity: 100, status: 'เปิดลงทะเบียน' },
    { id: 'E03', name: 'อบรม Reskill/Upskill ดิจิทัลมาร์เก็ตติ้ง รุ่นที่ 4', date: '2569-09-20', location: 'อาคาร 2 ห้อง 214', description: 'อบรมเชิงปฏิบัติการด้านการตลาดดิจิทัล 1 วันเต็ม รับจำนวนจำกัด', capacity: 60, status: 'เปิดลงทะเบียน' },
    { id: 'E04', name: 'สัมมนาการเงินส่วนบุคคลสำหรับวัยเริ่มทำงาน', date: '2569-07-12', location: 'หอประชุมรักตะกนิษฐ', description: 'กิจกรรมที่ผ่านมาแล้ว เปิดให้ศิษย์เก่าที่เข้าร่วมให้คะแนนและความคิดเห็น', capacity: 200, status: 'สิ้นสุดแล้ว' },
    { id: 'E05', name: 'โครงการคืนถิ่นสวนดุสิต: วิทยากรพิเศษรุ่นพี่', date: '2569-10-05', location: 'คณะวิทยาการจัดการ', description: 'รุ่นพี่ร่วมบรรยายพิเศษให้รุ่นน้องในรายวิชาที่เกี่ยวข้องกับสายอาชีพ', capacity: 40, status: 'เปิดลงทะเบียน' },
  ],
  registrations: [
    { id: 'R01', alumniId: 'A01', eventId: 'E01', status: 'ลงทะเบียนแล้ว', feedback: '', rating: 0 },
    { id: 'R02', alumniId: 'A01', eventId: 'E04', status: 'เข้าร่วมแล้ว', feedback: '', rating: 0 },
    { id: 'R03', alumniId: 'A01', eventId: 'E03', status: 'รอการยืนยัน', feedback: '', rating: 0 },
    { id: 'R04', alumniId: 'A02', eventId: 'E01', status: 'ลงทะเบียนแล้ว', feedback: '', rating: 0 },
    { id: 'R05', alumniId: 'A02', eventId: 'E04', status: 'เข้าร่วมแล้ว', feedback: 'จัดได้ดีมาก เนื้อหาเข้าใจง่าย', rating: 5 },
    { id: 'R06', alumniId: 'A03', eventId: 'E01', status: 'ยกเลิก', feedback: '', rating: 0 },
    { id: 'R07', alumniId: 'A05', eventId: 'E04', status: 'เข้าร่วมแล้ว', feedback: 'อยากให้มีเวลาถาม-ตอบเพิ่มขึ้น', rating: 4 },
    { id: 'R08', alumniId: 'A06', eventId: 'E01', status: 'ลงทะเบียนแล้ว', feedback: '', rating: 0 },
  ],
  cards: [
    { id: 'C01', alumniId: 'A01', issueDate: '2565-08-01', expireDate: '2570-08-01', status: 'ใช้งานได้' },
  ],
  surveys: [
    { id: 'S01', alumniId: 'A02', position: 'เจ้าหน้าที่สินเชื่อ', salaryRange: '20,000 - 30,000', field: 'การเงินการธนาคาร', date: '2569-08-15' },
  ],
  outstanding: [
    { id: 'O01', alumniId: 'A06', academicYear: '2564', buddhistYear: '2569', awardDetail: 'ศิษย์เก่าดีเด่นด้านความสำเร็จในวิชาชีพ สาขาการเงินการธนาคาร' },
    { id: 'O02', alumniId: 'A08', academicYear: '2563', buddhistYear: '2569', awardDetail: 'ศิษย์เก่าดีเด่นด้านนวัตกรรมเทคโนโลยีดิจิทัล' },
    { id: 'O03', alumniId: 'A05', academicYear: '2565', buddhistYear: '2569', awardDetail: 'ศิษย์เก่าดีเด่นด้านการสื่อสารและสื่อสารมวลชน' },
  ],
};

const users = {
  alumni: { studentId: '63123456', password: '1234', alumniId: 'A01' },
  admin: { studentId: 'admin', password: 'admin', name: 'ผู้ดูแลระบบสำนักศิษย์เก่า' },
  executive: { studentId: 'exec', password: 'exec', name: 'ผศ.ดร. ณัฐพล เจริญกิจ', title: 'รองอธิการบดีฝ่ายกิจการนักศึกษา' },
};

let session = { role: null, alumniId: null };
let currentPage = '';
let executiveFilters = { year: 'all', major: 'all', status: 'all' };
let chartInstances = {};

const navByRole = {
  alumni: [
    { key: 'dashboard', label: 'แดชบอร์ด', icon: 'layout-grid' },
    { key: 'profile', label: 'ข้อมูลส่วนตัว', icon: 'user-round-pen' },
    { key: 'news', label: 'ข่าวสาร', icon: 'newspaper' },
    { key: 'events', label: 'กิจกรรม', icon: 'calendar-days' },
    { key: 'myRegistrations', label: 'การลงทะเบียนของฉัน', icon: 'clipboard-list' },
    { key: 'survey', label: 'แบบสำรวจการมีงานทำ', icon: 'bar-chart-3' },
    { key: 'card', label: 'บัตรศิษย์เก่า', icon: 'id-card' },
    { key: 'outstanding', label: 'ศิษย์เก่าดีเด่น', icon: 'trophy' },
  ],
  admin: [
    { key: 'adminDashboard', label: 'แดชบอร์ด', icon: 'layout-grid' },
    { key: 'manageAlumni', label: 'ข้อมูลศิษย์เก่า', icon: 'users' },
    { key: 'manageFacultyMajor', label: 'คณะ / หลักสูตร', icon: 'building-2' },
    { key: 'manageNews', label: 'ข่าวสาร', icon: 'newspaper' },
    { key: 'manageEvents', label: 'กิจกรรม', icon: 'calendar-days' },
    { key: 'manageEmployment', label: 'ข้อมูลการทำงาน', icon: 'briefcase' },
    { key: 'feedbackPage', label: 'Feedback', icon: 'message-square-text' },
    { key: 'outstanding', label: 'ศิษย์เก่าดีเด่น', icon: 'trophy' },
    { key: 'settings', label: 'ตั้งค่าระบบ', icon: 'settings' },
  ],
  executive: [
    { key: 'execDashboard', label: 'แดชบอร์ด', icon: 'layout-grid' },
    { key: 'manageAlumni', label: 'ข้อมูลศิษย์เก่า', icon: 'users' },
    { key: 'outstanding', label: 'ศิษย์เก่าดีเด่น', icon: 'trophy' },
  ],
};

/* ---------------- Helpers ---------------- */

function alumniById(id) { return db.alumni.find((a) => a.id === id); }
function majorById(id) { return db.majors.find((m) => m.id === id); }
function facultyById(id) { return db.faculties.find((f) => f.id === id); }
function eventById(id) { return db.events.find((e) => e.id === id); }
function newsById(id) { return db.news.find((n) => n.id === id); }
function fmtDate(d) { const [y, m, day] = d.split('-'); return `${day}/${m}/${y}`; }
function initials(first) { return (first || '?').slice(0, 1); }
function uid(prefix) { return prefix + Math.random().toString(36).slice(2, 7); }

function statusBadge(status) {
  const map = {
    'ลงทะเบียนแล้ว': 'badge-info', 'รอการยืนยัน': 'badge-warning', 'ยกเลิก': 'badge-danger', 'เข้าร่วมแล้ว': 'badge-success',
    'ทำงานแล้ว': 'badge-success', 'กำลังหางาน': 'badge-warning', 'ศึกษาต่อ': 'badge-info',
    'เปิดลงทะเบียน': 'badge-success', 'สิ้นสุดแล้ว': 'badge-muted',
    'ใช้งานได้': 'badge-success', 'หมดอายุ': 'badge-danger',
    'published': 'badge-success', 'draft': 'badge-muted',
    'รออนุมัติ': 'badge-warning',
  };
  const label = status === 'published' ? 'เผยแพร่แล้ว' : status === 'draft' ? 'แบบร่าง' : status;
  return `<span class="badge ${map[status] || 'badge-muted'}">${label}</span>`;
}

const newsThumbColors = { 'ประชาสัมพันธ์': '#1D5EB4', 'อบรม': '#157347', 'ทุน': '#B7902E', 'งาน': '#B42323', 'เรียนต่อ': '#6D28D9', 'กิจกรรม': '#0EA5A4' };
const newsThumbIcon = { 'ประชาสัมพันธ์': 'megaphone', 'อบรม': 'graduation-cap', 'ทุน': 'award', 'งาน': 'briefcase', 'เรียนต่อ': 'book-open', 'กิจกรรม': 'party-popper' };

function toast(msg) {
  const el = document.createElement('div');
  el.textContent = msg;
  el.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#0B2140;color:#fff;padding:11px 20px;border-radius:999px;font-size:13px;z-index:100;box-shadow:0 10px 30px -8px rgba(0,0,0,.4)';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

/* ---------------- App controller ---------------- */

const app = {

  // ---- Auth ----
  login() {
    const id = document.getElementById('loginId').value.trim();
    const pw = document.getElementById('loginPw').value.trim();
    const role = document.querySelector('.role-tab.active').dataset.role;
    const errEl = document.getElementById('loginError');

    if (role === 'alumni') {
      const acc = alumniById(users.alumni.alumniId);
      const match = db.alumni.find((a) => a.studentId === id && a.password === pw);
      if (!match) { errEl.textContent = 'รหัสนักศึกษาหรือรหัสผ่านไม่ถูกต้อง'; errEl.classList.remove('hidden'); return; }
      session = { role: 'alumni', alumniId: match.id };
    } else if (role === 'admin') {
      if (id !== users.admin.studentId || pw !== users.admin.password) { errEl.textContent = 'ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง'; errEl.classList.remove('hidden'); return; }
      session = { role: 'admin' };
    } else {
      if (id !== users.executive.studentId || pw !== users.executive.password) { errEl.textContent = 'ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง'; errEl.classList.remove('hidden'); return; }
      session = { role: 'executive' };
    }
    errEl.classList.add('hidden');
    this.enterApp();
  },

  logout() {
    session = { role: null, alumniId: null };
    document.getElementById('appView').classList.remove('active');
    document.getElementById('loginView').style.display = 'flex';
    document.getElementById('loginId').value = '';
    document.getElementById('loginPw').value = '';
  },

  enterApp() {
    document.getElementById('loginView').style.display = 'none';
    document.getElementById('appView').classList.add('active');

    let name, roleLabel;
    if (session.role === 'alumni') {
      const a = alumniById(session.alumniId);
      name = `${a.firstName} ${a.lastName}`;
      roleLabel = 'ศิษย์เก่า';
    } else if (session.role === 'admin') {
      name = users.admin.name; roleLabel = 'ผู้ดูแลระบบ';
    } else {
      name = users.executive.name; roleLabel = users.executive.title;
    }
    document.getElementById('topName').textContent = name;
    document.getElementById('topRole').textContent = roleLabel;
    document.getElementById('topAvatar').textContent = initials(name);

    this.renderSidebar();
    const first = navByRole[session.role][0].key;
    this.navigate(first);
    lucide.createIcons();
  },

  renderSidebar() {
    const nav = document.getElementById('sidebarNav');
    nav.innerHTML = navByRole[session.role].map((item) => `
      <button data-key="${item.key}" onclick="app.navigate('${item.key}')"><i data-lucide="${item.icon}"></i>${item.label}</button>
    `).join('');
  },

  navigate(key) {
    currentPage = key;
    document.querySelectorAll('.sidebar-nav button').forEach((b) => b.classList.toggle('active', b.dataset.key === key));
    const renderer = pages[key];
    document.getElementById('pageContent').innerHTML = renderer ? renderer() : '<p>ไม่พบหน้านี้</p>';
    lucide.createIcons();
    this.afterRender(key);
    this.closeMobileSidebar();
    window.scrollTo(0, 0);
  },

  afterRender(key) {
    if (key === 'adminDashboard') renderAdminCharts();
    if (key === 'execDashboard') renderExecCharts();
  },

  openMobileSidebar() { document.getElementById('sidebar').classList.add('open'); document.getElementById('sidebarOverlay').classList.add('show'); },
  closeMobileSidebar() { document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebarOverlay').classList.remove('show'); },

  openModal(id) { document.getElementById(id).classList.add('show'); lucide.createIcons(); },
  closeModal(id) { document.getElementById(id).classList.remove('show'); },

  submitForgot() {
    const email = document.getElementById('forgotEmail').value.trim();
    if (!email) { toast('กรุณากรอกอีเมล'); return; }
    this.closeModal('forgotModal');
    toast('ส่งลิงก์รีเซ็ตรหัสผ่านไปยัง ' + email + ' แล้ว');
    document.getElementById('forgotEmail').value = '';
  },

  submitRegister() {
    const first = document.getElementById('regFirst').value.trim();
    const last = document.getElementById('regLast').value.trim();
    const studentId = document.getElementById('regStudentId').value.trim();
    if (!first || !last || !studentId) { toast('กรุณากรอกข้อมูลให้ครบถ้วน'); return; }
    this.closeModal('registerModal');
    toast('ส่งคำขอเปิดใช้งานบัญชีแล้ว รอการอนุมัติจากผู้ดูแลระบบ');
    ['regFirst','regLast','regStudentId','regGradYear','regEmail','regPhone','regPw'].forEach((id) => document.getElementById(id).value = '');
  },

  // ---- Alumni actions ----
  toggleProfileEdit() {
    const form = document.getElementById('profileForm');
    const isEditing = form.dataset.editing === 'true';
    form.querySelectorAll('input, select').forEach((el) => el.disabled = isEditing);
    form.dataset.editing = isEditing ? 'false' : 'true';
    document.getElementById('profileEditBtn').textContent = isEditing ? 'แก้ไขข้อมูล' : 'ยกเลิกการแก้ไข';
    document.getElementById('profileSaveBtn').classList.toggle('hidden', isEditing);
  },
  saveProfile() {
    const a = alumniById(session.alumniId);
    a.firstName = document.getElementById('pfFirst').value;
    a.lastName = document.getElementById('pfLast').value;
    a.phone = document.getElementById('pfPhone').value;
    a.email = document.getElementById('pfEmail').value;
    a.employer = document.getElementById('pfEmployer').value;
    toast('บันทึกข้อมูลส่วนตัวเรียบร้อยแล้ว');
    this.navigate('profile');
  },

  registerEvent(eventId) {
    const existing = db.registrations.find((r) => r.alumniId === session.alumniId && r.eventId === eventId);
    if (existing) { toast('คุณลงทะเบียนกิจกรรมนี้ไว้แล้ว'); return; }
    db.registrations.push({ id: uid('R'), alumniId: session.alumniId, eventId, status: 'ลงทะเบียนแล้ว', feedback: '', rating: 0 });
    toast('ลงทะเบียนกิจกรรมสำเร็จ');
    this.navigate('events');
  },
  cancelRegistration(regId) {
    const r = db.registrations.find((x) => x.id === regId);
    r.status = 'ยกเลิก';
    toast('ยกเลิกการลงทะเบียนแล้ว');
    this.navigate('myRegistrations');
  },
  submitFeedback(regId) {
    const r = db.registrations.find((x) => x.id === regId);
    const rating = Number(document.querySelector(`[data-rating-for="${regId}"]`).value);
    const comment = document.querySelector(`[data-comment-for="${regId}"]`).value.trim();
    r.rating = rating; r.feedback = comment;
    toast('ขอบคุณสำหรับความคิดเห็นของคุณ');
    this.navigate('myRegistrations');
  },

  submitSurvey() {
    const position = document.getElementById('svPosition').value.trim();
    const salary = document.getElementById('svSalary').value;
    const field = document.getElementById('svField').value.trim();
    if (!position || !field) { toast('กรุณากรอกข้อมูลให้ครบถ้วน'); return; }
    const existing = db.surveys.find((s) => s.alumniId === session.alumniId);
    const today = new Date().toISOString().slice(0, 10);
    if (existing) { Object.assign(existing, { position, salaryRange: salary, field, date: today }); }
    else { db.surveys.push({ id: uid('S'), alumniId: session.alumniId, position, salaryRange: salary, field, date: today }); }
    toast('บันทึกแบบสำรวจการมีงานทำแล้ว');
    this.navigate('survey');
  },

  // ---- Admin: alumni CRUD ----
  openAlumniModal(id) {
    const editing = !!id;
    const a = editing ? alumniById(id) : {};
    document.getElementById('genericModalTitle').textContent = editing ? 'แก้ไขข้อมูลศิษย์เก่า' : 'เพิ่มศิษย์เก่า';
    document.getElementById('genericModalBox').classList.add('wide');
    document.getElementById('genericModalBody').innerHTML = `
      <div class="grid grid-2">
        <div class="field"><label>ชื่อ</label><div class="input-wrap"><input id="mFirst" value="${a.firstName || ''}"></div></div>
        <div class="field"><label>นามสกุล</label><div class="input-wrap"><input id="mLast" value="${a.lastName || ''}"></div></div>
        <div class="field"><label>รหัสนักศึกษา</label><div class="input-wrap"><input id="mStudentId" value="${a.studentId || ''}"></div></div>
        <div class="field"><label>ปีที่จบ (พ.ศ.)</label><div class="input-wrap"><input id="mGradYear" value="${a.gradYear || ''}"></div></div>
        <div class="field"><label>เบอร์โทร</label><div class="input-wrap"><input id="mPhone" value="${a.phone || ''}"></div></div>
        <div class="field"><label>อีเมล</label><div class="input-wrap"><input id="mEmail" value="${a.email || ''}"></div></div>
        <div class="field"><label>หลักสูตร</label><select id="mMajor" class="input-wrap" style="width:100%">${db.majors.map((m) => `<option value="${m.id}" ${m.id === a.majorId ? 'selected' : ''}>${m.name}</option>`).join('')}</select></div>
        <div class="field"><label>สถานะการทำงาน</label>
          <select id="mStatus" class="input-wrap" style="width:100%">
            ${['ทำงานแล้ว','กำลังหางาน','ศึกษาต่อ'].map((s) => `<option ${s === a.employmentStatus ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="field" style="grid-column:span 2"><label>สถานที่ทำงาน</label><div class="input-wrap"><input id="mEmployer" value="${a.employer || ''}"></div></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-outline btn-sm" onclick="app.closeModal('genericModal')">ยกเลิก</button>
        <button class="btn btn-primary btn-sm" onclick="app.saveAlumni('${id || ''}')">บันทึกข้อมูล</button>
      </div>`;
    this.openModal('genericModal');
  },
  saveAlumni(id) {
    const data = {
      firstName: document.getElementById('mFirst').value.trim(),
      lastName: document.getElementById('mLast').value.trim(),
      studentId: document.getElementById('mStudentId').value.trim(),
      gradYear: document.getElementById('mGradYear').value.trim(),
      phone: document.getElementById('mPhone').value.trim(),
      email: document.getElementById('mEmail').value.trim(),
      majorId: document.getElementById('mMajor').value,
      employmentStatus: document.getElementById('mStatus').value,
      employer: document.getElementById('mEmployer').value.trim(),
    };
    if (!data.firstName || !data.studentId) { toast('กรุณากรอกชื่อและรหัสนักศึกษา'); return; }
    if (id) { Object.assign(alumniById(id), data); toast('แก้ไขข้อมูลศิษย์เก่าแล้ว'); }
    else { db.alumni.push({ id: uid('A'), password: '1234', ...data }); toast('เพิ่มศิษย์เก่าใหม่แล้ว'); }
    this.closeModal('genericModal');
    this.navigate('manageAlumni');
  },
  deleteAlumni(id) {
    if (!confirm('ยืนยันการลบข้อมูลศิษย์เก่ารายนี้?')) return;
    db.alumni = db.alumni.filter((a) => a.id !== id);
    toast('ลบข้อมูลศิษย์เก่าแล้ว');
    this.navigate('manageAlumni');
  },
  filterAlumniTable() {
    document.getElementById('alumniTableWrap').innerHTML = renderAlumniTable();
    lucide.createIcons();
  },

  // ---- Admin: faculty / major CRUD ----
  addFaculty() {
    const name = prompt('ชื่อคณะใหม่');
    if (!name) return;
    db.faculties.push({ id: uid('F'), name });
    toast('เพิ่มคณะแล้ว'); this.navigate('manageFacultyMajor');
  },
  editFaculty(id) {
    const f = facultyById(id);
    const name = prompt('แก้ไขชื่อคณะ', f.name);
    if (!name) return;
    f.name = name; toast('แก้ไขคณะแล้ว'); this.navigate('manageFacultyMajor');
  },
  deleteFaculty(id) {
    if (!confirm('ลบคณะนี้? หลักสูตรในสังกัดจะไม่ถูกลบ')) return;
    db.faculties = db.faculties.filter((f) => f.id !== id);
    toast('ลบคณะแล้ว'); this.navigate('manageFacultyMajor');
  },
  addMajor() {
    const name = prompt('ชื่อหลักสูตรใหม่');
    if (!name) return;
    db.majors.push({ id: uid('M'), name, facultyId: db.faculties[0]?.id });
    toast('เพิ่มหลักสูตรแล้ว'); this.navigate('manageFacultyMajor');
  },
  editMajor(id) {
    const m = majorById(id);
    const name = prompt('แก้ไขชื่อหลักสูตร', m.name);
    if (!name) return;
    m.name = name; toast('แก้ไขหลักสูตรแล้ว'); this.navigate('manageFacultyMajor');
  },
  deleteMajor(id) {
    if (!confirm('ลบหลักสูตรนี้?')) return;
    db.majors = db.majors.filter((m) => m.id !== id);
    toast('ลบหลักสูตรแล้ว'); this.navigate('manageFacultyMajor');
  },

  // ---- Admin: news CRUD ----
  openNewsModal(id) {
    const editing = !!id;
    const n = editing ? newsById(id) : {};
    document.getElementById('genericModalTitle').textContent = editing ? 'แก้ไขข่าวสาร' : 'เพิ่มข่าวสาร';
    document.getElementById('genericModalBox').classList.add('wide');
    document.getElementById('genericModalBody').innerHTML = `
      <div class="field"><label>หัวข้อข่าว</label><div class="input-wrap"><input id="nTitle" value="${n.title || ''}"></div></div>
      <div class="field"><label>รายละเอียด</label><textarea id="nBody" rows="4" style="width:100%;border:1px solid var(--border);border-radius:8px;padding:10px;font-size:13px">${n.body || ''}</textarea></div>
      <div class="grid grid-2">
        <div class="field"><label>ประเภทข่าว</label><select id="nCategory" class="input-wrap" style="width:100%">${Object.keys(newsThumbColors).map((c) => `<option ${c === n.category ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
        <div class="field"><label>วันที่เผยแพร่</label><div class="input-wrap"><input id="nDate" type="date" value="${n.publishDate || new Date().toISOString().slice(0,10)}"></div></div>
      </div>
      <div class="field"><label>สถานะ</label>
        <select id="nStatus" class="input-wrap" style="width:100%">
          <option value="published" ${n.status === 'published' ? 'selected' : ''}>เผยแพร่ (Publish)</option>
          <option value="draft" ${n.status === 'draft' ? 'selected' : ''}>แบบร่าง (Draft)</option>
        </select>
      </div>
      <div class="modal-actions">
        <button class="btn btn-outline btn-sm" onclick="app.closeModal('genericModal')">ยกเลิก</button>
        <button class="btn btn-primary btn-sm" onclick="app.saveNews('${id || ''}')">บันทึกข่าวสาร</button>
      </div>`;
    this.openModal('genericModal');
  },
  saveNews(id) {
    const data = {
      title: document.getElementById('nTitle').value.trim(),
      body: document.getElementById('nBody').value.trim(),
      category: document.getElementById('nCategory').value,
      publishDate: document.getElementById('nDate').value,
      status: document.getElementById('nStatus').value,
    };
    if (!data.title) { toast('กรุณากรอกหัวข้อข่าว'); return; }
    if (id) Object.assign(newsById(id), data);
    else db.news.unshift({ id: uid('N'), ...data });
    toast('บันทึกข่าวสารแล้ว');
    this.closeModal('genericModal');
    this.navigate('manageNews');
  },
  deleteNews(id) {
    if (!confirm('ลบข่าวนี้?')) return;
    db.news = db.news.filter((n) => n.id !== id);
    toast('ลบข่าวแล้ว'); this.navigate('manageNews');
  },

  // ---- Admin: events CRUD ----
  openEventModal(id) {
    const editing = !!id;
    const e = editing ? eventById(id) : {};
    document.getElementById('genericModalTitle').textContent = editing ? 'แก้ไขกิจกรรม' : 'เพิ่มกิจกรรม';
    document.getElementById('genericModalBox').classList.add('wide');
    document.getElementById('genericModalBody').innerHTML = `
      <div class="field"><label>ชื่อกิจกรรม</label><div class="input-wrap"><input id="eName" value="${e.name || ''}"></div></div>
      <div class="grid grid-2">
        <div class="field"><label>วันที่จัด</label><div class="input-wrap"><input id="eDate" type="date" value="${e.date || ''}"></div></div>
        <div class="field"><label>สถานที่</label><div class="input-wrap"><input id="eLocation" value="${e.location || ''}"></div></div>
      </div>
      <div class="field"><label>รายละเอียด</label><textarea id="eDesc" rows="3" style="width:100%;border:1px solid var(--border);border-radius:8px;padding:10px;font-size:13px">${e.description || ''}</textarea></div>
      <div class="grid grid-2">
        <div class="field"><label>จำนวนที่รับ</label><div class="input-wrap"><input id="eCapacity" type="number" value="${e.capacity || 100}"></div></div>
        <div class="field"><label>สถานะ</label>
          <select id="eStatus" class="input-wrap" style="width:100%">
            <option ${e.status === 'เปิดลงทะเบียน' ? 'selected' : ''}>เปิดลงทะเบียน</option>
            <option ${e.status === 'สิ้นสุดแล้ว' ? 'selected' : ''}>สิ้นสุดแล้ว</option>
          </select>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-outline btn-sm" onclick="app.closeModal('genericModal')">ยกเลิก</button>
        <button class="btn btn-primary btn-sm" onclick="app.saveEvent('${id || ''}')">บันทึกกิจกรรม</button>
      </div>`;
    this.openModal('genericModal');
  },
  saveEvent(id) {
    const data = {
      name: document.getElementById('eName').value.trim(),
      date: document.getElementById('eDate').value,
      location: document.getElementById('eLocation').value.trim(),
      description: document.getElementById('eDesc').value.trim(),
      capacity: Number(document.getElementById('eCapacity').value),
      status: document.getElementById('eStatus').value,
    };
    if (!data.name) { toast('กรุณากรอกชื่อกิจกรรม'); return; }
    if (id) Object.assign(eventById(id), data);
    else db.events.unshift({ id: uid('E'), ...data });
    toast('บันทึกกิจกรรมแล้ว');
    this.closeModal('genericModal');
    this.navigate('manageEvents');
  },
  deleteEvent(id) {
    if (!confirm('ลบกิจกรรมนี้?')) return;
    db.events = db.events.filter((e) => e.id !== id);
    toast('ลบกิจกรรมแล้ว'); this.navigate('manageEvents');
  },
  viewRegistrants(eventId) {
    const ev = eventById(eventId);
    const regs = db.registrations.filter((r) => r.eventId === eventId);
    document.getElementById('genericModalTitle').textContent = `ผู้ลงทะเบียน — ${ev.name}`;
    document.getElementById('genericModalBox').classList.add('wide');
    document.getElementById('genericModalBody').innerHTML = regs.length ? `
      <table class="data-table">
        <thead><tr><th>ชื่อ-นามสกุล</th><th>รหัสนักศึกษา</th><th>สถานะ</th></tr></thead>
        <tbody>${regs.map((r) => { const a = alumniById(r.alumniId); return `<tr><td>${a ? a.firstName + ' ' + a.lastName : '—'}</td><td>${a ? a.studentId : '—'}</td><td>${statusBadge(r.status)}</td></tr>`; }).join('')}</tbody>
      </table>` : '<p class="empty-state">ยังไม่มีผู้ลงทะเบียนกิจกรรมนี้</p>';
    this.openModal('genericModal');
  },

  // ---- Executive filters ----
  updateExecFilter(key, value) {
    executiveFilters[key] = value;
    this.navigate('execDashboard');
  },
};

/* ---------------- Page renderers ---------------- */

const pages = {

  // ===== Alumni =====
  dashboard() {
    const a = alumniById(session.alumniId);
    const major = majorById(a.majorId);
    const myRegs = db.registrations.filter((r) => r.alumniId === a.id);
    const registered = myRegs.filter((r) => r.status === 'ลงทะเบียนแล้ว' || r.status === 'รอการยืนยัน').length;
    const attended = myRegs.filter((r) => r.status === 'เข้าร่วมแล้ว').length;
    const card = db.cards.find((c) => c.alumniId === a.id);
    const recentNews = db.news.filter((n) => n.status === 'published').slice(0, 3);

    return `
      <div class="hero-banner">
        <div class="hero-avatar">${initials(a.firstName)}</div>
        <div>
          <h2 class="serif" style="margin:0;font-size:20px">สวัสดี ${a.firstName} ${a.lastName}</h2>
          <div class="hero-meta">
            <span>รหัสนักศึกษา <b>${a.studentId}</b></span>
            <span>หลักสูตร <b>${major ? major.name : '-'}</b></span>
            <span>ปีที่จบ <b>${a.gradYear}</b></span>
            <span>สถานะการทำงาน <b>${a.employmentStatus}</b></span>
            <span>สถานที่ทำงาน <b>${a.employer}</b></span>
          </div>
        </div>
      </div>

      <div class="quick-actions">
        <button class="qa-btn" onclick="app.navigate('profile')"><i data-lucide="user-round-pen"></i><span>แก้ไขข้อมูล</span></button>
        <button class="qa-btn" onclick="app.navigate('events')"><i data-lucide="calendar-plus"></i><span>ลงทะเบียนกิจกรรม</span></button>
        <button class="qa-btn" onclick="app.navigate('survey')"><i data-lucide="bar-chart-3"></i><span>แบบสำรวจงาน</span></button>
        <button class="qa-btn" onclick="app.navigate('card')"><i data-lucide="id-card"></i><span>บัตรศิษย์เก่า</span></button>
        <button class="qa-btn" onclick="app.navigate('news')"><i data-lucide="newspaper"></i><span>ดูข่าวสาร</span></button>
      </div>

      <div class="grid grid-4" style="margin-bottom:22px">
        <div class="card stat-card"><div class="stat-icon" style="background:var(--navy-soft)"><i data-lucide="user" style="color:var(--navy)"></i></div><div><p class="stat-value">${a.gradYear}</p><p class="stat-label">ปีที่จบการศึกษา</p></div></div>
        <div class="card stat-card"><div class="stat-icon" style="background:var(--info-soft)"><i data-lucide="clipboard-list" style="color:var(--info)"></i></div><div><p class="stat-value">${registered}</p><p class="stat-label">กิจกรรมที่ลงทะเบียน</p></div></div>
        <div class="card stat-card"><div class="stat-icon" style="background:var(--success-soft)"><i data-lucide="badge-check" style="color:var(--success)"></i></div><div><p class="stat-value">${attended}</p><p class="stat-label">กิจกรรมที่เข้าร่วม</p></div></div>
        <div class="card stat-card"><div class="stat-icon" style="background:var(--gold-soft)"><i data-lucide="id-card" style="color:var(--gold)"></i></div><div><p class="stat-value">${card ? card.status : 'ยังไม่ออกบัตร'}</p><p class="stat-label">สถานะบัตรศิษย์เก่า</p></div></div>
      </div>

      <div class="card">
        <p class="card-title">ข่าวสารล่าสุด</p>
        <p class="card-sub">อัปเดตข่าวประชาสัมพันธ์และโอกาสใหม่ ๆ จากมหาวิทยาลัย</p>
        ${recentNews.map((n) => `
          <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--border)">
            <span class="badge badge-navy">${n.category}</span>
            <span style="font-size:13px;flex:1;cursor:pointer" onclick="app.viewNews='${n.id}';pages._openNews('${n.id}')">${n.title}</span>
            <span style="font-size:12px;color:var(--muted)">${fmtDate(n.publishDate)}</span>
          </div>`).join('')}
      </div>
    `;
  },

  profile() {
    const a = alumniById(session.alumniId);
    const major = majorById(a.majorId);
    return `
      <div class="page-head"><h1>ข้อมูลส่วนตัว</h1><p>ข้อมูลของคุณจะใช้แสดงในบัตรศิษย์เก่าและรายงานของมหาวิทยาลัย</p></div>
      <div class="card" style="max-width:640px">
        <form id="profileForm" data-editing="false">
          <div class="grid grid-2">
            <div class="field"><label>รหัสศิษย์เก่า</label><div class="input-wrap"><input value="${a.id}" disabled></div></div>
            <div class="field"><label>รหัสนักศึกษา</label><div class="input-wrap"><input value="${a.studentId}" disabled></div></div>
            <div class="field"><label>ชื่อ</label><div class="input-wrap"><input id="pfFirst" value="${a.firstName}" disabled></div></div>
            <div class="field"><label>นามสกุล</label><div class="input-wrap"><input id="pfLast" value="${a.lastName}" disabled></div></div>
            <div class="field"><label>เบอร์โทร</label><div class="input-wrap"><input id="pfPhone" value="${a.phone}" disabled></div></div>
            <div class="field"><label>อีเมล</label><div class="input-wrap"><input id="pfEmail" value="${a.email}" disabled></div></div>
            <div class="field"><label>ปีที่จบ</label><div class="input-wrap"><input value="${a.gradYear}" disabled></div></div>
            <div class="field"><label>หลักสูตร</label><div class="input-wrap"><input value="${major ? major.name : '-'}" disabled></div></div>
            <div class="field"><label>สถานะการทำงาน</label><div class="input-wrap"><input value="${a.employmentStatus}" disabled></div></div>
            <div class="field"><label>สถานที่ทำงาน</label><div class="input-wrap"><input id="pfEmployer" value="${a.employer}" disabled></div></div>
          </div>
        </form>
        <div style="display:flex;gap:10px;margin-top:8px">
          <button id="profileEditBtn" class="btn btn-outline" onclick="app.toggleProfileEdit()">แก้ไขข้อมูล</button>
          <button id="profileSaveBtn" class="btn btn-primary hidden" onclick="app.saveProfile()">บันทึกข้อมูล</button>
        </div>
      </div>
    `;
  },

  news() {
    const items = db.news.filter((n) => n.status === 'published');
    return `
      <div class="page-head"><h1>ข่าวสาร</h1><p>ข่าวประชาสัมพันธ์ การอบรม ทุน งาน เรียนต่อ และกิจกรรมจากมหาวิทยาลัย</p></div>
      <div class="toolbar">
        <div class="search-input"><i data-lucide="search"></i><input id="newsSearch" placeholder="ค้นหาข่าวสาร" oninput="pages._filterNews()"></div>
        <select id="newsCategoryFilter" onchange="pages._filterNews()">
          <option value="">ทุกประเภท</option>
          ${Object.keys(newsThumbColors).map((c) => `<option value="${c}">${c}</option>`).join('')}
        </select>
      </div>
      <div class="news-grid" id="newsGrid">${renderNewsCards(items)}</div>
    `;
  },
  _filterNews() {
    const q = document.getElementById('newsSearch').value.trim();
    const cat = document.getElementById('newsCategoryFilter').value;
    let items = db.news.filter((n) => n.status === 'published');
    if (q) items = items.filter((n) => n.title.includes(q));
    if (cat) items = items.filter((n) => n.category === cat);
    document.getElementById('newsGrid').innerHTML = renderNewsCards(items);
    lucide.createIcons();
  },
  _openNews(id) {
    currentPage = 'newsDetail';
    document.getElementById('pageContent').innerHTML = pages.newsDetail(id);
    lucide.createIcons();
  },
  newsDetail(id) {
    const n = newsById(id);
    return `
      <button class="btn btn-outline btn-sm" style="margin-bottom:18px" onclick="app.navigate('news')"><i data-lucide="arrow-left" style="width:14px;height:14px"></i> กลับไปหน้าข่าวสาร</button>
      <div class="card" style="max-width:720px">
        <div class="news-detail-image" style="background:${newsThumbColors[n.category]}"><i data-lucide="${newsThumbIcon[n.category]}"></i></div>
        <span class="badge badge-navy" style="margin-bottom:10px">${n.category}</span>
        <h1 class="serif" style="font-size:20px;margin:10px 0 6px">${n.title}</h1>
        <p style="font-size:12.5px;color:var(--muted);margin:0 0 18px">เผยแพร่เมื่อ ${fmtDate(n.publishDate)}</p>
        <p style="font-size:14px;line-height:1.9">${n.body}</p>
      </div>
    `;
  },

  events() {
    const myRegs = db.registrations.filter((r) => r.alumniId === session.alumniId);
    return `
      <div class="page-head"><h1>กิจกรรม</h1><p>ลงทะเบียนเข้าร่วมกิจกรรมและงานที่มหาวิทยาลัยจัดขึ้นสำหรับศิษย์เก่า</p></div>
      <div class="grid grid-3">
        ${db.events.map((e) => {
          const reg = myRegs.find((r) => r.eventId === e.id && r.status !== 'ยกเลิก');
          return `
          <div class="event-card">
            <div class="event-thumb" style="background:linear-gradient(120deg, var(--navy-deep), var(--navy))"><i data-lucide="calendar-days"></i></div>
            <div class="event-body">
              <div style="margin-bottom:8px">${statusBadge(e.status)}</div>
              <p class="event-title">${e.name}</p>
              <div class="event-meta-row"><i data-lucide="calendar"></i>${fmtDate(e.date)}</div>
              <div class="event-meta-row"><i data-lucide="map-pin"></i>${e.location}</div>
              <div class="event-meta-row"><i data-lucide="users"></i>รับ ${e.capacity} คน</div>
              <p class="event-desc">${e.description}</p>
              <div class="event-foot">
                ${reg ? statusBadge(reg.status) : '<span></span>'}
                ${e.status === 'เปิดลงทะเบียน'
                  ? (reg ? `<button class="btn btn-danger-outline btn-sm" onclick="app.cancelRegistration('${reg.id}')">ยกเลิก</button>` : `<button class="btn btn-primary btn-sm" onclick="app.registerEvent('${e.id}')">ลงทะเบียนเข้าร่วม</button>`)
                  : ''}
              </div>
            </div>
          </div>`;
        }).join('')}
      </div>
    `;
  },

  myRegistrations() {
    const regs = db.registrations.filter((r) => r.alumniId === session.alumniId);
    return `
      <div class="page-head"><h1>การลงทะเบียนของฉัน</h1><p>ดูสถานะ ยกเลิกการลงทะเบียน และให้ความคิดเห็นหลังเข้าร่วมกิจกรรม</p></div>
      ${regs.length === 0 ? '<div class="card empty-state">คุณยังไม่มีประวัติการลงทะเบียนกิจกรรม</div>' : regs.map((r) => {
        const e = eventById(r.eventId);
        if (!e) return '';
        return `
        <div class="card" style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
            <div>
              <p class="card-title">${e.name}</p>
              <p class="card-sub">${fmtDate(e.date)} · ${e.location}</p>
            </div>
            <div style="display:flex;align-items:center;gap:10px">
              ${statusBadge(r.status)}
              ${r.status === 'ลงทะเบียนแล้ว' || r.status === 'รอการยืนยัน' ? `<button class="btn btn-danger-outline btn-sm" onclick="app.cancelRegistration('${r.id}')">ยกเลิก</button>` : ''}
            </div>
          </div>
          ${r.status === 'เข้าร่วมแล้ว' ? `
            <div style="border-top:1px solid var(--border);margin-top:14px;padding-top:14px">
              ${r.feedback ? `
                <p style="font-size:12.5px;color:var(--muted);margin:0 0 4px">ความคิดเห็นของคุณ</p>
                <p style="font-size:13.5px;margin:0 0 4px">${r.feedback}</p>
                <span class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
              ` : `
                <p style="font-size:12.5px;color:var(--muted);margin:0 0 8px">แสดงความคิดเห็นและให้คะแนนกิจกรรมนี้</p>
                <div class="grid grid-2">
                  <div class="field"><label>ให้คะแนน</label>
                    <select data-rating-for="${r.id}" class="input-wrap" style="width:100%">
                      ${[5,4,3,2,1].map((n) => `<option value="${n}">${'★'.repeat(n)}${'☆'.repeat(5-n)}</option>`).join('')}
                    </select>
                  </div>
                  <div class="field"><label>ความคิดเห็น</label><div class="input-wrap"><input data-comment-for="${r.id}" placeholder="เขียนความคิดเห็น..."></div></div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="app.submitFeedback('${r.id}')">ส่งความคิดเห็น</button>
              `}
            </div>` : ''}
        </div>`;
      }).join('')}
    `;
  },

  survey() {
    const existing = db.surveys.find((s) => s.alumniId === session.alumniId);
    return `
      <div class="page-head"><h1>แบบสำรวจการมีงานทำ</h1><p>ข้อมูลนี้ใช้สำหรับการประกันคุณภาพและสถิติของมหาวิทยาลัย</p></div>
      <div class="card" style="max-width:560px">
        ${existing ? `<div style="margin-bottom:16px">${statusBadge('เข้าร่วมแล้ว')} <span style="font-size:12.5px;color:var(--muted);margin-left:6px">ตอบแบบสำรวจแล้วเมื่อ ${fmtDate(existing.date)}</span></div>` : ''}
        <div class="field"><label>ตำแหน่งงานปัจจุบัน</label><div class="input-wrap"><input id="svPosition" value="${existing ? existing.position : ''}" placeholder="เช่น Marketing Executive"></div></div>
        <div class="field"><label>ช่วงรายได้ (บาท/เดือน)</label>
          <select id="svSalary" class="input-wrap" style="width:100%">
            ${['ต่ำกว่า 15,000','15,000 - 20,000','20,000 - 30,000','30,000 - 50,000','มากกว่า 50,000'].map((s) => `<option ${existing && existing.salaryRange === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>สายงาน</label><div class="input-wrap"><input id="svField" value="${existing ? existing.field : ''}" placeholder="เช่น การตลาดดิจิทัล"></div></div>
        <button class="btn btn-primary" onclick="app.submitSurvey()">${existing ? 'อัปเดตแบบสำรวจ' : 'ส่งแบบสำรวจ'}</button>
      </div>
    `;
  },

  card() {
    const a = alumniById(session.alumniId);
    const major = majorById(a.majorId);
    const card = db.cards.find((c) => c.alumniId === a.id) || { id: '—', issueDate: '-', expireDate: '-', status: 'ยังไม่ออกบัตร' };
    return `
      <div class="page-head"><h1>บัตรศิษย์เก่ายุคดิจิทัล</h1><p>ใช้แสดงตัวตนศิษย์เก่าเพื่อรับสิทธิประโยชน์จากมหาวิทยาลัยและเครือข่ายพันธมิตร</p></div>
      <div class="alumni-id-card">
        <div class="card-top-row">
          <div>
            <p style="font-size:10.5px;color:#8FA0BE;margin:0 0 2px">DIGITAL ALUMNI CARD</p>
            <p style="font-size:12.5px;font-weight:600;margin:0">มหาวิทยาลัยสวนดุสิต</p>
          </div>
          <div class="card-seal-mini"><i data-lucide="graduation-cap"></i></div>
        </div>
        <div class="card-photo">${initials(a.firstName)}</div>
        <p class="card-name">${a.firstName} ${a.lastName}</p>
        <p class="card-sub-line">${major ? major.name : '-'} · รุ่น ${a.gradYear}</p>
        <div class="card-fields">
          <div><p>รหัสนักศึกษา</p><p>${a.studentId}</p></div>
          <div><p>รหัสบัตร</p><p>${card.id}</p></div>
          <div><p>วันที่ออกบัตร</p><p>${card.issueDate !== '-' ? fmtDate(card.issueDate) : '-'}</p></div>
          <div><p>วันหมดอายุ</p><p>${card.expireDate !== '-' ? fmtDate(card.expireDate) : '-'}</p></div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:18px;position:relative">
          ${statusBadge(card.status)}
          <div class="card-qr"></div>
        </div>
      </div>
    `;
  },

  outstanding() {
    return `
      <div class="page-head"><h1>ศิษย์เก่าดีเด่น</h1><p>ทำเนียบเกียรติยศศิษย์เก่าผู้สร้างชื่อเสียงให้แก่มหาวิทยาลัย</p></div>
      <div class="outstanding-grid">
        ${db.outstanding.map((o) => {
          const a = alumniById(o.alumniId);
          const major = a ? majorById(a.majorId) : null;
          return `
          <div class="outstanding-card">
            <div class="outstanding-badge"><i data-lucide="trophy"></i></div>
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
              <div class="avatar" style="width:46px;height:46px;font-size:15px;background:var(--navy-deep)">${a ? initials(a.firstName) : '?'}</div>
              <div>
                <p style="font-weight:700;font-size:14.5px;margin:0">${a ? a.firstName + ' ' + a.lastName : '—'}</p>
                <p style="font-size:12px;color:var(--muted);margin:2px 0 0">${major ? major.name : '-'} · ปีการศึกษา ${o.academicYear} (พ.ศ. ${o.buddhistYear})</p>
              </div>
            </div>
            <p style="font-size:13px;line-height:1.6;margin:0">${o.awardDetail}</p>
          </div>`;
        }).join('')}
      </div>
    `;
  },

  // ===== Admin =====
  adminDashboard() {
    const total = db.alumni.length;
    const employed = db.alumni.filter((a) => a.employmentStatus === 'ทำงานแล้ว').length;
    const unemployed = db.alumni.filter((a) => a.employmentStatus === 'กำลังหางาน').length;
    const totalEvents = db.events.length;
    const totalRegs = db.registrations.filter((r) => r.status !== 'ยกเลิก').length;
    const totalNews = db.news.filter((n) => n.status === 'published').length;
    const totalSurveys = db.surveys.length;

    return `
      <div class="page-head"><h1>แดชบอร์ดผู้ดูแลระบบ</h1><p>ภาพรวมข้อมูลศิษย์เก่า กิจกรรม และข่าวสารทั้งหมดในระบบ</p></div>
      <div class="grid grid-4" style="margin-bottom:20px">
        ${statTile('users', total, 'ศิษย์เก่าทั้งหมด', 'navy')}
        ${statTile('briefcase', employed, 'ผู้มีงานทำ', 'success')}
        ${statTile('user-x', unemployed, 'ผู้ไม่มีงานทำ', 'warning')}
        ${statTile('calendar-days', totalEvents, 'กิจกรรมทั้งหมด', 'info')}
      </div>
      <div class="grid grid-3" style="margin-bottom:22px">
        ${statTile('clipboard-list', totalRegs, 'ผู้ลงทะเบียนกิจกรรม', 'navy')}
        ${statTile('newspaper', totalNews, 'ข่าวสารที่เผยแพร่', 'gold')}
        ${statTile('bar-chart-3', totalSurveys, 'ผู้ตอบแบบสำรวจ', 'info')}
      </div>
      <div class="grid grid-2" style="margin-bottom:16px">
        <div class="chart-card"><p class="card-title">ศิษย์เก่าแยกตามปีที่จบ</p><canvas id="chartByYear"></canvas></div>
        <div class="chart-card"><p class="card-title">สถานะการทำงาน</p><canvas id="chartByStatus"></canvas></div>
      </div>
      <div class="grid grid-2" style="margin-bottom:16px">
        <div class="chart-card"><p class="card-title">ศิษย์เก่าแยกตามหลักสูตร</p><canvas id="chartByMajor"></canvas></div>
        <div class="chart-card"><p class="card-title">สถานที่ทำงานยอดนิยม</p><canvas id="chartByEmployer"></canvas></div>
      </div>
      <div class="chart-card"><p class="card-title">จำนวนผู้เข้าร่วมกิจกรรม</p><canvas id="chartByEvent"></canvas></div>
    `;
  },

  manageAlumni() {
    return `
      <div class="page-head"><h1>ข้อมูลศิษย์เก่า</h1><p>เพิ่ม แก้ไข ลบ และค้นหาข้อมูลศิษย์เก่าในระบบ</p></div>
      ${session.role === 'admin' ? `<button class="btn btn-primary" style="margin-bottom:16px" onclick="app.openAlumniModal()"><i data-lucide="plus" style="width:15px;height:15px"></i> เพิ่มศิษย์เก่า</button>` : ''}
      <div class="toolbar">
        <div class="search-input"><i data-lucide="search"></i><input id="alumniSearch" placeholder="ค้นหาชื่อ หรือรหัสนักศึกษา" oninput="app.filterAlumniTable()"></div>
        <select id="alumniMajorFilter" onchange="app.filterAlumniTable()"><option value="">ทุกหลักสูตร</option>${db.majors.map((m) => `<option value="${m.id}">${m.name}</option>`).join('')}</select>
        <select id="alumniStatusFilter" onchange="app.filterAlumniTable()"><option value="">ทุกสถานะ</option><option>ทำงานแล้ว</option><option>กำลังหางาน</option><option>ศึกษาต่อ</option></select>
      </div>
      <div class="card" id="alumniTableWrap">${renderAlumniTable()}</div>
    `;
  },

  manageFacultyMajor() {
    return `
      <div class="page-head"><h1>คณะ / หลักสูตร</h1><p>จัดการข้อมูลคณะและหลักสูตรที่เชื่อมโยงกับข้อมูลศิษย์เก่า</p></div>
      <div class="grid grid-2">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
            <p class="card-title" style="margin:0">คณะ</p>
            <button class="btn btn-outline btn-sm" onclick="app.addFaculty()"><i data-lucide="plus" style="width:13px;height:13px"></i> เพิ่มคณะ</button>
          </div>
          <table class="data-table">
            <thead><tr><th>รหัสคณะ</th><th>ชื่อคณะ</th><th></th></tr></thead>
            <tbody>${db.faculties.map((f) => `
              <tr><td>${f.id}</td><td>${f.name}</td>
                <td class="row-actions">
                  <button class="icon-action" onclick="app.editFaculty('${f.id}')"><i data-lucide="pencil"></i></button>
                  <button class="icon-action danger" onclick="app.deleteFaculty('${f.id}')"><i data-lucide="trash-2"></i></button>
                </td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
            <p class="card-title" style="margin:0">หลักสูตร</p>
            <button class="btn btn-outline btn-sm" onclick="app.addMajor()"><i data-lucide="plus" style="width:13px;height:13px"></i> เพิ่มหลักสูตร</button>
          </div>
          <table class="data-table">
            <thead><tr><th>รหัสหลักสูตร</th><th>ชื่อหลักสูตร</th><th>คณะ</th><th></th></tr></thead>
            <tbody>${db.majors.map((m) => `
              <tr><td>${m.id}</td><td>${m.name}</td><td style="font-size:12px;color:var(--muted)">${facultyById(m.facultyId)?.name || '-'}</td>
                <td class="row-actions">
                  <button class="icon-action" onclick="app.editMajor('${m.id}')"><i data-lucide="pencil"></i></button>
                  <button class="icon-action danger" onclick="app.deleteMajor('${m.id}')"><i data-lucide="trash-2"></i></button>
                </td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  manageNews() {
    return `
      <div class="page-head"><h1>จัดการข่าวสาร</h1><p>เพิ่ม แก้ไข และเผยแพร่/ร่างข่าวประชาสัมพันธ์</p></div>
      <button class="btn btn-primary" style="margin-bottom:16px" onclick="app.openNewsModal()"><i data-lucide="plus" style="width:15px;height:15px"></i> เพิ่มข่าวสาร</button>
      <div class="card">
        <table class="data-table">
          <thead><tr><th>หัวข้อข่าว</th><th>ประเภท</th><th>วันที่เผยแพร่</th><th>สถานะ</th><th></th></tr></thead>
          <tbody>${db.news.map((n) => `
            <tr><td style="max-width:320px">${n.title}</td><td><span class="badge badge-navy">${n.category}</span></td><td>${fmtDate(n.publishDate)}</td><td>${statusBadge(n.status)}</td>
              <td class="row-actions">
                <button class="icon-action" onclick="app.openNewsModal('${n.id}')"><i data-lucide="pencil"></i></button>
                <button class="icon-action danger" onclick="app.deleteNews('${n.id}')"><i data-lucide="trash-2"></i></button>
              </td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

  manageEvents() {
    return `
      <div class="page-head"><h1>จัดการกิจกรรม</h1><p>เพิ่ม แก้ไข และดูรายชื่อผู้ลงทะเบียนกิจกรรม</p></div>
      <button class="btn btn-primary" style="margin-bottom:16px" onclick="app.openEventModal()"><i data-lucide="plus" style="width:15px;height:15px"></i> เพิ่มกิจกรรม</button>
      <div class="card">
        <table class="data-table">
          <thead><tr><th>ชื่อกิจกรรม</th><th>วันที่จัด</th><th>สถานที่</th><th>ผู้ลงทะเบียน</th><th>สถานะ</th><th></th></tr></thead>
          <tbody>${db.events.map((e) => {
            const count = db.registrations.filter((r) => r.eventId === e.id && r.status !== 'ยกเลิก').length;
            return `
            <tr><td style="max-width:260px">${e.name}</td><td>${fmtDate(e.date)}</td><td>${e.location}</td>
              <td><button class="btn btn-outline btn-sm" onclick="app.viewRegistrants('${e.id}')">${count} คน</button></td>
              <td>${statusBadge(e.status)}</td>
              <td class="row-actions">
                <button class="icon-action" onclick="app.openEventModal('${e.id}')"><i data-lucide="pencil"></i></button>
                <button class="icon-action danger" onclick="app.deleteEvent('${e.id}')"><i data-lucide="trash-2"></i></button>
              </td></tr>`;
          }).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

  manageEmployment() {
    return `
      <div class="page-head"><h1>ข้อมูลการทำงาน</h1><p>ข้อมูลจากแบบสำรวจการมีงานทำของศิษย์เก่า</p></div>
      <div class="card">
        <table class="data-table">
          <thead><tr><th>ศิษย์เก่า</th><th>ตำแหน่งงาน</th><th>สถานที่ทำงาน</th><th>ช่วงรายได้</th><th>สายงาน</th><th>วันที่ตอบแบบสำรวจ</th></tr></thead>
          <tbody>${db.surveys.length ? db.surveys.map((s) => { const a = alumniById(s.alumniId); return `
            <tr><td>${a ? a.firstName + ' ' + a.lastName : '—'}</td><td>${s.position}</td><td>${a ? a.employer : '-'}</td><td>${s.salaryRange}</td><td>${s.field}</td><td>${fmtDate(s.date)}</td></tr>`; }).join('') : '<tr><td colspan="6" class="empty-state">ยังไม่มีข้อมูลแบบสำรวจ</td></tr>'}
          </tbody>
        </table>
      </div>
    `;
  },

  feedbackPage() {
    const withFeedback = db.registrations.filter((r) => r.feedback);
    const byEvent = {};
    withFeedback.forEach((r) => { byEvent[r.eventId] = byEvent[r.eventId] || []; byEvent[r.eventId].push(r.rating); });
    return `
      <div class="page-head"><h1>Feedback จากศิษย์เก่า</h1><p>ความคิดเห็นและคะแนนความพึงพอใจหลังเข้าร่วมกิจกรรม</p></div>
      <div class="grid grid-3" style="margin-bottom:20px">
        ${Object.entries(byEvent).map(([eid, ratings]) => {
          const ev = eventById(eid);
          const avg = (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1);
          return `<div class="card"><p class="card-title">${ev ? ev.name : '—'}</p><p class="stat-value" style="color:var(--gold)">${avg} <span style="font-size:13px;color:var(--muted)">/ 5</span></p><p class="card-sub" style="margin-top:4px">${ratings.length} รีวิว</p></div>`;
        }).join('') || '<p class="empty-state">ยังไม่มี Feedback</p>'}
      </div>
      <div class="card">
        <table class="data-table">
          <thead><tr><th>ผู้ส่ง</th><th>กิจกรรม</th><th>ความคิดเห็น</th><th>คะแนน</th><th>วันที่</th></tr></thead>
          <tbody>${withFeedback.length ? withFeedback.map((r) => { const a = alumniById(r.alumniId); const e = eventById(r.eventId); return `
            <tr><td>${a ? a.firstName + ' ' + a.lastName : '—'}</td><td>${e ? e.name : '—'}</td><td style="max-width:280px">${r.feedback}</td><td class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</td><td>${e ? fmtDate(e.date) : '-'}</td></tr>`; }).join('') : '<tr><td colspan="5" class="empty-state">ยังไม่มี Feedback</td></tr>'}
          </tbody>
        </table>
      </div>
    `;
  },

  settings() {
    return `
      <div class="page-head"><h1>ตั้งค่าระบบ</h1><p>การตั้งค่าทั่วไปและระบบแจ้งเตือนทางอีเมล</p></div>
      <div class="card" style="max-width:560px">
        <p class="card-title">ระบบแจ้งเตือนทางอีเมล</p>
        <p class="card-sub">เลือกประเภทการแจ้งเตือนที่ต้องการส่งให้ศิษย์เก่าโดยอัตโนมัติ</p>
        ${['ข่าวสารใหม่','กิจกรรมใหม่','การอบรม','ทุนการศึกษา','แจ้งเตือนกิจกรรมใกล้ถึง','แจ้งสถานะการลงทะเบียน'].map((label, i) => `
          <label style="display:flex;align-items:center;gap:10px;padding:10px 0;border-top:${i === 0 ? 'none' : '1px solid var(--border)'};font-size:13.5px">
            <input type="checkbox" checked style="width:16px;height:16px"> ${label}
          </label>`).join('')}
        <button class="btn btn-primary" style="margin-top:16px" onclick="toast('บันทึกการตั้งค่าแล้ว')">บันทึกการตั้งค่า</button>
      </div>
    `;
  },

  // ===== Executive =====
  execDashboard() {
    const years = [...new Set(db.alumni.map((a) => a.gradYear))].sort();
    let filtered = db.alumni;
    if (executiveFilters.year !== 'all') filtered = filtered.filter((a) => a.gradYear === executiveFilters.year);
    if (executiveFilters.major !== 'all') filtered = filtered.filter((a) => a.majorId === executiveFilters.major);
    if (executiveFilters.status !== 'all') filtered = filtered.filter((a) => a.employmentStatus === executiveFilters.status);

    const total = filtered.length;
    const employed = filtered.filter((a) => a.employmentStatus === 'ทำงานแล้ว').length;
    const unemployed = filtered.filter((a) => a.employmentStatus === 'กำลังหางาน').length;
    const rate = total ? ((employed / total) * 100).toFixed(1) : '0.0';
    const totalRegs = db.registrations.filter((r) => r.status !== 'ยกเลิก').length;

    return `
      <div class="page-head"><h1>แดชบอร์ดผู้บริหาร</h1><p>ภาพรวมสถิติศิษย์เก่าสำหรับประกอบการตัดสินใจเชิงนโยบาย</p></div>
      <div class="toolbar">
        <select onchange="app.updateExecFilter('year', this.value)">
          <option value="all">ทุกปีที่จบ</option>
          ${years.map((y) => `<option value="${y}" ${executiveFilters.year === y ? 'selected' : ''}>${y}</option>`).join('')}
        </select>
        <select onchange="app.updateExecFilter('major', this.value)">
          <option value="all">ทุกหลักสูตร</option>
          ${db.majors.map((m) => `<option value="${m.id}" ${executiveFilters.major === m.id ? 'selected' : ''}>${m.name}</option>`).join('')}
        </select>
        <select onchange="app.updateExecFilter('status', this.value)">
          <option value="all">ทุกสถานะการทำงาน</option>
          ${['ทำงานแล้ว','กำลังหางาน','ศึกษาต่อ'].map((s) => `<option ${executiveFilters.status === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="grid grid-4" style="margin-bottom:20px">
        ${statTile('users', total, 'ศิษย์เก่าทั้งหมด (ตามตัวกรอง)', 'navy')}
        ${statTile('briefcase', employed, 'ผู้มีงานทำ', 'success')}
        ${statTile('user-x', unemployed, 'ผู้ไม่มีงานทำ', 'warning')}
        ${statTile('percent', rate + '%', 'อัตราการมีงานทำ', 'gold')}
      </div>
      <div class="grid grid-2" style="margin-bottom:16px">
        <div class="chart-card"><p class="card-title">ศิษย์เก่าแยกตามหลักสูตร</p><canvas id="execChartMajor"></canvas></div>
        <div class="chart-card"><p class="card-title">ศิษย์เก่าแยกตามปีที่จบ</p><canvas id="execChartYear"></canvas></div>
      </div>
      <div class="grid grid-2">
        <div class="chart-card"><p class="card-title">สถานที่ทำงานยอดนิยม</p><canvas id="execChartEmployer"></canvas></div>
        <div class="card"><p class="card-title">จำนวนผู้เข้าร่วมกิจกรรมทั้งหมด</p><p class="stat-value" style="font-size:36px;margin-top:10px">${totalRegs} <span style="font-size:14px;color:var(--muted)">คน</span></p><p class="card-sub">รวมทุกกิจกรรมที่จัดขึ้นในระบบ</p></div>
      </div>
    `;
  },
};

/* ---------------- Sub-renderers ---------------- */

function statTile(icon, value, label, color) {
  const colorMap = { navy: ['var(--navy-soft)', 'var(--navy)'], success: ['var(--success-soft)', 'var(--success)'], warning: ['var(--warning-soft)', 'var(--warning)'], info: ['var(--info-soft)', 'var(--info)'], gold: ['var(--gold-soft)', 'var(--gold)'] };
  const [bg, fg] = colorMap[color];
  return `<div class="card stat-card"><div class="stat-icon" style="background:${bg}"><i data-lucide="${icon}" style="color:${fg}"></i></div><div><p class="stat-value">${value}</p><p class="stat-label">${label}</p></div></div>`;
}

function renderNewsCards(items) {
  if (!items.length) return '<div class="empty-state" style="grid-column:1/-1">ไม่พบข่าวสารที่ค้นหา</div>';
  return items.map((n) => `
    <div class="news-card" onclick="pages._openNews('${n.id}')">
      <div class="news-thumb" style="background:${newsThumbColors[n.category]}"><i data-lucide="${newsThumbIcon[n.category]}"></i></div>
      <div class="news-body">
        <span class="badge badge-navy">${n.category}</span>
        <p class="news-title">${n.title}</p>
        <p class="news-date">${fmtDate(n.publishDate)}</p>
      </div>
    </div>`).join('');
}

function renderAlumniTable() {
  const q = document.getElementById('alumniSearch')?.value.trim() || '';
  const majorF = document.getElementById('alumniMajorFilter')?.value || '';
  const statusF = document.getElementById('alumniStatusFilter')?.value || '';
  let list = db.alumni;
  if (q) list = list.filter((a) => (a.firstName + a.lastName).includes(q) || a.studentId.includes(q));
  if (majorF) list = list.filter((a) => a.majorId === majorF);
  if (statusF) list = list.filter((a) => a.employmentStatus === statusF);

  return `
    <table class="data-table">
      <thead><tr><th>รหัสนักศึกษา</th><th>ชื่อ-นามสกุล</th><th>หลักสูตร</th><th>ปีที่จบ</th><th>สถานะการทำงาน</th><th>สถานที่ทำงาน</th>${session.role === 'admin' ? '<th></th>' : ''}</tr></thead>
      <tbody>
        ${list.length ? list.map((a) => `
          <tr>
            <td>${a.studentId}</td>
            <td>${a.firstName} ${a.lastName}</td>
            <td>${majorById(a.majorId)?.name || '-'}</td>
            <td>${a.gradYear}</td>
            <td>${statusBadge(a.employmentStatus)}</td>
            <td style="color:var(--muted)">${a.employer}</td>
            ${session.role === 'admin' ? `
            <td class="row-actions">
              <button class="icon-action" onclick="app.openAlumniModal('${a.id}')"><i data-lucide="pencil"></i></button>
              <button class="icon-action danger" onclick="app.deleteAlumni('${a.id}')"><i data-lucide="trash-2"></i></button>
            </td>` : ''}
          </tr>`).join('') : `<tr><td colspan="7" class="empty-state">ไม่พบข้อมูลศิษย์เก่าที่ค้นหา</td></tr>`}
      </tbody>
    </table>
  `;
}

/* ---------------- Charts ---------------- */

function destroyChart(id) { if (chartInstances[id]) { chartInstances[id].destroy(); delete chartInstances[id]; } }

function groupCount(list, keyFn) {
  const map = {};
  list.forEach((item) => { const k = keyFn(item); map[k] = (map[k] || 0) + 1; });
  return map;
}

function drawBarChart(canvasId, labels, data, color) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets: [{ data, backgroundColor: color, borderRadius: 6, maxBarThickness: 40 }] },
    options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } },
  });
}

function drawDoughnut(canvasId, labels, data, colors) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets: [{ data, backgroundColor: colors }] },
    options: { plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } } },
  });
}

function renderAdminCharts() {
  const byYear = groupCount(db.alumni, (a) => a.gradYear);
  drawBarChart('chartByYear', Object.keys(byYear).sort(), Object.values(byYear).map((v, i) => v).length ? Object.keys(byYear).sort().map((y) => byYear[y]) : [], '#14315C');

  const byStatus = groupCount(db.alumni, (a) => a.employmentStatus);
  drawDoughnut('chartByStatus', Object.keys(byStatus), Object.values(byStatus), ['#157347', '#B4630A', '#1D5EB4']);

  const byMajor = groupCount(db.alumni, (a) => majorById(a.majorId)?.name || 'ไม่ระบุ');
  drawBarChart('chartByMajor', Object.keys(byMajor), Object.values(byMajor), '#B7902E');

  const byEmployer = groupCount(db.alumni.filter((a) => a.employer && a.employer !== '-'), (a) => a.employer);
  drawBarChart('chartByEmployer', Object.keys(byEmployer), Object.values(byEmployer), '#1D5EB4');

  const byEvent = {};
  db.events.forEach((e) => { byEvent[e.name.length > 18 ? e.name.slice(0, 18) + '…' : e.name] = db.registrations.filter((r) => r.eventId === e.id && r.status !== 'ยกเลิก').length; });
  drawBarChart('chartByEvent', Object.keys(byEvent), Object.values(byEvent), '#157347');
}

function renderExecCharts() {
  let filtered = db.alumni;
  if (executiveFilters.year !== 'all') filtered = filtered.filter((a) => a.gradYear === executiveFilters.year);
  if (executiveFilters.major !== 'all') filtered = filtered.filter((a) => a.majorId === executiveFilters.major);
  if (executiveFilters.status !== 'all') filtered = filtered.filter((a) => a.employmentStatus === executiveFilters.status);

  const byMajor = groupCount(filtered, (a) => majorById(a.majorId)?.name || 'ไม่ระบุ');
  drawBarChart('execChartMajor', Object.keys(byMajor), Object.values(byMajor), '#14315C');

  const byYear = groupCount(filtered, (a) => a.gradYear);
  drawBarChart('execChartYear', Object.keys(byYear).sort(), Object.keys(byYear).sort().map((y) => byYear[y]), '#B7902E');

  const byEmployer = groupCount(filtered.filter((a) => a.employer && a.employer !== '-'), (a) => a.employer);
  drawBarChart('execChartEmployer', Object.keys(byEmployer), Object.values(byEmployer), '#1D5EB4');
}

/* ---------------- Init ---------------- */

document.getElementById('roleTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.role-tab');
  if (!btn) return;
  document.querySelectorAll('.role-tab').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
});

document.getElementById('regMajor').innerHTML = db.majors.map((m) => `<option value="${m.id}">${m.name}</option>`).join('');

lucide.createIcons();
