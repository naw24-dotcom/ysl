/* ======================================================
   SONGS - apne favourite gaane yahan likho.
   Do tareeqe hain (jo pasand ho wo use karo):
   1) file: "songs/naam.mp3"  -> mp3 ko "songs" folder mein rakho,
      website ke andar hi chalega
   2) link: "https://..."     -> YouTube/Spotify ka link, dabane par
      naye tab mein khulega (file ki zaroorat nahi)
   ====================================================== */
/* ---- PHOTO LAGANI HO TO ----
   1) photo ko isi folder mein rakho (jaise janu.jpg)
   2) NEECHE wali line mein naam likho -> sab gaanon par ye photo aayegi
   3) kisi gaane ki alag photo chahiye to us gaane mein  cover: "naam.jpg"  likho */
const DEFAULT_COVER = ""; // jaise: "janu.jpg"

const SONGS = [
  {
    title: "Main Rang Sharbaton Ka",
    artist: "Atif Aslam",
    file: "Song1.mp3",
    cover: "rangshrbt.jpg",
  },
  {
    title: "ALIF",
    artist: "Ahsan Javed",
    file: "ALIFAhsanJaved.mp3",
    cover: "alif.jpeg",
  },
  {
    title: "HUM",
    artist: "Murtaza Qizilbash",
    file: "MurtazaQizilbashHum.mp3",
    cover: "hum.jpeg",
  },
  {
    title: "TUM",
    artist: "Murtaza Qizilbash",
    file: "MurtazaQizilbashTum.mp3",
    cover: "tum.jpeg",
  },
  {
    title: "Tum Ho Toh Sab Acha Hai",
    artist: "Saiyaara",
    file: "TumHoTohSabAchhaHai.mp3",
    cover: "tum ho to sab.jpeg",
  },

  {
    title: "Aankhon Se Batana",
    artist: "Dikshant",
    file: "Aankhon Se Batana .mp3",
    cover: "images (1).jpeg",
  },

  {
    title: "Samjho Na",
    artist: "Aditya Rikhari",
    file: "Aditya Rikhari - SAMJHO NA .mp3",
    cover: "Samjho Na.jpeg",
  },

  {
    title: "Alfaaz Mashup Unki Tareef Mein",
    artist: "Various Artists",
    file: "Alfaaz Mashup  Unki Tareef Mein Ishq Sufiyana  Lofi.mp3",
    cover: "Alfaaz Mashup Unki Tareef.jpeg",
  },

  {
    title: "All Trending Songs Of 2026",
    artist: "Unknown",
    file: "All Trending Song Of 2026.mp3",
    cover: "allsong 2026.jpeg",
  },

  {
    title: "A Playlist Cause You Are Falling In Love",
    artist: "Unknown",
    file: "A playlist cause you are falling in love.mp3",
    cover: "A Playlist Cause You Are Falling In Love.jpg",
  },

  {
    title: "Arz Kiya Hai X Safar",
    artist: "Mashup",
    file: "Arz Kiya Hai X Safar.mp3",
    cover: "Arz Kiya Hai X SafarMashup.jpeg",
  },

  {
    title: "Bayaan",
    artist: "Asfar Hussain",
    file: "Bayaan.mp3",
    cover: "Bayaan.jpeg",
  },

  {
    title: "Dil Diyan Gallan",
    artist: "Atif Aslam",
    file: "Dil Diyan Gallan.mp3",
    cover: "Dil Diyan Gallan.jpeg",
  },

  {
    title: "Alfaaz",
    artist: "Hamza Malik, Zain Zohaib",
    file: "Hamza Malik, Zain Zohaib - Alfaaz.mp3",
    cover: "Alfaaz Hamza Malik, Zain Zohaib.jpeg",
  },

  {
    title: "Radha",
    artist: "Hasan Raheem",
    file: "Hasan Raheem Radha Prod .mp3",
    cover: "Radha.jpeg",
  },

  {
    title: "Wishes",
    artist: "Hasan Raheem, Talwiinder",
    file: "Hasan RaheemWishes ft Talwiinder.mp3",
    cover: "Wishes.jpeg",
  },

  {
    title: "Ishq Sufiyana",
    artist: "Kamal Khan",
    file: "Ishq Sufiyana.mp3",
    cover: "Ishq Sufiyana.jpeg",
  },

  {
    title: "Jab Tak",
    artist: "Armaan Malik",
    file: "JAB TAK.mp3",
    cover: "Jab Tak.jpeg",
  },

  {
    title: "Chaleya",
    artist: "Arijit Singh, Shilpa Rao",
    file: "JAWANChaleya .mp3",
    cover: "Chaleya.jpeg",           
  },

  {
    title: "Kinna Sona",
    artist: "Unknown",
    file: "Kinna Sona.mp3",
    cover: "Kinna Sona.jpeg",
  },

  {
    title: "Maine Jana Mujh Mein Tum",
    artist: "Asa Singh Mastana",
    file: "Maine Jana Mujh Mein Tu.mp3",
    cover: "Maine Jana Mujh Mein Tum.jpeg",    
  },

  {
    title: "Memories",
    artist: "Hasan Raheem",
    file: "MEMORIES .mp3",
    cover: "Memories.jpeg",
  },

  {
    title: "Nashe Mein Hun",
    artist: "Hasan Raheem",
    file: "NASHE ME HUN.mp3",
    cover: "Nashe Mein Hun.jpeg",
  },

  {
    title: "Obvious",
    artist: "Hasan Raheem",
    file: "OBVIOUS .mp3",
    cover: "Obvious.jpeg",
  },

  {
    title: "Paro",
    artist: "Aditya Rikhari",
    file: "Paro.mp3",
    cover: "Paro.jpeg",
  },

  {
    title: "Rahat Fateh Ali Khan Mashup",
    artist: "Rahat Fateh Ali Khan",
    file: "Rahat Fateh Ali Khan Mashup.mp3",
    cover: "Rahat Fateh Ali Khan Mashup.jpeg",
  },

  {
    title: "Ranbir Kapoor Mashup 2024",
    artist: "Various Artists",
    file: "Ranbir Kapoor Mashup 2024 .mp3",
    cover: "Ranbir Kapoor Mashup 2024.jpeg",
  },

  {
    title: "Samjho Na X Wishes Mashup",
    artist: "Mashup",         
    file: "Samjho Na X Wishes - Mashup .mp3",
    cover: "Samjho Na X Wishes Mashup.jpeg",
  },

  {
    title: "Sun Saawariya",
    artist: "Yaani Karnawat",    
    file: "sun saawariya.mp3",
    cover: "Sun Saawariya.jpeg",
  },

  {
    title: "Teri Hogaiyan",
    artist: "Vishal Mishra",
    file: "Teri Hogaiyan.mp3",
    cover: "Teri Hogaiyan.jpeg",
  },

  {
    title: "Tu Hai Kahan",
    artist: "AUR",
    file: "Tu Hai Kahan.mp3",
    cover: "Tu Hai Kahan.jpeg",
  },

  {
    title: "Tum Se Hi",
    artist: "Mohit Chauhan",
    file: "Tum Se Hi.mp3",
    cover: "Tum Se Hi.jpeg",
  },

  {
    title: "Ye Tune Kya Kiya",
    artist: "Javed Bashir", 
    file: "Ye Tune Kya Kiya .mp3",
    cover: "Ye Tune Kya Kiya.jpeg",
  },
];
