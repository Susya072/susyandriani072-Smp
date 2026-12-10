export interface GameMode {
  id: string;
  index: string;
  name: string;
  lobbyName: string;
  category: string;
  warpCommand: string;
  version: string;
  summary: string;
  lobbyDetails: string;
  features: string[];
  image: string;
  imageAlt: string;
}

export type ShopCategory = 'ranks' | 'coin' | 'credits';

export interface ShopItem {
  id: string;
  category: ShopCategory;
  name: string;
  subtitle: string;
  priceIdr: number;
  deliveryMode: string;
  highlight?: string;
  image: string;
  imageAlt: string;
  perks: string[];
}

export interface VoteSite {
  id: string;
  name: string;
  domain: string;
  cooldownHours: number;
  rewardSummary: string;
  voteUrl: string;
}

export interface StaffMember {
  id: string;
  username: string;
  role: string;
  division: string;
  discordTag: string;
  focus: string;
  isOwner?: boolean;
}

export interface SocialChannel {
  id: string;
  platform: 'Discord' | 'TikTok' | 'YouTube';
  handle: string;
  title: string;
  description: string;
  url: string;
  actionLabel: string;
}

export const SERVER_INFO = {
  name: 'Susyandriani072 SMP',
  owner: 'Susya072',
  javaIp: 'play.susyandriani072.my.id',
  bedrockIp: 'play.susyandriani072.my.id',
  bedrockPort: '19132',
  supportedVersions: 'Java & Bedrock 1.20.4 – 1.21.4',
  discordInvite: 'https://discord.gg/susyandriani072',
  ownerDiscord: 'Susya072',
  region: 'Asia Tenggara · Low Ping',
};

export const GAME_MODES: GameMode[] = [
  {
    id: 'lobby-mod',
    index: '01',
    name: 'Lobby Mod',
    lobbyName: 'Central Modded Hub',
    category: 'Hub Utama & Modpack',
    warpCommand: '/lobby',
    version: 'Forge / Fabric & Plugin Sync',
    summary:
      'Gerbang utama jaringan Susyandriani072 SMP yang menghubungkan seluruh mode permainan dengan antarmuka mod custom, NPC portal interaktif, dan showcase kosmetik.',
    lobbyDetails:
      'Dilengkapi area parkour antar pulau, galeri statistik pemain, tempat klaim hadiah harian, serta stasiun teleportasi instan menuju seluruh lobby mode.',
    features: [
      'Portal lintas mode otomatis tanpa relog',
      'Kosmetik sayap, partikel, dan mount custom',
      'Leaderboard mingguan & arena parkour berhadiah',
      'Papan informasi pembaruan dari tim staf',
    ],
    image: '/src/assets/images/hero_smp_citadel_1795527539023.jpg',
    imageAlt: 'Pusat Lobby Mod Susyandriani072 SMP dengan menara benteng voxel',
  },
  {
    id: 'survival-war',
    index: '02',
    name: 'Survival War & Lobby',
    lobbyName: 'War Citadel Lobby',
    category: 'PvP Klan & Territory Siege',
    warpCommand: '/server war',
    version: 'Season War Aktif',
    summary:
      'Mode bertahan hidup kompetitif dengan perebutan wilayah antar klan, jadwal raid benteng, sistem bounty, dan penyeimbangan senjata taktis.',
    lobbyDetails:
      'War Citadel Lobby menyediakan ruang latihan PvP 1v1, toko perlengkapan perang, papan peringkat klan terkuat, serta brankas aman sebelum memasuki zona konflik.',
    features: [
      'Sistem Klan & Territory Siege terjadwal setiap pekan',
      'War Lobby dengan arena duel pemanasan bebas kehilangan item',
      'Supply drop berkala di zona berbahaya',
      'Hadiah musim berupa gelar eksklusif dan Coin',
    ],
    image: '/src/assets/images/mode_survival_war_1795527541001.jpg',
    imageAlt: 'Benteng Survival War Susyandriani072 SMP di atas tebing batu',
  },
  {
    id: 'survival-mmorpg',
    index: '03',
    name: 'Survival MMORPG & Lobby',
    lobbyName: 'Eldoria Guild Lobby',
    category: 'Dungeon, Boss & Class RPG',
    warpCommand: '/server mmorpg',
    version: 'Custom Lore & Quests',
    summary:
      'Petualangan RPG mendalam dengan pilihan kelas tempur, senjata artefak berlevel, alur misi bercabang, serta dungeon bos berkapasitas party.',
    lobbyDetails:
      'Eldoria Guild Lobby menjadi titik kumpul para petualang untuk membentuk party dungeon, menempa perlengkapan di NPC Blacksmith, dan mengambil kontrak misi harian.',
    features: [
      '4 Kelas utama: Vanguard, Arcanist, Ranger, dan Cleric',
      'Custom World Boss & Dungeon bertingkat dengan mekanik unik',
      'MMORPG Lobby dengan Guild Hall & Auction House',
      'Skill tree pasif & peningkatan stat berbasis progresi',
    ],
    image: '/src/assets/images/mode_survival_mmorpg_1795527540164.jpg',
    imageAlt: 'Gerbang dungeon kuno mode Survival MMORPG dengan pilar rune menyala',
  },
  {
    id: 'survival-vanilla',
    index: '04',
    name: 'Survival Vanilla & Lobby',
    lobbyName: 'Meadow Sanctuary Lobby',
    category: 'Klasik Murni & Ekonomi Komunitas',
    warpCommand: '/server vanilla',
    version: 'Pure Survival Balance',
    summary:
      'Pengalaman survival Minecraft otentik yang mempertahankan mekanik asli permainan dengan perlindungan lahan agar bangunan tetap aman dari griefing.',
    lobbyDetails:
      'Meadow Sanctuary Lobby menawarkan area pasar pemain, warp bioma acak (RTP), serta panduan aturan komunitas untuk pemain baru maupun veteran.',
    features: [
      'Klaim lahan anti-griefing dengan kontrol izin teman',
      'Pasar komunitas & perdagangan antar pemain berbasis Coin',
      'Vanilla Lobby yang ringan dengan warp sumber daya terpisah',
      'Event membangun kota bersama setiap bulan',
    ],
    image: '/src/assets/images/hero_smp_citadel_1795527539023.jpg',
    imageAlt: 'Pemandangan pemukiman Survival Vanilla dengan jembatan batu dan hutan pinus',
  },
  {
    id: 'tycoon',
    index: '05',
    name: 'Tycoon & Lobby',
    lobbyName: 'Skyforge Exchange Lobby',
    category: 'Otomatisasi Mesin & Kerajaan Bisnis',
    warpCommand: '/server tycoon',
    version: 'Economy Tiered Upgrades',
    summary:
      'Rancang lini produksi dari generator sederhana hingga kompleks industri otomatis untuk menghasilkan keuntungan eksponensial dan mendominasi papan kekayaan.',
    lobbyDetails:
      'Skyforge Exchange Lobby menghadirkan bursa multiplier,NPC kontrak ekspor sumber daya, dan galeri trofi pemain terkaya di server.',
    features: [
      'Upgrade generator bertingkat dari batu hingga reaktor kristal',
      'Sistem pekerja otomatis & konveyor sumber daya',
      'Tycoon Lobby dengan lelang mesin langka harian',
      'Sistem Rebirth untuk membuka multiplier permanen',
    ],
    image: '/src/assets/images/mode_tycoon_oneblock_1795527541439.jpg',
    imageAlt: 'Pulau melayang mode Tycoon dengan bengkel kayu dan pipa tembaga',
  },
  {
    id: 'oneblock',
    index: '06',
    name: 'One Block & Lobby',
    lobbyName: 'Aether Core Lobby',
    category: 'Satu Blok Melayang & 12 Fase Bioma',
    warpCommand: '/server oneblock',
    version: '12 Phase Progression',
    summary:
      'Mulai perjalanan dari satu blok tunggal di langit kosong. Hancurkan blok inti untuk berevolusi melewati 12 fase bioma, memperluas pulau, dan bermain co-op.',
    lobbyDetails:
      'Aether Core Lobby menghubungkan toko blok bangunan, generator tantangan misi pulau, serta tempat pamer pulau terbaik pilihan komunitas.',
    features: [
      '12 Fase bioma progresif hingga End & Ancient Deep',
      'Mode Co-op pulau hingga 6 anggota tim',
      'One Block Lobby dengan NPC misi dan pasar pulau',
      'Peti misteri berkala setiap kelipatan penggalian blok',
    ],
    image: '/src/assets/images/mode_tycoon_oneblock_1795527541439.jpg',
    imageAlt: 'Satu blok inti bersinar di tengah pulau langit One Block Susyandriani072 SMP',
  },
];

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'rank-vip',
    category: 'ranks',
    name: 'Rank VIP',
    subtitle: 'Permanen Lintas Lobby',
    priceIdr: 25000,
    deliveryMode: 'Aktif Otomatis (1–3 Menit)',
    image: '/src/assets/images/shop_ranks_showcase_1795527541354.jpg',
    imageAlt: 'Ilustrasi mahkota emas dan pedang kristal Rank VIP',
    perks: [
      'Prefix chat [VIP] di seluruh Lobby & Mode',
      'Akses terbang (/fly) di Lobby Mod & seluruh Lobby',
      '3 Slot Sethome di Survival Vanilla & War',
      'Bonus 15.000 Coin & 1x Rare Crate Key',
    ],
  },
  {
    id: 'rank-mvp',
    category: 'ranks',
    name: 'Rank MVP',
    subtitle: 'Permanen Lintas Lobby',
    priceIdr: 55000,
    deliveryMode: 'Aktif Otomatis (1–3 Menit)',
    highlight: 'Pilihan Populer',
    image: '/src/assets/images/shop_ranks_showcase_1795527541354.jpg',
    imageAlt: 'Ilustrasi mahkota emerald Rank MVP Susyandriani072 SMP',
    perks: [
      'Prefix chat [MVP] & akses warna chat custom',
      'Akses /enderchest & /craft portabel di semua mode',
      '6 Slot Sethome + prioritas masuk saat server penuh',
      'Bonus 40.000 Coin, 150 Credits & 2x Epic Key',
    ],
  },
  {
    id: 'rank-overlord',
    category: 'ranks',
    name: 'Rank Overlord',
    subtitle: 'Permanen Lintas Lobby',
    priceIdr: 110000,
    deliveryMode: 'Aktif Otomatis (1–3 Menit)',
    image: '/src/assets/images/shop_ranks_showcase_1795527541354.jpg',
    imageAlt: 'Ilustrasi mahkota kerajaan emerald Rank Overlord',
    perks: [
      'Prefix [Overlord] + kosmetik aura eksklusif di Lobby Mod',
      'Akses /repair & /nick custom di seluruh mode',
      'Multiplier pendapatan Tycoon +15% & bonus XP MMORPG',
      'Bonus 100.000 Coin, 350 Credits & 3x Mythic Key',
    ],
  },
  {
    id: 'rank-legend',
    category: 'ranks',
    name: 'Rank Susya Legend',
    subtitle: 'Tier Tertinggi Permanen',
    priceIdr: 220000,
    deliveryMode: 'Aktif Otomatis + Role Discord',
    highlight: 'Tier Tertinggi',
    image: '/src/assets/images/shop_ranks_showcase_1795527541354.jpg',
    imageAlt: 'Mahkota dan pedang kristal Rank Susya Legend',
    perks: [
      'Prefix eksklusif [Legend] & role VIP di Discord Susya072',
      'Semua fitur Overlord + 15 Slot Sethome & /feed bebas cooldown',
      'Kapasitas tim One Block hingga 8 pemain & slot klan War ekstra',
      'Bonus 250.000 Coin, 800 Credits & 5x Legend Key',
    ],
  },
  {
    id: 'coin-50k',
    category: 'coin',
    name: '50.000 Coin Server',
    subtitle: 'Ekonomi In-Game',
    priceIdr: 15000,
    deliveryMode: 'Masuk Saldo In-Game',
    image: '/src/assets/images/shop_coins_credits_1795527541763.jpg',
    imageAlt: 'Tumpukan koin emas voxel 50.000 Coin Server',
    perks: [
      'Berlaku di pasar pemain Vanilla, War, Tycoon & One Block',
      'Dapat digunakan membeli blok bangunan, gear, dan mesin',
      'Pengiriman langsung ke akun Minecraft terdaftar',
    ],
  },
  {
    id: 'coin-150k',
    category: 'coin',
    name: '150.000 Coin Server',
    subtitle: 'Ekonomi In-Game (+10% Bonus)',
    priceIdr: 40000,
    deliveryMode: 'Masuk Saldo In-Game',
    highlight: 'Hemat 10%',
    image: '/src/assets/images/shop_coins_credits_1795527541763.jpg',
    imageAlt: 'Tumpukan koin emas voxel 150.000 Coin Server',
    perks: [
      'Total 165.000 Coin termasuk bonus paket',
      'Ideal untuk modal awal klan Survival War & upgrade Tycoon',
      'Pengiriman otomatis tanpa perlu relog',
    ],
  },
  {
    id: 'coin-500k',
    category: 'coin',
    name: '500.000 Coin Server',
    subtitle: 'Ekonomi In-Game (+20% Bonus)',
    priceIdr: 120000,
    deliveryMode: 'Masuk Saldo In-Game',
    image: '/src/assets/images/shop_coins_credits_1795527541763.jpg',
    imageAlt: 'Tumpukan koin emas voxel 500.000 Coin Server',
    perks: [
      'Total 600.000 Coin termasuk bonus paket besar',
      'Cukup untuk membeli markas klan & upgrade pabrik tingkat tinggi',
      'Disertai 1x Bonus Coin Pouch di Lobby Mod',
    ],
  },
  {
    id: 'credits-250',
    category: 'credits',
    name: '250 Store Credits',
    subtitle: 'Mata Uang Toko Lintas Lobby',
    priceIdr: 25000,
    deliveryMode: 'Saldo Credits Universal',
    image: '/src/assets/images/shop_coins_credits_1795527541763.jpg',
    imageAlt: 'Kristal credits emerald bercahaya 250 Credits',
    perks: [
      'Tukar kosmetik Lobby Mod, Crate Key, dan Booster XP MMORPG',
      'Tidak pernah kedaluwarsa dan berlaku di semua musim',
      'Dapat dihadiahkan atau ditukar item di NPC Store',
    ],
  },
  {
    id: 'credits-750',
    category: 'credits',
    name: '750 Store Credits',
    subtitle: 'Mata Uang Toko Lintas Lobby',
    priceIdr: 70000,
    deliveryMode: 'Saldo Credits Universal',
    highlight: 'Favorit MMORPG',
    image: '/src/assets/images/shop_coins_credits_1795527541763.jpg',
    imageAlt: 'Kristal credits emerald bercahaya 750 Credits',
    perks: [
      'Bonus tambahan +75 Credits (Total 825 Credits)',
      'Bebas pilih bundel Crate Key, Pet, atau Reset Skill MMORPG',
      'Langsung aktif di seluruh lobby Susyandriani072 SMP',
    ],
  },
  {
    id: 'credits-2000',
    category: 'credits',
    name: '2.000 Store Credits',
    subtitle: 'Paket Sultan Lintas Lobby',
    priceIdr: 175000,
    deliveryMode: 'Saldo Credits Universal',
    image: '/src/assets/images/shop_coins_credits_1795527541763.jpg',
    imageAlt: 'Kristal credits emerald bercahaya 2.000 Credits',
    perks: [
      'Bonus tambahan +300 Credits (Total 2.300 Credits)',
      'Cukup untuk membuka koleksi kosmetik penuh di Lobby Mod',
      'Mendapat 2x Legend Crate Key di mode pilihan',
    ],
  },
];

export const VOTE_SITES: VoteSite[] = [
  {
    id: 'vote-1',
    name: 'Minecraft-MP',
    domain: 'minecraft-mp.com',
    cooldownHours: 24,
    rewardSummary: '1x Vote Key · 5.000 Coin · 15 Credits',
    voteUrl: 'https://minecraft-mp.com/',
  },
  {
    id: 'vote-2',
    name: 'PlanetMinecraft',
    domain: 'planetminecraft.com',
    cooldownHours: 24,
    rewardSummary: '1x Vote Key · 5.000 Coin · 15 Credits',
    voteUrl: 'https://www.planetminecraft.com/',
  },
  {
    id: 'vote-3',
    name: 'MinecraftServers.org',
    domain: 'minecraftservers.org',
    cooldownHours: 24,
    rewardSummary: '1x Vote Key · 5.000 Coin · 20 Credits',
    voteUrl: 'https://minecraftservers.org/',
  },
  {
    id: 'vote-4',
    name: 'TopG Minecraft',
    domain: 'topg.org',
    cooldownHours: 12,
    rewardSummary: '1x Vote Key · 7.500 Coin · 25 Credits',
    voteUrl: 'https://topg.org/',
  },
];

export const STAFF_MEMBERS: StaffMember[] = [
  {
    id: 'staff-susya',
    username: 'Susya072',
    role: 'Pemilik Server (Owner)',
    division: 'Manajemen & Arsitektur Jaringan',
    discordTag: 'Susya072',
    focus:
      'Memimpin arah pengembangan Susyandriani072 SMP, mengelola server host, merancang event komunitas besar, serta menjaga ekosistem permainan tetap adil.',
    isOwner: true,
  },
  {
    id: 'staff-raka',
    username: 'RakaDev07',
    role: 'Lead Developer',
    division: 'Plugin, Modpack & Sistem Backend',
    discordTag: 'rakadev07',
    focus:
      'Mengembangkan sistem sinkronisasi Lobby Mod, plugin dungeon Survival MMORPG, serta integrasi otomatis Platform Shop dan Vote Server.',
  },
  {
    id: 'staff-nadia',
    username: 'NadiaCraft',
    role: 'Admin & Game Balancer',
    division: 'Ekonomi Tycoon & Survival War',
    discordTag: 'nadiacraft',
    focus:
      'Menyeimbangkan statistik senjata Survival War, kurva harga mesin Tycoon, dan struktur fase progresi di One Block.',
  },
  {
    id: 'staff-dimas',
    username: 'DimasVoxel',
    role: 'Head Builder',
    division: 'Peta Lobby & Arena Boss',
    discordTag: 'dimasvoxel',
    focus:
      'Merancang arsitektur Central Lobby Mod, War Citadel Lobby, Eldoria Guild Lobby, serta arena boss musiman.',
  },
  {
    id: 'staff-kira',
    username: 'KiraModz',
    role: 'Senior Moderator',
    division: 'Komunitas & Dukungan Discord',
    discordTag: 'kiramodz',
    focus:
      'Menjaga ketertiban di seluruh server, memproses tiket bantuan pemain di Discord Susya072, dan membimbing pemain baru.',
  },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'social-discord',
    platform: 'Discord',
    handle: 'Discord Susya072 · discord.gg/susyandriani072',
    title: 'Komunitas Discord Resmi',
    description:
      'Pusat diskusi pemain, pengumuman update server dari Susya072, rekrutmen klan Survival War, dan tiket bantuan staf 24/7.',
    url: 'https://discord.gg/susyandriani072',
    actionLabel: 'Gabung Discord',
  },
  {
    id: 'social-tiktok',
    platform: 'TikTok',
    handle: '@susyandriani072smp',
    title: 'Klip & Momen Harian TikTok',
    description:
      'Saksikan cuplikan perang klan Survival War, showcase build One Block, dan pengumuman kode redeem Coin & Credits terbaru.',
    url: 'https://www.tiktok.com/@susyandriani072smp',
    actionLabel: 'Buka TikTok',
  },
  {
    id: 'social-youtube',
    platform: 'YouTube',
    handle: 'Susyandriani072 SMP Official',
    title: 'Trailer & Panduan YouTube',
    description:
      'Video trailer musim baru, panduan lengkap boss dungeon Survival MMORPG, serta tur Lobby Mod bersama pemilik server Susya072.',
    url: 'https://www.youtube.com/@Susyandriani072SMP',
    actionLabel: 'Tonton di YouTube',
  },
];

export function formatIdr(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
