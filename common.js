/* ============================================================
   재고 대장 — 공통 데이터 레이어 (localStorage 기반 CRUD)
   ============================================================ */

const STORAGE_KEY = "stockLedgerItems";

const CATEGORIES = ["전자제품", "식품", "생활용품", "의류", "사무용품", "기타"];
const STATUSES = ["재고있음", "재고부족", "품절"];

function getSeedData() {
  return [
    { id: 1, code: "P-1001", name: "무선 마우스", category: "전자제품", price: 25000, qty: 120, purchaseDate: "2026-01-15", status: "재고있음", memo: "블루투스 5.0, 사무용 표준 지급 품목" },
    { id: 2, code: "P-1002", name: "A4 복사용지 (2500매)", category: "사무용품", price: 32000, qty: 8, purchaseDate: "2026-02-03", status: "재고부족", memo: "80g, 각 팀당 월 1박스 지급" },
    { id: 3, code: "P-1003", name: "유기농 원두커피 1kg", category: "식품", price: 18500, qty: 45, purchaseDate: "2026-03-11", status: "재고있음", memo: "탕비실 비치용, 콜롬비아산" },
    { id: 4, code: "P-1004", name: "방한 작업 조끼 (L)", category: "의류", price: 42000, qty: 0, purchaseDate: "2025-11-20", status: "품절", memo: "물류창고 동절기 지급품" },
    { id: 5, code: "P-1005", name: "27인치 모니터", category: "전자제품", price: 189000, qty: 15, purchaseDate: "2026-01-28", status: "재고있음", memo: "IPS 패널, FHD" },
    { id: 6, code: "P-1006", name: "종이컵 (100개입)", category: "생활용품", price: 3500, qty: 6, purchaseDate: "2026-04-02", status: "재고부족", memo: "탕비실 비치, 재주문 필요" },
    { id: 7, code: "P-1007", name: "라벨 프린터 테이프", category: "사무용품", price: 12000, qty: 30, purchaseDate: "2026-02-19", status: "재고있음", memo: "12mm, 검정 글씨" },
    { id: 8, code: "P-1008", name: "손 소독제 500ml", category: "생활용품", price: 7000, qty: 0, purchaseDate: "2025-12-05", status: "품절", memo: "각 층 입구 비치용" }
  ];
}

function loadItems() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seed = getSeedData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : getSeedData();
  } catch (e) {
    return getSeedData();
  }
}

function saveItems(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function getItemById(id) {
  return loadItems().find((it) => String(it.id) === String(id));
}

function addItem(item) {
  const items = loadItems();
  const nextId = items.length ? Math.max(...items.map((i) => Number(i.id))) + 1 : 1;
  const record = Object.assign({ id: nextId }, item);
  items.push(record);
  saveItems(items);
  return record;
}

function updateItem(id, changes) {
  const items = loadItems();
  const idx = items.findIndex((it) => String(it.id) === String(id));
  if (idx === -1) return null;
  items[idx] = Object.assign({}, items[idx], changes);
  saveItems(items);
  return items[idx];
}

function deleteItem(id) {
  const items = loadItems().filter((it) => String(it.id) !== String(id));
  saveItems(items);
}

function formatPrice(n) {
  const num = Number(n) || 0;
  return num.toLocaleString("ko-KR") + "원";
}

function formatQty(n) {
  return (Number(n) || 0).toLocaleString("ko-KR") + "개";
}

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function statusBadgeClass(status) {
  if (status === "재고있음") return "badge-instock";
  if (status === "재고부족") return "badge-low";
  return "badge-out";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
