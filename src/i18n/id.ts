import type { SiteCopy } from "./en.ts";

export const id: SiteCopy = {
  locale: "id",
  htmlLang: "id",
  skipToContent: "Lewati ke konten",
  meta: {
    siteName: "Meguustudio",
    defaultDescription: "Studio perangkat lunak dan kreasi digital independen.",
    homeTitle: "Meguustudio",
    privacyTitle: "Kebijakan Privasi · Meguustudio",
    privacyDescription: "Cara situs dan aplikasi resmi Meguustudio menjaga privasi pengguna.",
    securityTitle: "Kebijakan Keamanan · Meguustudio",
    securityDescription:
      "Cara melaporkan masalah keamanan dan memastikan keaslian rilis resmi Meguustudio.",
  },
  nav: {
    homeAriaLabel: "Beranda Meguustudio",
    privacy: "Privasi",
    security: "Keamanan",
    switchLocaleLabel: "Ubah bahasa ke Inggris",
    themeToggleLabel: "Ubah tema warna",
    themeToLight: "Ubah ke tema terang",
    themeToDark: "Ubah ke tema gelap",
  },
  colophon: {
    domain: "meguustudio.tech",
    maintainerPrefix: "Dikelola oleh",
    copyright: "Copyright © 2026 Meguustudio",
  },
  home: {
    wordmarkSrTitle: "Meguustudio",
    directoryLabel: "Direktori studio",
    directory: [
      {
        label: "GitHub",
        target: "github.com/meguustudio",
        href: "https://github.com/meguustudio",
        external: true,
      },
      {
        label: "Kontak",
        target: "contact@meguustudio.tech",
        href: "mailto:contact@meguustudio.tech",
        external: true,
      },
      {
        label: "Privasi",
        target: "/id/privacy",
        href: "/id/privacy",
        external: false,
      },
      {
        label: "Keamanan",
        target: "/id/security",
        href: "/id/security",
        external: false,
      },
    ],
  },
  privacy: {
    title: "Kebijakan Privasi",
    updatedLabel: "Diperbarui",
    updatedDate: "5 Desember 2026",
    updatedIso: "2026-12-05",
    canonicalDisplay: "meguustudio.tech/id/privacy",
    sections: [
      {
        heading: "Ruang lingkup",
        paragraphs: [
          "Kebijakan ini berlaku untuk situs meguustudio.tech serta aplikasi dan alat web resmi yang dirilis oleh Meguustudio, kecuali suatu produk menyertakan pemberitahuan tambahan.",
        ],
      },
      {
        heading: "Tanpa pelacakan atau iklan",
        paragraphs: [
          "Situs dan aplikasi Meguustudio tidak memasang iklan pihak ketiga, tidak menjual data pribadi, dan tidak melacak cara Anda menjelajah atau memakai produk kami.",
        ],
      },
      {
        heading: "Pengaturan tersimpan di perangkat Anda",
        paragraphs: [
          "Pilihan seperti tampilan Terang atau Gelap di situs ini, maupun pengaturan di dalam aplikasi kami, disimpan langsung di perangkat Anda sendiri dan tidak pernah dikirim kembali kepada kami.",
        ],
      },
      {
        heading: "Cara halaman dan data publik dimuat",
        paragraphs: [
          "Situs ini dikirim melalui jaringan Cloudflare agar halaman dapat diakses dengan lancar dan terlindungi dari lalu lintas berbahaya. Cloudflare memproses data koneksi rutin yang diperlukan untuk menampilkan halaman sesuai kebijakan privasinya. Meguustudio tidak menyimpan catatan pengunjung atau profil pengguna terpisah.",
          "Jika suatu aplikasi Meguustudio menampilkan peta atau data referensi publik, sumber data tersebut dicantumkan secara terbuka di dalam aplikasi.",
        ],
      },
      {
        heading: "Saat Anda menghubungi kami",
        paragraphs: [
          "Jika Anda mengirim pesan ke contact@meguustudio.tech atau security@meguustudio.tech, pesan tersebut hanya digunakan untuk membalas pertanyaan Anda atau menangani laporan yang Anda kirimkan.",
        ],
      },
      {
        heading: "Pembaruan dan pertanyaan",
        paragraphs: [
          "Setiap perubahan pada kebijakan ini akan ditampilkan di halaman ini beserta tanggal pembaruannya. Pertanyaan dapat dikirim kapan saja ke contact@meguustudio.tech.",
        ],
      },
    ],
    contactPrompt: "contact@meguustudio.tech",
  },
  security: {
    title: "Kebijakan Keamanan",
    updatedLabel: "Diperbarui",
    updatedDate: "5 Desember 2026",
    updatedIso: "2026-12-05",
    canonicalDisplay: "meguustudio.tech/id/security",
    sections: [
      {
        heading: "Melaporkan masalah keamanan",
        paragraphs: [
          "Jika Anda menemukan celah yang dapat memengaruhi keamanan atau privasi pengguna pada aplikasi maupun situs Meguustudio, harap laporkan secara privat dan jangan memublikasikannya di ruang terbuka.",
          "Kirim laporan ke security@meguustudio.tech, atau gunakan fitur pelaporan kerentanan privat di repositori terkait pada github.com/meguustudio. Sertakan nama aplikasi atau halaman, perangkat atau peramban yang digunakan, serta langkah singkat untuk mengulang masalahnya.",
        ],
      },
      {
        heading: "Apa yang dapat Anda harapkan",
        paragraphs: [
          "Meguustudio adalah studio independen. Kami menargetkan konfirmasi penerimaan dalam 72 jam, penilaian dampak dalam 7 hari, dan koordinasi perbaikan sebelum rincian diumumkan secara publik. Beri tahu kami jika Anda ingin dicantumkan kredit dengan nama atau panggilan pilihan Anda.",
        ],
      },
      {
        heading: "Memastikan unduhan resmi",
        paragraphs: [
          "Perangkat lunak resmi hanya dirilis melalui github.com/meguustudio dan kanal distribusi yang kami cantumkan. Setiap rilis menyertakan berkas verifikasi SHA256SUMS.txt agar siapa pun yang ingin memeriksa keaslian unduhan sebelum memasang dapat memastikan berkasnya tidak diubah.",
        ],
        codeBlock: {
          caption: "Verifikasi checksum opsional",
          content: `# Linux / macOS
sha256sum -c SHA256SUMS.txt

# Windows PowerShell
Get-FileHash .\\<nama-berkas> -Algorithm SHA256`,
        },
      },
      {
        heading: "Salinan tidak resmi",
        paragraphs: [
          "Kode sumber terbuka dapat dipelajari atau dimodifikasi sesuai lisensinya, sedangkan nama Meguustudio, logo, dan identitas resmi aplikasi tetap dilindungi agar pengguna selalu dapat membedakan rilis resmi dari salinan pihak ketiga.",
        ],
      },
    ],
    referencesHeading: "Rujukan",
    references: [
      {
        label: "SECURITY.md di GitHub",
        href: "https://github.com/meguustudio/.github/blob/main/SECURITY.md",
        external: true,
      },
      {
        label: "Kebijakan merek dan fork (TRADEMARKS.md)",
        href: "https://github.com/meguustudio/.github/blob/main/TRADEMARKS.md",
        external: true,
      },
      {
        label: "/.well-known/security.txt",
        href: "/.well-known/security.txt",
        external: false,
      },
    ],
  },
};
