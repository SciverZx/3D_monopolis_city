# DUO METROPOLIS: 2000x2000 Modern Minecraft City & Supercar Driving

Demo web 3D interaktif berbasis **Three.js** dan **Vite** yang menggabungkan showcase dua karakter Minecraft kustom (**Cobalt** & **Violet**) dengan kota metropolis modern bergaya Manhattan seluas **2000x2000 unit**, **12 NPC warga bersuara manusia (neural voice)**, properti dunia interaktif, serta **4 mobil sport 3D skala penuh yang dapat dikendarai** lengkap dengan kamera *Third-Person*, kokpit *First-Person*, dan sistem audio mesin autentik per model.

![Hero Duo Showcase Dusk](docs/screenshots/01-duo-showcase-dusk.png)

---

## Fitur Utama

### 1. Karakter Duo 3D (`Cobalt` & `Violet`) + 3 Pose Showcase
- Dibangun dari tekstur skin Minecraft `64x64` asli (`public/skins/character-blue.png` dan `character-purple.png`) dengan **lapisan luar 3D terekstrusi (*true voxel extrusion*)** untuk rambut, jaket, lengan, dan celana sehingga tidak terlihat datar.
- Dilengkapi peta **PBR prosedural** (*micro-bevel bump map*, *roughness map* adaptif untuk mata & kain, serta *vertex ambient occlusion*) dan sendi artikulasi siku & lutut.
- **3 Pose Back-to-Back:** `Stand-Off`, `Guard`, dan `Chill`, dengan orbit kamera 360 derajat di atas plaza batu basah reflektif (`Reflector`).
- **2 Mode Pencahayaan (`Dusk` & `Night`):** Pergantian atmosfer senja keemasan dan malam kota menyala lengkap dengan refleksi gedung bertingkat (`1024x512` PMREM skybox) serta efek *bloom* (`UnrealBloomPass`).

![Night Mode Guard Pose](docs/screenshots/02-duo-showcase-night.png)

---

### 2. Kota Metropolis `2000x2000`, Landmark & 12 NPC Bersuara
- **Peta Luas `2000x2000` (`-1000` hingga `+1000`):** Mengalirkan blok grid Manhattan `9x9` (`InstancedMesh`) secara dinamis mengikuti posisi pemain melintasi **7 distrik berbeda**:
  - `Times Plaza Center` (pusat plaza reflektif + 4 sudut landmark)
  - `Midtown West & Block Cafe`
  - `Midtown East & Metro 02`
  - `Bryant Park & Voxel Books`
  - `24H Mart & Herald Quarter`
  - `Central Park North`, `SoHo Brick District`, `Financial Glass Canyon`, dan `East River Promenade`
- **Batas Perimeter Tak Kasat Mata (`±1000`):** Menampilkan efek *shimmer* halus saat didekati, sementara cakrawala gedung pencakar langit tetap berlanjut mulus di luar batas agar peta tidak tampak terpotong.
- **12 Warga NPC + Dialog Partner (42 Klip Suara Neural MP3):** Setiap NPC memiliki peran, jadwal jalan/duduk, animasi menoleh & gestur saat diajak bicara, dialog 3 baris, serta suara percakapan bahasa Inggris manusia asli (`public/voices/*.mp3`) lengkap dengan indikator `SPEAKING`.
- **Properti Dunia Interaktif (`E`):**
  - Duduk di bangku kayu mana saja di seluruh kota (`Times Plaza`, taman, maupun blok luar).
  - Pesan kopi panas di **Block Cafe** atau beli soda dingin di mesin penjual **24H Mart** (gelas/kaleng otomatis dipegang di tangan karakter!).
  - Nyalakan musik lo-fi spasial di **Park Boombox** (Bryant Fountain Park), lempar koin di air mancur, mainkan mesin **Metro 02 Arcade**, dan ubah lampu penyeberangan (*crosswalk signal*).

![Voiced NPC Dialogue](docs/screenshots/03-npc-voiced-dialogue.png)

---

### 3. Empat Mobil Sport 3D Skala Penuh & Audio Mesin Spesifik
Keempat aset GLB dioptimasi teksturnya, ditingkatkan ke material **`MeshPhysicalMaterial` automotive clearcoat** (pantulan gedung tajam, krom velg metalik, karet ban *matte*, dan *anisotropic filtering*), serta diskalakan proporsional (`6.40–6.90 unit`) terhadap karakter Minecraft (`2.0 unit`).

Keempat mobil terparkir interaktif di **Times Plaza Supercar Showcase** (utara & selatan) dan juga melaju dinamis di boulevard Manhattan selebar 16 unit lengkap dengan efek **Doppler spasial**.

| Model Mobil Sport | Ukuran (P x L x T) | Mesin & Karakter Akustik | Top Speed (`Sport+`) | Transmisi |
|---|---|---|---|---|
| **Lamborghini Aventador Roadster** | `6.90 x 3.29 x 1.62` | `6.5L NA L539 60° V12` (`1-12-4-9-2-11-6-7-3-10-5-8`), lengkingan 8.500 RPM + letupan *ignition-cut* **7-Speed ISR** | `~348 KM/H` (`96 u/s`) | 7-Speed Auto |
| **Audi R8 V10** | `6.45 x 3.36 x 1.80` | `5.2L NA FSI 90° V10` (`1-6-5-10-2-7-3-8-4-9`), harmonik F1 tenor 8.700 RPM + *S-Tronic bark* | `~330 KM/H` (`91 u/s`) | 7-Speed Auto |
| **2024 KUHL GR Supra 90R-GTWR Spec-D** | `6.40 x 3.06 x 1.89` | `3.0L B58 Twin-Scroll Turbo I6`, geraman dalam + *turbo spool* + **BOV flutter** & *overrun burbles* | `~308 KM/H` (`85 u/s`) | 6-Speed Auto |
| **2025 KUHL Racing A90 GR Supra Spec-D** | `6.40 x 3.06 x 1.89` | `3.0L B58 Titanium Spec-D`, resonansi pipa titanium tajam + *high-boost wastegate flutter* & letupan knalpot | `~318 KM/H` (`88 u/s`) | 6-Speed Auto |

| Showcase Boulevard Utara (Aventador & 2024 KUHL Supra) | Showcase Boulevard Selatan (2025 KUHL Supra & Audi R8 V10) |
|---|---|
| ![North Boulevard Supercars](docs/screenshots/04-supercars-north-showcase.png) | ![South Boulevard Supercars](docs/screenshots/05-supercars-south-showcase.png) |

---

### 4. Sistem Driving: 3rd-Person, Kokpit First-Person & Lampu Xenon Fresnel
- **Fisika Berkendara & Audio Live RPM:**
  - Transmisi otomatis 6/7 gigi dengan perubahan *pitch* audio mesin mengikuti RPM secara langsung, *Mode `SPORT+`* (`Shift`), *Handbrake Drift* (`Space`) dengan suara decit ban, klakson *dual-tone* (`H`), semburan api knalpot (*backfire flames*) saat pindah gigi, *Dynamic Speed FOV Warp*, serta suara terpaan angin di kecepatan tinggi.
  - Pejalan kaki NPC otomatis menghindar dari jalur mobil yang sedang dikendarai.
- **Sistem Lampu Mobil Realistis:**
  - **3-SpotLight Xenon Projector Rig** (2 proyektor jarak jauh `penumbra: 0.90` + 1 *wide low-apron fill*) yang menerangi jalan, *zebra cross*, dan gedung secara alami, dilengkapi tombol **`Beams [L]`** (*Low Beam* / *High Beam*).
  - **Custom GLSL Fresnel Volumetric Beams** & **Optical Xenon Lens Flares** (tanpa potongan garis segitiga tajam di aspal) ditambah **Crimson Brake `PointLight`** & peningkatan *emissive* lampu belakang saat mengerem.
- **Kokpit First-Person (`C`) Terpasang Permanen di Mobil (*Car-Bolted*):**
  - Stir *motorsport* Alcantara (dilengkapi **7-LED RPM shift light**) dan tuas persneling terpasang fisik pada kolom stir asli tiap mobil, bukan menempel pada kamera. Menggeser mouse memutar kepala dengan bebas melirik kabin, kaca samping, dan jok penumpang sementara stir & tangan tetap terkunci di posisi aslinya.
  - Tangan karakter menggunakan **skin asli Cobalt / Violet** yang ikut memutar stir, dan secara otomatis memilih tangan ganti gigi sesuai posisi stir: **tangan kanan ke konsol tengah kanan untuk mobil LHD (setir kiri)**, atau **tangan kiri ke konsol tengah kiri untuk mobil RHD (setir kanan)**.
- **HUD Driving Collapsible + Speedometer Ringkas di Atas (`U`):**
  - Pill tipis di bagian atas (`#drive-top-pill`) menampilkan kecepatan, gigi, bar RPM mini, dan tombol **`Hide UI [U]` / `Show UI [U]`** agar panel bawah dapat disembunyikan kapan saja (otomatis ter-minimize pada layar `<= 1140px`).

| Lampu Xenon Fresnel & Clearcoat (Night) | 3rd-Person HUD Minimalis (`Hide UI [U]`) |
|---|---|
| ![Night Xenon Headlights](docs/screenshots/06-driving-night-xenon.png) | ![Minimal HUD Driving](docs/screenshots/07-driving-minimal-hud.png) |

| First-Person Kokpit (Aventador V12) | First-Person Ganti Gigi Tangan Kanan (LHD Supra) |
|---|---|
| ![First Person Aventador](docs/screenshots/08-first-person-aventador.png) | ![First Person Gear Shift](docs/screenshots/09-first-person-supra-shift.png) |

![Driving Action Manhattan Avenue](docs/screenshots/10-metropolis-driving-action.png)

---

## Daftar Kontrol

### Mode Showcase (`Duo Pose`)
| Input | Aksi |
|---|---|
| Drag Mouse / Sentuh | Orbit kamera 360 derajat mengelilingi Cobalt & Violet |
| Scroll Mouse | Zoom kamera mendekat / menjauh |
| Klik Cobalt atau Violet | Langsung masuk mode jelajah sebagai karakter tersebut |
| Klik Mobil Terparkir | *Rev* mesin di tempat lengkap dengan suara asli & api knalpot |

### Mode Jelajah Jalan Kaki (`Play Cobalt` / `Play Violet`)
| Tombol | Aksi |
|---|---|
| `W` `A` `S` `D` / Panah | Berjalan (suara langkah kaki adaptif: batu plaza, aspal, rumput taman) |
| `Shift` | Lari cepat (*Sprint*) |
| `Space` | Lompat (atau lanjutkan baris dialog) |
| `E` | Interaksi: bicara dengan NPC, duduk di bangku, ambil kopi/soda, nyalakan boombox/arcade/sinyal, atau **masuk & kendarai mobil sport** |
| `R` | *Rev* mesin mobil terparkir terdekat di tempat |
| `Esc` | Tutup dialog atau menu drawer |

### Mode Mengemudi (`Driving`)
| Tombol | Aksi |
|---|---|
| `W` / `S` (atau Panah) | Gas, Rem (menyalakan lampu rem terang), dan Mundur (`R`) |
| `A` / `D` (atau Panah) | Stir kiri / kanan dengan *body roll* dinamis |
| `Shift` | Aktifkan **`SPORT+`** (akselerasi & top speed maksimum hingga 348 km/h) |
| `Space` | **Handbrake Drift** (buntut ngepot + suara decit ban) |
| `C` / `1st Person [C]` | Ganti kamera **Third-Person Chase** <-> **First-Person Kokpit** |
| `G` | *Manual Gear Shift Blip* (uji animasi tangan pindah gigi + suara *shift* & api knalpot) |
| `L` / `Beams [L]` | Ganti **Low Beam** <-> **Xenon High Beam** |
| `H` / `Horn [H]` | Klakson *dual-tone* Eropa |
| `U` / `Hide UI [U]` | Sembunyikan / tampilkan panel kontrol bawah (speedometer atas tetap aktif) |
| `E` / `F` / `Exit [E]` | Keluar & parkirkan mobil di lokasi saat ini |
| Drag Mouse | Orbit kamera (3rd-Person) atau menoleh bebas di dalam kabin (1st-Person) |

> **Dukungan Mobile & Tablet:** Pada layar `<= 1140px`, D-pad sentuh (`W/A/S/D`) dan tombol `Jump` / `Drift` muncul otomatis dengan menu drawer di pojok kanan atas, serta panel kontrol mobil otomatis dimulai dalam mode ringkas agar layar tetap lega.

---

## Teknologi & Struktur Proyek

- **Core:** [Three.js](https://threejs.org/) (`^0.172.0`), [Vite](https://vitejs.dev/) (`^6.1.0`), Vanilla ES Modules, Web Audio API
- **Post-Processing:** `EffectComposer`, `RenderPass`, `UnrealBloomPass`, `OutputPass`

```text
3D-Project/
├── index.html                           # Shell HUD, dialog NPC, telemetry driving & kontrol sentuh
├── package.json                         # Dependensi dan script npm
├── vite.config.js                       # Konfigurasi Vite (mengabaikan file arsip besar di watcher)
├── README.md                            # Dokumentasi utama & galeri hasil
├── docs/
│   ├── ARCHITECTURE.md                  # Dokumentasi teknis arsitektur sistem & panduan pengembangan
│   └── screenshots/                     # 10 tangkapan layar fitur, kota, karakter & mobil
├── public/
│   ├── skins/                           # Tekstur skin 64x64 Cobalt & Violet
│   ├── voices/                          # 42 file MP3 suara neural bahasa Inggris (14 karakter x 3 dialog)
│   └── cars/
│       ├── aventador-roadster.glb       # Model 3D Lamborghini Aventador Roadster (teroptimasi)
│       ├── audi-r8.glb                  # Model 3D Audi R8 V10 (teroptimasi)
│       ├── supra-2024.glb               # Model 3D 2024 KUHL GR Supra 90R-GTWR Spec-D
│       ├── supra-2025.glb               # Model 3D 2025 KUHL Racing A90 GR Supra Spec-D
│       └── audio/                       # 8 file WAV mesin per model (*_cruise.wav & *_rev.wav)
└── src/
    ├── main.js                          # Loop utama, state kamera, fisika driving & binding UI
    ├── styles.css                       # Styling HUD responsif (desktop, tablet & mobile)
    ├── audio/
    │   └── studioAudio.js               # Mesin Web Audio spasial (Doppler, RPM live, shift, suara NPC & SFX)
    ├── characters/
    │   ├── createMinecraftCharacter.js  # Rig voxel artikulatif 3D ekstrusi, PBR skin & 3 pose duo
    │   └── createFirstPersonCockpit.js  # Kokpit 1st-person car-bolted, stir 7-LED & tangan ganti gigi LHD/RHD
    └── world/
        ├── createMetropolisCity.js      # Generator & streamer kota 2000x2000, PMREM skyline & collision O(1)
        ├── createCityLife.js            # 12 NPC interaktif, 4 slot mobil parkir & 4 mobil cruising boulevard
        └── createSportsCars.js          # Loader GLB, clearcoat PBR, Fresnel headlights & SpotLight rig
```

---

## Cara Menjalankan Secara Lokal

### Prasyarat
- **Node.js** versi 18+ (disarankan LTS) beserta `npm`
- Browser modern dengan dukungan WebGL 2 dan Web Audio API

### Instalasi & Menjalankan Dev Server
```bash
# 1. Install dependensi
npm install

# 2. Jalankan server development (default http://localhost:5173)
npm run dev
```

> **Catatan Windows PowerShell:** Jika ExecutionPolicy memblokir `npm.ps1`, gunakan `npm.cmd` sebagai pengganti `npm` (contoh: `npm.cmd install`, `npm.cmd run dev`, `npm.cmd run build`).

### Build Produksi & Preview
```bash
# Build bundle produksi ke folder dist/
npm run build

# Pratinjau hasil build produksi di http://localhost:4173
npm run preview
```

---

## Dokumentasi Teknis Lanjutan

Untuk penjelasan mendalam mengenai arsitektur streaming kota `2000x2000`, shader lampu depan Fresnel, sistem *clearcoat* PBR, mesin audio Doppler & RPM, serta cara menambah mobil atau NPC baru, silakan baca **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**.
