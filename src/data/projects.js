// Data daftar proyek yang dipakai oleh komponen ProjectSection dan ProjectCard.
// Setiap objek merepresentasikan satu proyek dengan properti yang digunakan di UI.
const projects = [
  {
    id: 1, // unique numeric id, biasa dipakai sebagai `key` saat merender list di React
    title: 'Aplikasi Card', // judul proyek yang ditampilkan di kartu
    description:
      'Aplikasi ini adalah proyek frontend React + Vite untuk menampilkan daftar siswa kelas XI RPL.', // ringkasan singkat proyek
    tech: ['React', 'Vite', 'JavaScript', 'CSS'], // array teknologi yang digunakan
    image: '/card.jpg', // path gambar relatif ke folder `public/`
    link: 'https://app-ten-rose-89.vercel.app', // URL demo live (opsional)
    github: 'https://github.com/zammal252009-code/aplikasi-card', // URL repo GitHub (opsional)
  },
  {
    id: 2, // id unik kedua
    title: 'To-Do List',
    description:
      'Aplikasi todo list sederhana dengan React yang memungkinkan pengguna menambahkan dan menghapus tugas sehari-hari.',
    tech: ['React', 'Vite', 'JavaScript', 'CSS'],
    image: '/To-Do List.jpg',
    link: 'https://todo-list-blue-five-66.vercel.app',
    github: 'https://github.com/zammal252009-code/todo-list',
  },
  {
    id: 3,
    title: 'Dashboard css',
    description:
      'Dashboard sederhana dengan CSS untuk menampilkan informasi secara real-time.',
    tech: ['React', 'Vite', 'JavaScript', 'CSS'],
    image: '/Weather.jpg',
    link: 'https://dasboard-css.vercel.app',
    github: 'https://github.com/zammal252009-code/dashboard',
  },
  {
    id: 4,
    title: 'Aplikasi Penghitung Hafalan',
    description:
      'Aplikasi untuk menghitung jumlah hafalan yang telah dikuasai oleh pengguna.',
    tech: ['React', 'Vite', 'JavaScript', 'CSS'],
    image: '/hafalan.jpg',
    link: 'https://perhitungan-three.vercel.app',
    github: 'https://github.com/zammal252009-code/perhitungan',
  },
  {
    id: 5,
    title: 'Hafalan',
    description: 'Hafalan yang telah di setorkan dalam sekali duduk.',
    tech: ['Tasmi', 'Juz 27', 'Setoran', '"empty" source code'], // bisa berisi nilai non-teknis karena ini lebih ke kategori
    image: '/tasmi.jpg',
    link: 'https://drive.google.com/file/d/1iKw2ENEdSO1JpG8y73cGmuF8rL6yol9E/view?usp=drive_link',
    // `github` tidak disertakan di sini, artinya repo mungkin tidak tersedia publik
  },
  {
    id: 6,
    title: 'Hafalan',
    description: 'Hafalan yang telah di setorkan dalam sekali duduk.',
    tech: ['Tasmi', 'Juz 28', 'Setoran', '"empty" source code'],
    image: '/tasmi.jpg',
    link: 'https://drive.google.com/file/d/1E5n4lAVtOHP1_ulRRzuZTL-QqzfLgNgF/view?usp=drive_link',
  },
]

export default projects // ekspor default untuk diimpor oleh komponen lain
