import axios from 'axios';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'https://jsonplaceholder.typicode.com';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const f1Posts = [
  { id: 1, title: "Perubahan Regulasi Teknis F1 Pertengahan Musim 2026 Disetujui", body: "FIA, prinsipal tim, dan FOM sepakat untuk melakukan penyesuaian regulasi pada pertengahan musim. Perubahan ini mencakup pengurangan batas recharge kualifikasi menjadi 7MJ dan peningkatan tenaga superclip hingga 350 kW untuk mengurangi keharusan pembalap mengelola energi (lift-and-coast) secara berlebihan.", userId: 1 },
  { id: 2, title: "Andrea Kimi Antonelli Raih Kemenangan di Grand Prix Jepang 2026", body: "Pembalap muda Mercedes, Andrea Kimi Antonelli, sukses mencetak kemenangan dominan di Sirkuit Suzuka. Ia berhasil mengungguli Oscar Piastri dari McLaren di posisi kedua dan Charles Leclerc dari Ferrari yang melengkapi podium ketiga.", userId: 2 },
  { id: 3, title: "Cadillac Resmi Bergabung Sebagai Tim ke-11 di Grid Formula 1", body: "Musim 2026 menandai era baru dengan masuknya Cadillac sebagai tim kesebelas. Tim asal Amerika Serikat ini sementara akan menggunakan power unit dari Ferrari sebelum beralih ke mesin produksi mandiri General Motors pada musim 2029.", userId: 3 },
  { id: 4, title: "Pembaruan Sistem Peringatan Visual Otomatis untuk Mengurangi Kecelakaan", body: "Menjelang Grand Prix Miami, FIA memperkenalkan sistem peringatan visual baru yang secara otomatis mengaktifkan lampu berkedip di bagian belakang dan lateral mobil. Sistem ini dirancang untuk memberi peringatan instan kepada pembalap di belakangnya apabila ada penurunan tenaga (derating) mendadak.", userId: 4 },
  { id: 5, title: "Kalender Balap Mengalami Penyesuaian, GP Bahrain dan Arab Saudi Dibatalkan", body: "Kalender Formula 1 musim 2026 yang awalnya direncanakan menggelar 24 balapan resmi berkurang menjadi 22 seri balapan setelah konfirmasi pembatalan Grand Prix Bahrain dan Arab Saudi di awal musim.", userId: 5 },
  { id: 6, title: "Penyesuaian Suhu Tyre Blanket untuk Balapan Kondisi Basah", body: "Menanggapi masukan dari para pembalap mengenai kurangnya traksi, FIA memutuskan untuk menaikkan batas maksimum suhu tyre blanket untuk ban tipe intermediate. Keputusan ini bertujuan untuk meningkatkan cengkeraman mekanis sejak lap pertama saat balapan diguyur hujan.", userId: 1 },
  { id: 7, title: "Enam Sirkuit Ditetapkan Menjadi Tuan Rumah Sprint Race Musim 2026", body: "Formula 1 mengonfirmasi bahwa format Sprint Race akan dipertahankan pada enam Grand Prix musim ini. Sirkuit yang terpilih untuk menggelar balapan jarak pendek tersebut meliputi China, Miami, Kanada, Inggris, Belanda, dan Singapura.", userId: 2 },
  { id: 8, title: "Pembatasan Tenaga Boost dan MGU-K Saat Kondisi Balapan Berlangsung", body: "Tenaga maksimum yang tersedia melalui Boost pada kondisi balapan kini dibatasi menjadi +150 kW. Selain itu, pengerahan MGU-K dipertahankan di angka 350 kW pada zona akselerasi utama, namun akan dibatasi menjadi 250 kW di area lain untuk menyeimbangkan performa lintasan lurus.", userId: 3 },
  { id: 9, title: "George Russell Bersinar dengan Kemenangan 1-2 Mercedes di Grand Prix Australia", body: "Mengawali rentetan balapan di seri Oseania, George Russell berhasil membawa Mercedes memenangkan Grand Prix Australia di sirkuit Albert Park. Hasil ini disempurnakan oleh rekan setimnya yang mengunci posisi kedua untuk tim Silver Arrows.", userId: 4 },
  { id: 10, title: "Audi Pertimbangkan Revisi Desain Aerodinamika Aktif Menjelang GP Eropa", body: "Tim pabrikan Audi dikabarkan tengah menyiapkan paket peningkatan besar untuk mobil 2026 mereka. Fokus utama pembaruan ini terletak pada optimalisasi aerodinamika aktif yang terintegrasi di sayap depan dan belakang untuk memaksimalkan efisiensi drag di sirkuit berkecepatan tinggi.", userId: 5 }
];

const f1Users: { [key: number]: any } = {
  1: { name: "Stefano Domenicali", email: "stefano@f1.com" },
  2: { name: "Toto Wolff", email: "toto@mercedesamgf1.com" },
  3: { name: "Fred Vasseur", email: "fred@ferrari.it" },
  4: { name: "Christian Horner", email: "christian@redbullracing.com" },
  5: { name: "Zak Brown", email: "zak@mclaren.com" },
};

let localNewPosts: any[] = [...f1Posts];

let localComments: { [postId: number]: any[] } = {
  1: [{ id: 101, postId: 1, name: "Max fan", email: "max@rbr.com", body: "Wah ini bakal bikin balapan makin gila dan minim lift and coast dong!" }],
  2: [{ id: 102, postId: 2, name: "Tifosi 16", email: "charles@ferrari.it", body: "Sayang banget Leclerc cuma bisa amankan P3 di Suzuka hari ini..." }],
  3: [{ id: 103, postId: 3, name: "US Racing", email: "eagle@usa.com", body: "Welcome Cadillac! Era baru beneran dimulai, semoga ga cuma jadi backmarker." }],
  9: [{ id: 104, postId: 9, name: "Merc Defender", email: "silver@mercedes.com", body: "YES DAWG! Russell dan Kimi mendominasi! 1-2 finish!" }]
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  getPosts: async () => {
    await delay(300);
    return { data: localNewPosts };
  },
  getPostDetail: async (id: number) => {
    await delay(200);
    const post = localNewPosts.find(p => p.id === id);
    return { data: post || { title: "Not Found", body: "Post not found" } };
  },
  getUserDetail: async (id: number) => {
    await delay(200);
    const user = f1Users[id] || { name: "F1 Enthusiast", email: "fan@f1.com" };
    return { data: user };
  },
  postData: async (data: { title: string; body: string; userId: number }) => {
    await delay(400);
    const newPost = { ...data, id: Date.now() };
    localNewPosts.unshift(newPost);
    return { status: 201, data: newPost };
  },
  getPostComments: async (postId: number) => {
    await delay(200);
    return { data: localComments[postId] || [] };
  },
  postComment: async (postId: number, data: { name: string; email: string; body: string }) => {
    await delay(300);
    const newComment = { id: Date.now(), ...data, postId };
    if (!localComments[postId]) {
      localComments[postId] = [];
    }
    localComments[postId].unshift(newComment);
    return { status: 201, data: newComment };
  },
};
