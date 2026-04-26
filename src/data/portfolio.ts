export type ProjectCategory = "Grafik" | "Fotoğraf" | "Video" | "Ambalaj";

export interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  gradient: string;
  cover?: string;
  gallery?: string[];
  description?: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Marka Kimlik Projesi",
    category: "Grafik",
    gradient: "from-[#e8a598] to-[#c47a6b]",
  },
  {
    id: 2,
    title: "Organik Ürün Ambalajı",
    category: "Ambalaj",
    gradient: "from-[#f5e6e0] to-[#e8a598]",
  },
  {
    id: 3,
    title: "PUNK Fotoğraf Sergisi",
    category: "Fotoğraf",
    gradient: "from-[#2a1a1a] to-[#4a2a2a]",
    cover: "/images/portfolios/photos/punk-gallery-main.jpg",
    gallery: [
      "/images/portfolios/photos/punk-1.jpg",
      "/images/portfolios/photos/punk-2.jpg",
      "/images/portfolios/photos/punk-3.jpg",
      "/images/portfolios/photos/punk-4.jpg",
      "/images/portfolios/photos/punk-5.jpg",
      "/images/portfolios/photos/punk-6.jpg",
      "/images/portfolios/photos/punk-7.jpg",
      "/images/portfolios/photos/punk-8.jpg",
      "/images/portfolios/photos/punk-9.jpg",
      "/images/portfolios/photos/punk-10.jpg",
      "/images/portfolios/photos/punk-11.jpg",
    ],
    description: [
      "Bu sergi, bir karşı çıkışın yankısıdır. Punk, yalnızca bir müzik türü ya da stil değildir; o, bir haykırış, bir reddediş, bir özgürlük ilanıdır. Sistem dayatırken, punk karşı çıkar. Kalıplar sunulurken, punk parçalar. Bu sergi; punk kültürünün sokaklara yansımasıdır.",
      "Punk, 1970'lerde yalnızca bir müzik türü değil, aynı zamanda bir karşı duruş, bir yaşam biçimi olarak ortaya çıktı. Toplumsal normlara, otoriteye, sisteme ve kalıplara karşı geliştirilen bu kültür; bireyselliği, özgür ifadeyi merkezine alır.",
      "Bu seride yer alan fotoğraflar, punk kimliğini taşıyan veya ondan ilham alan kişilere aittir. Giyimleri, aksesuarları ya da sadece duruşlarıyla bu kültürün ruhunu yansıtırlar. Ayrıca sokaklardan ve nesnelerden oluşan detay fotoğraflar da punk estetiğinin gündelik hayattaki karşılıklarını göstermektedir.",
      "Bu sergi, bir dönemin değil, bir duruşun izini sürüyor…",
    ],
  },
  {
    id: 4,
    title: "Kurumsal Tanıtım Filmi",
    category: "Video",
    gradient: "from-[#1a1a2a] to-[#2a2a4a]",
  },
  {
    id: 5,
    title: "Restoran Menü Tasarımı",
    category: "Grafik",
    gradient: "from-[#e8a598] to-[#f5e6e0]",
  },
  {
    id: 6,
    title: "Silhouette Şarap Serisi",
    category: "Ambalaj",
    gradient: "from-[#1a0a0a] to-[#3a1a2a]",
    cover: "/images/portfolios/wines/wine-main.jpg",
    gallery: [
      "/images/portfolios/wines/wines-front.jpg",
      "/images/portfolios/wines/wines-back.jpg",
      "/images/portfolios/wines/wines-1.jpg",
      "/images/portfolios/wines/wines-2.jpg",
      "/images/portfolios/wines/wines-3.jpg",
      "/images/portfolios/wines/wines-4.jpg",
      "/images/portfolios/wines/wines-5.jpg",
      "/images/portfolios/wines/wines-6.jpg",
      "/images/portfolios/wines/wines-7.jpg",
    ],
    description: [
      "Bu şarap etiketi serisinde, seslerden yola çıkarak anlık desenler oluşturulmuştur. Aralarından seçilenlerle birlikte ambalaj tasarımına uyarlanmıştır.",
    ],
  },
];
