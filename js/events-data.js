// =========================================================================
// GUDANG DATA EVENT LAMPUNG GALLERY — FOKUS KONSER UTAMA 2026
// 100% Siap Migrasi ke Admin Supabase (Event non-konser tinggal tambah di array ini)
// =========================================================================

window.LG_EVENTS = [
    // 1. RAIM LAODE — AMAZING MUHARRAM 15 (GSG UNIVERSITAS LAMPUNG)
    {
        id: "raim-laode-amazing-muharram-lampung",
        codePrefix: "RLD",
        title: "Raim Laode — Amazing Muharram 15",
        category: "Konser & Musik",
        isBannerSlider: true,
        isFeatured: true,
        hasStageMap: true,
        isFree: false,
        badge: "Special Show • Unila",
        dateLabel: "Selasa, 10 Januari 2026",
        dateIso: "2026-01-10",
        timeLabel: "08.00 – 15.00 WIB",
        venue: "GSG Universitas Lampung, Bandar Lampung",
        city: "Bandar Lampung",
        mapUrl: "https://www.google.com/maps/search/GSG+Universitas+Lampung",
        organizer: "CintaQuran Foundation x Masbroo",
        socialHandle: "raimlaode",
        socialUrl: "https://www.instagram.com/raimlaode/",
        posterUrl: "images/posterlaode.jpeg",
        bannerUrl: "images/bannerlaode.jpeg",
        stageImageUrl: "images/stagelaode.jpeg",
        audioTitle: "Raim Laode — Dunia Yang Nanti",
        audioUrl: "audio/raimlaodev2.mp3",
        accentGradient: "from-[#1A1407] via-[#08332F] to-[#2B2108]",
        description: "Penampilan spesial Raim Laode dalam rangkaian Amazing Muharram 15 di GSG Universitas Lampung, Bandar Lampung, menghadirkan lagu-lagu penuh makna dan kisah inspiratif bersama host Irfan Hakim dan Ruben Onsu dengan pembagian nomor kursi teratur.",
        ticketExchangeInfo: [
            { day: "Pra-Acara — Senin, 09 Januari 2026", time: "10.00 – 18.00 WIB", place: "Lobby GSG Universitas Lampung, Bandar Lampung" },
            { day: "Hari H — Selasa, 10 Januari 2026", time: "07.00 – 09.00 WIB", place: "Booth Registrasi & Penukaran Tiket GSG Universitas Lampung" }
        ],
        lineupLabel: "Penampil & Host",
        lineup: ["Raim Laode", "Irfan Hakim (Host Off Air)", "Ruben Onsu (Host On Air)"],
        benefits: [
            "Nomor Kursi Teratur (All Seated Categories)",
            "Wristband Resmi Amazing Muharram 15",
            "Sesi Musik & Inspirasi Interaktif",
            "Akses Area Pameran & Mitra"
        ],
        tiers: [
            {
                id: "vip-seated",
                zoneKey: "vip",
                color: "#EAB308",
                name: "VIP (SEATED)",
                price: 200000,
                quota: 90,
                desc: "Benefit: Dekat Panggung, Merchandise Resmi, Sesi Foto Bersama."
            },
            {
                id: "platinum-seated",
                zoneKey: "platinum",
                color: "#3B82F6",
                name: "PLATINUM (SEATED)",
                price: 150000,
                quota: 160,
                desc: "Benefit: Area Tengah Lantai, Poster Resmi."
            },
            {
                id: "gold-tribun",
                zoneKey: "gold",
                color: "#8B5CF6",
                name: "GOLD (TRIBUN)",
                price: 100000,
                quota: 220,
                desc: "Benefit: Area Tribun Bawah, Pemandangan Jelas."
            },
            {
                id: "silver-tribun",
                zoneKey: "silver",
                color: "#0D9488",
                name: "SILVER (TRIBUN)",
                price: 60000,
                quota: 300,
                desc: "Benefit: Area Tribun Atas, Hemat & Terjangkau."
            }
        ]
    },

    // THE GREAT JOURNEY OF NOAH — THE FINAL SHOW (28 FEBRUARI 2027 • STADION SUMPAH PEMUDA PKOR WAY HALIM)
    {
        id: "noah-the-great-journey-final-show-2027",
        codePrefix: "NOH",
        title: "The Great Journey of NOAH — The Final Show",
        category: "Konser & Musik",
        eventScale: "Event Besar",
        isBannerSlider: true,
        isFeatured: true,
        hasStageMap: true,
        isFree: false,
        badge: "The Final Show • 28 Feb",
        dateLabel: "Minggu, 28 Februari 2027",
        dateIso: "2027-02-28",
        timeLabel: "19.00 – 23.00 WIB",
        venue: "Stadion Sumpah Pemuda PKOR Way Halim, Bandar Lampung",
        city: "Bandar Lampung",
        mapUrl: "https://www.google.com/maps/search/Stadion+Sumpah+Pemuda+PKOR+Way+Halim+Bandar+Lampung",
        organizer: "ALOKA x Lampung Gallery",
        socialHandle: "noah_site",
        socialUrl: "https://www.instagram.com/noah_site/",
        posterUrl: "images/noahposter.jpeg",
        bannerUrl: "images/noahbanner.jpeg",
        stageImageUrl: "images/noahstage.jpeg",
        audioTitle: "NOAH — Separuh Aku",
        audioUrl: "audio/NOAH - Separuh Aku (Official Music Video).mp3",
        accentGradient: "from-[#06182C] via-[#0B3B60] to-[#08332F]",
        description: "Konser spesial tur perpisahan bertajuk 'The Great Journey of NOAH — The Final Show' di Stadion Sumpah Pemuda PKOR Way Halim, Bandar Lampung. Saksikan penampilan penuh nostalgia dari NOAH membawakan deretan lagu hits legendaris dengan tata panggung stadion megah, visual LED spektakuler, dan atmosfer penuh kenangan.",
        ticketExchangeInfo: [
            { day: "Early Exchange — Sabtu, 27 Februari 2027", time: "11.00 – 20.00 WIB", place: "Ticket Box Utama PKOR Way Halim, Bandar Lampung" },
            { day: "Hari H — Minggu, 28 Februari 2027", time: "13.00 – 20.00 WIB", place: "Loket Penukaran Gelang Stadion Sumpah Pemuda PKOR Way Halim" }
        ],
        lineupLabel: "Penampil Utama",
        lineup: ["NOAH", "Special Opening Act", "Full Stadium Lighting & Visual Show"],
        benefits: [
            "Wristband Resmi The Great Journey of NOAH",
            "Akses Masuk Sesuai Zona Kategori Tiket (Seated / Festival)",
            "Tata Suara & Visual LED Skala Stadion",
            "Tiket Resmi Eksklusif melalui Lampung Gallery"
        ],
        tiers: [
            {
                id: "premier-seated",
                zoneKey: "premier",
                color: "#EAB308",
                name: "PREMIER (SEATED)",
                price: 1500000,
                quota: 150,
                desc: "Benefit: Posisi Depan Panggung Utama, Kursi Bernomor, Official Merch & Jalur Masuk Prioritas."
            },
            {
                id: "vip-seated",
                zoneKey: "vip",
                color: "#38BDF8",
                name: "VIP (SEATED)",
                price: 950000,
                quota: 300,
                desc: "Benefit: Tempat Duduk Strategis Area Tengah Depan, Official Lanyard & Wristband."
            },
            {
                id: "festival-standing",
                zoneKey: "festival",
                color: "#8B5CF6",
                name: "FESTIVAL (STANDING)",
                price: 650000,
                quota: 800,
                desc: "Benefit: Area Standing Depan Panggung Utama dengan atmosfer energi konser penuh."
            },
            {
                id: "tribune-seated",
                zoneKey: "tribune",
                color: "#1E3A8A",
                name: "TRIBUNE (SEATED)",
                price: 350000,
                quota: 1200,
                desc: "Benefit: Tempat Duduk Tribun Stadion dengan pandangan menyeluruh ke arah panggung."
            }
        ]
    },


    // 2. GHEA INDRAWARI — RASI JIWA (15 DESEMBER 2026 • HALL EMERSIA HOTEL)
    {
        id: "ghea-indrawari-rasi-jiwa-2026",
        codePrefix: "GHI",
        title: "Ghea Indrawari — Rasi Jiwa",
        category: "Konser & Musik",
        isBannerSlider: true,
        isFeatured: true,
        hasStageMap: true,
        isFree: false,
        badge: "Intimate Concert • 15 Des",
        dateLabel: "Selasa, 15 Desember 2026",
        dateIso: "2026-12-15",
        timeLabel: "19.00 – 22.00 WIB",
        venue: "Hall Emersia Hotel, Bandar Lampung",
        city: "Bandar Lampung",
        mapUrl: "https://www.google.com/maps/search/Emersia+Hotel+Bandar+Lampung",
        organizer: "Rasi Jiwa Tour x Lampung Gallery",
        socialHandle: "gheaindrawari",
        socialUrl: "https://www.instagram.com/gheaindrawari/",
        posterUrl: "images/posterghea.jpeg",
        bannerUrl: "images/bannerghea.jpeg",
        stageImageUrl: "images/stageghea.jpeg",
        audioTitle: "Ghea Indrawari — 1000x",
        audioUrl: "audio/gheaindrawari-1000x.mp3",
        accentGradient: "from-[#0B1F3A] via-[#08332F] to-[#1E3A8A]",
        description: "Pertunjukan live eksklusif Ghea Indrawari bertajuk 'Rasi Jiwa' di Hall Emersia Hotel, Bandar Lampung. Nikmati nuansa panggung intim penuh emosi membawakan lagu-lagu andalan dalam tata cahaya bertema konstelasi bintang dengan nomor kursi teratur.",
        ticketExchangeInfo: [
            { day: "Early Exchange — Senin, 14 Desember 2026", time: "13.00 – 20.00 WIB", place: "Lobby Hall Emersia Hotel, Bandar Lampung" },
            { day: "Hari H — Selasa, 15 Desember 2026", time: "16.00 – 19.00 WIB", place: "Meja Registrasi & Penukaran Tiket Hall Emersia Hotel" }
        ],
        lineupLabel: "Penampil Utama",
        lineup: ["Ghea Indrawari", "Live Band Arrangement", "Special Opening Acoustic"],
        benefits: [
            "Nomor Kursi Teratur (All Seated Categories)",
            "Wristband Resmi Rasi Jiwa Live in Concert",
            "Spot Foto Bertema Konstelasi Bintang",
            "Jalur Masuk Tertib & Nyaman di Hall Emersia"
        ],
        tiers: [
            {
                id: "vip-seated",
                zoneKey: "vip",
                color: "#EAB308",
                name: "VIP (SEATED)",
                price: 350000,
                quota: 80,
                desc: "Benefit: Dekat Panggung, Official Merch, Group Photo."
            },
            {
                id: "platinum-seated",
                zoneKey: "platinum",
                color: "#3B82F6",
                name: "PLATINUM (SEATED)",
                price: 250000,
                quota: 140,
                desc: "Benefit: Tempat Duduk Strategis (Sisi Kiri & Kanan), Official Poster."
            },
            {
                id: "gold-seated",
                zoneKey: "gold",
                color: "#8B5CF6",
                name: "GOLD (SEATED)",
                price: 150000,
                quota: 160,
                desc: "Benefit: Tempat Duduk Area Tengah menghadap langsung ke panggung."
            },
            {
                id: "silver-seated",
                zoneKey: "silver",
                color: "#0D9488",
                name: "SILVER (SEATED)",
                price: 95000,
                quota: 220,
                desc: "Benefit: Tempat Duduk Area Belakang dengan tata suara penuh."
            }
        ]
    },

    // 4. THE 1975 — STILL... AT THEIR VERY BEST (14 FEBRUARI 2027)
    {
        id: "the-1975-jakarta-2027",
        codePrefix: "T75",
        title: "The 1975 — Still... At Their Very Best (Jakarta 2027)",
        category: "Konser & Musik",
        isBannerSlider: true,
        isFeatured: true,
        hasStageMap: true,
        isFree: false,
        badge: "Southeast Asia Tour • 14 Feb",
        dateLabel: "Minggu, 14 Februari 2027",
        dateIso: "2027-02-14",
        timeLabel: "19.00 – 23.00 WIB",
        venue: "Jakarta International Stadium (JIS)",
        city: "Jakarta",
        mapUrl: "https://www.google.com/maps/search/Jakarta+International+Stadium",
        organizer: "PK Entertainment & Third Eye Management",
        socialHandle: "the1975",
        socialUrl: "https://www.instagram.com/the1975/",
        posterUrl: "images/poster1975.jpeg",
        bannerUrl: "images/banner1975.jpeg",
        stageImageUrl: "images/stage1975.jpeg",
        audioTitle: "The 1975 — About You",
        audioUrl: "audio/The 1975 - About You .mp3",
        accentGradient: "from-[#090D16] via-[#08332F] to-[#111827]",
        description: "Tur Asia Tenggara 'Still... At Their Very Best 2027' dari band pop-rock asal Inggris, The 1975, tampil megah di Jakarta International Stadium (JIS) pada 14 Februari 2027 bersama PK Entertainment & Third Eye Management.",
        ticketExchangeInfo: [
            { day: "Day 1 — Sabtu, 13 Februari 2027", time: "10.00 – 21.00 WIB", place: "Main Lobby Jakarta International Stadium (JIS)" },
            { day: "Day 2 — Minggu, 14 Februari 2027", time: "11.00 – 20.00 WIB", place: "Ticket Box Gate Utama JIS, Jakarta Utara" }
        ],
        lineupLabel: "Lineup & Special Setlist",
        lineup: [
            "The 1975 (Matty Healy, Adam Hann, Ross MacDonald, George Daniel)",
            "Still... At Their Very Best Full Production Set",
            "Greatest Hits & Being Funny in a Foreign Language Era"
        ],
        benefits: [
            "Konser Tunggal Tur Southeast Asia 2027",
            "Gelang RFID & E-Ticket Terverifikasi",
            "Akses Official Tour Merchandise Booth",
            "Area Kuliner & Fasilitas Tribun Stadion"
        ],
        tiers: [
            {
                id: "vip-soundcheck",
                zoneKey: "vip",
                color: "#EAB308",
                name: "VIP SOUNDCHECK (Standing)",
                price: 3250000,
                quota: 150,
                desc: "Early Entry + Soundcheck Access + Official Merchandise Laminate tepat di depan Main Stage."
            },
            {
                id: "cat-1",
                zoneKey: "cat1",
                color: "#2563EB",
                name: "CAT 1 (Lower Tier Seated)",
                price: 2850000,
                quota: 300,
                desc: "Reserved Lower Tier Seating dengan jarak pandang dekat ke panggung + Official Tour Poster."
            },
            {
                id: "fest-a",
                zoneKey: "reguler",
                color: "#DC2626",
                name: "FESTIVAL A (Standing Front Pit)",
                price: 2450000,
                quota: 500,
                desc: "Front Pit General Admission tepat di belakang zona VIP Soundcheck."
            },
            {
                id: "cat-2",
                zoneKey: "cat2",
                color: "#0D9488",
                name: "CAT 2 (Upper Tier Seated)",
                price: 1850000,
                quota: 400,
                desc: "Reserved Upper Tier Seating dengan sudut pandang penuh ke seluruh tata panggung."
            },
            {
                id: "fest-b",
                zoneKey: "cat3",
                color: "#7C3AED",
                name: "FESTIVAL B (Standing Rear Pit)",
                price: 1450000,
                quota: 600,
                desc: "Rear Pit General Admission dengan pengalaman audio & visual stadion penuh."
            }
        ]
    },

    // 3. DEWA 19 FEATURING ALL STARS 2.0 (31 DESEMBER 2026)
    {
        id: "dewa-19-all-stars-lampung-2026",
        codePrefix: "D19",
        title: "Dewa 19 Featuring All Stars 2.0 — Lampung",
        category: "Konser & Musik",
        isBannerSlider: true,
        isFeatured: true,
        hasStageMap: true,
        isFree: false,
        badge: "New Year Eve • 31 Des",
        dateLabel: "Kamis, 31 Desember 2026",
        dateIso: "2026-12-31",
        timeLabel: "18.00 – 00.30 WIB",
        venue: "Lapangan PKOR Lampung (Way Halim)",
        city: "Bandar Lampung",
        mapUrl: "https://www.google.com/maps/search/PKOR+Way+Halim+Bandar+Lampung",
        organizer: "Dewa 19 All Stars x Lampung Gallery",
        socialHandle: "officialdewa19",
        socialUrl: "https://www.instagram.com/officialdewa19/",
        posterUrl: "images/posterdewa.jpeg",
        bannerUrl: "images/bannerdewa.jpeg",
        stageImageUrl: "images/stagedewa.png",
        audioTitle: "Dewa 19 — Separuh Nafas",
        audioUrl: "audio/dewa19-separuh-nafas.mp3",
        accentGradient: "from-[#111827] via-[#08332F] to-[#1F2937]",
        description: "Konser kolaborasi rock megah malam pergantian tahun di Lapangan PKOR Lampung! Dewa 19 bersama Ari Lasso, Virzha, dan Ello tampil satu panggung dengan musisi rock dunia: Eric Martin & Billy Sheehan (Mr.Big), Gary Cherone & Nuno Bettencourt (Extreme), John Waite (Bad English), Derek Sherinian, Dino Jelusick, serta Ron 'Bumblefoot' Thal.",
        ticketExchangeInfo: [
            { day: "Day 1 — Rabu, 30 Desember 2026", time: "10.00 – 21.00 WIB", place: "Atrium Mall Boemi Kedaton, Bandar Lampung" },
            { day: "Day 2 — Kamis, 31 Desember 2026", time: "11.00 – 21.00 WIB", place: "Gerbang Utama Lapangan PKOR Way Halim, Lampung" }
        ],
        lineupLabel: "Lineup Dewa 19 & Rock All Stars",
        lineup: [
            "Dewa 19", "Ari Lasso", "Virzha", "Ello",
            "Eric Martin & Billy Sheehan (Mr.Big)",
            "Gary Cherone & Nuno Bettencourt (Extreme)",
            "John Waite (Bad English)", "Derek Sherinian", "Dino Jelusick", "Ron Bumblefoot Thal"
        ],
        benefits: [
            "Konser Malam Tahun Baru & Firework Show",
            "Gelang RFID Eksklusif All Stars 2.0",
            "Akses Official Merchandise Shop",
            "Area Food & Beverage Resmi"
        ],
        tiers: [
            {
                id: "fest-a",
                zoneKey: "vip",
                color: "#EF4444",
                name: "FESTIVAL A1 / A2 (Front Standing)",
                price: 650000,
                quota: 250,
                desc: "Area berdiri paling depan dekat panggung utama + jalur masuk Fast-Track."
            },
            {
                id: "cat-1",
                zoneKey: "cat1",
                color: "#F97316",
                name: "CAT 1A / 1B (Tribun Samping Depan)",
                price: 550000,
                quota: 180,
                desc: "Area duduk tribun kiri/kanan dengan sudut pandang dekat ke panggung."
            },
            {
                id: "fest-b",
                zoneKey: "reguler",
                color: "#A1887F",
                name: "FESTIVAL B1 / B2 (Mid Standing)",
                price: 475000,
                quota: 400,
                desc: "Area berdiri tengah dengan tata suara langsung menghadap panggung utama."
            },
            {
                id: "cat-2",
                zoneKey: "cat2",
                color: "#1D4ED8",
                name: "CAT 2 (Tribun Tengah)",
                price: 375000,
                quota: 350,
                desc: "Area duduk tribun tengah menghadap penuh ke seluruh panggung & layar LED."
            },
            {
                id: "cat-3",
                zoneKey: "cat3",
                color: "#22C55E",
                name: "CAT 3A / 3B (Tribun Samping Luar)",
                price: 275000,
                quota: 450,
                desc: "Area tribun sayap kiri dan kanan dengan pandangan luas ke seluruh arena."
            },
            {
                id: "cat-4",
                zoneKey: "cat4",
                color: "#9F1239",
                name: "CAT 4 (Tribun Belakang)",
                price: 195000,
                quota: 600,
                desc: "Area tribun belakang penuh atmosfer konser akbar malam tahun baru."
            }
        ]
    },




    // KONSER — BERNADYA (LIVE PROJECT '26 LAMPUNG)
    {
        id: "bernadya-live-project-26-lampung",
        codePrefix: "BRN",
        title: "Bernadya — Live Project '26 Lampung",
        category: "Konser & Musik",
        isAnnouncement: false,
        isBannerSlider: true,
        isFeatured: true,
        hasStageMap: true,
        isFree: false,
        badge: "Konser Unggulan • Live Project '26",
        dateLabel: "Jum'at, 25 Desember 2026",
        dateIso: "2026-12-25",
        timeLabel: "19.00 WIB – Selesai",
        venue: "Lapangan PKOR Way Halim",
        city: "Bandar Lampung",
        mapUrl: "https://www.google.com/maps/search/Lapangan+PKOR+Way+Halim+Bandar+Lampung",
        organizer: "Live Project '26 x Lampung Gallery",
        contactPerson: "",
        whatsappUrl: "",
        socialHandle: "bernadyaribka",
        socialUrl: "https://www.instagram.com/bernadyaribka/",
        websiteUrl: "https://liveproject.id",
        posterUrl: "images/posterbernadya.jpeg",
        bannerUrl: "images/bannerbernadya.jpeg",
        stageImageUrl: "images/stagebernadya.jpeg",
        audioTitle: "Bernadya — Mungkin Mereka Tahu",
        audioUrl: "audio/bernadya.mp3",
        accentGradient: "from-[#1A2942] via-[#4A261B] to-[#08332F]",
        description: "Bernadya hadir di Lapangan PKOR Way Halim, Lampung pada 25 Desember 2026 dalam rangkaian Live Project '26. Nikmati penampilan intim penuh emosi bersama pilihan zona VIP (Seated), Platinum (Seated), Festival A (Standing), dan Festival B (Standing).",
        ticketExchangeInfo: [
            {
                day: "Penukaran Tiket — Jum'at, 25 Desember 2026",
                time: "12.00 – 18.30 WIB",
                place: "Ticket Box Resmi Lapangan PKOR Way Halim, Bandar Lampung"
            }
        ],
        lineupLabel: "Penampil Utama",
        lineup: [
            "Bernadya"
        ],
        benefits: [
            "E-Ticket Resmi Lampung Gallery",
            "Akses Masuk Sesuai Kategori Zona",
            "Benefit Eksklusif Sesuai Tier Tiket"
        ],
        tiers: [
            {
                id: "vip-seated",
                zoneKey: "vip",
                color: "#D4AF37",
                name: "VIP (SEATED)",
                price: 350000,
                quota: 150,
                desc: "Area depan panggung dengan kursi teratur (Baris A–Z), official merch, dan sesi foto."
            },
            {
                id: "platinum-seated",
                zoneKey: "platinum",
                color: "#2563EB",
                name: "PLATINUM (SEATED)",
                price: 250000,
                quota: 250,
                desc: "Tempat duduk strategis dengan kursi teratur (Baris A–Z) dan official poster."
            },
            {
                id: "festival-a-standing",
                zoneKey: "festival_a",
                color: "#E11D48",
                name: "FESTIVAL A (STANDING)",
                price: 150000,
                quota: 500,
                desc: "Area festival depan dekat catwalk."
            },
            {
                id: "festival-b-standing",
                zoneKey: "festival_b",
                color: "#059669",
                name: "FESTIVAL B (STANDING)",
                price: 95000,
                quota: 750,
                desc: "Area festival umum yang hemat dan seru."
            }
        ]
    },

    // 4. PENGUMUMAN — ISTIGHOSAH & TABLIGH AKBAR HARLAH KMNU UNILA KE-16
    {
        id: "tabligh-akbar-harlah-kmnu-unila-16",
        title: "Istighosah & Tabligh Akbar — Harlah KMNU Unila ke-16",
        category: "Religi & Tabligh Akbar",
        isAnnouncement: true,
        isBannerSlider: false,
        isFeatured: false,
        isFree: true,
        badge: "Pengumuman • Gratis",
        dateLabel: "Sabtu, 05 Desember 2026",
        dateIso: "2026-12-05",
        timeLabel: "19.30 WIB – Selesai",
        venue: "Masjid Al Wasi'i Universitas Lampung",
        city: "Bandar Lampung",
        mapUrl: "https://www.google.com/maps/search/Masjid+Al+Wasii+Universitas+Lampung",
        organizer: "KMNU Universitas Lampung",
        contactPerson: "Tazkia Ani Arfiani (0822-8048-7237)",
        whatsappUrl: "https://wa.me/6282280487237?text=Assalamu'alaikum%2C%20saya%20ingin%20bertanya%20terkait%20Istighosah%20%26%20Tabligh%20Akbar%20Harlah%20KMNU%20Unila%20ke-16",
        socialHandle: "kmnu.unila",
        socialUrl: "https://www.instagram.com/kmnu.unila/",
        websiteUrl: "https://kmnu-unila.org",
        speakers: [
            "Imam Istighosah: Kiai Ahmad Nasoha",
            "Penceramah: Ustadz Fathulloh"
        ],
        posterUrl: "images/tablighakbar.jpg",
        bannerUrl: "images/tablighakbar.jpg",
        accentGradient: "from-[#062C27] via-[#0B463F] to-[#135E54]",
        description: "Dalam rangka memperingati Hari Lahir KMNU Universitas Lampung ke-16 dengan tema 'Menguatkan Kepedulian, Menumbuhkan Pengabdian, dan Menapaki Jejak Perjuangan', kami mengundang seluruh keluarga besar KMNU dan masyarakat umum untuk hadir merajut ukhuwah dan doa bersama."
    },

    // 5. PENGUMUMAN — KULINER KRIYA JEMARI LAMPUNG 2026
    {
        id: "kuliner-kriya-jemari-lampung-2026",
        title: "Kuliner Kriya Jemari Lampung 2026",
        category: "Bazar & Kuliner",
        isAnnouncement: true,
        isBannerSlider: false,
        isFeatured: false,
        isFree: true,
        badge: "Bazar Kuliner • Gratis",
        dateLabel: "26 – 29 November 2026",
        dateIso: "2026-11-26",
        timeLabel: "08.00 – 22.00 WIB",
        venue: "Graha Wangsa, Bandar Lampung",
        city: "Bandar Lampung",
        mapUrl: "https://www.google.com/maps/search/Graha+Wangsa+Bandar+Lampung",
        organizer: "Dekranasda Provinsi Lampung x Kuliner Lampung Festival",
        contactPerson: "",
        whatsappUrl: "",
        socialHandle: "kulinerlampung",
        socialUrl: "https://www.instagram.com/kulinerlampung/",
        websiteUrl: "",
        speakers: [
            "Wefa", "RM Waygiham", "Bakso Malang", "Cendol House", "Yaminda's Kitchen",
            "Asinan Jago", "Rajawali Jajan", "Kedai Momika", "Pizza Kuy", "Sop Durian Abah 81",
            "Siomay Papa Gilang", "Bakso Goreng Berkah 89", "Mbok Dalan", "Moon Crepes", "UMKM Lampung",
            "Sale Drink", "Gohyong Sushimi", "Cuanki Bungkus", "Tekwan Kuah Merah", "Corn Rich BDL",
            "Bakso Judes BDL", "Pempek Kates BDL", "Cireng X Cimol Shaima", "Limau Indonesia",
            "Dimsum Geh", "Heya Treats", "Bolbi Lampung", "Belly Chicken Steak", "Banana CC"
        ],
        posterUrl: "images/kulinerkriyajemari.jpg",
        bannerUrl: "",
        accentGradient: "from-[#4A1215] via-[#2B190E] to-[#08332F]",
        description: "Menjalin Rasa Kriya Nusantara — Puluhan tenant kuliner siap meramaikan Kuliner Kriya Jemari Lampung 2026 di Graha Wangsa! Saatnya berburu makanan favorit, jajan sepuasnya, dan nikmati keseruannya bersama keluarga maupun teman. Didukung oleh Dekranasda Lampung, Bank Lampung, Bukit Asam, Bank Indonesia, dan OJK."
    },

    // 6. PENGUMUMAN — MTN SENI BUDAYA PROVINSI LAMPUNG TAHUN 2026
    {
        id: "mtn-seni-budaya-lampung-2026",
        title: "Pergelaran Manajemen Talenta Nasional (MTN) Seni Budaya Provinsi Lampung 2026",
        category: "Budaya & Seni",
        isAnnouncement: true,
        isBannerSlider: false,
        isFeatured: false,
        isFree: true,
        badge: "Seni & Budaya • Gratis",
        dateLabel: "23 – 30 November 2026",
        dateIso: "2026-11-23",
        timeLabel: "Terbuka untuk Umum",
        venue: "Gedung Pameran, Gedung Teater Tertutup & Panggung Kantin DPR EMJE — UPTD Taman Budaya Lampung",
        city: "Bandar Lampung",
        mapUrl: "https://www.google.com/maps/search/UPTD+Taman+Budaya+Provinsi+Lampung",
        organizer: "Dinas Pendidikan dan Kebudayaan Provinsi Lampung • UPTD Taman Budaya Lampung • Kementerian Kebudayaan RI",
        contactPerson: "",
        whatsappUrl: "",
        socialHandle: "tamanbudayalampung",
        socialUrl: "https://www.instagram.com/tamanbudayalampung/",
        websiteUrl: "",
        speakers: [
            "Seni Musik",
            "Seni Tari",
            "Seni Teater",
            "Seni Sastra",
            "Seni Film",
            "Seni Rupa"
        ],
        posterUrl: "images/manajementari.jpg",
        bannerUrl: "",
        accentGradient: "from-[#3A0D12] via-[#1C2A24] to-[#08332F]",
        description: "Presentasi Karya Manajemen Talenta Nasional Seni Budaya Provinsi Lampung Tahun 2026 dengan semangat 'Talenta Lampung Maju, Budaya Lampung Berdaya'. Saksikan beragam karya dan penampilan dari enam cabang seni (Musik, Tari, Teater, Sastra, Film, dan Seni Rupa) di UPTD Taman Budaya Lampung—terbuka untuk umum dan gratis!"
    },



    // 7. SEMINAR NASIONAL COUNFEST 2026 (FORMAT BERTIKET PENUH • NON-BANNER / NON-UNGGULAN)
    {
        id: "seminar-nasional-counfest-2026",
        codePrefix: "CNF",
        title: "Seminar Nasional COUNFEST 2026",
        category: "Seminar & Literasi",
        isAnnouncement: false,
        isBannerSlider: false,
        isFeatured: false,
        hasStageMap: false,
        isFree: false,
        badge: "Seminar Nasional • Presale",
        dateLabel: "Minggu, 04 Oktober 2026",
        dateIso: "2026-10-04",
        timeLabel: "08.00 WIB – Selesai",
        venue: "GSG Universitas Lampung",
        city: "Bandar Lampung",
        mapUrl: "https://www.google.com/maps/search/GSG+Universitas+Lampung",
        organizer: "Kopma Unila • COUNFEST 2026",
        contactPerson: "Azqia (+62 858-4034-2599) / Basit (+62 851-7993-2574)",
        whatsappUrl: "https://wa.me/6285840342599?text=Halo%20Panitia%20COUNFEST%202026%2C%20saya%20ingin%20bertanya%20terkait%20Seminar%20Nasional%20COUNFEST%202026",
        socialHandle: "counfest.unila",
        socialUrl: "https://www.instagram.com/counfest.unila/",
        websiteUrl: "https://www.yesplis.com/event/seminarnasionalcounfest2026",
        posterUrl: "images/ferryirwandi.jfif",
        bannerUrl: "images/bannerferryirwandi.jpeg",
        stageImageUrl: "",
        accentGradient: "from-[#1A382A] via-[#3B2614] to-[#08332F]",
        description: "Presale Seminar Nasional COUNFEST 2026 bersama Ferry Irwandi (@irwandiferry), content creator dan Founder Malaka Project yang dikenal dengan pembahasan kritis dan berbasis data di GSG Universitas Lampung. Info lebih lanjut: Azqia (+62 858-4034-2599), Basit (+62 851-7993-2574), IG/TikTok @counfest.unila, Email counfest.unila@gmail.com, dan website counfest.kopmaunilaofficial.com.",
        ticketExchangeInfo: [
            {
                day: "Registrasi Peserta — Minggu, 04 Oktober 2026",
                time: "07.30 – 08.30 WIB",
                place: "Lobby Utama GSG Universitas Lampung"
            }
        ],
        lineupLabel: "Narasumber & Pembicara Utama",
        lineup: [
            "Ferry Irwandi (@irwandiferry — Founder Malaka Project)"
        ],
        benefits: [
            "Exclusive Insight",
            "E-Certificate",
            "Doorprize",
            "Snack",
            "Networking Session"
        ],
        tiers: [
            {
                id: "presale-counfest",
                zoneKey: "reguler",
                color: "#10B981",
                name: "TIKET PRESALE COUNFEST 2026",
                price: 20000,
                quota: 300,
                desc: "Akses masuk Seminar Nasional COUNFEST 2026 + Exclusive Insight, E-Certificate, Doorprize, Snack, dan Networking Session."
            }
        ]
    }






];




// =========================================================================
// HELPER BERSAMA (FORMATTER, BARCODE CODE 39, PNG E-TICKET, TICKET STORAGE)
// =========================================================================

window.LGEventHelpers = {
    STORAGE_KEY: "lampung_gallery_event_tickets_v1",
    PLATFORM_FEE_RATE: 0.05,

    formatRp(num) {
        if (!num || num === 0) return "Gratis";
        return "Rp " + Number(num).toLocaleString("id-ID");
    },

    formatRpAlways(num) {
        return "Rp " + Number(num || 0).toLocaleString("id-ID");
    },

    getMinPrice(eventObj) {
        if (!eventObj || eventObj.isFree || !eventObj.tiers || eventObj.tiers.length === 0) return 0;
        return Math.min(...eventObj.tiers.map((t) => t.price));
    },

    getEventById(id) {
        return window.LG_EVENTS.find((e) => e.id === id) || window.LG_EVENTS[0];
    },

    getSavedTickets() {
        try {
            const raw = localStorage.getItem(this.STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    },

    saveTicket(ticketObj) {
        const list = this.getSavedTickets();
        list.unshift(ticketObj);
        if (list.length > 15) list.pop();
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
        } catch (e) { }
        return list;
    },

    deleteTicket(index) {
        const list = this.getSavedTickets();
        list.splice(index, 1);
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
        } catch (e) { }
        return list;
    },

    clearAllTickets() {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify([]));
        } catch (e) { }
        return [];
    },

    generateBookingCode(prefix) {
        const rand = Math.floor(100000 + Math.random() * 900000);
        return `LG-${prefix || "EVT"}-${rand}`;
    },

    CODE39_MAP: {
        "0": "nnnwwnwnn", "1": "wnnwnnnnw", "2": "nnwwnnnnw", "3": "wnwwnnnnn",
        "4": "nnnwwnnnw", "5": "wnnwwnnnn", "6": "nnwwwnnnn", "7": "nnnwnnwnw",
        "8": "wnnwnnwnn", "9": "nnwwnnwnn", "A": "wnnnnwnnw", "B": "nnwnnwnnw",
        "C": "wnwnnwnnn", "D": "nnnnwwnnw", "E": "wnnnwwnnn", "F": "nnwnwwnnn",
        "G": "nnnnnwwnw", "H": "wnnnnwwnn", "I": "nnwnnwwnn", "J": "nnnnwwwnn",
        "K": "wnnnnnnww", "L": "nnwnnnnww", "M": "wnwnnnnwn", "N": "nnnnwnnww",
        "O": "wnnnwnnwn", "P": "nnwnwnnwn", "Q": "nnnnnnwww", "R": "wnnnnnwwn",
        "S": "nnwnnnwwn", "T": "nnnnwnwwn", "U": "wwnnnnnnw", "V": "nwwnnnnnw",
        "W": "wwwnnnnnn", "X": "nwnnwnnnw", "Y": "wwnnwnnnn", "Z": "nwwnwnnnn",
        "-": "nwnnnnwnw", ".": "wwnnnnwnn", " ": "nwwnnnwnn", "*": "nwnnwnwnn"
    },

    drawCode39Barcode(canvas, rawText) {
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const text = `*${String(rawText || "LG-EVT").toUpperCase()}*`;
        const W = canvas.width;
        const H = canvas.height;

        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, W, H);

        const narrowUnit = 1;
        const wideUnit = 2.6;
        let totalUnits = 0;
        for (const ch of text) {
            const pat = this.CODE39_MAP[ch] || this.CODE39_MAP["-"];
            for (const p of pat) totalUnits += (p === "w" ? wideUnit : narrowUnit);
            totalUnits += narrowUnit;
        }

        const quietZone = 22;
        const usableW = W - quietZone * 2;
        const unitPx = usableW / totalUnits;
        let x = quietZone;
        const barTop = 10;
        const barHeight = H - 20;

        ctx.fillStyle = "#08332F";
        for (const ch of text) {
            const pat = this.CODE39_MAP[ch] || this.CODE39_MAP["-"];
            for (let i = 0; i < pat.length; i++) {
                const w = (pat[i] === "w" ? wideUnit : narrowUnit) * unitPx;
                if (i % 2 === 0) ctx.fillRect(x, barTop, Math.max(1, w), barHeight);
                x += w;
            }
            x += narrowUnit * unitPx;
        }
    },

    downloadTicketPNG(ticket) {
        if (!ticket) return;
        const c = document.createElement("canvas");
        c.width = 760;
        c.height = 980;
        const ctx = c.getContext("2d");

        ctx.fillStyle = "#FAF3E0";
        ctx.fillRect(0, 0, c.width, c.height);

        ctx.fillStyle = "#08332F";
        ctx.fillRect(0, 0, c.width, 390);

        ctx.strokeStyle = "#E9C985";
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, c.width - 36, c.height - 36);

        ctx.textAlign = "center";
        ctx.fillStyle = "#E9C985";
        ctx.font = "700 18px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText("LAMPUNG GALLERY • E-TICKET RESMI EVENT", c.width / 2, 74);

        ctx.fillStyle = "#FAF3E0";
        ctx.font = "700 32px 'Playfair Display', Georgia, serif";
        const shortTitle = ticket.eventTitle.length > 36 ? ticket.eventTitle.slice(0, 35) + "…" : ticket.eventTitle;
        ctx.fillText(shortTitle, c.width / 2, 130);

        ctx.fillStyle = "#D8CEB8";
        ctx.font = "500 17px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(`${ticket.eventDate}  •  ${ticket.eventVenue}`, c.width / 2, 168);

        ctx.fillStyle = "#05221F";
        ctx.beginPath();
        ctx.roundRect(64, 200, c.width - 128, 140, 22);
        ctx.fill();
        ctx.strokeStyle = "#E9C985";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = "#F2D28B";
        ctx.font = "700 15px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(ticket.totalAmount === 0 ? "STATUS: TERDAFTAR (RSVP GRATIS)" : `STATUS: LUNAS VIA ${ticket.paymentMethod.toUpperCase()}`, c.width / 2, 236);

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "800 34px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(`${ticket.qty} TIKET • ${ticket.tierName.toUpperCase().slice(0, 22)}`, c.width / 2, 286);

        ctx.fillStyle = "#E9C985";
        ctx.font = "600 17px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(`Pemegang Tiket: ${ticket.buyerName}`, c.width / 2, 322);

        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.roundRect(64, 425, c.width - 128, 225, 22);
        ctx.fill();
        ctx.strokeStyle = "#DFCFAE";
        ctx.lineWidth = 3;
        ctx.stroke();

        const bcTemp = document.createElement("canvas");
        bcTemp.width = 540;
        bcTemp.height = 125;
        this.drawCode39Barcode(bcTemp, ticket.bookingCode);
        ctx.drawImage(bcTemp, (c.width - 540) / 2, 456);

        ctx.fillStyle = "#08332F";
        ctx.font = "800 26px monospace";
        ctx.fillText(ticket.bookingCode, c.width / 2, 622);

        ctx.fillStyle = "#08332F";
        ctx.font = "700 18px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText("TOTAL PEMBAYARAN (TERMASUK PLATFORM FEE)", c.width / 2, 706);

        ctx.font = "800 42px 'Playfair Display', Georgia, serif";
        ctx.fillText(ticket.totalAmount === 0 ? "GRATIS (Rp 0)" : this.formatRpAlways(ticket.totalAmount), c.width / 2, 760);

        ctx.fillStyle = "#4A5E5B";
        ctx.font = "500 16px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText("Tunjukkan E-Ticket ini di gerbang penukaran gelang atau loket masuk acara.", c.width / 2, 845);
        ctx.fillText("Didukung oleh Ekosistem Pariwisata & Ekonomi Kreatif Lampung Gallery", c.width / 2, 878);

        const link = document.createElement("a");
        link.download = `E-Ticket-${ticket.bookingCode}.png`;
        link.href = c.toDataURL("image/png");
        link.click();
    },

    renderPartnerMarquee(trackId) {
        const track = document.getElementById(trackId);
        if (!track) return;
        const partners = [
            { name: "Citra Oleh-Oleh", role: "Oleh-Oleh Khas", img: "images/citraoleholehkhaslampung.jpg", bg: "bg-white" },
            { name: "Ecophoria Fest", role: "Festival & Musik", img: "images/ecophoriafest.jfif", bg: "bg-[#7B8FF7]" },
            { name: "HETIX", role: "Ticketing Event", img: "images/hetix.jfif", bg: "bg-[#0D47A1]" },
            { name: "Kuliner Lampung", role: "Media Kuliner", img: "images/kulinerlampung.jpg", bg: "bg-black" },
            { name: "Lampung Acara", role: "Portal Event", img: "images/lampungacara.jpg", bg: "bg-white" },
            { name: "Nuju Coffee", role: "Kopi & Ruang Kreatif", img: "images/nujuspace.png", bg: "bg-white" },
            { name: "Pasar Laut", role: "Kuliner Seafood", img: "images/pasarlautseafood.jpg", bg: "bg-[#0A1E3A]" },
            { name: "Sanggar Rumah Seni", role: "Seni & Tari Tradisi", img: "images/sanggartarilampung.jpg", bg: "bg-black" },
            { name: "Tripanca", role: "Air Mineral Lampung", img: "images/tripanca.jfif", bg: "bg-white" },
            { name: "Wastra Aksara", role: "Wastra & Budaya", img: "images/wastraaksara.jpg", bg: "bg-[#A44313]" }
        ];
        const buildSet = (hidden) => `
            <div class="flex items-center gap-4" ${hidden ? 'aria-hidden="true"' : ''}>
                ${partners.map((p) => `
                <div class="group flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] backdrop-blur-md border border-goldTitle/20 hover:border-goldTitle/60 shadow-lg transition duration-300">
                    <div class="w-12 h-12 rounded-xl overflow-hidden ${p.bg} border border-goldTitle/30 shrink-0 group-hover:scale-105 transition">
                        <img src="${p.img}" alt="${hidden ? '' : p.name}" class="w-full h-full object-cover" />
                    </div>
                    <div class="pr-2">
                        <p class="text-sm font-bold text-[#FAF3E0] whitespace-nowrap">${p.name}</p>
                        <p class="text-[11px] text-goldTitle/85 whitespace-nowrap">${p.role}</p>
                    </div>
                </div>`).join("")}
            </div>`;
        track.innerHTML = buildSet(false) + buildSet(true);
    }
};