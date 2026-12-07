// ============================================================
// KONTEN WEBSITE — A Gala Mandopop Evening (data asli event)
// ============================================================

export const event = {
  name: "A Gala Mandopop Evening",
  nameEn: "A Celebration of Mandopop Across Generations",
  organizer: "Color Asia Live",
  date: "Minggu, 24 Januari 2027",
  dateShort: "24 JAN 2027",
  venue: "NICE PIK 2",
  city: "Jakarta",
  imlekNote:
    "Digelar menjelang perayaan Imlek 2578 Kongzili pada 6 Februari 2027",
  ticketSaleDate: "8 Desember 2026",
  ticketSaleTime: "11.59 AM WIB",
  ticketSaleISO: "2026-12-08T11:59:00+07:00",
  ticketPartner: "ADDTix (addtix.id)",
  ticketUrl: "/purchase.html",
  social: {
    instagram: "https://instagram.com/colorasialive",
    facebook: "https://facebook.com/colorasialive",
    tiktok: "https://tiktok.com/@colorasialive",
    handle: "@colorasialive",
  },
};

export const news = {
  place: "Jakarta, 3 Desember 2026",
  lead:
    "Color Asia Live resmi mengumumkan konser “A Gala Mandopop Evening” yang akan digelar pada Minggu, 24 Januari 2027 di NICE PIK 2, Jakarta.",
  body: [
    "Konser ini menghadirkan tiga penyanyi Mandarin — Hai Lai A Mu, Nicholas Teo, dan Desy Huang — dalam perayaan lagu-lagu Mandopop lintas generasi.",
    "Digelar menjelang Imlek 2578 Kongzili pada 6 Februari 2027, konser ini dirancang sebagai ajang berkumpul bersama keluarga sekaligus bernostalgia melalui lagu-lagu Mandarin yang telah akrab di telinga berbagai generasi.",
    "“Musik menjadi sarana yang dapat menyatukan berbagai usia dan menghadirkan kehangatan dalam suasana perayaan Imlek,” ujar Managing Director Color Asia Live, David Ananda.",
    `Tiket untuk konser ini bisa didapatkan mulai 8 Desember 2026 pukul 11:59 WIB melalui laman dan aplikasi ADDTix serta website www.MandopopGala.com.`,
  ],
};

export type Artist = {
  name: string;
  hanzi: string;
  origin: string;
  image: string;
  bio: string[];
};

export const artists: Artist[] = [
  {
    name: "Hai Lai A Mu",
    hanzi: "海来阿木",
    origin: "Tiongkok",
    image: "/images/artist1.png",
    bio: [
      "Penyanyi dan penulis lagu asal Tiongkok yang dikenal lewat karya-karya bernuansa kehidupan sehari-hari serta karakter vokalnya yang kuat.",
      "Sejumlah lagunya seperti “Fifty Years Later”, “Farewell, My Friend”, dan “Three Lives, Three Blessings” telah populer di berbagai kalangan. Ia juga tiga kali tampil di panggung CMG Spring Festival Gala dan telah membawa tur konser “Better to Meet in Person” ke 41 kota dengan lebih dari 48 pertunjukan.",
    ],
  },
  {
    name: "Nicholas Teo",
    hanzi: "张栋梁",
    origin: "Kuching, Malaysia — berbasis di Taiwan",
    image: "/images/artist2.png",
    bio: [
      "Penyanyi pop Mandarin asal Kuching, Malaysia, yang berbasis di Taiwan. Namanya dikenal luas lewat lagu-lagu seperti “Ji Mo Na Me Duo”, “Cuo Ai”, dan “Bei Ji Xing De Yan Lei”.",
      "Setelah terakhir menggelar tur “From Now On” di Malaysia, Singapura, dan Indonesia pada 2008, kehadirannya kembali di Jakarta menjadi salah satu momen yang dinantikan penggemar Mandopop Tanah Air.",
    ],
  },
  {
    name: "Desy Huang",
    hanzi: "黄家美",
    origin: "Pontianak, Indonesia",
    image: "/images/artist3.png",
    bio: [
      "Penyanyi Mandarin asal Pontianak yang telah meraih berbagai prestasi di kompetisi menyanyi internasional di Malaysia dan Singapura.",
      "Ia juga pernah menggelar konser tunggal Mandarin di Ciputra Artpreneur Jakarta pada 2023 yang meraih Rekor MURI. Desy sebelumnya tampil sebagai opening act konser Richie Ren di SICC pada 2025.",
    ],
  },
];

export const ticketCategories = [
  { name: "Super VVIP", note: "Termasuk snack & minuman" },
  { name: "Platinum", note: "Akses kursi roda tersedia" },
  { name: "Gold", note: "Area tribun" },
  { name: "Silver", note: "Area tribun" },
  { name: "Bronze", note: "Area tribun" },
  { name: "Green", note: "Area tribun" },
];

export type Term = { en: string; id: string };

export const ticketingTerms: Term[] = [
  {
    en: "Tickets are available exclusively only at ADDTix (addtix.id) and MandoPopGala.com. Tickets are only for admission to the A Gala MandoPop Evening. Please do not buy tickets from parties other than the mentioned ticketing outlets. The promoter is not responsible for any form of ticket fraud that is purchased at another party.",
    id: "Tiket tersedia secara eksklusif hanya di ADDTix (addtix.id) dan MandoPopGala.com. Tiket hanya untuk tiket masuk ke A Gala MandoPop Evening. Mohon untuk tidak membeli tiket dari pihak selain dari outlet tiket yang disebutkan. Promotor tidak bertanggung jawab atas segala bentuk penipuan tiket yang dibeli di pihak lain.",
  },
  {
    en: "Seating: for RSVP ticket inquiries, please contact +62 815 1187 3767 / +62 812 1800 5278 / +62 812 1222 5121. Super VVIP tickets include snacks and beverage. Gold, Silver, Bronze, and Green classes are located on the tribune level. The seating map is for illustration purposes only — actual seat locations may vary. Ticket prices exclude government tax, administration, and platform fees (20%). Wheelchair-accessible tickets are available in Platinum class.",
    id: "Ketentuan tempat duduk: untuk pertanyaan tiket RSVP, hubungi +62 815 1187 3767 / +62 812 1800 5278 / +62 812 1222 5121. Tiket Super VVIP sudah termasuk makanan ringan dan minuman. Kategori Gold, Silver, Bronze, dan Green berada di area tribun. Denah tempat duduk hanya ilustrasi — lokasi tempat duduk sebenarnya dapat berbeda. Harga tiket belum termasuk pajak pemerintah, biaya administrasi, dan biaya platform (20%). Tiket khusus pengguna kursi roda tersedia di kategori Platinum.",
  },
  {
    en: "It is a must to make your ticket purchase using a valid identity card (ID Card/KTP/SIM/Passport). Ticket purchases must use valid and correct data. Your ticket cannot be altered and/or modified after purchase is made.",
    id: "Pembelian tiket diwajibkan untuk menggunakan nama sesuai kartu identitas yang valid. Pastikan Anda melakukan pembelian tiket dengan data yang valid dan benar (ID Card/KTP/SIM/Passport). Tiket Anda tidak dapat diubah dan/atau dimodifikasi setelah pembelian dilakukan.",
  },
  {
    en: "There is a ticket limit of 8 per transaction.",
    id: "Setiap transaksi berlaku maksimal 8 tiket.",
  },
  {
    en: "Purchased tickets cannot be canceled and/or transferred to another party for any reason.",
    id: "Tiket yang sudah dibeli tidak dapat dibatalkan dan/atau dipindahtangankan dengan alasan apapun.",
  },
  {
    en: "Ticket prices exclude government tax, administration fees and platform fee (20%).",
    id: "Harga tiket tidak termasuk pajak pemerintah, biaya administrasi, dan biaya platform sebesar 20%.",
  },
  {
    en: "Ticket holders must show the original ticket to the event in order to enter the venue. Electronic Ticket (E-Voucher) will be exchanged with a physical ticket (if any) before entering the venue. Ticket holders will be updated accordingly.",
    id: "Penonton wajib menunjukkan tiket asli acara untuk memasuki area acara. Tiket Elektronik (E-Voucher) akan ditukarkan dengan tiket fisik (jika ada) sebelum acara. Pemegang tiket akan diinformasikan lebih lanjut.",
  },
  {
    en: "We will conduct an identity check prior to entering the venue. All audiences (including foreigners) are required to bring along your personal valid identity card or passport.",
    id: "Kami akan melakukan pemeriksaan identitas sebelum Anda memasuki area acara. Anda diwajibkan untuk membawa kartu identitas pribadi yang masih valid (termasuk penonton warga negara asing).",
  },
  {
    en: "All ticket holders must follow the terms and conditions written on the ticket and also the terms and conditions of entry into the event that have been determined by the promoter (including but not limited to the health protocols).",
    id: "Seluruh pemegang tiket harus mengikuti syarat dan ketentuan yang tertulis pada tiket dan/atau ketentuan acara (termasuk protokol kesehatan) yang berlaku.",
  },
  {
    en: "Tickets cannot be used for commercial purposes, including but not limited to prizes, competition, contests or sweepstakes. Tickets sold or used in breach of this condition may be cancelled without a refund, with the bearer of the ticket being refused admission, no exceptions.",
    id: "Tiket tidak bisa digunakan untuk keperluan komersial, termasuk untuk (dan tidak terbatas kepada) hadiah, kompetisi, kontes, atau undian. Tiket yang dijual atau digunakan tidak sesuai peraturan dapat dibatalkan tanpa pengembalian dana dan pemegang tiket akan ditolak masuk ke dalam area konser, tanpa terkecuali.",
  },
  {
    en: "All ticket sales are final. There are no refunds and no exchanges. Refunds will be given to the ticket holders if the event's status is declared as cancelled. If the event is cancelled, refunds will be given by the promoter and the respective ticketing outlet with procedures that will be announced accordingly. If the event is rescheduled and/or postponed, refund policy will be informed accordingly. Refund does not include ticketing admin fee and credit card convenience fee.",
    id: "Semua penjualan tiket adalah final. Tidak ada pengembalian ataupun penukaran tiket. Pengembalian dana akan diberikan kepada pemegang tiket jika status acara dinyatakan batal. Jika acara dibatalkan, pengembalian dana akan dilakukan oleh promotor dan outlet pembelian tiket dengan ketentuan yang akan diinformasikan lebih lanjut. Jika acara dijadwalkan ulang dan/atau diundur, kebijakan pengembalian dana akan diinformasikan lebih lanjut. Pengembalian dana tidak termasuk biaya administrasi tiket dan convenient fee kartu kredit.",
  },
  {
    en: "Children under 4 years old are prohibited from entering the concert area. Children over the age of 4 must have a ticket and must be accompanied by a parent/guardian with a ticket in the same category.",
    id: "Anak-anak di bawah usia 4 tahun dilarang memasuki area konser. Anak-anak di atas usia 4 tahun wajib memiliki tiket dan harus didampingi oleh orang tua/wali yang memiliki tiket dalam kategori yang sama.",
  },
  {
    en: "The promoter has the right to deny entry to the event and/or pull an audience out from the venue without a refund if any of the mentioned rules and regulations is/are violated.",
    id: "Promotor berhak untuk tidak mengizinkan Anda memasuki area acara dan/atau mengeluarkan Anda dari area acara tanpa pengembalian dana jika terjadi pelanggaran pada aturan dan ketentuan yang disebutkan.",
  },
  {
    en: "The audience attending the event is responsible for their personal risk. The promoter / sponsors / artists / organizers / management is not responsible for any medical condition of the audience which relates to a congenital disease.",
    id: "Penonton yang menghadiri acara bertanggung jawab atas risiko pribadi masing-masing. Promotor / sponsor / artis / manajemen tidak bertanggung jawab atas segala kondisi medis penonton yang merupakan bentuk penyakit bawaan.",
  },
  {
    en: "Organizers have the right to change, add or modify all provisions mentioned in the Terms and Conditions without prior notice. By purchasing tickets to A Gala MandoPop Evening, you have agreed to the applicable Terms and Conditions.",
    id: "Penyelenggara memiliki hak untuk mengubah ataupun menambahkan syarat-syarat dalam Syarat & Ketentuan tanpa pemberitahuan terlebih dahulu. Dengan membeli tiket untuk A Gala MandoPop Evening, Anda telah menyetujui semua Syarat dan Ketentuan yang berlaku.",
  },
];

export const eventTerms: Term[] = [
  {
    en: "The Promoter has the right to inspect bags, clothing, and/or other luggage at the entrance to the event and/or inside the venue.",
    id: "Promotor berhak untuk melakukan pemeriksaan pada tas, pakaian, dan/atau barang bawaan lainnya di pintu masuk acara dan/atau di dalam tempat acara.",
  },
  {
    en: "The audiences are obliged to follow the rules and directions given by the event staff and officials.",
    id: "Penonton wajib untuk mengikuti peraturan dan arahan yang diberikan oleh staff dan petugas acara.",
  },
  {
    en: "The promoter is not responsible for any items and/or property that are lost and/or damaged during the event.",
    id: "Promotor tidak bertanggung jawab atas segala barang dan/atau properti yang hilang dan/atau rusak selama acara.",
  },
  {
    en: "Non-authorized professional recording equipment (professional cameras, video and audio recording devices, including 'GoPro' style devices and tablets), for unauthorized people/journalist without accredited badge.",
    id: "Alat perekam profesional (kamera profesional, alat perekam video dan suara, termasuk perangkat sejenis GoPro dan tablet) yang tidak resmi / wartawan yang tidak sah tanpa ID khusus dari penyelenggara.",
  },
  {
    en: "Liquids, alcohol, cigarettes and banned substances including outside food and drink.",
    id: "Cairan, alkohol, segala jenis rokok, dan barang-barang terlarang lainnya termasuk makanan dan minuman dari luar.",
  },
  {
    en: "Pyrotechnic items or explosives including fireworks, candles, lighters. Flammable material including alcohol, gasoline, kerosene, pressurized cologne.",
    id: "Benda piroteknik atau eksplosif termasuk kembang api, lilin atau korek api. Bahan mudah terbakar termasuk alkohol, bensin, minyak tanah, cologne bertekanan.",
  },
  {
    en: "Dangerous or potentially hazardous objects, including but not limited to sports items, weapons, knives, guns, laser devices, iron bar, wooden bar, sharp object or material, helmets, metal/plastic knuckles, self-defense spray (tear, pepper-spray), stun guns or any electric shock devices.",
    id: "Benda berbahaya atau berpotensi berbahaya termasuk namun tidak terbatas pada item olahraga, senjata, pisau, senjata api, perangkat laser, batang besi, bilah kayu, benda atau bahan tajam, helm, knuckle besi/plastik, semprotan pertahanan diri (gas air mata, pepper-spray), senjata kejut listrik atau perangkat sengatan listrik lainnya.",
  },
  {
    en: "Any suspicious casual objects which can be used as a weapon or projectile including tools, chemicals, suspicious powder, umbrellas, selfie sticks, and other poles or tripods.",
    id: "Benda-benda kasual yang mencurigakan yang bisa dijadikan senjata atau proyektil termasuk peralatan, bahan kimia, bubuk mencurigakan, payung, tongkat selfie dan jenis-jenis tiang atau tripod lainnya.",
  },
];

export const contacts = [
  {
    title: "Ticketing",
    lines: [
      "INONK: +62 815 1187 3767",
      "FELICIA: +62 812 1800 5278",
      "RENASYA: +62 812 1222 5121",
    ],
  },
  {
    title: "Customer Care (09.00–21.00)",
    lines: ["+62 815 1187 3767 (WA Only)", "+62 821 2599 9908", "care@colorasialive.com"],
  },
  {
    title: "Public & Media Relations",
    lines: ["RIZKY: +62 812 9962 9379"],
  },
  {
    title: "Sponsorship Inquiry",
    lines: [
      "MARCOS: +62 811 1082 461",
      "JOEY: +62 812 929 8788",
      "DAVID: +62 815 8811 236",
    ],
  },
];
