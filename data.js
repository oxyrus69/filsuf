// data.js

const philosophersData = {
  nietzsche: {
    name: "Friedrich Nietzsche",
    years: "(1844 - 1900)",
    origin: "Jerman",
    schools:
      "Eksistensialisme, Post-strukturalisme, Nihilisme (sering dikaitkan)",
    imagePath: "../images/nietzsche.jpg",
    bio: "Friedrich Wilhelm Nietzsche adalah seorang filsuf Jerman, kritikus budaya, penyair, dan komponis yang karya-karyanya memberikan pengaruh mendalam pada filsafat Barat dan sejarah intelektual modern. Ia memulai karirnya sebagai filolog klasik sebelum beralih ke filsafat. Kesehatannya yang memburuk memaksanya pensiun dini, namun periode setelahnya justru menjadi masa paling produktifnya, menghasilkan karya-karya ikonik seperti *Thus Spoke Zarathustra*, *Beyond Good and Evil*, dan *On the Genealogy of Morality*. Ia mengalami gangguan mental pada tahun 1889 dan menghabiskan sisa hidupnya dalam perawatan.",
    ideas: [
      {
        title: "Übermensch (Manusia Unggul)",
        description: `Bukan superman fisik, melainkan individu yang berani menolak
          nilai-nilai mapan (terutama moralitas 'kawanan'
          Kristen-Platonis) dan menciptakan nilai-nilainya sendiri
          berdasarkan afirmasi kehidupan di dunia ini. Ia adalah tujuan
          evolusi spiritual manusia yang melampaui nihilisme.`,
      },
      {
        title: "Kehendak untuk Berkuasa (Will to Power)",
        description: `Ini adalah daya dorong fundamental yang ada di balik semua
        fenomena alam, termasuk perilaku manusia. Bukan sekadar
        keinginan untuk mendominasi orang lain, tetapi lebih pada
        dorongan kreatif untuk tumbuh, berkembang, mengatasi diri
        sendiri, dan mencapai potensi tertinggi.`,
      },
      {
        title: "Kematian Tuhan",
        description: `Pernyataan terkenal ini bukan berarti Tuhan secara literal mati,
        tetapi bahwa ide tentang Tuhan sebagai sumber nilai absolut dan
        makna universal telah kehilangan kredibilitasnya di era modern
        akibat Pencerahan dan sains. Ini menciptakan krisis makna
        (nihilisme) yang harus diatasi manusia.`,
      },
      {
        title: "Moralitas Tuan vs Budak",
        description: `Nietzsche menganalisis asal-usul nilai moral. Moralitas Tuan
        (Master Morality) berasal dari kaum aristokrat kuno, menilai
        'baik' sebagai segala sesuatu yang kuat, mulia, dan menegaskan
        kehidupan. Moralitas Budak (Slave Morality) lahir dari kaum
        lemah sebagai bentuk 'balas dendam' (ressentiment), menilai
        'baik' sebagai kebalikan dari nilai Tuan (kerendahan hati,
        kasihan, kesetaraan).`,
      },
      {
        title: "Amor Fati (Cintai Takdirmu)",
        description: `Sikap menerima dan bahkan mencintai segala sesuatu yang terjadi
        dalam hidup seseorang, termasuk penderitaan dan kesulitan,
        sebagai bagian tak terpisahkan dari eksistensi. Ini adalah
        bentuk afirmasi kehidupan tertinggi.`,
      },
    ],
    quotes: [
      "Apa yang tidak membunuhku, membuatku lebih kuat.",
      "Dia yang memiliki 'mengapa' untuk hidup dapat menanggung hampir semua 'bagaimana'.",
    ],
    furtherReading: [
      {
        url: "https://plato.stanford.edu/entries/nietzsche/",
        text: "Stanford Encyclopedia of Philosophy - Nietzsche (Bahasa Inggris)",
      },
      {
        url: "https://en.wikipedia.org/wiki/Friedrich_Nietzsche",
        text: "Wikipedia - Friedrich Nietzsche (Bahasa Inggris/Indonesia)",
      },
      { text: "Zarathustra, IRCiSoD, 2019.", isBook: true },
    ],
  },
  schopenhauer: {
    name: "Arthur Schopenhauer",
    years: "(1788 - 1860)",
    origin: "Jerman",
    schools: "Idealisme Jerman, Pesimisme Filosofis",
    imagePath: "../images/schopenhauer.jpg",
    bio: `Arthur Schopenhauer adalah seorang filsuf Jerman yang terkenal
    dengan karya utamanya, *Die Welt als Wille und Vorstellung* (Dunia
    sebagai Kehendak dan Representasi). Ia dikenal karena pandangan
    pesimisnya tentang eksistensi manusia, yang dipengaruhi oleh
    Immanuel Kant dan filsafat Timur (terutama Buddhisme). Meskipun
    karyanya kurang dihargai semasa hidupnya, pemikirannya memberikan
    pengaruh besar pada filsuf eksistensialis, psikoanalisis, dan
    seniman setelahnya.`,
    ideas: [
      {
        title: "Dunia sebagai Kehendak (Will)",
        description: `Di balik dunia fenomena (representasi) yang kita tangkap melalui
        indera, terdapat realitas fundamental yang buta, irasional, dan
        tak henti-hentinya berusaha: Kehendak (Wille). Kehendak ini
        adalah sumber segala penderitaan karena keinginannya tak pernah
        terpuaskan.`,
      },
      {
        title: "Pesimisme Filosofis",
        description: `Karena Kehendak adalah esensi realitas dan selalu tidak
        terpuaskan, kehidupan pada dasarnya adalah penderitaan.
        Kebahagiaan hanyalah jeda sementara dari rasa sakit atau
        kebosanan.`,
      },
      {
        title: "Pelepasan Diri",
        description: `Jalan keluar dari penderitaan adalah melalui penyangkalan
        Kehendak. Ini dapat dicapai melalui pengalaman estetika
        (terutama musik) yang melepaskan kita sementara dari Kehendak,
        dan asketisme (penyangkalan keinginan) yang terinspirasi oleh
        ajaran Timur.`,
      },
      {
        title: "Etika Welas Asih",
        description: `Mengakui bahwa semua makhluk hidup adalah manifestasi dari
        Kehendak yang sama dan menderita secara universal mengarah pada
        etika welas asih (compassion) sebagai dasar moralitas.`,
      },
    ],
    quotes: [
      "Hidup adalah pendulum yang berayun antara rasa sakit dan kebosanan.",
      "Manusia bisa melakukan apa yang dia inginkan, tetapi tidak bisa menginginkan apa yang dia inginkan.",
    ],
    furtherReading: [
      {
        url: "https://plato.stanford.edu/entries/schopenhauer/",
        text: "Stanford Encyclopedia of Philosophy - Schopenhauer (Bahasa Inggris)",
      },
      {
        url: "https://en.wikipedia.org/wiki/Arthur_Schopenhauer",
        text: "Wikipedia - Arthur Schopenhauer (Bahasa Inggris/Indonesia)",
      },
      {
        text: "The World as Will and Representation, Volume 1 & 2.",
        isBook: true,
      },
    ],
  },
  kafka: {
    name: "Franz Kafka",
    years: "(1883 - 1924)",
    origin: "Bohemia (sekarang Ceko), berbahasa Jerman",
    schools: "Modernisme, Eksistensialisme (sering dikaitkan)",
    imagePath: "../images/kafka.jpg",
    bio: `Franz Kafka adalah salah satu penulis fiksi berbahasa Jerman
    paling berpengaruh pada abad ke-20. Karya-karyanya, seperti *The
    Metamorphosis*, *The Trial*, dan *The Castle*, seringkali
    mengeksplorasi tema alienasi, absurditas birokrasi, rasa bersalah,
    dan kecemasan eksistensial. Gaya penulisannya yang unik, sering
    disebut "Kafkaesque", menggambarkan situasi surealis dan
    membingungkan di mana karakter terjebak dalam sistem yang tidak
    dapat dipahami dan opresif. Sebagian besar karyanya diterbitkan
    secara anumerta.`,
    ideas: [
      // Di Kafka, kita sebut 'Tema Utama'
      {
        title: "Absurditas dan Alienasi",
        description: `Karakter Kafka sering merasa terasing dari lingkungan mereka,
        keluarga, dan bahkan diri mereka sendiri. Mereka berjuang dalam
        dunia yang tampaknya tidak memiliki makna atau logika yang
        jelas.`,
      },
      {
        title: "Birokrasi dan Kekuasaan Opresif",
        description: `Kafka menggambarkan sistem hukum dan birokrasi sebagai kekuatan
        yang impersonal, membingungkan, dan menghancurkan individu.
        Karakter seringkali tidak tahu mengapa mereka diadili atau
        dihukum.`,
      },
      {
        title: "Rasa Bersalah dan Kecemasan",
        description: `Perasaan bersalah yang tidak jelas sumbernya dan kecemasan
        eksistensial yang mendalam sering menghantui protagonis Kafka.`,
      },
      {
        title: "Transformasi dan Identitas",
        description: `Transformasi fisik Gregor Samsa menjadi serangga dalam *The
        Metamorphosis* adalah metafora kuat untuk alienasi dan hilangnya
        identitas dalam masyarakat modern.`,
      },
    ],
    quotes: [
      "Logika memang tak tergoyahkan, tetapi ia tidak dapat menahan manusia yang ingin hidup.",
      "Aku adalah sangkar yang mencari seekor burung.",
    ],
    furtherReading: [
      {
        url: "https://en.wikipedia.org/wiki/Franz_Kafka",
        text: "Wikipedia - Franz Kafka (Bahasa Inggris/Indonesia)",
      },
      { text: "The Metamorphosis (Die Verwandlung).", isBook: true },
      { text: "The Trial (Der Process).", isBook: true },
      { text: "The Castle (Das Schloss).", isBook: true },
    ],
  },
  dostoevsky: {
    name: "Fyodor Dostoevsky",
    years: "(1821 - 1881)",
    origin: "Rusia",
    schools: "Realisme, Eksistensialisme Kristen",
    imagePath: "../images/dostoevsky.jpg",
    bio: `Fyodor Mikhailovich Dostoevsky adalah seorang novelis, penulis
    cerita pendek, esais, dan jurnalis Rusia. Karya-karyanya
    mengeksplorasi psikologi manusia dalam konteks sosial, politik,
    dan spiritual yang bergejolak di Rusia abad ke-19. Novel-novelnya
    seperti *Crime and Punishment*, *The Idiot*, *Demons*, dan *The
    Brothers Karamazov* dianggap sebagai mahakarya sastra dunia dan
    memberikan wawasan mendalam tentang kondisi manusia, kebebasan,
    iman, dan penderitaan. Pengalaman hidupnya yang penuh gejolak,
    termasuk hukuman mati palsu dan pengasingan di Siberia, sangat
    mempengaruhi tema-tema dalam tulisannya.`,
    ideas: [
      // Di Dostoevsky, kita sebut 'Tema Utama'
      {
        title: "Psikologi Manusia yang Mendalam",
        description: `Dostoevsky ahli dalam menggambarkan kompleksitas pikiran
        manusia, termasuk motif tersembunyi, konflik internal, dan
        kondisi psikologis ekstrem. Karakter-karakternya sering bergulat
        dengan ide-ide filosofis dan teologis.`,
      },
      {
        title: "Kebebasan dan Tanggung Jawab Moral",
        description: `Eksplorasi tentang kebebasan manusia untuk memilih antara
        kebaikan dan kejahatan, serta konsekuensi moral dari pilihan
        tersebut, adalah tema sentral. Apakah manusia benar-benar bebas
        jika tidak ada Tuhan atau moralitas absolut?`,
      },
      {
        title: "Penderitaan dan Penebusan",
        description: `Penderitaan sering digambarkan sebagai jalan menuju pemahaman
        spiritual atau penebusan dosa. Karakter seringkali harus melalui
        penderitaan besar untuk mencapai pencerahan atau transformasi.`,
      },
      {
        title: "Iman vs Keraguan",
        description: `Konflik antara iman religius (terutama Kristen Ortodoks) dan
        keraguan rasional atau nihilisme ateistik sering menjadi inti
        drama dalam novel-novelnya.`,
      },
      {
        title: "Kritik Sosial dan Politik",
        description: `Meskipun fokus pada individu, Dostoevsky juga mengkritik tren
        sosial dan politik di Rusia pada masanya, termasuk pengaruh
        ide-ide Barat seperti sosialisme dan nihilisme.`,
      },
    ],
    quotes: [
      `"Manusia adalah misteri. Perlu dipecahkan, dan jika Anda
        menghabiskan seluruh hidup Anda untuk memecahkannya, jangan
        katakan bahwa Anda telah menyia-nyiakan waktu."`,
      "Mencintai seseorang berarti melihatnya sebagaimana Tuhan maksudkan.",
    ],
    furtherReading: [
      {
        url: "https://en.wikipedia.org/wiki/Fyodor_Dostoevsky",
        text: "Wikipedia - Fyodor Dostoevsky (Bahasa Inggris/Indonesia)",
      },
      { text: "Crime and Punishment.", isBook: true },
      { text: "Notes from Underground.", isBook: true },
      { text: "The Brothers Karamazov.", isBook: true },
    ],
  },
  // Tambahkan data filsuf lain di sini dengan key unik (misal: 'camus', 'sartre')
};
