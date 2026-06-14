// POS-Bakery — demo catalog (fake data for the UI kit)
window.POS_DATA = {
  seller: { name: 'มะลิ ใจดี', nameEn: 'Mali Jaidee', role: 'พนักงานขาย' },
  categories: [
    { id: 'all',    label: 'ทั้งหมด',    labelEn: 'All' },
    { id: 'cake',   label: 'เค้ก',       labelEn: 'Cakes' },
    { id: 'pastry', label: 'เพสตรี้',     labelEn: 'Pastry' },
    { id: 'cookie', label: 'คุกกี้',      labelEn: 'Cookies' },
    { id: 'bread',  label: 'ขนมปัง',     labelEn: 'Bread' },
    { id: 'drink',  label: 'เครื่องดื่ม',  labelEn: 'Drinks' },
  ],
  products: [
    { id: 'p1',  cat: 'cake',   name: 'เค้กส้มยูซุ',      nameEn: 'Yuzu Cake',         price: 85, badge: 'ขายดี', tint: 0 },
    { id: 'p2',  cat: 'cake',   name: 'ช็อกโกแลตลาวา',    nameEn: 'Chocolate Lava',    price: 95, tint: 1 },
    { id: 'p3',  cat: 'cake',   name: 'ชีสเค้กญี่ปุ่น',     nameEn: 'Japanese Cheesecake', price: 75, tint: 2 },
    { id: 'p4',  cat: 'cake',   name: 'เรดเวลเวท',        nameEn: 'Red Velvet',        price: 90, tint: 0 },
    { id: 'p5',  cat: 'pastry', name: 'ครัวซองต์เนย',     nameEn: 'Butter Croissant',  price: 55, badge: 'ใหม่', tint: 1 },
    { id: 'p6',  cat: 'pastry', name: 'แพนโอโชโกลาต์',   nameEn: 'Pain au Chocolat',  price: 60, tint: 1 },
    { id: 'p7',  cat: 'pastry', name: 'เดนิชบลูเบอร์รี',   nameEn: 'Blueberry Danish',  price: 58, tint: 3 },
    { id: 'p8',  cat: 'pastry', name: 'อบเชยโรล',         nameEn: 'Cinnamon Roll',     price: 52, tint: 1 },
    { id: 'p9',  cat: 'cookie', name: 'คุกกี้ช็อกชิป',     nameEn: 'Choc Chip Cookie',  price: 35, tint: 1 },
    { id: 'p10', cat: 'cookie', name: 'มาการองรวม',       nameEn: 'Macaron (mixed)',   price: 45, badge: 'ขายดี', tint: 0 },
    { id: 'p11', cat: 'cookie', name: 'บราวนี่ฟัดจ์',      nameEn: 'Fudge Brownie',     price: 42, tint: 1, soldOut: true },
    { id: 'p12', cat: 'cookie', name: 'ชอร์ตเบรด',        nameEn: 'Shortbread',        price: 30, tint: 2 },
    { id: 'p13', cat: 'bread',  name: 'ซาวร์โดว์',         nameEn: 'Sourdough Loaf',    price: 70, tint: 1 },
    { id: 'p14', cat: 'bread',  name: 'บริยอช',           nameEn: 'Brioche',           price: 48, tint: 0 },
    { id: 'p15', cat: 'drink',  name: 'อเมริกาโน่เย็น',    nameEn: 'Iced Americano',    price: 50, tint: 2 },
    { id: 'p16', cat: 'drink',  name: 'มัทฉะลาเต้',       nameEn: 'Matcha Latte',      price: 65, badge: 'ขายดี', tint: 2 },
  ],
  // Today's saved orders (history)
  history: [
    { id: 1042, time: '14:31', items: 3, total: 245, method: 'cash' },
    { id: 1041, time: '14:08', items: 1, total: 95,  method: 'transfer' },
    { id: 1040, time: '13:52', items: 5, total: 410, method: 'cash' },
    { id: 1039, time: '13:30', items: 2, total: 120, method: 'transfer' },
    { id: 1038, time: '13:11', items: 4, total: 288, method: 'cash' },
    { id: 1037, time: '12:46', items: 2, total: 150, method: 'cash' },
  ],
};
