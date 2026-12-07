/**
 * BANK SOAL FULL SKD CPNS 2026 - 110 SOAL (HOTS + kunci diacak)
 * Referensi resmi:
 * - Peraturan Menteri PANRB Nomor 18 Tahun 2026 tentang Pengadaan Pegawai ASN
 * - Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Mekanisme Seleksi
 *   Pengadaan PNS dan Nilai Ambang Batas SKD Tahun Anggaran 2026
 *
 * TWK 30 | TIU 35 | TKP 45 | Max 550 | 100 menit
 * Passing Umum: TWK 65 | TIU 80 | TKP 166
 * Soal disusun level HOTS (analisis, evaluasi, penerapan) sesuai kisi-kisi resmi.
 */
const QUESTIONS = {
  twk: [
    {
      category: "twk",
      aspek: "Nasionalisme",
      text: "Seorang ASN dilibatkan dalam proyek kerja sama internasional. Rekan asing sering memuji sistem di negaranya dan membandingkan dengan Indonesia secara negatif. Sikap yang paling mencerminkan nasionalisme sekaligus profesional adalah...",
      options: {
        A: "Mendengarkan, memilah kritik yang konstruktif, lalu menjelaskan keunggulan dan upaya perbaikan Indonesia secara data-driven",
        B: "Membela Indonesia secara emosional dan menolak segala kritik",
        C: "Mengiyakan saja agar hubungan tetap baik",
        D: "Menghindari topik tersebut sepenuhnya",
        E: "Menyalahkan pemerintah di depan mitra asing",
      },
      answer: "A",
      explanation: "HOTS nasionalisme: menjaga identitas & komitmen bangsa sambil tetap terbuka dan profesional (analisis + penerapan)."
    },
    {
      category: "twk",
      aspek: "Nasionalisme",
      text: "Wujud nyata mempertahankan identitas nasional di tengah globalisasi adalah...",
      options: {
        A: "Menolak semua produk dan budaya luar",
        B: "Mengabaikan sejarah bangsa",
        C: "Menggunakan bahasa Indonesia dengan baik, menghargai budaya lokal, dan tetap terbuka terhadap kemajuan",
        D: "Hanya menggunakan bahasa daerah di semua ruang publik",
        E: "Meniru sepenuhnya gaya hidup negara lain",
      },
      answer: "C",
      explanation: "Identitas nasional dijaga dengan bahasa, budaya, dan kesadaran sejarah, bukan isolasi."
    },
    {
      category: "twk",
      aspek: "Nasionalisme",
      text: "Sikap yang mencerminkan cinta tanah air dalam kehidupan sehari-hari adalah...",
      options: {
        A: "Hanya berwisata di luar negeri",
        B: "Menghafal lagu kebangsaan tanpa memahami maknanya",
        C: "Mendukung produk dalam negeri secara bijak dan menjaga lingkungan",
        D: "Mengutamakan kelompok sendiri di atas bangsa",
        E: "Menolak semua investasi asing",
      },
      answer: "C",
      explanation: "Cinta tanah air diwujudkan melalui dukungan nyata terhadap bangsa dan lingkungan."
    },
    {
      category: "twk",
      aspek: "Nasionalisme",
      text: "Nasionalisme yang berlebihan hingga merendahkan bangsa lain disebut...",
      options: {
        A: "Patriotisme",
        B: "Chauvinisme",
        C: "Internasionalisme",
        D: "Kosopolitanisme",
        E: "Pluralisme",
      },
      answer: "B",
      explanation: "Chauvinisme adalah nasionalisme ekstrem yang merendahkan bangsa lain."
    },
    {
      category: "twk",
      aspek: "Nasionalisme",
      text: "Dalam menjaga persatuan bangsa, sikap yang paling tepat adalah...",
      options: {
        A: "Hanya bergaul dengan sesama suku",
        B: "Mempromosikan semangat kedaerahan secara berlebihan",
        C: "Menolak kebijakan afirmatif untuk daerah tertinggal",
        D: "Mengabaikan upacara bendera",
        E: "Menghargai perbedaan dan menempatkan kepentingan nasional di atas kepentingan kelompok",
      },
      answer: "E",
      explanation: "Persatuan menuntut penghormatan terhadap perbedaan dalam kerangka nasional."
    },
    {
      category: "twk",
      aspek: "Nasionalisme",
      text: "Contoh perilaku yang bertentangan dengan semangat nasionalisme adalah...",
      options: {
        A: "Belajar sejarah bangsa",
        B: "Mengikuti upacara bendera dengan khidmat",
        C: "Menghormati simbol-simbol negara",
        D: "Menyebarkan isu SARA untuk kepentingan politik praktis",
        E: "Membeli produk lokal",
      },
      answer: "D",
      explanation: "Isu SARA yang memecah belah bertentangan dengan semangat persatuan nasional."
    },
    {
      category: "twk",
      aspek: "Integritas",
      text: "Anda menemukan bahwa laporan kinerja unit memuat data yang dipoles agar terlihat mencapai target, padahal realisasinya di bawah. Atasan meminta Anda menandatangani sebagai verifikator. Analisis tindakan paling tepat:",
      options: {
        A: "Menolak menandatangani, menyampaikan temuan secara tertulis, dan mengusulkan koreksi data sesuai fakta",
        B: "Menandatangani demi menjaga hubungan kerja",
        C: "Menandatangani lalu menyimpan salinan untuk ancaman di kemudian hari",
        D: "Mengundurkan diri tanpa penjelasan",
        E: "Menandatangani dan melaporkan secara anonim ke media",
      },
      answer: "A",
      explanation: "HOTS integritas: keselarasan pikiran-tindakan + tanggung jawab terhadap kepentingan publik."
    },
    {
      category: "twk",
      aspek: "Integritas",
      text: "Seorang ASN menemukan data laporan kinerja dimanipulasi. Tindakan yang paling sesuai nilai integritas adalah...",
      options: {
        A: "Mengundurkan diri tanpa menjelaskan",
        B: "Membicarakan di belakang dengan rekan",
        C: "Meminta bagian dari keuntungan manipulasi",
        D: "Tetap diam agar tidak bermasalah",
        E: "Melaporkan melalui mekanisme resmi atau atasan yang lebih tinggi",
      },
      answer: "E",
      explanation: "Integritas menuntut keberanian melaporkan penyimpangan melalui saluran resmi."
    },
    {
      category: "twk",
      aspek: "Integritas",
      text: "Contoh pelanggaran integritas yang sering terjadi di birokrasi adalah...",
      options: {
        A: "Melaporkan temuan audit",
        B: "Menyelesaikan pekerjaan sesuai SOP",
        C: "Mengikuti diklat",
        D: "Datang tepat waktu",
        E: "Menerima gratifikasi terkait jabatan",
      },
      answer: "E",
      explanation: "Gratifikasi terkait jabatan melanggar kejujuran dan komitmen kepentingan bangsa."
    },
    {
      category: "twk",
      aspek: "Integritas",
      text: "Ketika diminta atasan memalsukan data, respons berintegritas adalah...",
      options: {
        A: "Melaksanakan lalu menyimpan bukti untuk ancaman",
        B: "Melaksanakan demi menjaga hubungan",
        C: "Menolak dengan sopan, menjelaskan risiko, dan menawarkan cara yang sah",
        D: "Melaporkan tanpa konfirmasi",
        E: "Meminta kompensasi tambahan",
      },
      answer: "C",
      explanation: "Konsistensi moral: menolak pelanggaran sambil tetap profesional."
    },
    {
      category: "twk",
      aspek: "Integritas",
      text: "Benturan kepentingan (conflict of interest) sebaiknya ditangani dengan...",
      options: {
        A: "Tetap memutuskan sendiri",
        B: "Menyembunyikan dari atasan",
        C: "Mengungkapkan dan mengundurkan diri dari pengambilan keputusan terkait",
        D: "Mengabaikan saja",
        E: "Meminta keluarga yang mengurus",
      },
      answer: "C",
      explanation: "Transparansi dan menghindari benturan kepentingan adalah bagian integritas."
    },
    {
      category: "twk",
      aspek: "Integritas",
      text: "Integritas dalam pelayanan publik ditunjukkan dengan...",
      options: {
        A: "Mengutamakan yang memberi tip",
        B: "Meminta imbalan untuk mempercepat proses",
        C: "Memberikan pelayanan lebih cepat kepada kerabat",
        D: "Menunda pelayanan bagi yang tidak dikenal",
        E: "Memberikan pelayanan yang sama kepada semua warga sesuai prosedur",
      },
      answer: "E",
      explanation: "Integritas menuntut keadilan dan ketidakberpihakan."
    },
    {
      category: "twk",
      aspek: "Bela Negara",
      text: "Di media sosial beredar narasi yang memutarbalikkan sejarah perjuangan kemerdekaan dan mendorong perpecahan wilayah. Sebagai warga negara yang memahami bela negara, respons paling tepat adalah...",
      options: {
        A: "Membalas dengan ujaran kebencian",
        B: "Memverifikasi, menolak menyebarkan, dan mengoreksi dengan sumber resmi/sejarah yang sahih",
        C: "Hanya mengeluh di lingkaran pribadi",
        D: "Ikut menyebarkan agar orang lain waspada",
        E: "Membiarkan karena kebebasan berpendapat",
      },
      answer: "B",
      explanation: "HOTS bela negara: kemampuan awal bela negara di ruang digital (analisis ancaman non-militer + tindakan)."
    },
    {
      category: "twk",
      aspek: "Bela Negara",
      text: "Contoh bela negara non-militer yang relevan bagi generasi muda adalah...",
      options: {
        A: "Menjaga ruang digital dari konten yang memecah belah bangsa",
        B: "Menolak membayar pajak",
        C: "Hanya beraktivitas di lingkungan suku sendiri",
        D: "Mengabaikan pemilihan umum",
        E: "Menyebarkan hoaks untuk menyerang pihak berbeda",
      },
      answer: "A",
      explanation: "Melawan disinformasi adalah bentuk bela negara untuk menjaga kedaulatan dan keselamatan bangsa."
    },
    {
      category: "twk",
      aspek: "Bela Negara",
      text: "Ketahanan nasional bersifat multidimensional, mencakup...",
      options: {
        A: "Hanya ideologi dan politik",
        B: "Ideologi, politik, ekonomi, sosial budaya, dan pertahanan keamanan",
        C: "Hanya pertahanan militer",
        D: "Keamanan dalam negeri semata",
        E: "Ekonomi dan militer saja",
      },
      answer: "B",
      explanation: "Ketahanan nasional = ipoleksosbudhankam."
    },
    {
      category: "twk",
      aspek: "Bela Negara",
      text: "Salah satu ancaman non-militer terhadap ketahanan nasional saat ini adalah...",
      options: {
        A: "Olimpiade internasional",
        B: "Latihan militer negara tetangga",
        C: "Disinformasi dan polarisasi di media sosial",
        D: "Kerja sama ekonomi ASEAN",
        E: "Pertukaran pelajar internasional",
      },
      answer: "C",
      explanation: "Disinformasi dapat melemahkan persatuan dan ketahanan ideologi."
    },
    {
      category: "twk",
      aspek: "Bela Negara",
      text: "Peran pemuda dalam bela negara dapat diwujudkan dengan...",
      options: {
        A: "Hanya fokus pada karier pribadi",
        B: "Menghindari diskusi kebangsaan",
        C: "Aktif menjaga persatuan dan berpartisipasi dalam pembangunan",
        D: "Menolak segala kebijakan pemerintah",
        E: "Menyebarkan konten negatif tentang lembaga negara",
      },
      answer: "C",
      explanation: "Partisipasi aktif menjaga persatuan adalah bela negara."
    },
    {
      category: "twk",
      aspek: "Bela Negara",
      text: "Sikap waspada terhadap paham radikal berarti...",
      options: {
        A: "Menolak semua perbedaan pendapat",
        B: "Mampu mengenali dan menolak ideologi yang bertentangan dengan Pancasila",
        C: "Menuduh semua yang berbeda sebagai radikal",
        D: "Mengabaikan isu ideologi",
        E: "Mengisolasi diri dari masyarakat",
      },
      answer: "B",
      explanation: "Kesetiaan kepada Pancasila menuntut kewaspadaan terhadap paham yang bertentangan."
    },
    {
      category: "twk",
      aspek: "Empat Konsensus Kebangsaan",
      text: "Dalam forum publik, ada usulan mengubah bentuk negara menjadi federal dengan alasan efisiensi daerah. Berdasarkan empat konsensus kebangsaan, analisis yang paling tepat adalah...",
      options: {
        A: "Usulan sah karena otonomi daerah sudah berlaku",
        B: "Bisa diterima jika disetujui mayoritas melalui referendum",
        C: "Boleh selama Pancasila tetap dipertahankan",
        D: "Hanya masalah administratif, bukan ideologis",
        E: "Bertentangan dengan konsensus NKRI sebagai bentuk negara kesatuan yang tidak dapat diubah",
      },
      answer: "E",
      explanation: "HOTS empat konsensus: NKRI adalah bentuk negara yang menjadi konsensus fundamental."
    },
    {
      category: "twk",
      aspek: "Empat Konsensus Kebangsaan",
      text: "Makna Bhinneka Tunggal Ika sebagai semboyan negara adalah...",
      options: {
        A: "Keberagaman adalah ancaman yang harus dikontrol ketat",
        B: "Persatuan hanya tercapai jika semua menganut agama yang sama",
        C: "Hanya kelompok mayoritas yang berhak menentukan arah bangsa",
        D: "Semua perbedaan harus dihilangkan demi keseragaman",
        E: "Persatuan dalam keberagaman (berbeda-beda tetapi tetap satu)",
      },
      answer: "E",
      explanation: "Bhinneka Tunggal Ika menegaskan persatuan dalam keberagaman."
    },
    {
      category: "twk",
      aspek: "Empat Konsensus Kebangsaan",
      text: "Menurut UUD NRI 1945, kedaulatan berada di tangan...",
      options: {
        A: "Presiden",
        B: "MPR",
        C: "Mahkamah Konstitusi",
        D: "Partai politik pemenang pemilu",
        E: "Rakyat dan dilaksanakan menurut Undang-Undang Dasar",
      },
      answer: "E",
      explanation: "Pasal 1 ayat (2) UUD 1945: kedaulatan di tangan rakyat dan dilaksanakan menurut UUD."
    },
    {
      category: "twk",
      aspek: "Empat Konsensus Kebangsaan",
      text: "Pancasila sebagai dasar negara dan ideologi negara berfungsi sebagai...",
      options: {
        A: "Alat menindas perbedaan pendapat",
        B: "Sumber dari segala sumber hukum dan pedoman hidup berbangsa",
        C: "Pedoman khusus pejabat saja",
        D: "Dokumen sejarah yang tidak relevan",
        E: "Ideologi hanya untuk golongan tertentu",
      },
      answer: "B",
      explanation: "Pancasila adalah dasar negara dan ideologi negara."
    },
    {
      category: "twk",
      aspek: "Empat Konsensus Kebangsaan",
      text: "NKRI sebagai bentuk negara mengandung makna...",
      options: {
        A: "Setiap daerah berhak memisahkan diri",
        B: "Wilayah Indonesia adalah satu kesatuan yang tidak dapat dipisahkan",
        C: "Pusat tidak memiliki kewenangan atas daerah",
        D: "Negara dapat dipecah menjadi negara bagian",
        E: "Bentuk negara adalah federasi",
      },
      answer: "B",
      explanation: "NKRI menekankan keutuhan wilayah dan kedaulatan negara kesatuan."
    },
    {
      category: "twk",
      aspek: "Empat Konsensus Kebangsaan",
      text: "Sila kedua Pancasila 'Kemanusiaan yang Adil dan Beradab' paling mencerminkan...",
      options: {
        A: "Menghormati martabat manusia dan perbedaan sesama warga negara",
        B: "Mengutamakan kepentingan pribadi",
        C: "Menolak kerja sama dengan bangsa lain",
        D: "Mengabaikan hak asasi manusia demi stabilitas",
        E: "Mementingkan kemajuan ekonomi semata",
      },
      answer: "A",
      explanation: "Sila kedua menekankan penghormatan terhadap martabat manusia."
    },
    {
      category: "twk",
      aspek: "Bahasa Indonesia",
      text: "Bacalah kalimat berikut: \"Dikarenakan adanya keterbatasan anggaran, maka kegiatan tersebut terpaksa kami tunda sampai waktu yang belum dapat ditentukan.\" Perbaikan paling efektif dan baku adalah...",
      options: {
        A: "Karena keterbatasan anggaran, kegiatan tersebut kami tunda sampai waktu yang belum ditentukan.",
        B: "Kegiatan tersebut terpaksa ditunda oleh kami dikarenakan keterbatasan anggaran.",
        C: "Dikarenakan keterbatasan anggaran maka kegiatan kami tunda.",
        D: "Sampai waktu yang belum ditentukan, kegiatan kami tunda karena anggaran terbatas.",
        E: "Adanya keterbatasan anggaran menyebabkan kegiatan tersebut kami tunda sampai waktu yang belum dapat ditentukan.",
      },
      answer: "A",
      explanation: "HOTS bahasa: mengevaluasi & merevisi kalimat agar efektif (hindari pemborosan 'dikarenakan... maka...')."
    },
    {
      category: "twk",
      aspek: "Bahasa Indonesia",
      text: "Sinonim yang paling tepat untuk 'integritas' dalam konteks ASN adalah...",
      options: {
        A: "Kejujuran dan konsistensi moral",
        B: "Kekayaan",
        C: "Popularitas",
        D: "Kekuasaan",
        E: "Kecerdasan",
      },
      answer: "A",
      explanation: "Integritas berkaitan dengan kejujuran dan keteguhan moral."
    },
    {
      category: "twk",
      aspek: "Bahasa Indonesia",
      text: "Penggunaan bahasa yang tepat dalam surat dinas adalah...",
      options: {
        A: "Wahai Tuan, sudilah kiranya...",
        B: "Bro, tolong dipercepat...",
        C: "Loe harus segera...",
        D: "Gue minta tolong ya...",
        E: "Kami mohon agar Bapak berkenan...",
      },
      answer: "E",
      explanation: "Bahasa surat dinas harus formal dan baku."
    },
    {
      category: "twk",
      aspek: "Bahasa Indonesia",
      text: "Antonim yang tepat untuk kata 'persatuan' adalah...",
      options: {
        A: "Perpecahan",
        B: "Kerukunan",
        C: "Solidaritas",
        D: "Keharmonisan",
        E: "Kesatuan",
      },
      answer: "A",
      explanation: "Antonim persatuan adalah perpecahan."
    },
    {
      category: "twk",
      aspek: "Bahasa Indonesia",
      text: "Bahasa Indonesia sebagai bahasa negara berfungsi untuk...",
      options: {
        A: "Menggantikan semua bahasa daerah",
        B: "Menjadi alat pemersatu dan komunikasi resmi bangsa",
        C: "Hanya digunakan di sekolah",
        D: "Membatasi penggunaan bahasa asing",
        E: "Menjadi bahasa wajib di rumah",
      },
      answer: "B",
      explanation: "Bahasa Indonesia adalah bahasa nasional dan bahasa negara sebagai alat pemersatu."
    },
    {
      category: "twk",
      aspek: "Bahasa Indonesia",
      text: "Kemampuan berbahasa Indonesia yang baik mencakup kemampuan untuk...",
      options: {
        A: "Hanya menghafal kosakata",
        B: "Hanya berbicara formal",
        C: "Menghindari bahasa daerah",
        D: "Menolak istilah asing sama sekali",
        E: "Memahami, menggunakan, mengevaluasi, dan merefleksi informasi dalam berbagai bidang kehidupan",
      },
      answer: "E",
      explanation: "Kisi-kisi Bahasa Indonesia: memahami, menggunakan, mengevaluasi, dan merefleksi informasi."
    }
  ],
  tiu: [
    {
      category: "tiu",
      aspek: "Verbal – Silogisme",
      text: "Semua pegawai yang berprestasi mendapat penghargaan. Sebagian pegawai yang mendapat penghargaan adalah pegawai baru. Kesimpulan yang pasti benar adalah...",
      options: {
        A: "Semua pegawai baru berprestasi",
        B: "Semua pegawai yang mendapat penghargaan berprestasi",
        C: "Tidak ada pegawai baru yang berprestasi",
        D: "Sebagian pegawai yang berprestasi adalah pegawai baru",
        E: "Sebagian pegawai baru tidak berprestasi",
      },
      answer: "D",
      explanation: "Silogisme: dari premis dapat disimpulkan ada irisan antara yang berprestasi dan pegawai baru."
    },
    {
      category: "tiu",
      aspek: "Verbal – Silogisme",
      text: "Semua A adalah B. Beberapa B adalah C. Maka...",
      options: {
        A: "Semua A adalah C",
        B: "Beberapa A pasti C",
        C: "Tidak ada A yang C",
        D: "Semua C adalah A",
        E: "Beberapa A mungkin C",
      },
      answer: "E",
      explanation: "Silogisme: tidak ada hubungan pasti; hanya kemungkinan."
    },
    {
      category: "tiu",
      aspek: "Verbal – Silogisme",
      text: "Jika hari ini hujan, maka jalanan basah. Jalanan tidak basah. Kesimpulan yang valid...",
      options: {
        A: "Hujan turun di tempat lain",
        B: "Tidak dapat disimpulkan",
        C: "Jalanan basah karena sebab lain",
        D: "Hari ini tidak hujan",
        E: "Hari ini hujan",
      },
      answer: "D",
      explanation: "Modus tollens (silogisme deduktif): jika P maka Q; tidak Q; maka tidak P."
    },
    {
      category: "tiu",
      aspek: "Verbal – Silogisme",
      text: "Jika semua anggota klub membaca buku, dan Rina adalah anggota klub, maka...",
      options: {
        A: "Rina mungkin membaca buku",
        B: "Rina tidak membaca buku",
        C: "Tidak dapat disimpulkan",
        D: "Rina pasti membaca buku",
        E: "Semua yang membaca buku adalah anggota klub",
      },
      answer: "D",
      explanation: "Modus ponens: semua anggota membaca; Rina anggota → Rina membaca."
    },
    {
      category: "tiu",
      aspek: "Verbal – Silogisme",
      text: "Tidak ada pedagang yang jujur adalah pedagang yang curang. Semua pedagang yang curang rugi. Maka...",
      options: {
        A: "Beberapa pedagang yang jujur rugi",
        B: "Tidak ada pedagang yang jujur yang rugi karena curang",
        C: "Semua yang rugi adalah curang",
        D: "Semua pedagang yang jujur untung",
        E: "Tidak dapat disimpulkan",
      },
      answer: "B",
      explanation: "Silogisme: pedagang jujur tidak termasuk yang curang."
    },
    {
      category: "tiu",
      aspek: "Verbal – Penalaran Induktif",
      text: "2, 5, 11, 23, 47, ... Angka selanjutnya adalah...",
      options: {
        A: "97",
        B: "96",
        C: "95",
        D: "94",
        E: "93",
      },
      answer: "C",
      explanation: "Penalaran induktif: pola ×2+1."
    },
    {
      category: "tiu",
      aspek: "Verbal – Penalaran Induktif",
      text: "3, 7, 15, 31, 63, ... Angka selanjutnya...",
      options: {
        A: "123",
        B: "129",
        C: "127",
        D: "131",
        E: "125",
      },
      answer: "C",
      explanation: "Penalaran induktif: pola ×2+1."
    },
    {
      category: "tiu",
      aspek: "Verbal – Penalaran Induktif",
      text: "1, 3, 6, 10, 15, 21, ... Angka selanjutnya adalah...",
      options: {
        A: "30",
        B: "28",
        C: "27",
        D: "26",
        E: "25",
      },
      answer: "B",
      explanation: "Penalaran induktif: bilangan segitiga (+2,+3,+4,+5,+6,+7)."
    },
    {
      category: "tiu",
      aspek: "Verbal – Penalaran Induktif",
      text: "Pola: 3, 6, 11, 18, 27, ... Angka selanjutnya adalah...",
      options: {
        A: "36",
        B: "44",
        C: "42",
        D: "38",
        E: "40",
      },
      answer: "D",
      explanation: "Penalaran induktif: selisih +3,+5,+7,+9,+11 → 27+11=38."
    },
    {
      category: "tiu",
      aspek: "Verbal – Penalaran Induktif",
      text: "2, 3, 5, 7, 11, 13, 17, ... Angka selanjutnya adalah...",
      options: {
        A: "19",
        B: "21",
        C: "20",
        D: "23",
        E: "18",
      },
      answer: "A",
      explanation: "Penalaran induktif: deret bilangan prima."
    },
    {
      category: "tiu",
      aspek: "Verbal – Analitis",
      text: "Andika lebih tinggi dari Budi. Candra lebih pendek dari Budi. Doni lebih tinggi dari Andika. Siapakah yang paling pendek?",
      options: {
        A: "Budi",
        B: "Andika",
        C: "Doni",
        D: "Candra",
        E: "Tidak dapat ditentukan",
      },
      answer: "D",
      explanation: "Analitis: urutan Doni > Andika > Budi > Candra."
    },
    {
      category: "tiu",
      aspek: "Verbal – Analitis",
      text: "Erika lebih tua dari Fajar. Gita lebih muda dari Fajar. Hadi lebih tua dari Erika. Siapakah yang paling muda?",
      options: {
        A: "Gita",
        B: "Fajar",
        C: "Tidak dapat ditentukan",
        D: "Hadi",
        E: "Erika",
      },
      answer: "A",
      explanation: "Analitis: Hadi > Erika > Fajar > Gita."
    },
    {
      category: "tiu",
      aspek: "Verbal – Analitis",
      text: "Jika A lebih cepat dari B, B lebih cepat dari C, dan D lebih cepat dari A, maka yang paling lambat adalah...",
      options: {
        A: "C",
        B: "Tidak dapat ditentukan",
        C: "B",
        D: "D",
        E: "A",
      },
      answer: "A",
      explanation: "Analitis: D > A > B > C."
    },
    {
      category: "tiu",
      aspek: "Verbal – Analitis",
      text: "Urutan proses yang paling logis: 1) Analisis 2) Implementasi 3) Perencanaan 4) Evaluasi",
      options: {
        A: "1-3-2-4",
        B: "3-1-2-4",
        C: "3-2-1-4",
        D: "1-2-3-4",
        E: "4-3-2-1",
      },
      answer: "B",
      explanation: "Analitis: Perencanaan → Analisis → Implementasi → Evaluasi."
    },
    {
      category: "tiu",
      aspek: "Verbal – Analitis",
      text: "Semua siswa rajin lulus ujian. Budi lulus ujian. Maka...",
      options: {
        A: "Tidak ada kesimpulan",
        B: "Budi mungkin rajin",
        C: "Budi tidak rajin",
        D: "Budi pasti rajin",
        E: "Semua yang lulus adalah rajin",
      },
      answer: "B",
      explanation: "Analitis: affirming the consequent; hanya kemungkinan."
    },
    {
      category: "tiu",
      aspek: "Numerik – Berhitung",
      text: "Sebuah bilangan jika dikalikan 4 lalu ditambah 6 hasilnya 30. Bilangan tersebut adalah...",
      options: {
        A: "8",
        B: "5",
        C: "6",
        D: "7",
        E: "4",
      },
      answer: "C",
      explanation: "Berhitung: 4x+6=30 → x=6."
    },
    {
      category: "tiu",
      aspek: "Numerik – Berhitung",
      text: "Sebuah bilangan jika dikurangi 8 lalu dikalikan 3 hasilnya 21. Bilangan itu adalah...",
      options: {
        A: "16",
        B: "17",
        C: "14",
        D: "15",
        E: "13",
      },
      answer: "D",
      explanation: "Berhitung: 3(x-8)=21 → x=15."
    },
    {
      category: "tiu",
      aspek: "Numerik – Berhitung",
      text: "Jika 20% dari suatu bilangan adalah 40, maka 35% dari bilangan tersebut adalah...",
      options: {
        A: "60",
        B: "70",
        C: "75",
        D: "80",
        E: "65",
      },
      answer: "B",
      explanation: "Berhitung: 0,2x=40 → x=200; 0,35×200=70."
    },
    {
      category: "tiu",
      aspek: "Numerik – Berhitung",
      text: "Harga barang Rp150.000 mendapat diskon 20%. Harga setelah diskon adalah...",
      options: {
        A: "Rp120.000",
        B: "Rp130.000",
        C: "Rp125.000",
        D: "Rp110.000",
        E: "Rp135.000",
      },
      answer: "A",
      explanation: "Berhitung: 150.000 × 0,8 = 120.000."
    },
    {
      category: "tiu",
      aspek: "Numerik – Deret Angka",
      text: "4, 9, 19, 39, 79, ... Bilangan berikutnya adalah...",
      options: {
        A: "179",
        B: "189",
        C: "169",
        D: "149",
        E: "159",
      },
      answer: "E",
      explanation: "Deret angka: pola ×2+1."
    },
    {
      category: "tiu",
      aspek: "Numerik – Deret Angka",
      text: "5, 10, 20, 40, 80, 160, ... Angka selanjutnya adalah...",
      options: {
        A: "320",
        B: "240",
        C: "360",
        D: "280",
        E: "300",
      },
      answer: "A",
      explanation: "Deret angka: pola ×2."
    },
    {
      category: "tiu",
      aspek: "Numerik – Deret Angka",
      text: "1, 4, 9, 16, 25, 36, ... Angka selanjutnya adalah...",
      options: {
        A: "48",
        B: "52",
        C: "49",
        D: "45",
        E: "64",
      },
      answer: "C",
      explanation: "Deret angka: kuadrat bilangan (7²=49)."
    },
    {
      category: "tiu",
      aspek: "Numerik – Deret Angka",
      text: "2, 6, 12, 20, 30, ... Angka selanjutnya adalah...",
      options: {
        A: "42",
        B: "40",
        C: "44",
        D: "46",
        E: "48",
      },
      answer: "A",
      explanation: "Deret angka: selisih +4,+6,+8,+10,+12 → 30+12=42."
    },
    {
      category: "tiu",
      aspek: "Numerik – Perbandingan Kuantitatif",
      text: "Rasio usia Ayah dan Anak adalah 7:3. Empat tahun kemudian rasio menjadi 2:1. Usia Anak saat ini adalah...",
      options: {
        A: "15 tahun",
        B: "21 tahun",
        C: "24 tahun",
        D: "18 tahun",
        E: "12 tahun",
      },
      answer: "E",
      explanation: "Perbandingan kuantitatif: 7x+4 / 3x+4 = 2/1 → x=4; usia anak=12."
    },
    {
      category: "tiu",
      aspek: "Numerik – Perbandingan Kuantitatif",
      text: "Perbandingan uang Andi dan Budi adalah 3:5. Jika jumlah uang mereka Rp400.000, maka uang Andi adalah...",
      options: {
        A: "Rp300.000",
        B: "Rp120.000",
        C: "Rp250.000",
        D: "Rp200.000",
        E: "Rp150.000",
      },
      answer: "E",
      explanation: "Perbandingan kuantitatif: 3/8 × 400.000 = 150.000."
    },
    {
      category: "tiu",
      aspek: "Numerik – Perbandingan Kuantitatif",
      text: "Perbandingan usia Rina dan Sinta adalah 4:5. Jumlah usia mereka 36 tahun. Usia Rina adalah...",
      options: {
        A: "12 tahun",
        B: "20 tahun",
        C: "16 tahun",
        D: "14 tahun",
        E: "18 tahun",
      },
      answer: "C",
      explanation: "Perbandingan kuantitatif: 4/9 × 36 = 16."
    },
    {
      category: "tiu",
      aspek: "Numerik – Perbandingan Kuantitatif",
      text: "Harga sebuah barang naik 25%, kemudian turun 20%. Perubahan harga akhir dibanding harga awal adalah...",
      options: {
        A: "Tetap",
        B: "Turun 5%",
        C: "Naik 10%",
        D: "Turun 10%",
        E: "Naik 5%",
      },
      answer: "A",
      explanation: "Perbandingan kuantitatif: 100 → 125 → 100 (tetap)."
    },
    {
      category: "tiu",
      aspek: "Numerik – Soal Cerita",
      text: "Jika 3 orang menyelesaikan pekerjaan dalam 12 hari, maka 6 orang dengan kecepatan sama akan menyelesaikan dalam...",
      options: {
        A: "9 hari",
        B: "6 hari",
        C: "3 hari",
        D: "8 hari",
        E: "4 hari",
      },
      answer: "B",
      explanation: "Soal cerita: 3×12=36 orang-hari; 36/6=6 hari."
    },
    {
      category: "tiu",
      aspek: "Numerik – Soal Cerita",
      text: "Sebuah pekerjaan dapat diselesaikan 8 orang dalam 10 hari. Jika setelah 4 hari 2 orang berhenti, berapa hari lagi yang dibutuhkan?",
      options: {
        A: "6 hari",
        B: "10 hari",
        C: "12 hari",
        D: "8 hari",
        E: "14 hari",
      },
      answer: "D",
      explanation: "Soal cerita: total 80; sisa 48; 6 orang → 8 hari."
    },
    {
      category: "tiu",
      aspek: "Numerik – Soal Cerita",
      text: "Jika 5 mesin mencetak 300 lembar dalam 2 jam, maka 8 mesin yang sama akan mencetak 480 lembar dalam waktu...",
      options: {
        A: "1 jam",
        B: "2,5 jam",
        C: "3 jam",
        D: "1,5 jam",
        E: "2 jam",
      },
      answer: "E",
      explanation: "Soal cerita: 30 lembar/mesin-jam; 480/30=16; 16/8=2 jam."
    },
    {
      category: "tiu",
      aspek: "Numerik – Soal Cerita",
      text: "Sebuah mobil menempuh 240 km dengan kecepatan 60 km/jam. Jika ingin menempuh jarak yang sama dalam waktu 3 jam, kecepatannya harus...",
      options: {
        A: "70 km/jam",
        B: "85 km/jam",
        C: "80 km/jam",
        D: "75 km/jam",
        E: "90 km/jam",
      },
      answer: "C",
      explanation: "Soal cerita: 240/3=80 km/jam."
    },
    {
      category: "tiu",
      aspek: "Figural – Serial / Analogi / Matriks",
      text: "Perhatikan pola: ○△□ | ○○△△□□ | ○○○△△△□□□ | ... Pola ke-4 memiliki berapa jumlah bangun total?",
      options: {
        A: "18",
        B: "16",
        C: "12",
        D: "15",
        E: "9",
      },
      answer: "C",
      explanation: "Figural serial: pola ke-n = 3n bangun. Ke-4 = 12."
    },
    {
      category: "tiu",
      aspek: "Figural – Serial / Analogi / Matriks",
      text: "Jika dalam deret gambar setiap elemen berputar 90° searah jarum jam, pola ini termasuk...",
      options: {
        A: "Analitis verbal",
        B: "Silogisme",
        C: "Penalaran induktif figural (serial)",
        D: "Perbandingan kuantitatif",
        E: "Soal cerita",
      },
      answer: "C",
      explanation: "Figural serial: pola rotasi berulang."
    },
    {
      category: "tiu",
      aspek: "Figural – Serial / Analogi / Matriks",
      text: "Hubungan gambar: Lingkaran besar berisi segitiga kecil. Analogi yang tepat untuk Persegi besar adalah...",
      options: {
        A: "Persegi besar berisi segitiga kecil",
        B: "Tidak ada hubungan",
        C: "Lingkaran kecil berisi persegi",
        D: "Persegi besar berisi lingkaran kecil",
        E: "Segitiga besar berisi persegi kecil",
      },
      answer: "A",
      explanation: "Figural analogi: bentuk luar besar berisi bentuk dalam yang sama seperti contoh."
    },
    {
      category: "tiu",
      aspek: "Figural – Serial / Analogi / Matriks",
      text: "Dalam matriks 2×2, baris pertama 2 dan 4, baris kedua 3 dan 6. Pola yang benar adalah...",
      options: {
        A: "Selisih kedua sel",
        B: "Jumlah kedua sel",
        C: "Kuadrat sel kiri",
        D: "Kelipatan 2 dari sel kiri",
        E: "Tidak ada pola",
      },
      answer: "D",
      explanation: "Figural/matriks: 4=2×2, 6=3×2 → kelipatan 2."
    }
  ],
  tkp: [
    {
      category: "tkp",
      aspek: "Pelayanan Publik",
      text: "Antrian pelayanan padat. Seorang warga mengaku kondisi darurat keluarga dan meminta didahulukan, sementara warga lain sudah menunggu lama dan mulai protes. Keputusan terbaik Anda?",
      options: {
        A: "Menolak semua permintaan prioritas demi keadilan antrean",
        B: "Langsung mendahulukan tanpa penjelasan agar cepat tenang",
        C: "Mendahulukan diam-diam tanpa memberi tahu antrean",
        D: "Meminta warga darurat kembali lagi besok",
        E: "Memverifikasi situasi darurat, menjelaskan ke antrean, dan memberikan jalur cepat sesuai SOP darurat jika memenuhi kriteria",
      },
      scores: {
        A: 2,
        B: 2,
        C: 1,
        D: 1,
        E: 5,
      },
      explanation: "HOTS pelayanan publik: menyeimbangkan respons cepat, keadilan, dan SOP."
    },
    {
      category: "tkp",
      aspek: "Pelayanan Publik",
      text: "Masyarakat mengeluhkan prosedur yang berbelit. Langkah pertama Anda?",
      options: {
        A: "Menjelaskan prosedur sudah baku dan tidak bisa diubah",
        B: "Menyarankan mengadu ke atasan saja",
        C: "Mengabaikan karena bukan wewenang",
        D: "Mendengarkan keluhan, menjelaskan alasan, dan mencari cara mempermudah dalam koridor aturan",
        E: "Mengubah prosedur sendiri tanpa koordinasi",
      },
      scores: {
        A: 2,
        D: 5,
        B: 2,
        C: 1,
        E: 1,
      },
      explanation: "Perbaikan kualitas pelayanan secara berkesinambungan."
    },
    {
      category: "tkp",
      aspek: "Pelayanan Publik",
      text: "Seorang lansia kesulitan mengisi formulir digital. Tindakan Anda?",
      options: {
        A: "Membantu dengan sabar sambil mengajarkan cara pengisian",
        B: "Mengabaikan karena sudah ada petunjuk tertulis",
        C: "Menyuruhnya minta bantuan keluarga saja",
        D: "Menyuruh antre ulang di loket manual",
        E: "Meminta petugas lain",
      },
      scores: {
        C: 1,
        A: 5,
        B: 1,
        E: 2,
        D: 2,
      },
      explanation: "Pelayanan ramah dan inklusif."
    },
    {
      category: "tkp",
      aspek: "Pelayanan Publik",
      text: "Pelayanan sedang padat dan masyarakat mulai tidak sabar. Anda...",
      options: {
        A: "Menutup pelayanan lebih awal",
        B: "Marah karena masyarakat tidak mengerti",
        C: "Tetap tenang, memberi informasi estimasi waktu, dan bekerja efisien",
        D: "Keluar dari loket untuk istirahat",
        E: "Mempersilakan mengurus ke tempat lain",
      },
      scores: {
        C: 5,
        B: 1,
        D: 1,
        E: 1,
        A: 1,
      },
      explanation: "Respons cekatan dan profesional."
    },
    {
      category: "tkp",
      aspek: "Pelayanan Publik",
      text: "Masyarakat meminta layanan di luar jam kerja karena alasan mendesak. Sikap Anda?",
      options: {
        A: "Menjelaskan ketentuan jam layanan dan menawarkan alternatif jadwal terdekat",
        B: "Melayani diam-diam",
        C: "Mengabaikan",
        D: "Meminta imbalan tambahan",
        E: "Langsung menolak tanpa penjelasan",
      },
      scores: {
        E: 2,
        A: 5,
        B: 1,
        D: 1,
        C: 1,
      },
      explanation: "Pelayanan tanpa pamrih dalam koridor aturan."
    },
    {
      category: "tkp",
      aspek: "Pelayanan Publik",
      text: "Anda menemukan kesalahan data pada dokumen masyarakat yang hampir selesai. Tindakan terbaik?",
      options: {
        A: "Menginformasikan dengan sopan dan membantu perbaikan",
        B: "Menyelesaikan tanpa memberitahu",
        C: "Mengabaikan agar cepat selesai",
        D: "Meminta mengulang dari awal tanpa bantuan",
        E: "Menyalahkan masyarakat",
      },
      scores: {
        C: 1,
        A: 5,
        E: 1,
        D: 2,
        B: 1,
      },
      explanation: "Kualitas pelayanan dan transparansi."
    },
    {
      category: "tkp",
      aspek: "Pelayanan Publik",
      text: "Warga datang dengan dokumen tidak lengkap. Respons Anda?",
      options: {
        A: "Meminta petugas lain",
        B: "Menerima saja agar tidak ribet",
        C: "Menjelaskan kekurangan dan memberikan daftar lengkap yang dibutuhkan",
        D: "Mengomel karena tidak membaca persyaratan",
        E: "Langsung menolak dan menyuruh pergi",
      },
      scores: {
        E: 1,
        C: 5,
        B: 1,
        A: 2,
        D: 1,
      },
      explanation: "Edukasi dan kejelasan informasi."
    },
    {
      category: "tkp",
      aspek: "Pelayanan Publik",
      text: "Prioritas utama dalam memberikan pelayanan adalah...",
      options: {
        A: "Kepuasan dan kemudahan masyarakat sesuai aturan",
        B: "Menyelesaikan target pribadi",
        C: "Kepuasan atasan",
        D: "Kecepatan tanpa ketelitian",
        E: "Menghindari keluhan dengan cara apa pun",
      },
      scores: {
        C: 2,
        A: 5,
        D: 1,
        E: 2,
        B: 1,
      },
      explanation: "Orientasi pelayanan publik terbaik."
    },
    {
      category: "tkp",
      aspek: "Jejaring Kerja",
      text: "Dalam tim, Anda memiliki ide berbeda dengan mayoritas. Bagaimana menyampaikannya?",
      options: {
        A: "Membicarakan di belakang",
        B: "Mengikuti mayoritas tanpa komentar",
        C: "Tetap diam demi keharmonisan",
        D: "Menyampaikan dengan data dan membuka diskusi",
        E: "Memaksakan ide",
      },
      scores: {
        C: 2,
        D: 5,
        E: 2,
        A: 1,
        B: 3,
      },
      explanation: "Jejaring kerja: kolaborasi dan peran aktif."
    },
    {
      category: "tkp",
      aspek: "Jejaring Kerja",
      text: "Rekan mengalami kesulitan tugas yang berkaitan dengan pekerjaan Anda. Tindakan Anda?",
      options: {
        A: "Melaporkan bahwa dia lambat",
        B: "Fokus target pribadi",
        C: "Mengambil alih seluruh tugasnya",
        D: "Membiarkan",
        E: "Menawarkan bantuan dan berbagi pengetahuan",
      },
      scores: {
        D: 1,
        E: 5,
        A: 1,
        C: 2,
        B: 1,
      },
      explanation: "Membangun kolaborasi internal."
    },
    {
      category: "tkp",
      aspek: "Jejaring Kerja",
      text: "Tim mengalami konflik internal. Peran terbaik Anda?",
      options: {
        A: "Memihak salah satu pihak",
        B: "Menjadi penengah dan fokus pada solusi bersama",
        C: "Melaporkan semua agar dihukum",
        D: "Menghindari",
        E: "Menyebarkan isu ke unit lain",
      },
      scores: {
        A: 1,
        B: 5,
        D: 2,
        C: 1,
        E: 1,
      },
      explanation: "Memelihara kolaborasi."
    },
    {
      category: "tkp",
      aspek: "Jejaring Kerja",
      text: "Bekerja sama dengan unit lain yang cara kerjanya berbeda. Anda...",
      options: {
        A: "Menolak kerja sama",
        B: "Mengeluh ke atasan",
        C: "Bekerja sendiri tanpa koordinasi",
        D: "Mencari titik temu demi tujuan bersama",
        E: "Memaksakan cara unit sendiri",
      },
      scores: {
        E: 1,
        D: 5,
        A: 1,
        B: 1,
        C: 1,
      },
      explanation: "Kolaborasi eksternal/internal."
    },
    {
      category: "tkp",
      aspek: "Jejaring Kerja",
      text: "Rekan baru kesulitan beradaptasi. Sikap Anda?",
      options: {
        A: "Melaporkan dia lambat",
        B: "Memberi tugas sulit",
        C: "Mengabaikan",
        D: "Menyapa, memperkenalkan lingkungan, dan menawarkan bantuan",
        E: "Menunggu dia bertanya",
      },
      scores: {
        C: 1,
        D: 5,
        E: 2,
        A: 1,
        B: 1,
      },
      explanation: "Membangun jejaring dengan anggota baru."
    },
    {
      category: "tkp",
      aspek: "Jejaring Kerja",
      text: "Ide Anda tidak diterima dalam rapat. Respons terbaik?",
      options: {
        A: "Mengundurkan diri dari tim",
        B: "Marah dan tidak berkontribusi lagi",
        C: "Memaksa dibahas ulang",
        D: "Membicarakan ketidakpuasan di luar",
        E: "Menerima keputusan bersama dan tetap mendukung",
      },
      scores: {
        B: 1,
        E: 5,
        D: 1,
        A: 1,
        C: 2,
      },
      explanation: "Kolaborasi tetap terjaga."
    },
    {
      category: "tkp",
      aspek: "Jejaring Kerja",
      text: "Diminta membantu unit lain yang kekurangan personel. Sikap Anda?",
      options: {
        A: "Meminta imbalan formal dulu",
        B: "Menolak karena sudah banyak kerjaan",
        C: "Membantu setengah hati",
        D: "Mengalihkan tanpa konfirmasi",
        E: "Mengatur prioritas dan membantu sesuai kapasitas",
      },
      scores: {
        B: 2,
        E: 5,
        C: 1,
        A: 1,
        D: 2,
      },
      explanation: "Peran aktif lintas pihak."
    },
    {
      category: "tkp",
      aspek: "Jejaring Kerja",
      text: "Terjadi miskomunikasi antar anggota tim. Anda...",
      options: {
        A: "Membiarkan",
        B: "Menghindari yang terlibat",
        C: "Mengklarifikasi dan memfasilitasi komunikasi lebih baik",
        D: "Mengadu ke atasan segera",
        E: "Menyalahkan pihak tertentu",
      },
      scores: {
        A: 1,
        C: 5,
        E: 1,
        D: 2,
        B: 1,
      },
      explanation: "Memelihara kolaborasi."
    },
    {
      category: "tkp",
      aspek: "Sosial Budaya",
      text: "Tim terdiri dari berbagai latar belakang budaya. Ada gesekan kecil. Peran Anda?",
      options: {
        A: "Menghindari yang berbeda",
        B: "Memihak kelompok dominan",
        C: "Memfasilitasi dialog dan menekankan tujuan bersama",
        D: "Membiarkan karena wajar",
        E: "Melaporkan semua agar disanksi",
      },
      scores: {
        D: 2,
        C: 5,
        B: 1,
        E: 2,
        A: 1,
      },
      explanation: "Penghargaan terhadap keragaman sosial budaya."
    },
    {
      category: "tkp",
      aspek: "Sosial Budaya",
      text: "Terdapat perbedaan pendapat tajam terkait isu SARA. Sikap Anda?",
      options: {
        A: "Mengingatkan pentingnya persatuan dan fokus pekerjaan",
        B: "Menyebarkan isu ke luar kantor",
        C: "Memperkuat salah satu pihak",
        D: "Diam saja",
        E: "Meminta pimpinan memecat pihak berbeda",
      },
      scores: {
        C: 1,
        A: 5,
        D: 2,
        B: 1,
        E: 1,
      },
      explanation: "Komunitas sosial yang harmonis."
    },
    {
      category: "tkp",
      aspek: "Sosial Budaya",
      text: "Rekan dari daerah lain memiliki kebiasaan berbeda. Anda...",
      options: {
        A: "Melaporkan sebagai masalah",
        B: "Menghargai dan belajar memahami perbedaan",
        C: "Mengolok-olok",
        D: "Menghindari interaksi",
        E: "Meminta dia menyesuaikan sepenuhnya",
      },
      scores: {
        C: 1,
        B: 5,
        E: 2,
        D: 1,
        A: 1,
      },
      explanation: "Penghargaan keragaman latar belakang."
    },
    {
      category: "tkp",
      aspek: "Sosial Budaya",
      text: "Acara kantor melibatkan berbagai agama. Anda...",
      options: {
        A: "Mengkritik acara yang tidak sesuai",
        B: "Menghormati semua rangkaian dan menjaga kekhidmatan bersama",
        C: "Hanya mengikuti bagian agama sendiri",
        D: "Membuat acara terpisah",
        E: "Menolak hadir",
      },
      scores: {
        C: 2,
        B: 5,
        E: 1,
        A: 1,
        D: 1,
      },
      explanation: "Hubungan sosial positif berbasis keberagaman."
    },
    {
      category: "tkp",
      aspek: "Sosial Budaya",
      text: "Rekan merayakan hari besar keagamaannya. Sikap terbaik?",
      options: {
        A: "Mengucapkan selamat dan menunjukkan rasa hormat",
        B: "Meminta dia tidak merayakan di kantor",
        C: "Mengkritik",
        D: "Mengabaikan",
        E: "Menuntut hak yang sama secara berlebihan",
      },
      scores: {
        A: 5,
        D: 1,
        B: 1,
        C: 1,
        E: 2,
      },
      explanation: "Penghormatan antarbudaya/agama."
    },
    {
      category: "tkp",
      aspek: "Sosial Budaya",
      text: "Terdengar guyonan yang menyinggung suku tertentu. Respons Anda?",
      options: {
        A: "Tertawa agar solid",
        B: "Menegur dengan sopan bahwa guyonan itu tidak pantas",
        C: "Membalas dengan guyonan suku lain",
        D: "Langsung lapor tanpa tegur",
        E: "Diam saja",
      },
      scores: {
        A: 1,
        B: 5,
        E: 2,
        D: 3,
        C: 1,
      },
      explanation: "Menjaga keharmonisan sosial."
    },
    {
      category: "tkp",
      aspek: "Sosial Budaya",
      text: "Dalam keputusan yang berdampak banyak pihak, Anda mempertimbangkan...",
      options: {
        A: "Hanya kepentingan kelompok sendiri",
        B: "Pendapat mayoritas tanpa analisis",
        C: "Kepentingan bersama dan dampak terhadap berbagai pihak",
        D: "Kepentingan atasan semata",
        E: "Keuntungan pribadi",
      },
      scores: {
        A: 1,
        C: 5,
        D: 2,
        E: 1,
        B: 2,
      },
      explanation: "Komunitas yang terintegrasi dan adil."
    },
    {
      category: "tkp",
      aspek: "Adaptasi TIK",
      text: "Sistem aplikasi baru sering error. Tindakan Anda?",
      options: {
        A: "Mencari cara alternatif sambil melaporkan kendala secara rinci",
        B: "Mengajak menolak sistem baru",
        C: "Menyalahkan vendor di depan pimpinan",
        D: "Menunggu perbaikan IT saja",
        E: "Kembali ke cara lama tanpa izin",
      },
      scores: {
        D: 2,
        A: 5,
        B: 1,
        C: 1,
        E: 1,
      },
      explanation: "Adaptasi TIK: penerimaan + pemanfaatan bijak."
    },
    {
      category: "tkp",
      aspek: "Adaptasi TIK",
      text: "Rekan senior kesulitan dengan teknologi baru. Anda...",
      options: {
        A: "Mengabaikan",
        B: "Meminta diganti",
        C: "Mengeluh mereka memperlambat",
        D: "Menawarkan bantuan dan berbagi pengetahuan dengan sabar",
        E: "Fokus pekerjaan sendiri",
      },
      scores: {
        E: 2,
        D: 5,
        C: 1,
        B: 1,
        A: 1,
      },
      explanation: "Pemanfaatan TIK + kolaborasi."
    },
    {
      category: "tkp",
      aspek: "Adaptasi TIK",
      text: "Diminta memakai aplikasi yang belum dikuasai. Sikap terbaik?",
      options: {
        A: "Menolak karena belum bisa",
        B: "Menunggu pelatihan resmi tanpa usaha",
        C: "Minta pindah tugas",
        D: "Belajar proaktif lewat tutorial dan bertanya ke yang mahir",
        E: "Mengeluh terlalu rumit",
      },
      scores: {
        A: 1,
        D: 5,
        B: 2,
        E: 1,
        C: 1,
      },
      explanation: "Penyesuaian terhadap perkembangan TIK."
    },
    {
      category: "tkp",
      aspek: "Adaptasi TIK",
      text: "Untuk menjaga keamanan data digital, Anda...",
      options: {
        A: "Menyimpan password di kertas di meja",
        B: "Pakai password yang mudah bersama",
        C: "Menjaga kerahasiaan kredensial dan mengikuti protokol keamanan",
        D: "Mengabaikan update keamanan",
        E: "Membagikan password ke rekan",
      },
      scores: {
        E: 1,
        C: 5,
        A: 1,
        B: 1,
        D: 1,
      },
      explanation: "Pemanfaatan TIK dengan prinsip etis."
    },
    {
      category: "tkp",
      aspek: "Adaptasi TIK",
      text: "Sistem mengalami gangguan total. Anda...",
      options: {
        A: "Panik dan berhenti bekerja",
        B: "Mengikuti prosedur kontingensi dan tetap produktif dengan cara alternatif",
        C: "Menyalahkan IT",
        D: "Menunggu tanpa tindakan",
        E: "Pulang lebih awal",
      },
      scores: {
        A: 1,
        B: 5,
        C: 1,
        E: 1,
        D: 2,
      },
      explanation: "Adaptasi terhadap perubahan TIK."
    },
    {
      category: "tkp",
      aspek: "Adaptasi TIK",
      text: "Menemukan cara kerja digital lebih efisien. Tindakan Anda?",
      options: {
        A: "Berbagi ke tim dan mengusulkan perbaikan jika relevan",
        B: "Menyimpan sendiri",
        C: "Menerapkan tanpa koordinasi",
        D: "Mengabaikan karena ada SOP lama",
        E: "Mengkritik cara lama di depan umum",
      },
      scores: {
        B: 1,
        A: 5,
        D: 2,
        C: 2,
        E: 1,
      },
      explanation: "Pemanfaatan TIK untuk mempermudah tugas."
    },
    {
      category: "tkp",
      aspek: "Adaptasi TIK",
      text: "Etika berkomunikasi di grup kerja digital berarti...",
      options: {
        A: "Kirim pesan di luar jam kerja tanpa batas",
        B: "Bebas menulis apa saja",
        C: "Pakai bahasa gaul agar akrab",
        D: "Hanya membalas pesan atasan",
        E: "Menjaga kesopanan, tidak menyebarkan hoaks, dan relevan dengan pekerjaan",
      },
      scores: {
        B: 1,
        E: 5,
        D: 2,
        C: 2,
        A: 1,
      },
      explanation: "Prinsip etis dalam pemanfaatan TIK."
    },
    {
      category: "tkp",
      aspek: "Profesionalisme",
      text: "Anda diminta atasan menyelesaikan laporan penting malam ini, sementara Anda sudah berkomitmen membantu rekan lain yang deadline-nya sama-sama mepet. Cara paling profesional?",
      options: {
        A: "Menyerahkan keduanya ke orang lain tanpa konfirmasi",
        B: "Mengomunikasikan kedua prioritas, menegosiasikan urutan/waktu, dan mencari solusi bersama (bagi tugas atau perpanjang terbatas)",
        C: "Menolak perintah atasan karena sudah janji ke rekan",
        D: "Mengerjakan keduanya seadanya agar semua senang",
        E: "Mengabaikan rekan dan fokus perintah atasan saja",
      },
      scores: {
        A: 1,
        B: 5,
        C: 2,
        D: 1,
        E: 2,
      },
      explanation: "HOTS profesionalisme: akuntabilitas, komunikasi, dan komitmen organisasi."
    },
    {
      category: "tkp",
      aspek: "Profesionalisme",
      text: "Ide Anda dikritik tajam di rapat. Respons terbaik?",
      options: {
        A: "Diam dan dendam",
        B: "Mengajak pihak lain mendukung",
        C: "Keluar dari rapat",
        D: "Membela diri dan menyerang balik",
        E: "Menerima kritik, klarifikasi jika perlu, fokus perbaikan",
      },
      scores: {
        D: 1,
        E: 5,
        A: 1,
        C: 1,
        B: 2,
      },
      explanation: "Profesionalisme dan keterbukaan."
    },
    {
      category: "tkp",
      aspek: "Profesionalisme",
      text: "Ditawari 'bantuan mempercepat' proses dengan imbalan. Sikap Anda?",
      options: {
        A: "Menolak tegas dan melaporkan jika perlu",
        B: "Menerima tapi tidak melakukan",
        C: "Negosiasi nominal lebih rendah",
        D: "Menunda keputusan",
        E: "Menerima karena umum",
      },
      scores: {
        E: 1,
        A: 5,
        B: 1,
        C: 1,
        D: 2,
      },
      explanation: "Integritas dan profesionalisme."
    },
    {
      category: "tkp",
      aspek: "Profesionalisme",
      text: "Diminta 'mengatur' data agar unit terlihat lebih baik. Sikap profesional?",
      options: {
        A: "Minta kompensasi",
        B: "Menolak sopan, jelaskan risiko, tawarkan cara sah",
        C: "Lapor tanpa konfirmasi",
        D: "Laksanakan lalu simpan bukti ancaman",
        E: "Melaksanakan demi hubungan",
      },
      scores: {
        E: 1,
        B: 5,
        D: 1,
        C: 2,
        A: 1,
      },
      explanation: "Akuntabilitas dan integritas."
    },
    {
      category: "tkp",
      aspek: "Profesionalisme",
      text: "Membuat kesalahan dalam pekerjaan. Anda...",
      options: {
        A: "Mengabaikan karena sepele",
        B: "Menutupi",
        C: "Menyalahkan orang lain",
        D: "Mengakui, memperbaiki, dan mencegah terulang",
        E: "Menunggu orang lain menemukan",
      },
      scores: {
        B: 1,
        D: 5,
        C: 1,
        A: 1,
        E: 1,
      },
      explanation: "Akuntabilitas profesional."
    },
    {
      category: "tkp",
      aspek: "Profesionalisme",
      text: "Prioritas dalam menyelesaikan tugas adalah...",
      options: {
        A: "Kualitas sesuai standar dan tepat waktu",
        B: "Hanya yang mudah",
        C: "Selesai cepat meski kualitas rendah",
        D: "Mengalihkan ke orang lain",
        E: "Menunggu perintah detail terus",
      },
      scores: {
        C: 1,
        A: 5,
        E: 2,
        B: 1,
        D: 1,
      },
      explanation: "Keahlian dan komitmen kerja."
    },
    {
      category: "tkp",
      aspek: "Profesionalisme",
      text: "Melihat rekan melanggar aturan kecil berulang. Tindakan Anda?",
      options: {
        A: "Menegur personal dengan cara baik terlebih dahulu",
        B: "Ikut melanggar",
        C: "Bicarakan di belakang",
        D: "Langsung lapor tanpa tegur",
        E: "Mengabaikan",
      },
      scores: {
        E: 1,
        A: 5,
        D: 3,
        B: 1,
        C: 1,
      },
      explanation: "Profesionalisme dan integritas."
    },
    {
      category: "tkp",
      aspek: "Profesionalisme",
      text: "Target unit tidak tercapai. Sikap profesional?",
      options: {
        A: "Minta pindah unit",
        B: "Menutupi dari pimpinan",
        C: "Menganalisis penyebab dan cari perbaikan bersama",
        D: "Menyalahkan anggota tim",
        E: "Menyerah",
      },
      scores: {
        D: 1,
        C: 5,
        B: 1,
        E: 1,
        A: 1,
      },
      explanation: "Komitmen berkontribusi pada organisasi."
    },
    {
      category: "tkp",
      aspek: "Anti Radikalisme",
      text: "Rekan kerja mulai sering membagikan konten yang menyudutkan kelompok agama tertentu dan mengajak 'membersihkan' instansi dari pengaruh mereka. Pendekatan paling tepat?",
      options: {
        A: "Mengabaikan karena kebebasan berpendapat",
        B: "Langsung memblokir tanpa komunikasi",
        C: "Mendukung selama tidak melanggar hukum tertulis",
        D: "Menegur secara pribadi, mengingatkan nilai Pancasila & netralitas ASN, dan melaporkan jika berlanjut",
        E: "Ikut berdebat di grup dengan nada sama",
      },
      scores: {
        A: 1,
        B: 2,
        C: 1,
        D: 5,
        E: 1,
      },
      explanation: "HOTS anti radikalisme: menolak pemaksaan kehendak & menjaga ideologi bangsa."
    },
    {
      category: "tkp",
      aspek: "Anti Radikalisme",
      text: "Di media sosial ada konten ajakan kebencian terhadap kelompok tertentu. Respons sebagai ASN?",
      options: {
        A: "Abaikan sepenuhnya",
        B: "Diskusikan di grup kantor tanpa filter",
        C: "Laporkan konten dan tidak ikut sebarluaskan",
        D: "Ikut sebarkan agar orang waspada",
        E: "Balas dengan ujaran lebih tajam",
      },
      scores: {
        D: 1,
        C: 5,
        E: 1,
        A: 2,
        B: 2,
      },
      explanation: "Menolak perilaku kekerasan/pemaksaan kehendak."
    },
    {
      category: "tkp",
      aspek: "Anti Radikalisme",
      text: "Rekan menunjukkan sikap intoleran terhadap perbedaan keyakinan. Langkah terbaik?",
      options: {
        A: "Langsung lapor tanpa pendekatan",
        B: "Ajak dialog santai tentang toleransi dan fokus kerja",
        C: "Perkuat sikapnya",
        D: "Sebarkan sikapnya ke rekan lain",
        E: "Menghindarinya",
      },
      scores: {
        E: 2,
        B: 5,
        A: 3,
        C: 1,
        D: 1,
      },
      explanation: "Menerima perbedaan yang tidak bertentangan dengan ideologi bangsa."
    },
    {
      category: "tkp",
      aspek: "Anti Radikalisme",
      text: "Diundang ke forum yang cenderung memecah belah bangsa. Sikap Anda?",
      options: {
        A: "Diam tanpa sikap jelas",
        B: "Menolak dan laporkan jika terindikasi radikal",
        C: "Ajak rekan ikut",
        D: "Hadir hanya mendengar",
        E: "Hadir dan mendukung",
      },
      scores: {
        E: 1,
        B: 5,
        D: 2,
        C: 1,
        A: 2,
      },
      explanation: "Berpikir dan bertindak bijak, tolak radikalisme."
    },
    {
      category: "tkp",
      aspek: "Anti Radikalisme",
      text: "Ada ajakan membenci lembaga negara lewat pesan berantai. Anda...",
      options: {
        A: "Diskusikan di tempat umum tanpa filter",
        B: "Balas dengan kebencian serupa",
        C: "Simpan tanpa tindakan",
        D: "Teruskan pesan",
        E: "Hapus, tidak sebar, dan ingatkan pengirim jika perlu",
      },
      scores: {
        D: 1,
        E: 5,
        B: 1,
        C: 2,
        A: 1,
      },
      explanation: "Menolak pemaksaan kehendak dan ujaran kebencian."
    },
    {
      category: "tkp",
      aspek: "Anti Radikalisme",
      text: "Sikap terhadap paham yang bertentangan dengan Pancasila?",
      options: {
        A: "Tolak dan laporkan jika menyebarkan paham radikal",
        B: "Biarkan selama tidak mengganggu",
        C: "Abaikan sama sekali",
        D: "Ikuti sebagian ajarannya",
        E: "Diskusikan terbuka di kantor tanpa batasan",
      },
      scores: {
        B: 1,
        A: 5,
        E: 2,
        D: 1,
        C: 2,
      },
      explanation: "Menerima perbedaan ideologi yang tidak bertentangan dengan ideologi bangsa."
    },
    {
      category: "tkp",
      aspek: "Anti Radikalisme",
      text: "Komitmen menjaga lingkungan kerja damai berarti...",
      options: {
        A: "Hindari semua diskusi",
        B: "Hanya bergaul dengan yang sependapat",
        C: "Hormati perbedaan, tolak ujaran kebencian, jaga persatuan",
        D: "Selalu memihak mayoritas",
        E: "Sampaikan pendapat secara agresif",
      },
      scores: {
        B: 1,
        C: 5,
        E: 1,
        A: 2,
        D: 1,
      },
      explanation: "Anti radikalisme: bijak, tolak kekerasan, terima perbedaan yang sah."
    }
  ]
};
