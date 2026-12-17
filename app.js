const app = document.querySelector("#app");

const patients = [
  {
    id: "PS-24018",
    name: "Aditya Pratama",
    gender: "Laki-laki",
    birthDate: "1992-08-14",
    phone: "0812-••••-2841",
    visitDate: "2026-12-17",
    service: "Konsultasi umum",
    complaint: "Pemeriksaan kesehatan rutin.",
    status: "Menunggu",
  },
  {
    id: "PS-24017",
    name: "Siti Rahmawati",
    gender: "Perempuan",
    birthDate: "1986-03-22",
    phone: "0813-••••-6910",
    visitDate: "2026-12-17",
    service: "Kontrol",
    complaint: "Kontrol lanjutan.",
    status: "Dalam pemeriksaan",
  },
  {
    id: "PS-24016",
    name: "Bima Santoso",
    gender: "Laki-laki",
    birthDate: "1979-11-05",
    phone: "0821-••••-1732",
    visitDate: "2026-12-17",
    service: "Konsultasi umum",
    complaint: "Konsultasi kesehatan.",
    status: "Selesai",
  },
  {
    id: "PS-24015",
    name: "Nadia Putri",
    gender: "Perempuan",
    birthDate: "2001-06-30",
    phone: "0857-••••-8246",
    visitDate: "2026-12-16",
    service: "Konsultasi umum",
    complaint: "Pemeriksaan umum.",
    status: "Selesai",
  },
  {
    id: "PS-24014",
    name: "Rizky Maulana",
    gender: "Laki-laki",
    birthDate: "1995-01-19",
    phone: "0819-••••-5031",
    visitDate: "2026-12-16",
    service: "Kontrol",
    complaint: "Kontrol rutin.",
    status: "Selesai",
  },
];

const today = new Date();
const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});
const shortDateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function element(tag, options = {}, children = []) {
  const node = document.createElement(tag);
  if (options.className) node.className = options.className;
  if (options.text !== undefined) node.textContent = options.text;
  if (options.attributes) {
    for (const [name, value] of Object.entries(options.attributes)) {
      if (value !== null) node.setAttribute(name, value);
    }
  }
  for (const child of children) {
    if (child) node.append(child);
  }
  return node;
}

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function formatDate(value, formatter = shortDateFormatter) {
  if (!value) return "—";
  const [year, month, day] = value.split("-").map(Number);
  return formatter.format(new Date(year, month - 1, day));
}

function makeButton(label, className, onClick, symbol) {
  const button = element("button", {
    className,
    attributes: { type: "button" },
  });
  if (symbol) {
    button.append(element("span", { className: "plus", text: symbol }));
  }
  button.append(document.createTextNode(label));
  button.addEventListener("click", onClick);
  return button;
}

function buildShell() {
  const shell = element("div", { className: "app-shell" });
  const sidebar = element("aside", {
    className: "sidebar",
    attributes: { "aria-label": "Navigasi utama" },
  });

  const brand = element("div", { className: "brand" });
  brand.append(
    element("span", { className: "brand-mark", text: "+" }),
    element("span", { text: "RuangSehat" }),
  );
  brand.lastChild.append(element("small", { text: "KLINIK PRATAMA" }));
  sidebar.append(brand, element("p", { className: "nav-label", text: "Menu" }));

  const nav = element("nav");
  const navItems = [
    ["▦", "Dashboard", true],
    ["♙", "Data pasien", false],
    ["▤", "Jadwal kunjungan", false],
    ["◷", "Rekam medis", false],
    ["▧", "Laporan", false],
  ];
  const list = element("ul", { className: "nav-list" });
  for (const [symbol, label, active] of navItems) {
    const link = element("a", {
      className: `nav-link${active ? " active" : ""}`,
      attributes: { href: "#", ...(active ? { "aria-current": "page" } : {}) },
    });
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (!active) showToast(`${label} akan tersedia di pengembangan berikutnya.`);
    });
    link.append(
      element("span", {
        className: "nav-symbol",
        text: symbol,
        attributes: { "aria-hidden": "true" },
      }),
      element("span", { text: label }),
    );
    list.append(element("li", {}, [link]));
  }
  nav.append(list);

  const clinicProfile = element("div", { className: "clinic-card" });
  clinicProfile.append(
    element("div", { className: "avatar", text: "NS" }),
    element("div", {}, [
      element("strong", { text: "dr. Nadia S." }),
      element("span", { text: "Dokter umum" }),
    ]),
  );
  sidebar.append(nav, element("div", { className: "sidebar-spacer" }), clinicProfile);

  const main = element("main", { className: "main" });
  const topbar = element("header", { className: "topbar" });
  const menuButton = element("button", {
    className: "mobile-menu",
    text: "☰",
    attributes: {
      type: "button",
      "aria-label": "Buka navigasi",
      "aria-expanded": "false",
    },
  });
  menuButton.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
  });

  const breadcrumb = element("div", { className: "breadcrumb" });
  breadcrumb.append(
    document.createTextNode("RuangSehat  /  "),
    element("strong", { text: "Dashboard" }),
  );
  const topActions = element("div", { className: "topbar-actions" });
  topActions.append(
    element("span", {
      className: "today",
      text: dateFormatter.format(today),
    }),
    element("div", {
      className: "top-avatar",
      text: "NS",
      attributes: { "aria-label": "Profil dr. Nadia S." },
    }),
  );
  topbar.append(menuButton, breadcrumb, topActions);

  const content = element("div", { className: "content" });
  main.append(topbar, content);
  shell.append(sidebar, main);
  app.replaceChildren(shell);
  renderDashboard(content);
}

function makeStatCard(label, value, note, icon) {
  const card = element("article", { className: "stat-card" });
  const text = element("div");
  text.append(
    element("span", { className: "stat-label", text: label }),
    element("div", { className: "stat-value", text: String(value) }),
    element("div", { className: "stat-note", text: note }),
  );
  card.append(text, element("div", { className: "stat-icon", text: icon }));
  return card;
}

function statusClass(status) {
  if (status === "Menunggu") return "waiting";
  if (status === "Selesai") return "completed";
  return "";
}

function renderPatientRow(patient) {
  const row = element("tr");
  const nameCell = element("td");
  const patientInfo = element("div", { className: "patient-cell" });
  patientInfo.append(
    element("span", { className: "patient-initials", text: initials(patient.name) }),
    element("span", {}, [
      element("strong", { text: patient.name }),
      element("small", { text: patient.id }),
    ]),
  );
  nameCell.append(patientInfo);

  const cells = [
    nameCell,
    element("td", { text: patient.service }),
    element("td", { text: formatDate(patient.visitDate) }),
    element("td", {}, [
      element("span", {
        className: `status ${statusClass(patient.status)}`.trim(),
        text: patient.status,
      }),
    ]),
  ];
  const actionCell = element("td");
  actionCell.append(
    makeButton("Detail", "row-action", () => showPatientDetails(patient)),
  );
  cells.push(actionCell);
  row.append(...cells);
  return row;
}

function renderDashboard(content) {
  const welcome = element("section", { className: "welcome-row" });
  const heading = element("div");
  heading.append(
    element("p", { className: "eyebrow", text: "Kamis, " + dateFormatter.format(today) }),
    element("h1", { text: "Selamat pagi, dr. Nadia" }),
    element("p", {
      className: "subtitle",
      text: "Berikut ringkasan aktivitas klinik hari ini.",
    }),
  );
  welcome.append(
    heading,
    makeButton("Tambah pasien", "primary-button", openPatientForm, "+"),
  );

  const todayVisits = patients.filter((patient) => patient.visitDate === isoDate(today));
  const stats = element("section", {
    className: "stats-grid",
    attributes: { "aria-label": "Ringkasan kunjungan pasien" },
  });
  stats.append(
    makeStatCard("Pasien hari ini", todayVisits.length, "Total kunjungan terjadwal", "♙"),
    makeStatCard(
      "Menunggu",
      todayVisits.filter((patient) => patient.status === "Menunggu").length,
      "Perlu ditangani",
      "◷",
    ),
    makeStatCard(
      "Selesai ditangani",
      todayVisits.filter((patient) => patient.status === "Selesai").length,
      "Kunjungan hari ini",
      "✓",
    ),
  );

  const panel = element("section", {
    className: "panel",
    attributes: { "aria-labelledby": "patients-heading" },
  });
  const panelHeader = element("div", { className: "panel-header" });
  const titleBlock = element("div");
  titleBlock.append(
    element("h2", {
      className: "panel-title",
      text: "Kunjungan pasien",
      attributes: { id: "patients-heading" },
    }),
    element("p", {
      className: "panel-caption",
      text: "Daftar pasien dan status kunjungan terbaru",
    }),
  );

  const tools = element("div", { className: "table-tools" });
  const searchLabel = element("label", { className: "search-wrap" });
  searchLabel.append(
    element("span", { className: "sr-only", text: "Cari nama atau nomor pasien" }),
    element("span", {
      className: "search-mark",
      text: "⌕",
      attributes: { "aria-hidden": "true" },
    }),
  );
  const search = element("input", {
    className: "search-input",
    attributes: {
      type: "search",
      placeholder: "Cari pasien...",
      autocomplete: "off",
    },
  });
  search.addEventListener("input", () => updatePatientTable(tableBody, search.value, filter.value));
  searchLabel.append(search);

  const filter = element("select", {
    className: "filter-select",
    attributes: { "aria-label": "Filter status kunjungan" },
  });
  for (const [value, label] of [
    ["all", "Semua status"],
    ["Menunggu", "Menunggu"],
    ["Dalam pemeriksaan", "Dalam pemeriksaan"],
    ["Selesai", "Selesai"],
  ]) {
    filter.append(element("option", { text: label, attributes: { value } }));
  }
  filter.addEventListener("change", () => updatePatientTable(tableBody, search.value, filter.value));
  tools.append(searchLabel, filter);
  panelHeader.append(titleBlock, tools);

  const table = element("table", { className: "patient-table" });
  const head = element("thead");
  const headingRow = element("tr");
  for (const headingText of ["Nama pasien", "Layanan", "Tanggal", "Status", ""]) {
    headingRow.append(element("th", { text: headingText, attributes: { scope: "col" } }));
  }
  head.append(headingRow);
  const tableBody = element("tbody");
  updatePatientTable(tableBody, "", "all");
  table.append(head, tableBody);

  const scrollContainer = element("div", { className: "table-scroll" }, [table]);
  const panelFooter = element("div", {
    className: "panel-footer",
    text: `${patients.length} pasien ditampilkan · Data contoh untuk demonstrasi`,
  });
  panel.append(panelHeader, scrollContainer, panelFooter);

  const note = element("p", { className: "demo-note" });
  note.append(
    element("span", { text: "ⓘ", attributes: { "aria-hidden": "true" } }),
    document.createTextNode(
      "Data di halaman ini hanya contoh dan tersimpan sementara di browser. Jangan masukkan informasi pasien nyata.",
    ),
  );
  content.replaceChildren(welcome, stats, panel, note);
}

function updatePatientTable(tableBody, query, selectedStatus) {
  const normalizedQuery = query.trim().toLocaleLowerCase("id-ID");
  const matchingPatients = patients.filter((patient) => {
    const matchesText =
      patient.name.toLocaleLowerCase("id-ID").includes(normalizedQuery) ||
      patient.id.toLocaleLowerCase("id-ID").includes(normalizedQuery);
    const matchesStatus = selectedStatus === "all" || patient.status === selectedStatus;
    return matchesText && matchesStatus;
  });

  if (matchingPatients.length === 0) {
    const row = element("tr");
    row.append(
      element("td", {
        className: "empty-state",
        text: "Tidak ada pasien yang cocok dengan pencarian.",
        attributes: { colspan: "5" },
      }),
    );
    tableBody.replaceChildren(row);
    return;
  }
  tableBody.replaceChildren(...matchingPatients.map(renderPatientRow));
}

function isoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function makeField(labelText, name, type, options = {}) {
  const wrapper = element("div", {
    className: `field${options.full ? " full" : ""}`,
  });
  const id = `patient-${name}`;
  const label = element("label", { text: labelText, attributes: { for: id } });
  let control;

  if (type === "select") {
    control = element("select", {
      attributes: { id, name, required: "", ...(options.attributes || {}) },
    });
    control.append(element("option", {
      text: "Pilih...",
      attributes: { value: "", disabled: "", selected: "" },
    }));
    for (const option of options.options) {
      control.append(element("option", {
        text: option,
        attributes: { value: option },
      }));
    }
  } else {
    control = element(type === "textarea" ? "textarea" : "input", {
      attributes: {
        id,
        name,
        ...(type === "textarea" ? {} : { type }),
        required: options.required === false ? null : "",
        ...(options.attributes || {}),
      },
    });
    if (options.placeholder) control.setAttribute("placeholder", options.placeholder);
  }
  wrapper.append(label, control);
  return wrapper;
}

function openPatientForm() {
  const backdrop = element("div", {
    className: "modal-backdrop",
    attributes: { role: "presentation" },
  });
  const modal = element("section", {
    className: "modal",
    attributes: {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "form-title",
      "aria-describedby": "form-description",
    },
  });

  const header = element("div", { className: "modal-header" });
  const title = element("div");
  title.append(
    element("h2", { text: "Tambah data pasien", attributes: { id: "form-title" } }),
    element("p", {
      text: "Lengkapi informasi kunjungan pasien baru.",
      attributes: { id: "form-description" },
    }),
  );
  const close = element("button", {
    className: "close-button",
    text: "×",
    attributes: { type: "button", "aria-label": "Tutup formulir" },
  });
  header.append(title, close);

  const form = element("form", { className: "patient-form" });
  const fields = element("div", { className: "form-grid" });
  fields.append(
    makeField("Nama lengkap", "name", "text", {
      full: true,
      placeholder: "Nama sesuai identitas",
      attributes: { maxlength: "80", autocomplete: "name" },
    }),
    makeField("Tanggal lahir", "birthDate", "date", {
      attributes: { max: isoDate(today) },
    }),
    makeField("Jenis kelamin", "gender", "select", {
      options: ["Laki-laki", "Perempuan"],
    }),
    makeField("Nomor telepon", "phone", "tel", {
      placeholder: "08xxxxxxxxxx",
      attributes: { autocomplete: "tel", inputmode: "tel", maxlength: "20" },
    }),
    makeField("Tanggal kunjungan", "visitDate", "date", {
      attributes: { min: isoDate(today) },
    }),
    makeField("Layanan", "service", "select", {
      options: ["Konsultasi umum", "Kontrol", "Pemeriksaan kesehatan"],
    }),
    makeField("Keluhan / catatan awal", "complaint", "textarea", {
      full: true,
      required: false,
      placeholder: "Tuliskan ringkasan yang relevan (opsional)",
      attributes: { maxlength: "300" },
    }),
  );

  const actions = element("div", { className: "form-actions" });
  const cancel = makeButton("Batal", "secondary-button", closeModal);
  cancel.classList.add("cancel-button");
  const submit = element("button", {
    className: "primary-button",
    text: "Simpan pasien",
    attributes: { type: "submit" },
  });
  actions.append(cancel, submit);
  form.append(fields, actions);
  modal.append(header, form);
  backdrop.append(modal);
  document.body.append(backdrop);

  function closeModal() {
    backdrop.remove();
    document.removeEventListener("keydown", handleEscape);
  }

  function handleEscape(event) {
    if (event.key === "Escape") closeModal();
  }

  close.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", handleEscape);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const name = String(values.get("name")).trim();
    const phone = String(values.get("phone")).trim();
    const birthDate = String(values.get("birthDate"));
    const visitDate = String(values.get("visitDate"));

    if (!name || !birthDate || !visitDate || !phone) {
      form.reportValidity();
      return;
    }
    if (!/^[+()\d\s.-]{8,20}$/.test(phone)) {
      form.elements.phone.setCustomValidity("Masukkan nomor telepon yang valid.");
      form.elements.phone.reportValidity();
      form.elements.phone.setCustomValidity("");
      return;
    }

    const newPatient = {
      id: createPatientId(),
      name,
      gender: String(values.get("gender")),
      birthDate,
      phone,
      visitDate,
      service: String(values.get("service")),
      complaint: String(values.get("complaint") || "").trim() || "—",
      status: "Menunggu",
    };
    patients.unshift(newPatient);
    closeModal();
    buildShell();
    showToast("Data pasien ditambahkan untuk sesi ini.");
  });
  form.elements.name.focus();
}

function createPatientId() {
  const highestId = patients.reduce((highest, patient) => {
    const number = Number(patient.id.replace("PS-", ""));
    return Number.isFinite(number) ? Math.max(highest, number) : highest;
  }, 24000);
  return `PS-${highestId + 1}`;
}

function showPatientDetails(patient) {
  const backdrop = element("div", {
    className: "modal-backdrop",
    attributes: { role: "presentation" },
  });
  const modal = element("section", {
    className: "modal",
    attributes: {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "detail-title",
    },
  });
  const header = element("div", { className: "modal-header" });
  const title = element("div");
  title.append(
    element("h2", { text: "Detail pasien", attributes: { id: "detail-title" } }),
    element("p", { text: patient.id }),
  );
  const close = element("button", {
    className: "close-button",
    text: "×",
    attributes: { type: "button", "aria-label": "Tutup detail pasien" },
  });
  header.append(title, close);

  const details = element("div", { className: "detail-grid" });
  const items = [
    ["Nama lengkap", patient.name],
    ["Jenis kelamin", patient.gender],
    ["Tanggal lahir", formatDate(patient.birthDate, dateFormatter)],
    ["Nomor telepon", patient.phone],
    ["Tanggal kunjungan", formatDate(patient.visitDate, dateFormatter)],
    ["Layanan", patient.service],
    ["Status", patient.status],
    ["Keluhan / catatan", patient.complaint],
  ];
  for (const [label, value] of items) {
    details.append(
      element("div", { className: "detail-item" }, [
        element("span", { text: label }),
        element("strong", { text: value || "—" }),
      ]),
    );
  }
  modal.append(header, details);
  backdrop.append(modal);
  document.body.append(backdrop);

  function closeModal() {
    backdrop.remove();
    document.removeEventListener("keydown", handleEscape);
  }
  function handleEscape(event) {
    if (event.key === "Escape") closeModal();
  }
  close.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", handleEscape);
  close.focus();
}

let toastTimeout;

function showToast(message) {
  document.querySelector(".toast")?.remove();
  window.clearTimeout(toastTimeout);
  const toast = element("div", {
    className: "toast",
    text: message,
    attributes: { role: "status", "aria-live": "polite" },
  });
  document.body.append(toast);
  toastTimeout = window.setTimeout(() => toast.remove(), 3200);
}

buildShell();
