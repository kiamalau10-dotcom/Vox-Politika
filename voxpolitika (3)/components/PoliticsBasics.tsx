import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, History, CheckCircle2, ArrowLeft, ChevronRight, Award } from 'lucide-react';

// --- 1. DATA TOKOH BANGSA (LENGKAP DENGAN KONTRIBUSI DETAIL) ---
const tokohBangsa = [
  {
    id: 'soekarno',
    name: "Ir. Soekarno",
    role: "Presiden ke-1 / Proklamator",
    period: "1945 - 1967",
    image: "https://images.https://blue.kumparan.com/image/upload/fl_progressive,fl_lossy,c_fill,f_auto,q_auto:best,w_640/v1629103956/ruro8lifdnazz6rfnlhn.jpg.com/photo-1589330273594-fade1ee91647?q=80&w=500",
    contribution: "Merumuskan Pancasila sebagai dasar filsafat negara dan memimpin perjuangan kemerdekaan fisik maupun diplomasi di kancah internasional (KAA 1955).",
    bio: "Lahir di Surabaya, beliau adalah penyambung lidah rakyat yang menyatukan ribuan pulau dengan satu ideologi: Pancasila."
  },
  {
    id: 'hatta',
    name: "Mohammad Hatta",
    role: "Wakil Presiden ke-1 / Bapak Koperasi",
    period: "1945 - 1956",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/VP_Hatta.jpg/500px-VP_Hatta.jpg://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=500",
    contribution: "Meletakkan fondasi ekonomi kerakyatan melalui Koperasi dan memimpin diplomasi dalam KMB untuk pengakuan kedaulatan RI oleh Belanda.",
    bio: "Seorang pemikir ekonomi dan organisator ulung yang percaya bahwa kemerdekaan politik harus dibarengi kemandirian ekonomi."
  },
  {
    id: 'habibie',
    name: "B.J. Habibie",
    role: "Presiden ke-3 / Bapak Teknologi",
    period: "1998 - 1999",
    image: "https://https://www.infobiografi.com/wp-content/uploads/2016/12/biografi-bj-habibie.jpg.unsplash.com/photo-1544652478-6653e09f18a2?q=80&w=500",
    contribution: "Berhasil menekan nilai tukar Rupiah dari Rp 15.000 ke Rp 6.000 dalam setahun dan mempelopori kebebasan pers serta otonomi daerah.",
    bio: "Ilmuwan dirgantara kelas dunia yang menjadi presiden di masa transisi tersulit Indonesia menuju era reformasi."
  },
  {
    id: 'gusdur',
    name: "Abdurrahman Wahid",
    role: "Presiden ke-4 / Bapak Pluralisme",
    period: "1999 - 2001",
    image: "https://imaghttps://upload.wikimedia.org/wikipedia/commons/3/35/President_Abdurrahman_Wahid_-_Indonesia.jpges.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=500",
    contribution: "Memulihkan hak-hak sipil warga Tionghoa, mengakui Konghucu sebagai agama resmi, dan mempromosikan dialog antar iman secara global.",
    bio: "Tokoh kemanusiaan yang dikenal dengan pendekatan humor dan santun dalam menyelesaikan konflik-konflik horizontal di Indonesia."
  },
  {
    id: 'megawati',
    name: "Megawati Soekarnoputri",
    role: "Presiden ke-5 / Presiden Wanita Pertama",
    period: "2001 - 2004",
    image: "https://imageshttps://derapjuang.id/wp-content/uploads/2023/12/Megawati-Soekarnoputri-1.jpg?v=1703235442.unsplash.com/photo-1594122230689-45899d9e6f69?q=80&w=500",
    contribution: "Membentuk lembaga KPK (Komisi Pemberantasan Korupsi) dan menyelenggarakan Pemilu langsung pertama di Indonesia pada tahun 2004.",
    bio: "Putri proklamator yang membawa stabilitas politik pasca krisis dan memperkuat institusi demokrasi Indonesia."
  },
  {
    id: 'soeharto',
    name: "Jenderal Besar TNI (Purn.) H.M. Soeharto",
    role: "Presiden RI ke-2",
    period: "1967–1998",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/President_Suharto%2C_1993.jpg/960px-President_Suharto%2C_1993.jpg",
    contribution: "Soeharto memimpin Indonesia dengan menekankan stabilitas politik dan ekonomi, melaksanakan pembangunan infrastruktur secara besar-besaran, serta menjalankan program swasembada pangan untuk meningkatkan ketahanan nasional.",
    bio: "Presiden kedua Indonesia yang memimpin Orde Baru dengan fokus pada stabilitas politik, pembangunan ekonomi, dan pelaksanaan program swasembada pangan nasional."
  }
];

// --- 2. DATA 6 MATERI UTAMA (LENGKAP DENGAN SUB-MATERI & GAMBAR) ---
const modules = [
  {
    id: 'politik',
    title: 'Hakekat Politik',
    desc: 'Pengertian, teori ahli, dan sistem kekuasaan.',
    icon: '🗳️',
    fullContent: {
      pengertian: "Politik adalah seni dan ilmu mengelola kekuasaan untuk mencapai kesejahteraan rakyat.",
      subSections: [
        {
          title: "Teori Klasik & Modern",
          content: "Politik bukan hanya soal perebutan kekuasaan, tapi tentang bagaimana kebijakan dibuat untuk kepentingan umum.",
          image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800",
          details: ["Aristoteles: Politik adalah usaha mencapai kebaikan bersama", "Lasswell: Siapa mendapat apa, kapan, dan bagaimana", "Distribusi sumber daya publik secara adil"]
        }
      ]
    }
  },
  {
    id: 'lembaga-negara',
    title: 'Lembaga Negara',
    desc: 'Struktur Trias Politica Indonesia.',
    icon: '🏛️',
    fullContent: {
      pengertian: "Sistem pemerintahan Indonesia membagi kekuasaan untuk mencegah tirani dan menciptakan kontrol.",
      subSections: [
        {
          title: "Eksekutif, Legislatif, Yudikatif",
          content: "Masing-masing lembaga memiliki peran spesifik dari menjalankan undang-undang hingga mengadili pelanggaran hukum.",
          image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=800",
          details: ["Presiden (Eksekutif) sebagai pelaksana UU", "DPR/DPD (Legislatif) sebagai pembuat UU", "MA/MK (Yudikatif) sebagai penjaga keadilan"]
        }
      ]
    }
  },
  {
    id: 'demokrasi',
    title: 'Sistem Demokrasi',
    desc: 'Kedaulatan rakyat dan Demokrasi Pancasila.',
    icon: '⚖️',
    fullContent: {
      pengertian: "Demokrasi Pancasila menekankan musyawarah mufakat di bawah naungan nilai-nilai ketuhanan dan kemanusiaan.",
      subSections: [
        {
          title: "Kedaulatan di Tangan Rakyat",
          content: "Rakyat memiliki hak suara untuk menentukan pemimpin dan mengawasi jalannya roda pemerintahan.",
          image: "https://images.unsplash.com/photo-1541872703-74c5e443d1fe?q=80&w=800",
          details: ["Musyawarah untuk mufakat", "Keadilan sosial bagi seluruh rakyat", "Penyaluran aspirasi lewat perwakilan"]
        }
      ]
    }
  },
  {
    id: 'pemilu',
    title: 'Mekanisme Pemilu',
    desc: 'Asas LUBER JURDIL dan pesta demokrasi.',
    icon: '📩',
    fullContent: {
      pengertian: "Pemilu adalah instrumen utama dalam sirkulasi kekuasaan secara damai dan konstitusional.",
      subSections: [
        {
          title: "Prinsip Penyelenggaraan",
          content: "Pemilu harus dijalankan tanpa intimidasi dan memberikan akses yang sama bagi seluruh pemilih.",
          image: "https://images.unsplash.com/photo-1540910419316-ce71301e52c8?q=80&w=800",
          details: ["Asas Langsung, Umum, Bebas, Rahasia", "Asas Jujur dan Adil", "Pendidikan politik melalui kampanye sehat"]
        }
      ]
    }
  },
  {
    id: 'penyelenggara',
    title: 'Penyelenggara Pemilu',
    desc: 'Mengenal KPU, Bawaslu, dan DKPP.',
    icon: '🛡️',
    fullContent: {
      pengertian: "Tiga lembaga ini bekerja secara independen untuk menjaga kemurnian suara rakyat.",
      subSections: [
        {
          title: "Sinergi Penegak Demokrasi",
          content: "KPU sebagai pelaksana teknis, Bawaslu sebagai pengawas lapangan, dan DKPP sebagai penjaga etik.",
          image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800",
          details: ["KPU: Pelaksana teknis pemungutan suara", "Bawaslu: Pengawas pelanggaran pemilu", "DKPP: Sidang etik penyelenggara"]
        }
      ]
    }
  },
  {
    id: 'hak-kewajiban',
    title: 'Hak & Kewajiban',
    desc: 'Tanggung jawab warga dalam bernegara.',
    icon: '👤',
    fullContent: {
      pengertian: "Warga negara yang baik adalah mereka yang melek politik dan aktif berkontribusi bagi bangsa.",
      subSections: [
        {
          title: "Kewargaan Aktif",
          content: "Menghormati hak orang lain sambil tetap menggunakan hak politik sendiri untuk kemajuan negara.",
          image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800",
          details: ["Hak untuk dipilih dan memilih", "Wajib menjaga ketertiban umum", "Aktif dalam pengawasan kebijakan publik"]
        }
      ]
    }
  }
];

// --- 3. KOMPONEN: PROFILE ROOM (OWN PLACE UNTUK TOKOH) ---
const ProfileRoom: React.FC<{ tokoh: typeof tokohBangsa[0]; onBack: () => void }> = ({ tokoh, onBack }) => {
  return (
    <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: "spring", damping: 25 }} className="fixed inset-0 z-[300] bg-white dark:bg-zinc-950 overflow-y-auto">
      <nav className="sticky top-0 z-10 bg-white/90 dark:bg-black/90 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b-2 border-black dark:border-white">
        <button onClick={onBack} className="flex items-center gap-2 font-black uppercase text-xs hover:text-red-600 transition-colors"><ArrowLeft /> Back</button>
        <span className="font-black text-red-600 uppercase text-xs tracking-widest">{tokoh.name}</span>
      </nav>
      <div className="max-w-5xl mx-auto py-20 px-6">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="flex-1">
            <div className="sticky top-32">
              <img src={tokoh.image} alt={tokoh.name} className="w-full aspect-[3/4] object-cover rounded-[3rem] border-4 border-black dark:border-white shadow-[15px_15px_0px_0px_rgba(220,38,38,1)] mb-8" />
              <div className="bg-zinc-100 dark:bg-zinc-900 p-6 rounded-2xl">
                <p className="text-xs font-black text-red-600 uppercase mb-2">Masa Aktif</p>
                <p className="text-2xl font-black italic">{tokoh.period}</p>
              </div>
            </div>
          </div>
          <div className="flex-[1.5]">
            <h1 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-none mb-4">{tokoh.name}</h1>
            <p className="text-2xl font-black text-red-600 uppercase mb-12 border-b-4 border-red-600 inline-block">{tokoh.role}</p>
            <div className="space-y-12">
              <section>
                <h3 className="text-xl font-black uppercase flex items-center gap-2 mb-6"><History /> Biografi Singkat</h3>
                <p className="text-2xl opacity-80 leading-relaxed font-medium">{tokoh.bio}</p>
              </section>
              <section className="bg-black text-white dark:bg-white dark:text-black p-10 rounded-[3rem]">
                <h3 className="text-xl font-black uppercase flex items-center gap-2 mb-6 text-red-500"><Award /> Kontribusi Terbesar</h3>
                <p className="text-3xl font-black italic leading-tight">"{tokoh.contribution}"</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- 4. KOMPONEN: STUDY ROOM (OWN PLACE UNTUK MATERI) ---
const StudyRoom: React.FC<{ module: typeof modules[0]; onBack: () => void; onComplete: (id: string) => void }> = ({ module, onBack, onComplete }) => {
  return (
    <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: "spring", damping: 25 }} className="fixed inset-0 z-[200] bg-zinc-50 dark:bg-zinc-950 overflow-y-auto">
      <nav className="sticky top-0 z-10 bg-white/80 dark:bg-black/80 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b-2 border-black">
        <button onClick={onBack} className="flex items-center gap-2 font-black uppercase text-xs hover:text-red-600"><ArrowLeft /> Back</button>
        <span className="font-black text-red-600 uppercase text-xs">Modul: {module.title}</span>
      </nav>
      <div className="max-w-4xl mx-auto py-16 px-6">
        <header className="mb-24">
          <span className="text-8xl mb-6 block">{module.icon}</span>
          <h1 className="text-6xl md:text-7xl font-black uppercase italic mb-8">{module.title}</h1>
          <p className="text-3xl font-bold opacity-60 italic">"{module.fullContent.pengertian}"</p>
        </header>
        <div className="space-y-32">
          {module.fullContent.subSections.map((sub, i) => (
            <div key={i} className="space-y-8">
              <h3 className="text-4xl font-black uppercase text-red-600">{sub.title}</h3>
              <img src={sub.image} className="w-full h-[400px] object-cover rounded-[3rem] border-4 border-black shadow-xl" alt={sub.title} />
              <p className="text-xl font-medium leading-relaxed">{sub.content}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sub.details.map((d, idx) => (
                  <div key={idx} className="flex gap-3 items-center p-4 bg-white border-2 border-black rounded-2xl font-bold uppercase text-xs">
                    <CheckCircle2 className="text-red-600" /> {d}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => { onComplete(module.id); onBack(); }} className="w-full mt-32 py-10 bg-red-600 text-white text-3xl font-black uppercase rounded-[3rem] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:bg-black transition-all">Selesaikan Materi</button>
      </div>
    </motion.div>
  );
};

// --- 5. KOMPONEN UTAMA: POLITICSBASICS ---
const PoliticsBasics: React.FC = () => {
  const [activeModule, setActiveModule] = useState<any>(null);
  const [activeTokoh, setActiveTokoh] = useState<any>(null);

  const handleComplete = () => {
    // Logika simpan progres
  };

  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        <header className="mb-32">
          <h1 className="text-8xl md:text-9xl font-black italic tracking-tighter leading-none mb-4 uppercase text-red-600">DASAR<span className="text-black dark:text-white">POLITIK</span></h1>
          <p className="text-xl font-bold opacity-40 uppercase tracking-widest">Pusat Belajar Tata Negara & Kepemimpinan</p>
        </header>

        {/* SECTION 1: MATERI INTI (6 KARTU) */}
        <section className="mb-40">
          <h2 className="text-4xl font-black uppercase italic mb-12 flex items-center gap-4"><BookOpen className="text-red-600"/> Materi Inti</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((mod) => (
              <motion.div key={mod.id} whileHover={{ y: -10 }} onClick={() => setActiveModule(mod)} className="cursor-pointer p-10 bg-white dark:bg-zinc-900 border-4 border-black dark:border-white rounded-[3rem] shadow-[10px_10px_0px_0px_rgba(220,38,38,1)]">
                <span className="text-6xl mb-6 block">{mod.icon}</span>
                <h4 className="text-2xl font-black uppercase mb-4">{mod.title}</h4>
                <p className="font-bold opacity-50 mb-8">{mod.desc}</p>
                <div className="flex items-center gap-2 font-black text-red-600 uppercase text-xs">Buka Materi <ChevronRight /></div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 2: TOKOH BANGSA (5 KARTU) */}
        <section>
          <h2 className="text-4xl font-black uppercase italic mb-12 flex items-center gap-4"><Award className="text-red-600"/> Tokoh Bangsa</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {tokohBangsa.map((tokoh) => (
              <motion.div key={tokoh.id} whileHover={{ scale: 1.05 }} onClick={() => setActiveTokoh(tokoh)} className="group cursor-pointer relative h-[400px] rounded-[2.5rem] overflow-hidden bg-black">
                <img src={tokoh.image} className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-500" alt={tokoh.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent p-6 flex flex-col justify-end">
                  <h4 className="text-2xl font-black text-white uppercase leading-none mb-1">{tokoh.name}</h4>
                  <p className="text-red-500 font-black text-[10px] uppercase tracking-tighter">{tokoh.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* OVERLAYS */}
        <AnimatePresence>
          {activeModule && <StudyRoom module={activeModule} onBack={() => setActiveModule(null)} onComplete={handleComplete} />}
          {activeTokoh && <ProfileRoom tokoh={activeTokoh} onBack={() => setActiveTokoh(null)} />}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PoliticsBasics;