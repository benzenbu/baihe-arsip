import { Page, Section, Text, LinkCards } from "grok/canvas";

const B = "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/";

const lyy: [string, string, string][] = [
  ["Sampul", "68f1a9c8-d540-4d99-a2fd-f446c294719f", "498 postingan · 2018–2026"],
  ["Chapter 01", "e3cf6f86-29f1-4343-9c72-65528bf29edb", "#001–#025 · Agu–Okt 2018"],
  ["Chapter 02", "97dcc145-856b-49b0-b69b-43301149de27", "#026–#050 · Okt–Des 2018"],
  ["Chapter 03", "fb8a761f-fc95-4604-a229-56b344a8ca76", "#051–#075 · Des 2018–Apr 2019"],
  ["Chapter 04", "44b0f559-7774-4f23-8191-eb7291d512a4", "#076–#100 · Apr–Jul 2019"],
  ["Chapter 05", "81dc6a0b-f5a2-4ed4-8ee9-3df35d0cce57", "#101–#125 · Jul–Nov 2019"],
  ["Chapter 06", "dd9805ea-e150-4864-acc2-003752685bfb", "#126–#150 · Nov 2019–Feb 2020"],
  ["Chapter 07", "20ddac31-8b0d-4939-bdd2-0d7acc59f5f1", "#151–#175 · Feb–Jun 2020"],
  ["Chapter 08", "704063f3-91ba-41ac-841d-d682f9dfd44e", "#176–#200 · Jun–Agu 2020"],
  ["Chapter 09", "4a919cb1-09d8-4d92-9075-99f3ca6f7666", "#201–#225 · Agu–Des 2020"],
  ["Chapter 10", "45959c0c-67af-49b0-8b71-f80e366b6e9c", "#226–#250 · Des 2020–Jun 2021"],
  ["Chapter 11", "ab053ff0-6871-4734-8fc4-778927438ae1", "#251–#275 · Jun–Okt 2021"],
  ["Chapter 12", "0f63978e-4ef5-43d5-b266-e76ab430c45c", "#276–#300 · Okt 2021–Jun 2022"],
  ["Chapter 13", "059c56c9-ea68-4225-afa5-19290891e40a", "#301–#325 · Jul 2022–Agu 2024"],
  ["Chapter 14", "e8a35a6e-727f-4d0e-95d3-449ea79e13c0", "#326–#350 · Agu 2024–Jan 2025"],
  ["Chapter 15", "19d311b4-7b64-4efb-b77f-bdffeab8aecd", "#351–#375 · Jan–Apr 2025"],
  ["Chapter 16", "2ad44121-8593-4ef5-99d9-7067b757bd68", "#376–#400 · Apr–Jul 2025"],
  ["Chapter 17", "2dd2f19a-6d0f-42d0-a2da-2a9b1620d970", "#401–#425 · Jul–Des 2025"],
  ["Chapter 18", "5f28f03c-bc11-4f0e-8783-c56cf1e14bfb", "#426–#450 · Des 2025–Apr 2026"],
  ["Chapter 19", "b40a0467-3580-437e-99f4-63416d7e4a07", "#451–#475 · Apr–Agu 2026"],
  ["Chapter 20", "45daea09-8ae0-4c87-ab16-078a0ad0dfb1", "#476–#498 · Agu–Des 2026"],
];

const salin: [string, string, string][] = [
  ["Bitcoin bagian 1", "c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae", "25 kartu"],
  ["Bitcoin bagian 2", "7995f307-da1a-4b9f-a4b1-6ecc23ee0c38", "25 kartu"],
  ["Bitcoin bagian 3", "50fa1ffe-42ab-426b-9375-b667a32447b0", "13 kartu"],
  ["Bitcoin bagian 4", "f28100c6-f966-4d12-b577-6fd1c9292ddf", "13 kartu"],
  ["Kripto lainnya", "103defc0-cba0-4d4d-b6a9-9cd1cfff6c70", "23 kartu"],
  ["Indeks saham AS bagian 1", "eb6f0089-9fd7-41a5-9d5f-347510a07ed3", "25 kartu"],
  ["Indeks saham AS bagian 2", "3bd3c0f0-840d-4088-8f19-c0d3302cbb0b", "24 kartu"],
  ["Semikonduktor & saham bagian 1", "5846a134-16ba-4a4f-9df3-c6168859bc42", "21 kartu"],
  ["Semikonduktor & saham bagian 2", "f0660a45-5fa7-4d1f-b2b5-9726d9605766", "24 kartu"],
  ["Semikonduktor & saham bagian 3", "36621a2b-9af0-4af1-a0fb-25bdbe432273", "11 kartu"],
  ["Emas, perak, minyak & rasio bagian 1", "544abc3d-4697-4215-aab2-5126963dea4f", "15 kartu"],
  ["Emas, perak, minyak & rasio bagian 2", "a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb", "20 kartu"],
  ["Makro, obligasi, dollar & lainnya bagian 1", "a6a643c0-519f-4207-8c0c-0cb171a3500a", "21 kartu"],
  ["Makro, obligasi, dollar & lainnya bagian 2", "4efba44a-6dc6-465b-b019-3f0586cb9341", "21 kartu"],
  ["Chart baru 264–288", "ca11dc5a-2d50-40e4-bffe-3a3d52438a79", "25 kartu"],
  ["Chart baru 289–313", "6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e", "25 kartu"],
  ["Chart baru 314–338", "916ec25d-9819-4290-a16b-c88418d6d43e", "25 kartu"],
  ["Chart baru 339–363", "5e4572f2-767f-400b-9510-6cd0280a3cb6", "25 kartu"],
  ["Chart baru 364–390", "9e4e6109-41f4-405d-bc63-fcbfa562cb2f", "27 kartu"],
];

const dash: [string, string, string][] = [
  ["Bitcoin bagian 1", "c23e9bde-9154-4b14-a5a3-d93e49ceb850", "25 chart"],
  ["Bitcoin bagian 2", "9f885cbb-dc18-4604-b9f7-b8374fb1d444", "25 chart"],
  ["Bitcoin bagian 3", "7974b009-7b84-4365-8009-aa2f170704a2", "26 chart"],
  ["Bitcoin bagian 4", "84a49cac-3c79-41e7-8a5b-ba235e53801e", "22 chart"],
  ["Kripto lainnya", "4c36da6e-2dfd-4b44-9fa0-9a39a42a933e", "11 chart"],
  ["Kripto lainnya bagian 2", "9f2ab820-14fb-43c7-813c-b77f22f7d0a5", "12 chart"],
  ["Kripto lainnya bagian 3", "6d952ba5-4a19-4bc1-87f6-e71b27732612", "9 chart"],
  ["Indeks saham AS", "6b378cf3-1d61-4b92-b09b-bc0fe7a1cc04", "29 chart"],
  ["Indeks saham AS bagian 2", "cf1a39d7-f3c0-4e55-86ec-adc769d2fac5", "20 chart"],
  ["Indeks saham AS bagian 3", "d81159c7-f66f-475d-9bdc-2004e372c4ce", "7 chart"],
  ["Indeks saham AS bagian 4", "f4547c42-6d19-4deb-8d4e-cb012da82543", "23 chart"],
  ["Semikonduktor & saham", "fdb4130d-fe8d-49b4-b6f6-ccd7e32f84b4", "21 chart"],
  ["Semikonduktor & saham bagian 2", "597a42d8-a587-49f1-b25b-7ff26a17d361", "24 chart"],
  ["Semikonduktor & saham bagian 3", "6b67d2b7-0b50-42f4-bc52-048788474357", "11 chart"],
  ["Semikonduktor & saham bagian 4", "d613b262-3e59-46f5-8dc6-3c7880348e9f", "23 chart"],
  ["Semikonduktor & saham bagian 5", "6b74ff3b-705b-4e2b-8f5c-f695d2c6cbc5", "9 chart"],
  ["Emas, perak, minyak & rasio", "fa6407f3-a6bb-4ff4-85be-dd07d788e64d", "15 chart"],
  ["Emas, perak, minyak & rasio bagian 2", "e3ff6d10-aa84-4b4a-99e6-a3f93ae9d8a8", "20 chart"],
  ["Emas, perak, minyak & rasio bagian 3", "c03f2f03-c59a-4199-aa55-cd116050ffb5", "15 chart"],
  ["Makro, obligasi, dollar & lainnya", "efc0d439-e47e-4ace-88f1-b747eb80a4c4", "26 chart"],
  ["Makro, obligasi, dollar & lainnya bagian 2", "404d97a2-3b8b-4f31-ad36-49899f3d05f7", "16 chart"],
  ["Makro, obligasi, dollar & lainnya bagian 3", "79225df6-4876-44ef-b5ea-96aa62acff01", "17 chart"],
  ["Gartley (dashboard pertama)", "5642ca54-70b2-46a5-8b90-150b9d024754", "1 halaman"],
];

const xinzoruo: [string, string, string][] = [
  ["Sampul", "46dcbe00-115d-4671-85a1-6361770b19c2", "938 postingan · 2022–2026"],
  ["Chapter 01", "0e30b8a4-5bfe-4edb-9601-9ce0b619085e", "#001–#025 · Apr–Mei 2022"],
  ["Chapter 02", "8a262581-be72-4b32-bbf4-b6a7af8c5536", "#026–#050 · Mei 2022"],
  ["Chapter 03", "dc574a1f-3aeb-4d0d-9656-05ebe4635d06", "#051–#075 · Mei–Jun 2022"],
  ["Chapter 04", "6b32504a-d7bb-497c-a72c-f7a38075e8ec", "#076–#100 · Jun–Jul 2022"],
  ["Chapter 05", "1d159d4a-e62d-484c-9726-1dbf0ac05fe5", "#101–#125 · Jul–Agu 2022"],
  ["Chapter 06", "027cae1b-8fbc-4291-a726-33973e2fe99c", "#126–#150 · Agu–Sep 2022"],
  ["Chapter 07", "e3d86525-ec6a-4b6a-86f5-530517ebf30b", "#151–#175 · Sep–Okt 2022"],
  ["Chapter 08", "6e1e8eed-6e07-47e6-829b-ca787fd105f7", "#176–#200 · Okt–Nov 2022"],
  ["Chapter 09", "3ac6a46a-3ca6-412e-9f19-07c2e6c17c20", "#201–#225 · Nov–Des 2022"],
  ["Chapter 10", "5007e9d1-7bdf-4303-b0e9-102d16b412b4", "#226–#250 · Des 2022–Jan 2023"],
  ["Chapter 11", "5643ca2a-ed7d-42ce-b80e-a468246e9d82", "#251–#275 · Jan–Feb 2023"],
  ["Chapter 12", "91bbf5c2-e58a-4998-9f1d-4bd1cf5c6d6b", "#276–#300 · Feb–Mar 2023"],
  ["Chapter 13", "5f5ad347-6c13-4e71-8071-01c62d3fa302", "#301–#325 · Mar–Apr 2023"],
  ["Chapter 14", "72a0654e-a354-4f8c-9b5c-f98ee3a0bdb1", "#326–#350 · Apr–Mei 2023"],
  ["Chapter 15", "b9a2772e-b820-4d76-b0eb-ab2957f844f5", "#351–#375 · Mei–Jun 2023"],
  ["Chapter 16", "f109fbb4-4376-40b9-8e57-ead7e3398f56", "#376–#400 · Jun–Agu 2023"],
  ["Chapter 17", "73f730f8-a28b-499f-8a7b-f37cfcbfc018", "#401–#425 · Agu–Sep 2023"],
  ["Chapter 18", "74b387ad-55e6-4830-8661-517c1dd04c55", "#426–#450 · Sep–Okt 2023"],
  ["Chapter 19", "f9b4263e-a9a0-490f-804f-bf5e759de2c1", "#451–#475 · Okt–Des 2023"],
  ["Chapter 20", "67ba1cae-67f9-4fb6-95b3-b3ed73ae6816", "#476–#500 · Des 2023–Jan 2024"],
  ["Chapter 21", "ec111534-6a2e-41eb-bb69-42771c18f61e", "#501–#525 · Jan–Feb 2024"],
  ["Chapter 22", "55dea4a7-9902-4806-998a-7ef4d941f850", "#526–#550 · Mar–Apr 2024"],
  ["Chapter 23", "c55b7308-20fc-4ccb-8ae3-509cce91dfb2", "#551–#575 · Apr–Jun 2024"],
  ["Chapter 24", "16076696-e5ab-4a07-be9d-0cc865ad4e2c", "#576–#600 · Jun–Jul 2024"],
  ["Chapter 25", "f23115a2-8079-4967-86cf-035ce87e9b85", "#601–#625 · Jul–Sep 2024"],
  ["Chapter 26", "cccea009-50d2-49bc-8c6d-a5798e85071a", "#626–#650 · Sep–Nov 2024"],
  ["Chapter 27", "fba3f27f-5d11-440e-9bdb-ab2f29832e88", "#651–#675 · Nov–Des 2024"],
  ["Chapter 28", "e78c015e-6316-4f6b-a3a8-a792633f0b78", "#676–#700 · Jan–Feb 2025"],
  ["Chapter 29", "d3ece9af-9dd1-4c7f-8209-d5b9a71732b1", "#701–#725 · Feb–Mei 2025"],
  ["Chapter 30", "29eb7c98-d88d-4974-9d19-b7a168995bd6", "#726–#750 · Mei–Jul 2025"],
  ["Chapter 31", "1a62097d-7261-4dc0-83be-00dbe3583125", "#751–#775 · Jul–Sep 2025"],
  ["Chapter 32", "3e1ab9a2-99e2-4c36-b79e-b16ee135719c", "#776–#800 · Sep–Nov 2025"],
  ["Chapter 33", "1003146b-2519-4121-914b-c209576d952d", "#801–#825 · Des 2025–Jan 2026"],
  ["Chapter 34", "f6b9e294-ee03-4e97-94c7-f2804dcfb774", "#826–#850 · Feb–Apr 2026"],
  ["Chapter 35", "45cf25de-6059-4d7c-8f0b-1c654fa827c2", "#851–#875 · Apr–Jun 2026"],
  ["Chapter 36", "d3231c01-ede9-4ae2-91de-5120cef6ce64", "#876–#900 · Jun–Agu 2026"],
  ["Chapter 37", "b5dea508-b601-4b20-ab29-3e6227955b1e", "#901–#925 · Agu–Nov 2026"],
  ["Chapter 38", "27b33d43-bca6-44c3-938b-54d0885c4346", "#926–#938 · Nov–Des 2026"],
];

const gl: [string, string, string][] = [
  ["Rak Novel GL (beranda)", "bde742b2-b7c0-4b0f-bde1-088c246f367f", "10.225 novel · 22 Okt 2015 – 22 Des 2026"],
  ["Rak 01", "d889d602-12b7-41c5-8856-efa989b7d1f0", "#1–#445 · 31 Jul – 22 Des 2026"],
  ["Rak 02", "b74002c8-93ac-4451-952e-88da148754ea", "#446–#890 · 14 Mar – 31 Jul 2026"],
  ["Rak 03", "14da7df6-0739-451d-b0d5-582974805898", "#891–#1335 · 5 Nov 2025 – 14 Mar 2026"],
  ["Rak 04", "b385abea-3336-4aa4-a718-ab0a7eafbebf", "#1336–#1780 · 6 Agu – 2 Nov 2025"],
  ["Rak 05", "15a5ffc4-9271-4f40-b280-1520429b49b4", "#1781–#2225 · 9 Mei – 6 Agu 2025"],
  ["Rak 06", "079e9442-006f-4475-984a-bdd729a5ab02", "#2226–#2670 · 4 Jan – 9 Mei 2025"],
  ["Rak 07", "aae61539-159d-4465-8dc9-882561b2c302", "#2671–#3115 · 21 Okt 2024 – 4 Jan 2025"],
  ["Rak 08", "e072a8cb-0bf8-494a-9680-96f0a1fa33fa", "#3116–#3560 · 8 Mei – 21 Okt 2024"],
  ["Rak 09", "e979e985-91c2-4544-b870-00c8fa3397ae", "#3561–#4005 · 18 Jan – 8 Mei 2024"],
  ["Rak 10", "f13fa21a-5d43-441e-8bf4-a5f0592f3cd6", "#4006–#4450 · 18 Agu 2023 – 17 Jan 2024"],
  ["Rak 11", "19cf970b-2643-4f32-b4b2-28c7ae910eba", "#4451–#4895 · 13 Mei – 18 Agu 2023"],
  ["Rak 12", "dc48b9ba-729a-4bb9-8efc-5d74b40ec284", "#4896–#5340 · 8 Okt 2022 – 12 Mei 2023"],
  ["Rak 13", "2b8ede91-21f0-4966-8716-364de32d765e", "#5341–#5785 · 21 Mar – 8 Okt 2022"],
  ["Rak 14", "a7d6a5ae-1a95-46eb-9bb2-d829691697e9", "#5786–#6230 · 23 Okt 2021 – 21 Mar 2022"],
  ["Rak 15", "421d3ef6-f31c-4c71-8766-e73a7c7700d8", "#6231–#6675 · 6 Mei – 23 Okt 2021"],
  ["Rak 16", "99d9f25c-56cd-417f-b8c7-fa4448bd7a5d", "#6676–#7120 · 3 Nov 2020 – 6 Mei 2021"],
  ["Rak 17", "e759d043-ab2b-4446-ad19-2770d1a1dbf1", "#7121–#7565 · 11 Mei – 3 Nov 2020"],
  ["Rak 18", "ea3fbb05-4e5b-47a4-9e85-f0bf75732f8f", "#7566–#8010 · 3 Sep 2019 – 11 Mei 2020"],
  ["Rak 19", "7a6cccee-4783-454e-b77a-744d295eb8a4", "#8011–#8455 · 14 Mar – 2 Sep 2019"],
  ["Rak 20", "6156787c-49b3-4e8b-a30e-40f858b3d903", "#8456–#8900 · 12 Okt 2018 – 14 Mar 2019"],
  ["Rak 21", "f22e6542-6146-493b-b15a-d2a0c3cd09ad", "#8901–#9345 · 3 Feb – 12 Okt 2018"],
  ["Rak 22", "0071575d-6468-4c8e-8bfa-56b057b2445a", "#9346–#9790 · 3 Agu 2017 – 2 Feb 2018"],
  ["Rak 23", "ddfa4619-c578-4a9d-9a64-6cabcbbc34f8", "#9791–#10225 · 22 Okt 2015 – 31 Jul 2017"],
  ["Cari Novel Mirip · 52shuku GL", "ae5b9644-fd76-4419-bd62-d796cb715267", "Tempel link novel 52shuku (atau ketik judul/penulis) untuk mencari novel GL yang mirip · filter status, jumlah halaman & urutan"],
];

const fav: [string, string, string][] = [
  ["Favorit Saya · Baihe Link (beranda)", "1b9bc2f4-5baf-4dfe-8377-6f6f5af3fe11", "1.992 novel favorit · disimpan 26 Jul 2025 – 23 Des 2026"],
  ["Rak Favorit 01", "ba9f1326-a56c-47ef-9e71-9157ef943b70", "#1–#399 · disimpan 6 Okt – 23 Des 2026"],
  ["Rak Favorit 02", "d6953e5d-85cc-4cc4-bcb7-4983bff99222", "#400–#798 · disimpan 2 Agu – 3 Okt 2026"],
  ["Rak Favorit 03", "787d3fd2-c474-49dc-ac45-0be4e6e422c2", "#799–#1197 · disimpan 29 Mar – 2 Agu 2026"],
  ["Rak Favorit 04", "9ff9a501-daca-4c39-8576-c3ff98da5734", "#1198–#1596 · disimpan 20 Des 2025 – 29 Mar 2026"],
  ["Rak Favorit 05", "4400f180-5220-4aed-9d3f-f43146f57fb0", "#1597–#1992 · disimpan 26 Jul – 20 Des 2025"],
];

const baihepop: [string, string, string][] = [
  ["Baihe Populer (beranda)","b98be06b-a83d-4e90-96ad-5049544ba291","Beranda · 696 novel baihe (GL/yuri) Tiongkok populer dari Jinjiang, Changpei, Novel Updates, dan Douban · tanpa judul dobel · daftar 25 Terpopuler"],
  ["Baihe Populer · Rak 1","c4de77c0-5c0f-4d70-800e-1a6f0f3035f1","Peringkat #1–#232 · 232 novel · sampul asli bila ada · link per novel"],
  ["Baihe Populer · Rak 2","7af9130e-06e9-4537-8dec-6d48a71815db","Peringkat #233–#464 · 232 novel · sampul asli bila ada · link per novel"],
  ["Baihe Populer · Rak 3","f8ae4472-b8ee-4dd0-8ded-8fe33919cd7e","Peringkat #465–#696 · 232 novel · sampul asli bila ada · link per novel"]
];
const bukupop: [string, string, string][] = [
  ["Buku Populer (beranda)","6b5d2016-7273-445b-b7a4-9fa55072c676","Beranda · 528 buku best seller & populer dari Archive.org, Open Library, Project Gutenberg, dan Standard Ebooks · 6 genre · tanpa judul dobel · daftar 24 Terpopuler"],
  ["Buku Populer · Trading & Investasi","cd2f5e7c-538a-40fe-bd4e-08ea0d152bcd","95 buku populer · sampul asli · pencarian & filter sumber/akses/tahun · daftar 20 Terpopuler"],
  ["Buku Populer · Bisnis & Keuangan Pribadi","b99bf7f2-b290-4dbe-b2a1-a14d11d7793d","95 buku populer · sampul asli · pencarian & filter sumber/akses/tahun · daftar 20 Terpopuler"],
  ["Buku Populer · Psikologi & Pengembangan Diri","c7f1831d-6d73-4228-a64e-368721e8bc71","94 buku populer · sampul asli · pencarian & filter sumber/akses/tahun · daftar 20 Terpopuler"],
  ["Buku Populer · Sejarah","320044a6-7d17-41ed-a41a-5b7b95d16983","68 buku populer · sampul asli · pencarian & filter sumber/akses/tahun · daftar 20 Terpopuler"],
  ["Buku Populer · Sains","fa70721f-05e3-45bc-a15b-622d364d20be","76 buku populer · sampul asli · pencarian & filter sumber/akses/tahun · daftar 20 Terpopuler"],
  ["Buku Populer · Fiksi Klasik","d0819c03-662d-4a7f-95c0-efbeafa66857","100 buku populer · sampul asli · pencarian & filter sumber/akses/tahun · daftar 20 Terpopuler"]
];
const f15: [string, string, string][] = [
  ["f15library · Investasi & Trading (beranda)","ff5e0d60-f2d0-4ad8-9c8c-9d07d78deb96","Beranda · 426 buku dari f15library, termasuk seluruh kategori Wealth & Finance · 4 rak topik · sampul asli · tanpa judul dobel · daftar 24 Terpopuler"],
  ["f15library · Investasi & Saham","44913b80-6d78-481a-94a7-08754dae16a3","156 buku · sampul asli · pencarian · link per buku ke f15library · daftar 20 Terpopuler"],
  ["f15library · Trading","fbddd302-4994-40c9-b107-8c68072c434f","16 buku · sampul asli · pencarian · link per buku ke f15library · daftar Terpopuler"],
  ["f15library · Makro Ekonomi","c60434f0-7a22-477f-8f87-fc29f774756e","119 buku · sampul asli · pencarian · link per buku ke f15library · daftar 20 Terpopuler"],
  ["f15library · Keuangan Pribadi & Bisnis","eac3b4fb-698f-473f-ae22-0d7f5e8dac41","135 buku · sampul asli · pencarian · link per buku ke f15library · daftar 20 Terpopuler"]
];
const caivi: [string, string, string][] = [
  ["Rak Fanfic Caitlyn/Vi (beranda)", "07bcb74c-79ac-4bcf-9ee7-cb1da85abd3b", "439 fanfic populer · minimal 5 chapter · hanya pairing GL/yuri · 4 rak · daftar Terpopuler"],
  ["Rak CaitVi 01", "6a407096-f4ad-4c96-9f41-2b3d1e203bf0", "#1–#110 · kudos 47.032–2.546"],
  ["Rak CaitVi 02", "7060fa1d-4068-4560-b6f0-23cc9e7aa8c0", "#111–#220 · kudos 2.540–1.559"],
  ["Rak CaitVi 03", "e82e2225-8e71-4a49-bd19-c1ce480f3e18", "#221–#330 · kudos 1.551–1.122"],
  ["Rak CaitVi 04", "7cb6dec6-5d12-45b3-9dea-0b80fcdf7853", "#331–#439 · kudos 1.121–873"],
];

const homumado: [string, string, string][] = [
  ["Rak Fanfic HomuMado (Madoka Magica)", "21977756-50e1-40e4-a258-c6bf7b2fa2ba", "48 fanfic populer · minimal 3 chapter · daftar 25 Terpopuler"],
];

const shiznat: [string, string, string][] = [
  ["Rak Fanfic ShizNat (Mai-HiME)", "3182cb77-3fa6-4269-a3ce-3bdc2080b6dd", "68 fanfic populer · minimal 5 chapter · daftar 25 Terpopuler"],
];

const saki: [string, string, string][] = [
  ["Rak Fanfic Saki (Yuri)", "6ab0df63-310b-4df6-b42d-f578d7dbcffb", "37 fanfic yuri/GL · filter pairing · tanpa sampul · daftar 25 Terpopuler"],
];

const keqganyu: [string, string, string][] = [
  ["Rak Fanfic Keqing × Ganyu", "91008904-d127-4beb-9def-e84f694f4a4d", "53 fanfic populer · minimal 3 chapter · hanya pairing GL/yuri · daftar 25 Terpopuler"],
];

const eimiko: [string, string, string][] = [
  ["Rak Fanfic Ei × Yae Miko", "6ed7ca86-d45e-46b7-90b4-1a4eb755daee", "71 fanfic populer · hanya pairing GL/yuri · minimal 3 chapter · daftar 25 Terpopuler"],
];

const pairgl: [string, string, string][] = [
  ["Rak Fanfic Nanoha × Fate (Yuri)","9bd0014d-ce83-4093-8846-10cc12b90ba6","126 fanfic yuri/GL · AO3 + FanFiction.net · tanpa sampul · daftar 25 Terpopuler"],
  ["Rak Fanfic Kotori × Umi (Yuri)","927ef6b8-3ba3-4f36-a927-2805384708fb","78 fanfic yuri/GL · AO3 + FanFiction.net · tanpa sampul · daftar 25 Terpopuler"],
  ["Rak Fanfic Maki × Nico (Yuri)","edeac131-00b6-4d72-8052-0adc2b579549","86 fanfic yuri/GL · AO3 + FanFiction.net · tanpa sampul · daftar 25 Terpopuler"],
  ["Rak Fanfic Yang × Blake (Yuri)","9f8ad4f9-65fb-4863-a2b2-40abcfc819d8","39 fanfic yuri/GL · AO3 + FanFiction.net · tanpa sampul · daftar 25 Terpopuler"],
  ["Rak Fanfic Catra × Adora (Yuri)","25c078e2-9252-40c6-9b25-bb6fd3a5c703","90 fanfic yuri/GL · AO3 + FanFiction.net · tanpa sampul · daftar 25 Terpopuler"],
  ["Rak Fanfic Korra × Asami (Yuri)","6b335d7f-4634-4a56-92e4-aa7add829c76","103 fanfic yuri/GL · AO3 + FanFiction.net · tanpa sampul · daftar 25 Terpopuler"],
  ["Rak Fanfic Bubblegum × Marceline (Yuri)","52484f2f-5013-40df-a767-d46a5b6aed53","56 fanfic yuri/GL · AO3 + FanFiction.net · tanpa sampul · daftar 25 Terpopuler"],
];

const mangago: [string, string, string][] = [
  ["Rak Manga Mangago (Yuri & Shoujo Ai)", "6554d342-f211-4328-8208-0c2c21b50bd3", "Beranda · katalog lengkap 4.415 manga Yuri & Shoujo Ai dari Mangago · 4 season · 32 rak · daftar 25 Terpopuler"],
  ["Season 1 · Rak 01–08", "4712e60a-bfa9-4f13-9375-cd0d78f5eb3f", "#1–#1.104 · 1.104 manga · 8 rak"],
  ["Season 2 · Rak 09–16", "2e6aac42-44d6-41ea-a0ea-9f4614ca4f4b", "#1.105–#2.208 · 1.104 manga · 8 rak"],
  ["Season 3 · Rak 17–24", "52f5afa1-1c77-4245-8431-9c5de475cb35", "#2.209–#3.312 · 1.104 manga · 8 rak"],
  ["Season 4 · Rak 25–32", "a20b1cd5-bc55-491d-8831-e95260cb64ce", "#3.313–#4.415 · 1.103 manga · 8 rak"],
];

const jwqs: [string, string, string][] = [
  ["Daftar Isi JWQS", "cb86b5fa-65d9-448e-922f-cd898e942040", "Chapter 1–303 + Extras 304–307 · 307 chapter · tautan ke Google Docs tampilan baca HP"],
];

const dynasty: [string, string, string][] = [
  ["Rak Manga Dynasty Scans (beranda)", "0e733950-f306-4e9b-8046-c2cf2d2760af", "Beranda · katalog Dynasty Scans 7.523 judul (tanpa tag Ecchi, Het, dan tag seksual/fanservice terkait) · 8 Season · 81 rak · sampul dan link · daftar 25 Terpopuler"],
  ["Season 1 · Series Populer · Rak 01–11", "995d6637-2c8e-4748-bccd-1e42898d5405", "Season 1 · #1–#981 · 981 judul · 11 rak"],
  ["Season 2 · Series & Anthology Lainnya · Rak 12–18", "bbc5f306-3518-4b2c-b015-99dcf4a88df1", "Season 2 · #982–#1.715 · 734 judul · 7 rak"],
  ["Season 3 · Chapter Lepas & Doujin 1 · Rak 19–29", "ab233c1d-837e-419f-8ebf-20a9579b7264", "Season 3 · #1.716–#2.738 · 1.023 judul · 11 rak"],
  ["Season 4 · Chapter Lepas & Doujin 2 · Rak 30–40", "b43b246b-128d-4675-9ca2-b870a00cb1eb", "Season 4 · #2.739–#3.751 · 1.013 judul · 11 rak"],
  ["Season 5 · Chapter Lepas & Doujin 3 · Rak 41–51", "25f379e3-c4af-4905-9bde-e854f29f9877", "Season 5 · #3.752–#4.763 · 1.012 judul · 11 rak"],
  ["Season 6 · Chapter Lepas & Doujin 4 · Rak 52–61", "e87af6b9-e0bc-461e-8204-f23cbcfd20ba", "Season 6 · #4.764–#5.683 · 920 judul · 10 rak"],
  ["Season 7 · Chapter Lepas & Doujin 5 · Rak 62–71", "4d9bf5e1-c732-492f-86a6-52ff487fda57", "Season 7 · #5.684–#6.603 · 920 judul · 10 rak"],
  ["Season 8 · Chapter Lepas & Doujin 6 · Rak 72–81", "30c74df8-75af-4b13-854c-190d0564cfcb", "Season 8 · #6.604–#7.523 · 920 judul · 10 rak"],
];

const vnyuri: [string, string, string][] = [
  ["Rak Visual Novel Yuri Jepang · VNDB", "6640eb20-cde2-46de-bbac-7c4b538941f4", "391 visual novel yuri Jepang dari VNDB, 3 rak"],
];

const toLinks = (xs: [string, string, string][]) =>
  xs.map(([title, id, site]) => ({ title, href: B + id, site }));

export default function App() {
  return (
    <Page title="Daftar Arsip Saya" summary="Satu tempat untuk semua arsip: simpan link halaman ini saja.">
      <Section heading="📚 Daftar Pustaka" caption="Semua halaman dalam satu daftar yang bisa dicari dan diklik langsung">
        <LinkCards links={[{ title: "Buka Daftar Pustaka", href: B + "3b8395d6-50da-4136-a086-7f1c6a8e2fbc", site: "299 halaman · 21 koleksi · ada kotak pencarian" }]} />
      </Section>
      <Section heading="Arsip komik @Lyytoaoitori (Lyy)" caption="Sampul + 20 chapter, 1.144 gambar" collapsible defaultOpen>
        <LinkCards links={toLinks(lyy)} />
      </Section>
      <Section heading="Arsip salin-tempel @JTheretohelp1" caption="19 halaman, blok teks + chart + tombol unduh" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(salin)} />
      </Section>
      <Section heading="Dashboard chart @JTheretohelp1" caption="23 halaman dashboard" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(dash)} />
      </Section>
      <Section heading="Arsip komik @xinzoruo (心臓弱眞君)" caption="Sampul + 38 chapter, 2.516 gambar" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(xinzoruo)} />
      </Section>
      <Section heading="Katalog novel GL 52shuku" caption="Beranda + 23 rak + pencari novel mirip, 10.225 novel" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(gl)} />
      </Section>
      <Section heading="Favorit Baihe Link" caption="Beranda + 5 rak favorit, 1.992 novel dari channel Telegram Baihe Link" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(fav)} />
      </Section>
      <Section heading="Baihe Populer" caption="Beranda + 3 rak, 696 novel baihe (GL/yuri) Tiongkok terpopuler yang digabung dari Jinjiang, Changpei, Novel Updates, dan Douban tanpa judul dobel, dengan sampul asli bila ada, sinopsis bahasa asli, tanda sudah ada di rak 52shuku/Baihe Link, plus daftar 25 Terpopuler" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(baihepop)} />
      </Section>
      <Section heading="Buku Populer" caption="Beranda + 6 rak genre, 528 buku best seller & populer dari Archive.org, Open Library, Project Gutenberg, dan Standard Ebooks tanpa judul dobel, dengan sampul asli, deskripsi bahasa asli, dan daftar Terpopuler" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(bukupop)} />
      </Section>
      <Section heading="f15library · Investasi & Trading" caption="Beranda + 4 rak topik, 426 buku dari f15library termasuk seluruh kategori Wealth & Finance, dengan sampul asli, tanpa judul dobel, dan daftar Terpopuler" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(f15)} />
      </Section>
      <Section heading="Rak Fanfic Caitlyn/Vi (AO3)" caption="Beranda + 4 rak, 439 fanfic populer dengan minimal 5 chapter dari AO3, hanya pairing GL/yuri, plus daftar Terpopuler" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(caivi)} />
      </Section>
      <Section heading="Rak Fanfic HomuMado (FanFiction.net)" caption="1 rak, 48 fanfic populer Homura × Madoka berbahasa Inggris dengan minimal 3 chapter dari FanFiction.net" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(homumado)} />
      </Section>
      <Section heading="Rak Fanfic ShizNat (FanFiction.net)" caption="1 rak, 68 fanfic populer Shizuru × Natsuki berbahasa Inggris dengan minimal 5 chapter dari FanFiction.net" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(shiznat)} />
      </Section>
      <Section heading="Rak Fanfic Saki (FanFiction.net)" caption="1 rak, 37 fanfic yuri/GL Saki berbahasa Inggris dari FanFiction.net, dikelompokkan per pairing, plus daftar 25 Terpopuler" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(saki)} />
      </Section>
      <Section heading="Rak Fanfic Keqing × Ganyu (AO3)" caption="1 rak, 53 fanfic populer Keqing × Ganyu berbahasa Inggris dengan minimal 3 chapter dari AO3, hanya yang semua pairing romantisnya GL/yuri" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(keqganyu)} />
      </Section>
      <Section heading="Rak Fanfic Ei × Yae Miko (AO3)" caption="1 rak, 71 fanfic populer Ei × Yae Miko berbahasa Inggris dengan minimal 3 chapter dari AO3, hanya pairing GL/yuri, plus daftar 25 Terpopuler" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(eimiko)} />
      </Section>
      <Section heading="Rak Fanfic Pairing GL (AO3 + FanFiction.net)" caption="7 rak fanfic yuri/GL berbahasa Inggris dari AO3 dan FanFiction.net: Nanoha × Fate, Kotori × Umi, Maki × Nico, Yang × Blake, Catra × Adora, Korra × Asami, Bubblegum × Marceline. Tanpa sampul, ringkasan bahasa Indonesia, plus daftar Terpopuler" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(pairgl)} />
      </Section>
      <Section heading="Rak Manga Mangago (Yuri & Shoujo Ai)" caption="Beranda + 4 season, katalog lengkap 4.415 manga Yuri & Shoujo Ai dari Mangago dalam 32 rak, dengan sampul dan link, plus daftar 25 Terpopuler" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(mangago)} />
      </Section>
      <Section heading="Daftar Isi Novel JWQS (Google Drive)" caption="1 halaman, daftar isi Chapter 1–307 terjemahan fan novel JWQS, tiap chapter tertaut ke Google Docs" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(jwqs)} />
      </Section>
      <Section heading="Rak Manga Dynasty Scans" caption="Beranda + 8 Season, 7.523 judul dari Dynasty Scans dalam 81 rak (tanpa tag Ecchi, Het, dan tag seksual/fanservice terkait), dengan sampul dan link, plus daftar 25 Terpopuler" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(dynasty)} />
      </Section>
      <Section heading="Rak Visual Novel Yuri Jepang (VNDB)" caption="391 visual novel yuri Jepang dari VNDB, 3 rak" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(vnyuri)} />
      </Section>
    </Page>
  );
}
