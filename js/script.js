// Bank Data 100 Soal Sejarah Indonesia untuk Game History Explorer
const bankSoal = [
    { q: "1. Kerajaan Hindu tertua di Indonesia yang berdiri sekitar abad ke-4 Masehi adalah...", opts: ["Tarumanegara", "Kutai", "Majapahit", "Singasari"], ans: 1 },
    { q: "2. Raja terkenal dari Kerajaan Kutai yang menyedekahkan 20.000 ekor sapi kepada kaum Brahmana adalah...", opts: ["Kudungga", "Aswawarman", "Mulawarman", "Purnawarman"], ans: 2 },
    { q: "3. Prasasti peninggalan Kerajaan Kutai yang ditulis dengan huruf Pallawa dan bahasa Sanskerta disebut...", opts: ["Yupa", "Ciaruteun", "Kedukan Bukit", "Tugu"], ans: 0 },
    { q: "4. Kerajaan Tarumanegara mencapai puncak kejayaan pada masa pemerintahan Raja...", opts: ["Jayasingawarman", "Purnawarman", "Sanjaya", "Balaputradewa"], ans: 1 },
    { q: "5. Kerajaan maritim terbesar di Nusantara yang berpusat di Sumatera Selatan adalah...", opts: ["Samudera Pasai", "Sriwijaya", "Melayu", "Aceh"], ans: 1 },
    { q: "6. Raja terbesar yang membawa Kerajaan Sriwijaya ke puncak kejayaan adalah...", opts: ["Dapunta Hyang", "Balaputradewa", "Sanggrama Vijayatunggawarman", "Adityawarman"], ans: 1 },
    { q: "7. Candi Borobudur dibangun pada masa pemerintahan Dinasti...", opts: ["Sanjaya", "Syailendra", "Isyana", "Rajasa"], ans: 1 },
    { q: "8. Candi Prambanan merupakan candi bercorak Hindu yang dibangun pada masa Dinasti...", opts: ["Syailendra", "Sanjaya", "Warmadewa", "Girindra"], ans: 1 },
    { q: "9. Pendiri Kerajaan Singasari sekaligus pendiri Dinasti Rajasa adalah...", opts: ["Tunggul Ametung", "Ken Arok", "Anusapati", "Kertanegara"], ans: 1 },
    { q: "10. Raja terakhir sekaligus terbesar Kerajaan Singasari yang mencetuskan Ekspedisi Pamalayu adalah...", opts: ["Wisnuwardhana", "Kertanegara", "Tohjaya", "Ranggawuni"], ans: 1 },
    { q: "11. Pendiri Kerajaan Majapahit pada tahun 1293 M adalah...", opts: ["Hayam Wuruk", "Raden Wijaya", "Gajah Mada", "Jayanegara"], ans: 1 },
    { q: "12. Sumpah Palapa untuk menyatukan Nusantara diucapkan oleh Mahapatih...", opts: ["Nambi", "Gajah Mada", "Ranggalawe", "Sora"], ans: 1 },
    { q: "13. Kerajaan Majapahit mencapai puncak kejayaan pada masa pemerintahan...", opts: ["Tribhuwana Tunggadewi", "Hayam Wuruk", "Wikramawardhana", "Kertabhumi"], ans: 1 },
    { q: "14. Kitab Sutasoma yang memuat semboyan Bhinneka Tunggal Ika ditulis oleh...", opts: ["Mpu Prapanca", "Mpu Tantular", "Mpu Sedah", "Mpu Panuluh"], ans: 1 },
    { q: "15. Kitab Negarakertagama ditulis oleh...", opts: ["Mpu Tantular", "Mpu Prapanca", "Mpu Kanwa", "Mpu Dharmaja"], ans: 1 },
    { q: "16. Kerajaan Islam pertama di Indonesia adalah...", opts: ["Demak", "Samudera Pasai", "Aceh Darussalam", "Perlak"], ans: 1 },
    { q: "17. Pendiri sekaligus raja pertama Kerajaan Samudera Pasai adalah...", opts: ["Sultan Malik al-Saleh", "Sultan Iskandar Muda", "Raden Patah", "Sultan Ageng Tirtayasa"], ans: 0 },
    { q: "18. Kerajaan Islam pertama di Pulau Jawa adalah...", opts: ["Mataram Islam", "Demak", "Banten", "Cirebon"], ans: 1 },
    { q: "19. Pendiri Kerajaan Demak adalah...", opts: ["Sunan Kalijaga", "Raden Patah", "Pati Unus", "Sultan Trenggana"], ans: 1 },
    { q: "20. Adipati Unus mendapat julukan Pangeran Sabrang Lor karena...", opts: ["Menyerang Portugis di Malaka", "Menaklukkan Majapahit", "Menyebarkan Islam ke Maluku", "Membangun Masjid Demak"], ans: 0 },
    { q: "21. Kerajaan Aceh Darussalam mencapai puncak kejayaan di bawah kepemimpinan...", opts: ["Sultan Ali Mughayat Syah", "Sultan Iskandar Muda", "Sultan Iskandar Thani", "Sultan Alauddin"], ans: 1 },
    { q: "22. Raja Kerajaan Gowa-Tallo yang dijuluki 'Ayam Jantan dari Timur' adalah...", opts: ["Sultan Alauddin", "Sultan Hasanuddin", "Karaeng Pattingalloang", "Arung Palakka"], ans: 1 },
    { q: "23. Perjanjian yang memaksa Kerajaan Gowa-Tallo menyerah kepada VOC pada tahun 1667 adalah Perjanjian...", opts: ["Giyanti", "Bongaya", "Salatiga", "Saragosa"], ans: 1 },
    { q: "24. Raja terbesar Kerajaan Mataram Islam yang menyerang Batavia tahun 1628 dan 1629 adalah...", opts: ["Panembahan Senopati", "Sultan Agung", "Amangkurat I", "Pakubuwono II"], ans: 1 },
    { q: "25. Perjanjian Giyanti tahun 1755 membagi Kerajaan Mataram Islam menjadi dua, yaitu...", opts: ["Kasunanan Surakarta dan Kasultanan Yogyakarta", "Mangkunegaran dan Pakualaman", "Demak dan Pajang", "Banten dan Cirebon"], ans: 0 },
    { q: "26. Bangsa Eropa pertama yang berhasil mencapai wilayah Nusantara (Malaka tahun 1511) adalah...", opts: ["Spanyol", "Portugis", "Belanda", "Inggris"], ans: 1 },
    { q: "27. Armada Belanda pertama kali mendarat di Banten pada tahun 1596 dipimpin oleh...", opts: ["Jan Pieterszoon Coen", "Cornelis de Houtman", "Pieter Both", "Herman Willem Daendels"], ans: 1 },
    { q: "28. Kongsi dagang Belanda (VOC) didirikan pada tahun...", opts: ["1596", "1602", "1799", "1830"], ans: 1 },
    { q: "29. Gubernur Jenderal VOC pertama adalah...", opts: ["Jan Pieterszoon Coen", "Pieter Both", "Cornelis Speelman", "Antonio van Diemen"], ans: 1 },
    { q: "30. Gubernur Jenderal VOC yang memindahkan pusat perdagangan dari Ambon ke Jayakarta (Batavia) adalah...", opts: ["Pieter Both", "Jan Pieterszoon Coen", "Johan van Oldenbarnevelt", "Baron van Imhoff"], ans: 1 },
    { q: "31. Hak istimewa VOC untuk menebang tanaman rempah-rempah milik rakyat Maluku agar harga stabil disebut...", opts: ["Pelayaran Hongi", "Hak Ekstirpasi", "Contingenten", "Verplichte Leverantie"], ans: 1 },
    { q: "32. VOC resmi dibubarkan oleh pemerintah Belanda pada tanggal...", opts: ["31 Desember 1799", "17 Agustus 1945", "1 Januari 1800", "20 Mei 1908"], ans: 0 },
    { q: "33. Gubernur Jenderal yang membangun Jalan Raya Pos (Anyer–Panarukan) sepanjang ±1.000 km adalah...", opts: ["Thomas Stamford Raffles", "Herman Willem Daendels", "Johannes van den Bosch", "Janssens"], ans: 1 },
    { q: "34. Tokoh Inggris yang pernah memerintah Hindia Belanda (1811–1816) dan menulis buku 'History of Java' adalah...", opts: ["Lord Minto", "Thomas Stamford Raffles", "John Crawfurd", "William Farquhar"], ans: 1 },
    { q: "35. Sistem Tanam Paksa (Cultuurstelsel) yang dimulai pada tahun 1830 dicetuskan oleh...", opts: ["Douwes Dekker", "Johannes van den Bosch", "Van Deventer", "Daendels"], ans: 1 },
    { q: "36. Buku berjudul 'Max Havelaar' yang mengkritik kekejaman Tanam Paksa ditulis oleh...", opts: ["Van Deventer", "Eduard Douwes Dekker (Multatuli)", "Baron van Hoevell", "Snouck Hurgronje"], ans: 1 },
    { q: "37. Politik Etis (Trilogi Van Deventer) meliputi tiga program utama, yaitu...", opts: ["Irigasi, Imigrasi, Edukasi", "Gold, Glory, Gospel", "Ekonomi, Militer, Budaya", "Sandang, Pangan, Papan"], ans: 0 },
    { q: "38. Pemimpin perlawanan rakyat Maluku melawan Belanda pada tahun 1817 adalah...", opts: ["Sultan Baabullah", "Thomas Matulessy (Kapitan Pattimura)", "Christina Martha Tiahahu", "Sultan Nuku"], ans: 1 },
    { q: "39. Perang Padri di Sumatera Barat (1821–1837) dipimpin oleh...", opts: ["Sisingamangaraja XII", "Tuanku Imam Bonjol", "Teuku Umar", "Cut Nyak Dien"], ans: 1 },
    { q: "40. Perang Diponegoro (Perang Jawa) berlangsung pada tahun...", opts: ["1821–1837", "1825–1830", "1873–1904", "1846–1849"], ans: 1 },
    { q: "41. Taktik Belanda untuk mempersempit ruang gerak Pangeran Diponegoro dengan membangun benteng disebut...", opts: ["Devide et Impera", "Benteng Stelsel", "Cultuurstelsel", "Guerilla"], ans: 1 },
    { q: "42. Hak raja-raja Bali untuk merampas kapal yang terdampar di perairan Bali disebut...", opts: ["Puputan", "Tawan Karang", "Subak", "Ngaben"], ans: 1 },
    { q: "43. Pemimpin perlawanan rakyat Tapanuli (Batak) yang gugur pada tahun 1907 adalah...", opts: ["Tuanku Tambusai", "Sisingamangaraja XII", "Raja Tiang Alam", "Teuku Cik Di Tiro"], ans: 1 },
    { q: "44. Pahlawan wanita dari Aceh yang terus berjuang melawan Belanda setelah suaminya Teuku Umar gugur adalah...", opts: ["Cut Meutia", "Cut Nyak Dien", "Martha Christina Tiahahu", "Nyi Ageng Serang"], ans: 1 },
    { q: "45. Organisasi pergerakan nasional pertama di Indonesia yang berdiri pada 20 Mei 1908 adalah...", opts: ["Sarekat Islam", "Budi Utomo", "Indische Partij", "Perhimpunan Indonesia"], ans: 1 },
    { q: "46. Tokoh penggagas berdirinya organisasi Budi Utomo adalah...", opts: ["Dr. Sutomo", "Dr. Wahidin Sudirohusodo", "HOS Cokroaminoto", "Ki Hajar Dewantara"], ans: 1 },
    { q: "47. Tanggal 20 Mei diperingati bangsa Indonesia sebagai Hari...", opts: ["Pendidikan Nasional", "Kebangkitan Nasional", "Sumpah Pemuda", "Pahlawan"], ans: 1 },
    { q: "48. Organisasi Sarekat Dagang Islam (SDI) didirikan di Solo pada tahun 1911 oleh...", opts: ["HOS Cokroaminoto", "Haji Samanhudi", "KH Ahmad Dahlan", "KH Hasyim Asy'ari"], ans: 1 },
    { q: "49. Tiga Serangkai pendiri Indische Partij tahun 1912 adalah...", opts: ["Soekarno, Hatta, Sjahrir", "Douwes Dekker, Cipto Mangunkusumo, Suwardi Suryaningrat", "Sutomo, Wahidin, Gunawan", "Cokroaminoto, Samanhudi, Agus Salim"], ans: 1 },
    { q: "50. Tulisan kritis Suwardi Suryaningrat yang mengecam perayaan 100 tahun kemerdekaan Belanda berjudul...", opts: ["Indonesia Menggugat", "Als Ik Eens Nederlander Was", "Max Havelaar", "Habis Gelap Terbitlah Terang"], ans: 1 },
    { q: "51. Perguruan Taman Siswa didirikan pada 3 Juli 1922 oleh...", opts: ["KH Ahmad Dahlan", "Ki Hajar Dewantara", "Mohammad Syafei", "Dewi Sartika"], ans: 1 },
    { q: "52. Partai Nasional Indonesia (PNI) didirikan pada 4 Juli 1927 dengan ketua pertama...", opts: ["Mohammad Hatta", "Ir. Soekarno", "Sutan Sjahrir", "Dr. Cipto Mangunkusumo"], ans: 1 },
    { q: "53. Pidato pembelaan Ir. Soekarno di depan pengadilan kolonial Belanda di Bandung tahun 1930 berjudul...", opts: ["Lahirnya Pancasila", "Indonesia Menggugat", "Menuju Indonesia Merdeka", "Di Bawah Bendera Revolusi"], ans: 1 },
    { q: "54. Kongres Pemuda II yang melahirkan Sumpah Pemuda dilaksanakan pada tanggal...", opts: ["20 Mei 1908", "28 Oktober 1928", "17 Agustus 1945", "10 November 1945"], ans: 1 },
    { q: "55. Ketua panitia Kongres Pemuda II tahun 1928 adalah...", opts: ["Muhammad Yamin", "Sugondo Djojopuspito", "Wage Rudolf Supratman", "Amir Sjarifuddin"], ans: 1 },
    { q: "56. Lagu kebangsaan 'Indonesia Raya' pertama kali diperdengarkan dengan biola pada Kongres Pemuda II oleh...", opts: ["Ismail Marzuki", "Wage Rudolf Supratman", "C. Simanjuntak", "Kusbini"], ans: 1 },
    { q: "57. Jepang pertama kali mendarat di Indonesia pada Januari 1942 di wilayah...", opts: ["Batavia", "Tarakan (Kalimantan Timur)", "Surabaya", "Palembang"], ans: 1 },
    { q: "58. Belanda menyerah tanpa syarat kepada Jepang di Indonesia melalui Perjanjian...", opts: ["Linggarjati", "Kalijati", "Renville", "Roem-Royen"], ans: 1 },
    { q: "59. Organisasi propaganda Jepang yang memiliki semboyan Jepang Cahaya, Pelindung, dan Pemimpin Asia adalah...", opts: ["Putera", "Gerakan 3A", "Jawa Hokokai", "PETA"], ans: 1 },
    { q: "60. Empat Serangkai pemimpin Pusat Tenaga Rakyat (Putera) adalah...", opts: ["Soekarno, Hatta, Ki Hajar Dewantara, KH Mas Mansyur", "Soekarno, Hatta, Sjahrir, Amir Sjarifuddin", "Soekarno, Yamin, Soepomo, Subardjo", "Hatta, Agus Salim, Natsir, Roem"], ans: 0 },
    { q: "61. Organisasi semimiliter yang dibentuk Jepang untuk melatih pemuda berusia 14–22 tahun adalah...", opts: ["Keibodan", "Seinendan", "Fujinkai", "Heiho"], ans: 1 },
    { q: "62. Pemberontakan tentara PETA terhadap Jepang di Blitar pada 14 Februari 1945 dipimpin oleh...", opts: ["Sudirman", "Supriyadi", "Gatot Subroto", "Ahmad Yani"], ans: 1 },
    { q: "63. Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan Indonesia (BPUPKI) diketuai oleh...", opts: ["Ir. Soekarno", "Dr. Radjiman Wedyodiningrat", "Drs. Moh. Hatta", "Mr. Soepomo"], ans: 1 },
    { q: "64. Istilah 'Pancasila' pertama kali dikemukakan oleh Ir. Soekarno dalam sidang BPUPKI pada tanggal...", opts: ["29 Mei 1945", "1 Juni 1945", "22 Juni 1945", "18 Agustus 1945"], ans: 1 },
    { q: "65. Rumusan dasar negara yang dihasilkan oleh Panitia Sembilan pada 22 Juni 1945 dikenal dengan nama...", opts: ["Dasasila Bandung", "Piagam Jakarta (Jakarta Charter)", "Tritura", "Nawaksara"], ans: 1 },
    { q: "66. PPKI dibentuk pada tanggal 7 Agustus 1945 sebagai pengganti BPUPKI dengan ketua...", opts: ["Radjiman Wedyodiningrat", "Ir. Soekarno", "Drs. Moh. Hatta", "Ahmad Subardjo"], ans: 1 },
    { q: "67. Dua kota di Jepang yang dijatuhi bom atom oleh Sekutu pada Agustus 1945 adalah...", opts: ["Tokyo dan Osaka", "Hiroshima dan Nagasaki", "Kyoto dan Yokohama", "Sapporo dan Kobe"], ans: 1 },
    { q: "68. Tujuan golongan pemuda membawa Soekarno dan Hatta ke Rengasdengklok pada 16 Agustus 1945 adalah...", opts: ["Menghindari serangan Sekutu", "Menjauhkan keduanya dari pengaruh Jepang agar segera memproklamasikan kemerdekaan", "Menyusun kabinet pertama", "Menemui panglima PETA"], ans: 1 },
    { q: "69. Naskah teks Proklamasi Kemerdekaan Indonesia dirumuskan di rumah...", opts: ["Ir. Soekarno", "Laksamana Tadashi Maeda", "Ahmad Subardjo", "Drs. Moh. Hatta"], ans: 1 },
    { q: "70. Tokoh yang mengetik naskah Proklamasi Kemerdekaan Indonesia adalah...", opts: ["B.M. Diah", "Sayuti Melik", "Sukarni", "Wikana"], ans: 1 },
    { q: "71. Bendera Merah Putih yang dikibarkan saat Proklamasi 17 Agustus 1945 dijahit oleh...", opts: ["Kartini", "Fatmawati", "Inggit Garnasih", "Rahmawati"], ans: 1 },
    { q: "72. Dua tokoh pengibar bendera Merah Putih pada upacara Proklamasi 17 Agustus 1945 adalah...", opts: ["Sukarni dan Wikana", "Latief Hendraningrat dan Suhud", "Sayuti Melik dan B.M. Diah", "Sudirman dan Nasution"], ans: 1 },
    { q: "73. Sidang PPKI tanggal 18 Agustus 1945 menghasilkan keputusan penting, salah satunya...", opts: ["Membentuk 12 kementerian", "Mengesahkan UUD 1945 serta memilih Soekarno-Hatta sebagai Presiden dan Wakil Presiden", "Membentuk BKR", "Membagi Indonesia menjadi 8 provinsi"], ans: 1 },
    { q: "74. Pertempuran 10 November 1945 di Surabaya dipicu oleh tewasnya pemimpin pasukan Inggris bernama...", opts: ["Letjen Sir Philip Christison", "Brigjen A.W.S. Mallaby", "Mayor Jenderal Mansergh", "Lord Killearn"], ans: 1 },
    { q: "75. Tokoh pemuda yang membakar semangat arek-arek Suroboyo melalui pidato radio adalah...", opts: ["Gubernur Suryo", "Bung Tomo (Sutomo)", "Sungkonoo", "Moestopo"], ans: 1 },
    { q: "76. Taktik perang gerilya 'Supit Urang' dalam Pertempuran Ambarawa dipimpin oleh...", opts: ["Letkol Isdiman", "Kolonel Sudirman", "Kolonel Gatot Subroto", "Mayor Suharto"], ans: 1 },
    { q: "77. Peristiwa pembumihangusan kota Bandung bagian selatan pada 24 Maret 1946 dikenal sebagai...", opts: ["Puputan Margarana", "Bandung Lautan Api", "Medan Area", "Palagan Ambarawa"], ans: 1 },
    { q: "78. Pemimpin pasukan Ciung Wanara yang gugur dalam pertempuran Puputan Margarana di Bali adalah...", opts: ["I Gusti Ketut Jelantik", "I Gusti Ngurah Rai", "Ida Anak Agung Gde Agung", "I Wayan Dipta"], ans: 1 },
    { q: "79. Perundingan antara Indonesia dan Belanda di Kuningan, Jawa Barat pada November 1946 disebut Perjanjian...", opts: ["Renville", "Linggarjati", "Roem-Royen", "KMB"], ans: 1 },
    { q: "80. Perjanjian Renville pada Januari 1948 dilaksanakan di atas kapal perang milik negara...", opts: ["Inggris", "Amerika Serikat", "Belanda", "Australia"], ans: 1 },
    { q: "81. Ketika Yogyakarta diduduki Belanda saat Agresi Militer II (19 Desember 1948), dibentuk PDRI di Bukittinggi yang dipimpin oleh...", opts: ["Mohammad Natsir", "Sjafruddin Prawiranegara", "Assaat", "Agus Salim"], ans: 1 },
    { q: "82. Serangan Umum 1 Maret 1949 di Yogyakarta bertujuan untuk menunjukkan kepada dunia internasional bahwa...", opts: ["Belanda telah kalah total", "TNI dan Republik Indonesia masih ada dan kuat", "Ibu kota dipindah ke Jakarta", "PBB memihak Belanda"], ans: 1 },
    { q: "83. Konferensi Meja Bundar (KMB) yang menghasilkan pengakuan kedaulatan Indonesia dilaksanakan di kota...", opts: ["Amsterdam", "Den Haag", "Rotterdam", "Utrecht"], ans: 1 },
    { q: "84. Pengakuan kedaulatan Indonesia oleh Belanda secara resmi terjadi pada tanggal...", opts: ["17 Agustus 1945", "27 Desember 1949", "17 Agustus 1950", "5 Juli 1959"], ans: 1 },
    { q: "85. Pemberontakan PKI di Madiun pada tahun 1948 dipimpin oleh...", opts: ["D.N. Aidit", "Musso dan Amir Sjarifuddin", "Semaun", "Tan Malaka"], ans: 1 },
    { q: "86. Gerakan Darul Islam/Tentara Islam Indonesia (DI/TII) di Jawa Barat dipimpin oleh...", opts: ["Kahar Muzakkar", "Sekarmadji Maridjan Kartosoewirjo", "Daud Beureueh", "Amir Fatah"], ans: 1 },
    { q: "87. Konferensi Asia-Afrika (KAA) pertama kali diselenggarakan pada April 1955 di kota...", opts: ["Jakarta", "Bandung", "Bogor", "Surabaya"], ans: 1 },
    { q: "88. Pemilihan Umum (Pemilu) pertama di Indonesia diselenggarakan pada tahun...", opts: ["1950", "1955", "1959", "1971"], ans: 1 },
    { q: "89. Dekrit Presiden yang menandai berakhirnya Demokrasi Liberal dan kembalinya ke UUD 1945 dikeluarkan pada tanggal...", opts: ["17 Agustus 1950", "5 Juli 1959", "11 Maret 1966", "21 Mei 1998"], ans: 1 },
    { q: "90. Operasi militer Indonesia untuk membebaskan Irian Barat dari pendudukan Belanda pada tahun 1961 disebut...", opts: ["Dwikora", "Trikora", "Seroja", "Merdeka"], ans: 1 },
    { q: "91. Peristiwa penculikan dan pembunuhan para perwira tinggi TNI AD pada 30 September 1965 dikenal sebagai...", opts: ["APRA", "G30S/PKI", "PRRI/Permesta", "RMS"], ans: 1 },
    { q: "92. Tiga Tuntutan Rakyat (Tritura) yang disuarakan mahasiswa pada awal tahun 1966 berisi tuntutan berikut, KECUALI...", opts: ["Bubarkan PKI", "Bersihkan kabinet dari unsur G30S/PKI", "Turunkan harga barang", "Bubarkan DPR-GR"], ans: 3 },
    { q: "93. Surat Perintah Sebelas Maret (Supersemar) tahun 1966 diberikan oleh Presiden Soekarno kepada...", opts: ["Jenderal A.H. Nasution", "Letjen Soeharto", "Sri Sultan Hamengkubuwono IX", "Adam Malik"], ans: 1 },
    { q: "94. Indonesia menjadi salah satu negara pendiri ASEAN pada tanggal 8 Agustus 1967 di kota...", opts: ["Jakarta", "Bangkok", "Kuala Lumpur", "Manila"], ans: 1 },
    { q: "95. Menteri Luar Negeri Indonesia yang menandatangani Deklarasi Bangkok pendirian ASEAN adalah...", opts: ["Ali Alatas", "Adam Malik", "Mochtar Kusumaatmadja", "Subandrio"], ans: 1 },
    { q: "96. Program pembangunan jangka panjang pada masa Orde Baru yang dilaksanakan secara bertahap setiap 5 tahun disebut...", opts: ["Rencana Pembangunan Semesta", "Pelita (Pembangunan Lima Tahun)", "MP3EI", "Propenas"], ans: 1 },
    { q: "97. Gerakan mahasiswa pada tahun 1998 menuntut perubahan sistem pemerintahan yang dikenal dengan istilah era...", opts: ["Orde Lama", "Reformasi", "Demokrasi Terpimpin", "Republik Serikat"], ans: 1 },
    { q: "98. Presiden Soeharto menyatakan berhenti dari jabatannya sebagai Presiden RI pada tanggal...", opts: ["12 Mei 1998", "21 Mei 1998", "17 Agustus 1998", "20 Oktober 1999"], ans: 1 },
    { q: "99. Tokoh yang menggantikan Soeharto menjadi Presiden ke-3 Republik Indonesia adalah...", opts: ["Abdurrahman Wahid", "B.J. Habibie", "Megawati Soekarnoputri", "Amien Rais"], ans: 1 },
    { q: "100. Pemilihan Presiden dan Wakil Presiden Indonesia secara langsung oleh rakyat untuk pertama kalinya dilaksanakan pada tahun...", opts: ["1999", "2004", "2009", "2014"], ans: 1 }
];

// Variabel Status Permainan
let soalSesiIni = [];
let indeksSoalSekarang = 0;
let skor = 0;
let jumlahBenar = 0;
let jumlahSalah = 0;
const JUMLAH_SOAL_PER_SESI = 10; // Ubah ke 100 jika ingin menampilkan seluruh 100 soal sekaligus

// Elemen DOM Layar
const homeScreen = document.getElementById("home-screen");
const instructionScreen = document.getElementById("instruction-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");

// Elemen DOM Tombol & Tampilan
const startBtn = document.getElementById("start-btn");
const instructionBtn = document.getElementById("instruction-btn");
const backHomeBtn = document.getElementById("back-home-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");

const questionNumberEl = document.getElementById("question-number");
const totalQuestionsEl = document.getElementById("total-questions");
const currentScoreEl = document.getElementById("current-score");
const progressFillEl = document.getElementById("progress-fill");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const feedbackBoxEl = document.getElementById("feedback-box");
const feedbackTextEl = document.getElementById("feedback-text");

// Fungsi Navigasi Layar
function tampilkanLayar(layarAktif) {
    [homeScreen, instructionScreen, gameScreen, resultScreen].forEach(screen => {
        screen.classList.remove("active");
    });
    layarAktif.classList.add("active");
}

// Fungsi Mengacak Array (Fisher-Yates Shuffle)
function acakArray(array) {
    const salinan = [...array];
    for (let i = salinan.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [salinan[i], salinan[j]] = [salinan[j], salinan[i]];
    }
    return salinan;
}

// Memulai Permainan
function mulaiGame() {
    soalSesiIni = acakArray(bankSoal).slice(0, JUMLAH_SOAL_PER_SESI);
    indeksSoalSekarang = 0;
    skor = 0;
    jumlahBenar = 0;
    jumlahSalah = 0;

    currentScoreEl.textContent = skor;
    totalQuestionsEl.textContent = JUMLAH_SOAL_PER_SESI;
    tampilkanLayar(gameScreen);
    muatSoal();
}

// Menampilkan Soal ke Layar
function muatSoal() {
    const dataSoal = soalSesiIni[indeksSoalSekarang];
    const nomorTampil = indeksSoalSekarang + 1;

    questionNumberEl.textContent = nomorTampil;
    progressFillEl.style.width = `${(nomorTampil / JUMLAH_SOAL_PER_SESI) * 100}%`;
    
    // Menghapus nomor asli soal agar rapi saat diacak
    const teksBersih = dataSoal.q.replace(/^\d+\.\s*/, "");
    questionTextEl.textContent = `${nomorTampil}. ${teksBersih}`;

    // Reset feedback dan tombol lanjut
    feedbackBoxEl.classList.add("hidden");
    feedbackBoxEl.classList.remove("is-correct", "is-wrong");
    nextBtn.classList.add("hidden");
    optionsContainerEl.innerHTML = "";

    const labelHuruf = ["A", "B", "C", "D"];
    dataSoal.opts.forEach((pilihan, index) => {
        const btn = document.createElement("button");
        btn.classList.add("option-btn");
        btn.textContent = `${labelHuruf[index]}. ${pilihan}`;
        btn.addEventListener("click", () => cekJawaban(index, btn));
        optionsContainerEl.appendChild(btn);
    });
}

// Memeriksa Jawaban Pemain
function cekJawaban(indeksPilihan, tombolDiklik) {
    const dataSoal = soalSesiIni[indeksSoalSekarang];
    const semuaTombol = optionsContainerEl.querySelectorAll(".option-btn");

    // Nonaktifkan semua tombol setelah menjawab
    semuaTombol.forEach(btn => btn.disabled = true);

    if (indeksPilihan === dataSoal.ans) {
        tombolDiklik.classList.add("correct");
        skor += 10;
        jumlahBenar++;
        currentScoreEl.textContent = skor;
        
        feedbackTextEl.textContent = "Benar! Jawabanmu tepat (+10 Poin).";
        feedbackBoxEl.classList.add("is-correct");
    } else {
        tombolDiklik.classList.add("wrong");
        semuaTombol[dataSoal.ans].classList.add("correct");
        jumlahSalah++;

        const jawabanBenarTeks = dataSoal.opts[dataSoal.ans];
        feedbackTextEl.textContent = `Salah! Jawaban yang benar adalah: ${jawabanBenarTeks}.`;
        feedbackBoxEl.classList.add("is-wrong");
    }

    feedbackBoxEl.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = (indeksSoalSekarang === JUMLAH_SOAL_PER_SESI - 1) 
        ? "Lihat Hasil Akhir" 
        : "Soal Berikutnya";
}

// Lanjut ke Soal Berikutnya atau Hasil Akhir
function soalBerikutnya() {
    indeksSoalSekarang++;
    if (indeksSoalSekarang < JUMLAH_SOAL_PER_SESI) {
        muatSoal();
    } else {
        tampilkanHasil();
    }
}

// Menampilkan Halaman Hasil Akhir
function tampilkanHasil() {
    tampilkanLayar(resultScreen);
    document.getElementById("final-score").textContent = skor;
    document.getElementById("correct-count").textContent = jumlahBenar;
    document.getElementById("wrong-count").textContent = jumlahSalah;

    const resultMessageEl = document.getElementById("result-message");
    if (skor >= 80) {
        resultMessageEl.textContent = "Luar biasa! Pengetahuan sejarah Indonesiamu sangat mengagumkan.";
    } else if (skor >= 50) {
        resultMessageEl.textContent = "Bagus! Terus berlatih untuk menguasai lebih banyak peristiwa sejarah.";
    } else {
        resultMessageEl.textContent = "Jangan menyerah! Ayo coba lagi untuk memperdalam wawasan sejarahmu.";
    }
}

// Event Listeners
startBtn.addEventListener("click", mulaiGame);
instructionBtn.addEventListener("click", () => tampilkanLayar(instructionScreen));
backHomeBtn.addEventListener("click", () => tampilkanLayar(homeScreen));
nextBtn.addEventListener("click", soalBerikutnya);
restartBtn.addEventListener("click", mulaiGame);
homeBtn.addEventListener("click", () => tampilkanLayar(homeScreen));