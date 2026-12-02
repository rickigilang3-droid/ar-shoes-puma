// Panduan edukasi pengecekan keaslian (Legit Check: Asli vs KW) untuk seluruh koleksi sepatu.
// Setiap poin check dipetakan ke partId hotspot 3D masing-masing sepatu.

export const LEGIT_CHECK_GUIDES = {
  'nike-air-force-1': {
    skuHint: 'Cocokkan kode SKU pada box dengan label di dalam lidah sepatu (contoh Triple White: CW2288-111). Pastikan font Nike tercetak tajam, jarak huruf rapi, dan tanggal produksi konsisten.',
    checks: [
      {
        id: 'af1-toebox',
        partId: 'upper',
        title: 'Toe Box & Lubang Perforasi',
        authentic: 'Kulit full-grain terasa kokoh namun lentur. Lubang perforasi tersusun simetris, bersih tanpa sisa potongan kulit, dan bentuk toe box membulat proporsional.',
        fake: 'Bahan terasa kaku seperti plastik mengilap, lubang perforasi miring atau ada yang tersumbat, dan ujung toe box terlihat terlalu mengotak atau gepeng.',
      },
      {
        id: 'af1-swoosh',
        partId: 'swoosh',
        title: 'Bentuk Swoosh & Jahitan Panel',
        authentic: 'Kurva Swoosh melengkung halus dengan ujung ekor runcing presisi. Jahitan ganda di sepanjang tepi panel rapat, rata, dan tidak ada benang longgar.',
        fake: 'Lengkungan Swoosh terlihat terlalu gemuk atau terlalu kurus, jahitan jarang-jarang, dan sering ditemukan ujung benang mencuat di sudut panel.',
      },
      {
        id: 'af1-tongue',
        partId: 'tongue',
        title: 'Label Lidah, Lace Dubrae & Tali',
        authentic: 'Tag tenun pada lidah rapi dengan huruf "AIR FORCE 1" tajam. Pelat logam tali (dubrae) bertuliskan AF1 terukir rapi dengan sudut membulat.',
        fake: 'Tulisan pada tag lidah tampak tebal sebelah atau berdempetan, pelat logam tali terasa ringan dengan ukiran dangkal dan tepi kasar.',
      },
      {
        id: 'af1-midsole',
        partId: 'midsole',
        title: 'Midsole & Emboss Tulisan AIR',
        authentic: 'Tulisan "AIR" dan garis tepi pada sisi tumit midsole tercetak timbul tajam. Sambungan lem antara upper dan midsole bersih tanpa lelehan.',
        fake: 'Tulisan "AIR" tampak buram, terlalu tebal, atau posisinya miring. Sering terlihat sisa lem kuning/bening di lipatan sambungan sol.',
      },
      {
        id: 'af1-heel',
        partId: 'heel',
        title: 'Bordir Tumit & Outsole Pivot',
        authentic: 'Bordir "NIKE AIR" di tab tumit tebal, simetris, dan tidak ada benang menyambung antar huruf. Karet outsole lentur dengan pola pivot-circle tajam.',
        fake: 'Benang bordir antar huruf saling menyambung (connected stitching), huruf miring, dan karet sol terasa sangat keras atau licin.',
      },
    ],
  },

  'nike-dunk-low': {
    skuHint: 'Cocokkan nomor SKU pada label dalam lidah (contoh Panda: DD1391-100) dengan stiker box. Pastikan font, barcode, dan informasi pabrikasi tercetak jelas.',
    checks: [
      {
        id: 'dunk-upper',
        partId: 'upper',
        title: 'Panel Kulit & Perforasi Toe Box',
        authentic: 'Lapisan panel kulit di sekitar toe box dan mudguard memiliki jahitan ganda rapat dan simetris. Baris lubang perforasi bersih dan melengkung konsisten.',
        fake: 'Potongan kulit overlay bergerigi atau tidak rata, lubang perforasi tidak sejajar, dan permukaan kulit terlihat terlalu mengilap seperti vinil.',
      },
      {
        id: 'dunk-swoosh',
        partId: 'swoosh',
        title: 'Kurva Swoosh & Jahitan Samping',
        authentic: 'Swoosh menempel rata mengikuti kontur panel samping dengan ujung ekor lancip bersih dan jahitan mengikuti tepi tanpa loncatan benang.',
        fake: 'Ujung Swoosh tumpul, posisi terlalu tinggi/rendah dari garis jahitan tengah, atau jahitan keluar dari jalur tepi.',
      },
      {
        id: 'dunk-tongue',
        partId: 'tongue',
        title: 'Label Lidah & Tag SKU (DD1391-100)',
        authentic: 'Lidah berbahan mesh/nilon empuk dengan tag tenun "NIKE" bersih. Label ukuran di balik lidah memiliki font presisi dan kode SKU sama dengan box.',
        fake: 'Lidah terlalu tipis atau kaku, logo Swoosh di tag lidah terdistorsi, serta font size tag terlihat buram atau spasinya tidak teratur.',
      },
      {
        id: 'dunk-midsole',
        partId: 'midsole',
        title: 'Konstruksi Cupsole & Jahitan 360°',
        authentic: 'Dinding midsole rapi dengan jahitan keliling 360° terbenam rapi di dalam alur sol. Kelenturan sol pas, tidak kaku seperti batu.',
        fake: 'Garis batas cat antara midsole putih dan outsole berwarna berantakan/belepotan, serta jahitan sol tampak renggang.',
      },
      {
        id: 'dunk-outsole',
        partId: 'outsole',
        title: 'Tapak Pivot-Circle & Bordir Tumit',
        authentic: 'Pola lingkaran pivot-circle dan cetakan logo Nike di bawah outsole sangat tajam. Bordir "NIKE" di tumit rapi tanpa benang penghubung.',
        fake: 'Cetakan logo Nike di bawah sol dangkal/buram, dan bordir "NIKE" di belakang memiliki huruf "E" atau "K" yang menyatu benangnya.',
      },
    ],
  },

  'nike-air-max-270': {
    skuHint: 'Cek SKU resmi di balik lidah (contoh: AH8050-005 untuk Triple Black) dan pastikan sama dengan stiker box beserta ukuran CM/EU.',
    checks: [
      {
        id: 'am270-upper',
        partId: 'upper',
        title: 'Mesh Rekayasa & Lapisan Tanpa Jahit',
        authentic: 'Jaring engineered mesh berpori rapat dan rapi, sedangkan overlay sintetis (no-sew) menempel mulus tanpa kerutan.',
        fake: 'Lubang mesh terlihat kasar/longgar dan lapisan no-sew mudah menggelembung atau terlihat bekas lem di pinggirannya.',
      },
      {
        id: 'am270-air',
        partId: 'air-unit',
        title: 'Kapsul Max Air 270° Tumit',
        authentic: 'Kantung udara di tumit jernih, simetris, berisi tekanan udara padat (membal saat ditekan, tidak kempes), dan menyatu rapi dengan foam.',
        fake: 'Plastik kapsul Air terlihat keruh/berembun, terlalu lembek atau justru keras seperti plastik kosong, dan sambungan ke midsole tidak rata.',
      },
      {
        id: 'am270-swoosh',
        partId: 'swoosh',
        title: 'Mini Swoosh & Detail Grafis',
        authentic: 'Mini Swoosh samping dan tulisan "270" / "AIR" tercetak tajam dengan warna solid dan posisi simetris antara sepatu kiri dan kanan.',
        fake: 'Cetakan logo terlihat buram, mudah terkelupas, atau posisi tulisan "270" miring dan tidak sejajar.',
      },
      {
        id: 'am270-midsole',
        partId: 'midsole',
        title: 'Midsole Busa Dual-Density',
        authentic: 'Busa bagian depan terasa ringan dan empuk dengan garis cetakan halus tanpa pori-pori gelembung udara besar.',
        fake: 'Busa terasa keras dan padat berlebih, tekstur permukaan berlubang-lubang kasar akibat cetakan kurang presisi.',
      },
      {
        id: 'am270-heel',
        partId: 'heel',
        title: 'Pull Tab Tumit & Outsole',
        authentic: 'Pull tab belakang kokoh dan jahitannya simetris di tengah tumit; tapak karet outsole menempel kuat mengikuti kontur Air unit.',
        fake: 'Pull tab miring ke satu sisi dan karet outsole tipis atau terasa licin saat digesekkan di lantai.',
      },
    ],
  },

  'nike-air-jordan': {
    skuHint: 'Periksa label ukuran di dalam kerah/lidah untuk mencocokkan kode style 9 karakter (mis. 555088-xxx atau DZ5485-xxx) dengan stiker kotak.',
    checks: [
      {
        id: 'aj-upper',
        partId: 'upper',
        title: 'Bentuk Toe Box & Kualitas Kulit',
        authentic: 'Profil toe box ramping (tidak terlalu menukik/mengotak) dengan lubang perforasi simetris. Kulit terasa bertekstur alami dan lembut.',
        fake: 'Toe box tampak gemuk/tebal, kulit terasa kaku seperti karton berlapis plastik, dan lipatan cepat pecah saat ditekuk.',
      },
      {
        id: 'aj-logo',
        partId: 'logo',
        title: 'Emboss Wings Logo & Swoosh',
        authentic: 'Logo Air Jordan Wings tercetak cekung (debossed) sangat tajam—huruf "R" dan "D" pada kata JORDAN bersentuhan bagian bawahnya, dan arah logo mengarah ke lubang tali atas.',
        fake: 'Cetakan Wings logo dangkal atau buram, huruf R dan D terpisah jauh, serta arah logo meleset dari lubang tali teratas.',
      },
      {
        id: 'aj-tongue',
        partId: 'tongue',
        title: 'Label Nike Air pada Lidah',
        authentic: 'Tulisan "NIKE AIR" dan simbol ® pada tag lidah tenun sangat jelas dengan jarak jahitan keliling yang rapi dan rapat.',
        fake: 'Teks pada tag lidah terlalu tipis/tebal, simbol ® tidak terbaca, atau posisi label agak miring.',
      },
      {
        id: 'aj-midsole',
        partId: 'midsole',
        title: 'Jahitan Midsole & Cat Batas Sol',
        authentic: 'Garis batas warna antara midsole dan outsole sangat tajam dan lurus. Jahitan di alur midsole rapat serta teratur.',
        fake: 'Cat garis batas outsole bergelombang atau meluber ke dinding midsole putih.',
      },
      {
        id: 'aj-heel',
        partId: 'heel',
        title: 'Bentuk Hourglass Tumit',
        authentic: 'Jika dilihat dari belakang, bagian tumit membentuk lekukan jam pasir (hourglass shape)—melebar di atas, menyempit di tengah, dan melebar di bawah.',
        fake: 'Bagian belakang sepatu terlihat lurus kaku seperti tabung tanpa lekukan pinggang hourglass.',
      },
    ],
  },

  'puma-carina-leather': {
    skuHint: 'Cocokkan kode artikel PUMA (6 digit + 2 digit warna) pada stiker box dengan tag di bawah lidah sepatu.',
    checks: [
      {
        id: 'carina-upper',
        partId: 'upper',
        title: 'Upper Kulit & Perforasi Depan',
        authentic: 'Permukaan kulit halus dan bersih dengan lubang perforasi depan yang rata serta jahitan ganda yang rapi.',
        fake: 'Bahan sintetis berbau lem menyengat, permukaan kulit berkerut tidak wajar, dan lubang ventilasi tidak sejajar.',
      },
      {
        id: 'carina-formstrip',
        partId: 'formstrip',
        title: 'PUMA Formstrip & Foil Logo',
        authentic: 'Lengkungan Formstrip di sisi sepatu mulus dan simetris. Cap logo PUMA di samping dan tumit tercetak tajam tidak mudah luntur.',
        fake: 'Garis Formstrip patah-patah lengkungannya, jahitan keluar jalur, atau cap logo buram.',
      },
      {
        id: 'carina-tongue',
        partId: 'tongue',
        title: 'Tag Lidah & Insole SoftFoam+',
        authentic: 'Tag lidah PUMA rapi dan insole bertuliskan teknologi SoftFoam+ terasa empuk membal saat ditekan.',
        fake: 'Busa insole terasa tipis dan keras, serta cetakan tulisan di insole mudah terkelupas.',
      },
      {
        id: 'carina-midsole',
        partId: 'midsole',
        title: 'Midsole Platform & Tekstur Depan/Tumit',
        authentic: 'Sol platform agak tinggi dengan tekstur garis vertikal di ujung jari dan tumit tercetak sangat tegas dan bersih.',
        fake: 'Cetakan garis tekstur pada dinding sol terlihat tumpul/kabur dan terdapat sisa potongan karet di tepi.',
      },
      {
        id: 'carina-outsole',
        partId: 'outsole',
        title: 'Outsole Karet & Tumit',
        authentic: 'Tapak outsole karet kokoh dengan logo PUMA tercetak jelas di bagian tengah bawah.',
        fake: 'Outsole terasa sangat ringan seperti busa plastik murah dan licin.',
      },
    ],
  },

  'puma-suede': {
    skuHint: 'Cocokkan kode artikel (contoh Classic XXI: 374915-xx / 352634-03) pada label dalam lidah dengan stiker box PUMA.',
    checks: [
      {
        id: 'suede-upper',
        partId: 'upper',
        title: 'Tekstur Kulit Suede Alami',
        authentic: 'Suede memiliki bulu halus (nap) yang berubah arah/nuansa saat diusap jari, terasa lembut, dan warnanya merata.',
        fake: 'Bahan terasa kasar seperti beludru sintetis/karton mati (tidak ada efek nap saat diusap) dan warna tampak kusam.',
      },
      {
        id: 'suede-formstrip',
        partId: 'formstrip',
        title: 'Formstrip & Foil Emas PUMA SUEDE',
        authentic: 'Foil emas bertuliskan "PUMA SUEDE" beserta logo kucing melompat di samping Formstrip tercetak sangat tajam dan berkilau rapi.',
        fake: 'Cetakan foil emas terlihat melebar/bleber, huruf tidak terbaca jelas, atau posisi terlalu menempel ke garis jahitan.',
      },
      {
        id: 'suede-tongue',
        partId: 'tongue',
        title: 'Label Tenun Lidah & Tali Pipih',
        authentic: 'Label tenun PUMA klasik di lidah dijahit rapi dengan detail warna tajam. Tali pipih lebar (fat laces) terasa tebal dan padat.',
        fake: 'Tali tipis dan mudah terurai seratnya, sementara tag lidah terlihat kasar.',
      },
      {
        id: 'suede-midsole',
        partId: 'midsole',
        title: 'Midsole Bertekstur & Jahitan Tepi',
        authentic: 'Midsole karet memiliki tekstur butiran khas di dinding samping dan garis logo PUMA emboss di tumit samping.',
        fake: 'Dinding sol terlalu licin atau buram cetakannya, serta sambungan ke upper suede banyak menyisakan lem.',
      },
      {
        id: 'suede-outsole',
        partId: 'outsole',
        title: 'Outsole Tapak Kotak & Logo Tumit',
        authentic: 'Pola kotak-kotak di bawah sol tegas dan logo kucing PUMA di tab tumit belakang proporsional.',
        fake: 'Logo kucing di tumit tampak gemuk/terdistorsi dan karet sol berbau menyengat.',
      },
    ],
  },

  'puma-vintage-sneaker': {
    skuHint: 'Periksa label ukuran di bawah lidah sepatu untuk memastikan kode seri, ukuran EU/CM, dan negara produksi sesuai dengan kotak.',
    checks: [
      {
        id: 'pv-upper',
        partId: 'upper',
        title: 'Proporsi Upper Retro & Jahitan',
        authentic: 'Sambungan panel upper simetris antara sisi dalam dan luar dengan kerapatan jahitan yang konsisten.',
        fake: 'Jahitan miring, jarak benang tidak teratur, dan bahan upper terasa tipis.',
      },
      {
        id: 'pv-side',
        partId: 'side',
        title: 'Panel Samping & Garis Ikonik',
        authentic: 'Potongan panel samping bersih tanpa serabut berlebih dan lengkungan garis samping halus.',
        fake: 'Tepi potongan panel kasar dan garis samping tampak patah-patah.',
      },
      {
        id: 'pv-tongue',
        partId: 'tongue',
        title: 'Lidah & Tali Sepatu',
        authentic: 'Lidah empuk berada tepat di tengah punggung kaki saat diikat, lubang tali terpasang sejajar.',
        fake: 'Lidah mudah bergeser miring karena potongan tidak simetris dan lubang tali tidak rapi.',
      },
      {
        id: 'pv-midsole',
        partId: 'midsole',
        title: 'Konstruksi Midsole Klasik',
        authentic: 'Profil midsole rata dan menempel kuat dengan upper tanpa celah atau lem berlebih.',
        fake: 'Terlihat celah antara karet sol dan upper atau bekas lem kuning yang mencolok.',
      },
      {
        id: 'pv-outsole',
        partId: 'outsole',
        title: 'Outsole Karet & Penyangga Tumit',
        authentic: 'Karet tapak bawah padat dan lentur; penyangga tumit belakang terasa kokoh saat ditekan.',
        fake: 'Penyangga tumit lembek mudah penyok saat ditekan jari dan karet sol sangat kaku.',
      },
    ],
  },

  'adidas-running-green': {
    skuHint: 'Cek tag lidah bagian dalam: pastikan kode artikel (ART) pada sepatu kiri dan kanan berbeda nomor seri produksinya di bagian bawah (# serial number unik).',
    checks: [
      {
        id: 'arun-upper',
        partId: 'upper',
        title: 'Rajutan Mesh Bernapas',
        authentic: 'Pola rajutan mesh elastis namun tetap menjaga bentuk sepatu, lubang ventilasi seragam dan tidak mudah melar.',
        fake: 'Kain mesh terasa tipis seperti kaus murah dan jahitan penguat di area jari kurang rapi.',
      },
      {
        id: 'arun-laces',
        partId: 'laces',
        title: 'Sistem Tali & Lidah Sepatu',
        authentic: 'Lubang tali dan penguat eyestay simetris, tali teranyam padat dan tidak licin saat diikat.',
        fake: 'Lubang tali asimetris dan tali terasa tipis serta terlalu pendek/panjang.',
      },
      {
        id: 'arun-midsole',
        partId: 'midsole',
        title: 'Midsole Bantalan Lari',
        authentic: 'Busa midsole empuk namun stabil saat ditekan, mampu kembali ke bentuk semula dengan cepat.',
        fake: 'Busa terasa keras seperti gabus kaku atau terlalu lembek hingga langsung kempes.',
      },
      {
        id: 'arun-outsole',
        partId: 'outsole',
        title: 'Outsole Traksi & Daya Cengkeram',
        authentic: 'Alur tapak karet outsole tajam dan menempel presisi pada lekukan midsole.',
        fake: 'Karet outsole tampak tipis dengan potongan pinggiran kasar.',
      },
      {
        id: 'arun-heel',
        partId: 'heel',
        title: 'Heel Counter & Kerah Empuk',
        authentic: 'Penyangga tumit belakang kokoh melindungi Achilles dengan bantalan kerah dalam yang halus.',
        fake: 'Bantalan kerah tipis dan bagian tumit mudah tertekuk ke dalam.',
      },
    ],
  },

  'vans-photogrammetry': {
    skuHint: 'Periksa label ukuran di bagian dalam lidah serta kode pabrik di bawah waffle outsole (sering tercetak kode 2-3 huruf seperti ICC, DT, SHC, atau CLK).',
    checks: [
      {
        id: 'vp-upper',
        partId: 'upper',
        title: 'Kombinasi Suede Toe Box & Kanvas',
        authentic: 'Bagian toe box dan tumit memakai suede lembut, sedangkan panel tengah memakai kanvas tebal 10oz yang kokoh dengan jahitan putih rapat.',
        fake: 'Seluruh bodi terasa memakai bahan kanvas tipis atau suede sintetis kaku, dan jahitan putih tampak miring.',
      },
      {
        id: 'vp-stripe',
        partId: 'side-stripe',
        title: 'Jazz Stripe / Side Stripe Putih',
        authentic: 'Garis gelombang Jazz Stripe berbahan kulit/sintetis halus dengan potongan tepi bersih dan jahitan ganda yang presisi mengikuti lekuk garis.',
        fake: 'Lengkungan garis samping kaku atau terlalu tebal, serta jahitan melenceng dari tepi garis.',
      },
      {
        id: 'vp-midsole',
        partId: 'midsole',
        title: 'Foxing Tape & Garis Hitam (Foxing Stripe)',
        authentic: 'Dinding karet putih (foxing) bertekstur garis halus di bagian depan, dengan garis hitam melingkar lurus dan mulus.',
        fake: 'Garis hitam di foxing tampak putus-putus, meluber, atau sambungan karet di tumit terlihat sangat kasar.',
      },
      {
        id: 'vp-heel',
        partId: 'heel',
        title: 'Heel Patch Merah "OFF THE WALL"',
        authentic: 'Logo karet merah di belakang tumit bertuliskan "VANS OFF THE WALL" tercetak tajam dengan warna merah solid dan menempel rata.',
        fake: 'Huruf pada heel patch buram, logo skateboard tampak cacat, atau mudah terkelupas.',
      },
      {
        id: 'vp-outsole',
        partId: 'outsole',
        title: 'Waffle Outsole Gum Rubber',
        authentic: 'Tapak wafel memiliki pola berlian dan persegi dalam yang tegas, warna karet gum kecokelatan natural, serta tidak licin.',
        fake: 'Pola wafel dangkal, warna karet terlalu pucat/kuning plastik, dan berbau karet kimia tajam.',
      },
    ],
  },

  'vans-classic': {
    skuHint: 'Cocokkan nama varian dan kode SKU pada stiker box Vans dengan label di dalam sepatu serta periksa cetakan motif Checkerboard.',
    checks: [
      {
        id: 'vc-upper',
        partId: 'upper',
        title: 'Motif Checkerboard & Kanvas',
        authentic: 'Kotak-kotak Checkerboard tercetak rapi dengan batas warna hitam/putih gading (off-white) yang tajam dan proporsional.',
        fake: 'Kotak checkerboard miring, warnanya putih terang mencolok bukan off-white khas Vans, atau tintanya mudah pudar.',
      },
      {
        id: 'vc-stripe',
        partId: 'side-stripe',
        title: 'Detail Panel Samping & Tag Bendera',
        authentic: 'Label tenun kecil bertuliskan "VANS" di samping dijahit rapi di sambungan panel dengan huruf jelas.',
        fake: 'Tag kecil bertuliskan VANS buram, terlalu besar, atau tulisannya terpotong jahitan.',
      },
      {
        id: 'vc-laces',
        partId: 'laces',
        title: 'Tali Katun & Kerah Empuk',
        authentic: 'Tali katun putih bersih beranyaman rapat; lubang tali (eyelets) terpasang kuat dan sejajar.',
        fake: 'Tali terasa licin seperti poliester murahan dan posisi lubang tali tidak simetris.',
      },
      {
        id: 'vc-midsole',
        partId: 'midsole',
        title: 'Midsole Vulkanisasi & Foxing',
        authentic: 'Konstruksi karet vulkanisasi terasa padat dengan garis keliling foxing lurus tanpa sisa lem berlebih.',
        fake: 'Dinding karet tampak tipis dan garis tepinya bergelombang.',
      },
      {
        id: 'vc-outsole',
        partId: 'outsole',
        title: 'Tapak Waffle & Label Tumit',
        authentic: 'Outsole waffle gum mencengkeram kuat dengan heel patch merah "OFF THE WALL" yang tajam dan simetris.',
        fake: 'Tapak karet keras seperti plastik dan cetakan logo di tumit buram.',
      },
    ],
  },

  'adidas-yeezy-boost-350-v2': {
    skuHint: 'Wajib cek label dalam sepatu: kode artikel (misal Beluga/Core Black) harus sama dengan stiker box, dan nomor seri di sepatu KIRI vs KANAN harus berbeda pada digit akhir.',
    checks: [
      {
        id: 'yeezy-upper',
        partId: 'upper',
        title: 'Tekstur Primeknit & Jahitan Tengah',
        authentic: 'Pola rajutan Primeknit kompleks dan lembut. Jahitan tengah (middle stitching) dari ujung jari ke lidah memiliki pola silang "X" yang rapi dan rapat.',
        fake: 'Rajutan Primeknit terasa kasar/kaku, dan jahitan tengah terlalu renggang atau terlihat lurus biasa.',
      },
      {
        id: 'yeezy-stripe',
        partId: 'stripe',
        title: 'Stripe Samping & Teks SPLY-350',
        authentic: 'Ujung stripe di depan meruncing rapi sebelum ujung jari, dan tulisan "SPLY-350" teranyam menyatu dengan tekstur knit tanpa huruf "Y" yang terlihat seperti "V".',
        fake: 'Tulisan SPLY-350 terlihat seperti "SPLV-320", jarak huruf tidak teratur, atau ujung stripe terlalu dekat ke ujung sepatu.',
      },
      {
        id: 'yeezy-laces',
        partId: 'laces',
        title: 'Pola Tali & Lidah Tinggi',
        authentic: 'Tali sepatu tebal dengan anyaman padat, dan tinggi lidah/kerah depan melengkung tinggi khas 350 V2.',
        fake: 'Tali terasa tipis dan kerah depan terlihat pendek atau rata.',
      },
      {
        id: 'yeezy-midsole',
        partId: 'midsole',
        title: 'Midsole Beralur Semi-Transparan',
        authentic: 'Dinding TPU midsole memiliki garis alur vertikal yang rapi dan tingkat transparansi pas (tidak terlalu bening atau terlalu keruh).',
        fake: 'Alur garis midsole tampak tumpul, sambungan di bagian tumit beda warna mencolok, atau karet terlalu buram.',
      },
      {
        id: 'yeezy-outsole',
        partId: 'outsole',
        title: 'Jendela Boost Bawah & Heel Bump',
        authentic: 'Jendela Boost di bagian bawah memperlihatkan butiran Boost lembut dengan 7 titik lekukan yang jelas. Profil belakang memiliki tonjolan tumit (heel bump) alami.',
        fake: 'Butiran Boost di bawah sol terasa keras seperti plastik padat, cetakan garis tepinya tajam kasar, dan tumit belakang terlihat rata lurus.',
      },
    ],
  },

  'adidas-samba-vintage': {
    skuHint: 'Cek label di balik lidah: pastikan kode artikel (misal OG: B75807 / B75806) sama dengan box, serta periksa nomor seri unik antara sepatu kiri dan kanan.',
    checks: [
      {
        id: 'samba-ttoe',
        partId: 't-toe',
        title: 'Panel T-Toe Suede & Jahitan',
        authentic: 'Panel berbentuk huruf T di ujung jari berbahan suede halus dengan potongan simetris dan jahitan rapi menyatu mulus dengan kulit.',
        fake: 'Bentuk T-toe terlalu panjang atau terlalu kotak, bahan suede terasa kasar seperti karton, dan jahitan tampak melenceng.',
      },
      {
        id: 'samba-stripes',
        partId: 'stripes',
        title: '3-Stripes Bergerigi & Foil Emas SAMBA',
        authentic: 'Tiga garis samping memiliki tepi bergerigi (serrated edges) tajam. Tulisan foil emas "SAMBA" sejajar tepat di samping garis pertama.',
        fake: 'Gigi di tepi 3-Stripes tumpul atau tidak seragam; tulisan foil emas "SAMBA" terlalu tebal, pudar, atau miring.',
      },
      {
        id: 'samba-upper',
        partId: 'upper',
        title: 'Upper Kulit Full-Grain Lembut',
        authentic: 'Kulit bodi utama terasa sangat lembut (supple) dan langsung mengikuti bentuk jari tanpa terasa keras.',
        fake: 'Kulit terasa kaku dan mengilap seperti kulit sintetis murah.',
      },
      {
        id: 'samba-laces',
        partId: 'laces',
        title: 'Label Biru Lidah & Kerah Tumit',
        authentic: 'Label adidas biru di lidah tercetak tajam dengan detail logo Trefoil bersih. Kerah belakang berlapis kulit halus yang empuk.',
        fake: 'Warna biru di tag lidah terlalu pucat/gelap dan cetakan logo Trefoil tampak tebal meleber.',
      },
      {
        id: 'samba-outsole',
        partId: 'outsole',
        title: 'Gum Rubber Outsole Klasik',
        authentic: 'Sol gum rubber berwarna cokelat karamel gelap transparan natural dengan pola tapak cengkeram lingkaran putar & garis yang tegas.',
        fake: 'Sol berwarna cokelat muda pucat atau buram pekat seperti plastik, dan bagian tapak bawah terasa sangat kaku.',
      },
    ],
  },
};

export function getLegitCheckGuide(shoeId) {
  return LEGIT_CHECK_GUIDES[shoeId] || null;
}
