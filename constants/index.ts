export const STORE_INFO = {
  name: "Lala Yotteok",
  tagline: "100% Korean Flavors in Jogja 🇰🇷",
  address: "Jl. Seturan Raya, Yogyakarta",
  hours: "Setiap Hari 11.00 – 21.00 WIB",
  phone: "081952355504",
  whatsapp: "6281952355504",
  email: "lalayotteok@gmail.com",
  instagram: "https://www.instagram.com/lalayotteok/",
  tiktok: "https://www.tiktok.com/@lala.yotteok",
  mapUrl: "https://www.google.com/maps/place/Lala+Yotteok/@-7.7683087,110.4074214,17z",
  mapUrl2: "https://www.google.com/maps/place/Yotteok/@-7.7534126,110.3579518,17z",
};

export const DELIVERY_PLATFORMS = [
  {
    id: "gofood",
    name: "GoFood",
    logo: "/images/logo-gofood.png",
    url: "https://gofood.co.id/yogyakarta/restaurant/lala-yotteok-seturan-e4badbac-0f76-42bb-9bd2-c297abb7fc20",
    color: "#E6353C",
    bgColor: "#FFF0F0",
  },
  {
    id: "grabfood",
    name: "GrabFood",
    logo: "/images/logo-grabfood.png",
    url: "https://food.grab.com/id/id/restaurant/online-delivery/6-C7VGKAUZRA63GE",
    color: "#00B14F",
    bgColor: "#F0FFF6",
  },
  {
    id: "shopeefood",
    name: "ShopeeFood",
    logo: "/images/logo-shopeefood.png",
    url: "https://shopee.co.id/now-food/affiliate/landing-page?merchantId=15502491&storeId=22094844",
    color: "#EE4D2D",
    bgColor: "#FFF3F0",
  },
];

export const WA_NUMBER = "6281952355504";

export function buildWAReservationLink(data: {
  name: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
}) {
  const message = encodeURIComponent(
    `Halo Lala Yotteok! Saya ingin reservasi meja 🍜\n\n` +
    `👤 Nama: ${data.name}\n` +
    `📅 Tanggal: ${data.date}\n` +
    `⏰ Jam: ${data.time}\n` +
    `👥 Jumlah tamu: ${data.guests} orang\n` +
    `📝 Catatan: ${data.notes || "-"}\n\n` +
    `Mohon konfirmasinya, terima kasih! 🙏`
  );
  return `https://wa.me/6281952355504?text=${message}`;
}
