# Dokumentasi Arsitektur Teknis: DUO METROPOLIS

Dokumen ini menjelaskan arsitektur kode, pipeline grafis WebGL, sistem streaming kota `2000x2000`, mekanika berkendara & kokpit *First-Person*, serta mesin audio spasial pada proyek **DUO METROPOLIS**.

---

## 1. Diagram Arsitektur Sistem

```mermaid
flowchart TD
    Main["src/main.js (Loop, State, Kamera, Fisika Driving & UI)"]
    City["src/world/createMetropolisCity.js (2000x2000 Streamer, Lighting, Collision O(1))"]
    Life["src/world/createCityLife.js (12 NPC, 4 Driveable Cars, 4 AI Cruisers)"]
    Cars["src/world/createSportsCars.js (GLB Loader, Clearcoat PBR, Fresnel Lights)"]
    Char["src/characters/createMinecraftCharacter.js (3D Extruded Voxel Rig & Poses)"]
    FP["src/characters/createFirstPersonCockpit.js (Car-Bolted Wheel, Shifter & Hands)"]
    Audio["src/audio/studioAudio.js (42 Neural Voices, 4x Doppler Cars, Live RPM & SFX)"]

    Main --> City
    Main --> Life
    Main --> Char
    Main --> FP
    Main --> Audio
    Main --> Cars
    Life --> Cars
    Life --> Char
```

---

## 2. Pipeline Rendering, Lighting & Shading

### Post-Processing & Tone Mapping (`src/main.js`)
- Renderer menggunakan `THREE.ACESFilmicToneMapping` dengan eksposur dinamis (`1.14` untuk `Dusk`, `1.08` untuk `Night`), `PCFSoftShadowMap`, dan `pixelRatio` dibatasi maksimum `2`.
- Pipeline post-processing (`EffectComposer`):
  1. `RenderPass`
  2. `UnrealBloomPass` (`strength`: `0.32` Dusk / `0.42` Night, `radius: 0.50`, `threshold: 0.92`) agar lampu LED mobil, jendela gedung, lentera plaza, LED *shift light*, dan api knalpot berpendar tajam tanpa membuat bodi putih atau tangan *overexposed*.
  3. `OutputPass`

### Environment Map Skyline `1024x512` (`src/world/createMetropolisCity.js`)
- `createSkyEnvTexture(renderer, mood)` menghasilkan panorama equirectangular `1024x512` berisi gradien langit Dusk/Night, *overhead softbox specular band*, matahari/bulan intensitas tinggi, serta pita siluet gedung Manhattan dengan jendela menyala hangat/biru di garis horizon.
- Panorama dikonversi melalui `THREE.PMREMGenerator` dan dipasang ke `scene.environment`, menghasilkan pantulan garis gedung kota secara realistis pada bodi *clearcoat*, kaca, dan krom mobil.

### Automotive PBR & Sistem Lampu Mobil (`src/world/createSportsCars.js`)
- **Konversi Material (`upgradeCarMaterial`):**
  - Material cat bodi dan kaca di-upgrade ke `THREE.MeshPhysicalMaterial` dengan `clearcoat: 1.0`, `clearcoatRoughness: 0.045`, `envMapIntensity: 2.35–2.4`.
  - Velg, kaliper, dan trim krom memakai `metalness >= 0.86` dan `roughness <= 0.18`; ban karet disetel kontras `roughness: 0.88`, `metalness: 0.04`.
  - Seluruh peta tekstur mobil mengaktifkan `anisotropy` hingga batas maksimum GPU (`renderer.capabilities.getMaxAnisotropy()`, maks `16`).
- **Optimasi Bayangan (`instantiateSportsCar`):**
  - Model GLB berpoligon tinggi (`280k–640k` segitiga per mobil) tetap menerima bayangan (`receiveShadow = true`), sementara pengecoran bayangan ke *directional shadow map* `2048x2048` ditangani oleh **2-part invisible shadow hull** (24 segitiga: bodi bawah + kabin) ditambah *soft contact shadow decal* di bawah ban (`y = 0.016`) agar bayangan tetap tajam tanpa membebani GPU.
- **Sistem Lampu Depan & Rem:**
  1. **Custom GLSL Fresnel Volumetric Beam Shader (`createFresnelBeamMaterial`):** Mengalikan opasitas dengan `pow(abs(dot(vNormalView, vViewDir)), 2.8)` serta kurva pudar pangkal/ujung (`startFade * endFade`), menghilangkan garis tepi kerucut kaku dari semua sudut kamera.
  2. **Xenon Optical Lens-Flare Sprites (`getHeadlightFlareTexture`):** Halo Gaussian + *anamorphic streak* horizontal pada lensa kiri & kanan.
  3. **3-SpotLight Active Car Light Rig (`createActiveCarLightRig`):** Dua proyektor Xenon (`penumbra: 0.90`, jarak `76–112u`) + satu *wide low-apron fill* (`angle: 0.95`, `penumbra: 1.0`) + *crimson brake* `PointLight` belakang yang menyala terang bersama lonjakan `emissiveIntensity` (`2.9 -> 8.2`) pada material lampu belakang asli GLB saat mengerem.

---

## 3. Kota Metropolis `2000x2000` & Collision O(1)

File: [src/world/createMetropolisCity.js](../src/world/createMetropolisCity.js)

- **Grid Deterministik:** Kota dibagi dalam sel blok `BLOCK_STEP = 56` unit (tapak trotoar `40x40` + lebar boulevard `16` unit) dengan batas permainan `WORLD_LIMIT = 1000.0` (`-1000..+1000`).
- **Hero Block `(0, 0)`:** Times Plaza kustom dengan lantai `Reflector` planar basah `46x46`, zebra cross, bollard bercahaya, serta 4 sudut landmark interaktif (**Block Cafe**, **Metro 02 + Arcade**, **Bryant Fountain Park + Boombox**, dan **24H Mart + Vending Machine**).
- **Streaming `9x9` (`STREAM_RAD = 4`):** Saat pemain atau mobil berpindah sel blok `(bx, bz)`, `rebuildStreamingGrid()` memperbarui matriks `InstancedMesh` untuk 81 blok aktif (~`504x504` unit di sekitar pemain) menggunakan fungsi hash deterministik `hash2D(bx, bz, salt)` sehingga tata letak bangunan, taman, pohon, lampu jalan, dan bangku selalu konsisten saat dikunjungi ulang.
- **Collision Resolver O(1):**
  - `resolveMovement(x, z, radius)` hanya memeriksa `heroColliders` (jika berada di sekitar blok tengah) dan sel blok grid saat ini + tetangga terdekat dari `getBlockLayout(bx, bz)` tanpa iterasi ribuan objek.
  - Permukaan tanah (`getSurfaceType`) mengembalikan `'stone'`, `'asphalt'`, atau `'grass'` untuk memilih karakter suara langkah kaki.
  - `resolveCarObstacles(x, z, radius, excludeSlotId)` di [src/world/createCityLife.js](../src/world/createCityLife.js) melakukan pengecekan OBB (*Oriented Bounding Box*) pada posisi terkini keempat mobil terparkir agar tidak ada *ghost collider* setelah mobil dipindahkan.

---

## 4. Rig Karakter Voxel 3D & Kokpit First-Person Car-Bolted

### Rig Karakter (`src/characters/createMinecraftCharacter.js`)
- `loadSkinAsset(url)` membaca tekstur `64x64` PNG tanpa interpolasi (`NearestFilter`), lalu membangkitkan `bumpMap` (resolusi `256x256` dengan bevel mikro per piksel) dan `roughnessMap` (mata mengilap, kain *matte*).
- `buildExtrudedOverlayGeometry()` mengubah setiap piksel non-transparan pada layer kedua skin Minecraft (topi/rambut, jaket, manset, celana) menjadi blok voxel 3D nyata berketebalan `0.42` piksel lengkap dengan dinding samping dan *vertex AO*.
- Anggota gerak memiliki dua segmen (lengan atas + siku, paha + lutut) untuk pose `Stand-Off`, `Guard`, `Chill`, duduk di bangku, memegang kopi/soda, berjalan, dan berlari.

### Kokpit First-Person Car-Bolted (`src/characters/createFirstPersonCockpit.js`)
- Rig kokpit dipasang langsung sebagai anak dari `car.instance.bodyPivot` pada koordinat kolom stir terukur tiap GLB (`spec.cockpit.wheelPos`), bukan pada `camera`.
- Ketika kamera digeser dengan drag mouse (`fpLookYaw` ±1.45 rad, `fpLookPitch` -0.58..+0.42 rad), kepala berputar bebas di dalam kabin sementara stir, tuas persneling, dan kedua lengan skin Cobalt/Violet tetap terkunci secara fisik pada mobil.
- `setDriveSide(isLhd)` membaca sisi stir (`wheelPos[0] >= 0`):
  - **LHD (`+X` kiri):** Tuas persneling dipasang di konsol tengah kanan (`-X`), lengan kanan turun ke kanan bawah menggeser gigi sementara lengan kiri tetap memegang stir.
  - **RHD (`-X` kanan):** Tuas persneling otomatis pindah ke konsol tengah kiri (`+X`), lengan kiri menggeser gigi sementara lengan kanan memegang stir.
- Saat masuk mode First-Person, `setFirstPersonCarInterior(instance, true)` menyembunyikan kaca depan interior dan mesh stir statis bawaan GLB (misal `steer_circle_leather` pada Aventador dan `Circle.006` pada Audi R8) agar tidak terjadi tumpang tindih.

---

## 5. Fisika Berkendara & Mesin Audio Spasial

### Fisika Kendaraan (`src/main.js`)
- Kecepatan maksimum dikalibrasi 1:1 terhadap skala visual mobil (`6.40–6.90u`) dan jalan boulevard 16u: `61.5–68.0 u/s` normal dan `85.0–96.0 u/s` (`308–348 km/h`) pada mode `SPORT+`.
- Pada kecepatan `> 42 u/s`, solver collision menjalankan **2 sub-step per frame** dengan 3 titik uji (pusat bodi, bumper depan, bumper belakang) agar mobil tidak menembus sudut gedung saat kecepatan tinggi.
- Kamera chase otomatis meluruskan sudut pandang di belakang ekor mobil saat bergerak dan memperlebar `camera.fov` secara dinamis (`45° -> 65°` di 3rd-Person, `62° -> 78°` di 1st-Person).

### Mesin Audio (`src/audio/studioAudio.js`)
- **42 Suara Dialog Neural:** Dimuat on-demand dan di-cache dalam `Map` (`./voices/<actorId>_<lineIdx>.mp3`) dengan fallback ke Web Speech API apabila file tidak tersedia.
- **Audio Mesin 4 Mobil Sport (`./cars/audio/<carId>_{cruise,rev}.wav`):**
  - Disintesis menggunakan pemodelan pulsa pembakaran per silinder sesuai urutan pengapian asli, resonansi pipa knalpot, *urban canyon reverb*, dan *equal-power crossfade* untuk loop tanpa jeda.
  - **Mode Lalu Lintas AI:** 4 kanal `AudioBufferSourceNode` independen berjalan simultan dengan pergeseran *pitch* Doppler (`radialVel`), filter *lowpass* berbasis jarak, serta `StereoPannerNode`.
  - **Mode Driving Pemain:** Kanal `driveChannel` memetakan `playbackRate` (`0.42–1.72`) dan *cutoff* filter secara real-time mengikuti RPM, throttle, dan katup knalpot `SPORT+`; dilengkapi `playGearShift()` spesifik model (letupan ISR Aventador, *BOV flutter* Supra, *S-Tronic bark* R8), *tire drift screech*, dan *aerodynamic wind rush* di atas ~130 km/h.
- **Audio Dunia Lainnya:** Langkah kaki berbasis permukaan tanah, suara properti (duduk, kopi, vending, arcade 8-bit, air mancur, sinyal penyeberangan), dan *lo-fi beat* spasial dari Park Boombox.

---

## 6. Panduan Ekstensi (Menambah Mobil atau NPC Baru)

### Menambah Mobil Sport Baru
1. Tempatkan file `.glb` (menghadap `+Z`, sumbu atas `+Y`, idealnya tekstur sudah dioptimasi maks 1024px) di `public/cars/<id>.glb` serta klip audio `public/cars/audio/<id>_cruise.wav` dan `<id>_rev.wav`.
2. Daftarkan entri baru pada `SPORTS_CAR_CATALOG` di [src/world/createSportsCars.js](../src/world/createSportsCars.js) (`targetLength`, `cockpit.wheelPos`, `cockpit.eyePos`, `headlightMounts`, `exhaustOffsets`, dan parameter `driving`).
3. Tambahkan `<id>` ke `CAR_AUDIO_IDS` & `CAR_AUDIO_TUNING` di [src/audio/studioAudio.js](../src/audio/studioAudio.js).
4. Tambahkan slot parkir di `parkedSlots` atau rute boulevard di `cruiseDefs` pada [src/world/createCityLife.js](../src/world/createCityLife.js).

### Menambah NPC Warga Baru
1. Tambahkan objek definisi baru (berisi `id`, `name`, `role`, `behavior`: `'idle' | 'walker' | 'sitter'`, koordinat/waypoints, palet warna, dan 3 baris `lines`) pada `npcDefs` di [src/world/createCityLife.js](../src/world/createCityLife.js).
2. Letakkan 3 file suara MP3 di `public/voices/<id>_0.mp3`, `<id>_1.mp3`, dan `<id>_2.mp3`.
