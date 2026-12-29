import { Page, Image, useState, useEffect, useRef, type CSSProperties } from "grok/canvas";

type Img = { k: string; i: number };
type Post = { n: number; id: string; date: string; time: string; text: string; tr: string; likes: number; imgs: Img[]; series: string; cont: boolean; quote: boolean; replyOther: boolean };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Arsip Komik @xinzoruo · Chapter 19";
const HEAD = "Chapter 19";
const RANGE = "Postingan #451–#475 · 24 Okt 2023 – 16 Des 2023 · 25 postingan";
const NAV: Nav[] = [{"key": "cover", "title": "Sampul", "sub": "Daftar chapter & cara baca", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/46dcbe00-115d-4671-85a1-6361770b19c2", "current": false}, {"key": "p01", "title": "Chapter 01", "sub": "#001–#025 · 20 Apr 2022 – 10 Mei 2022", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/0e30b8a4-5bfe-4edb-9601-9ce0b619085e", "current": false}, {"key": "p02", "title": "Chapter 02", "sub": "#026–#050 · 11 Mei 2022 – 28 Mei 2022", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/8a262581-be72-4b32-bbf4-b6a7af8c5536", "current": false}, {"key": "p03", "title": "Chapter 03", "sub": "#051–#075 · 29 Mei 2022 – 15 Jun 2022", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/dc574a1f-3aeb-4d0d-9656-05ebe4635d06", "current": false}, {"key": "p04", "title": "Chapter 04", "sub": "#076–#100 · 16 Jun 2022 – 11 Jul 2022", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6b32504a-d7bb-497c-a72c-f7a38075e8ec", "current": false}, {"key": "p05", "title": "Chapter 05", "sub": "#101–#125 · 11 Jul 2022 – 8 Agu 2022", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/1d159d4a-e62d-484c-9726-1dbf0ac05fe5", "current": false}, {"key": "p06", "title": "Chapter 06", "sub": "#126–#150 · 10 Agu 2022 – 4 Sep 2022", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/027cae1b-8fbc-4291-a726-33973e2fe99c", "current": false}, {"key": "p07", "title": "Chapter 07", "sub": "#151–#175 · 4 Sep 2022 – 4 Okt 2022", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/e3d86525-ec6a-4b6a-86f5-530517ebf30b", "current": false}, {"key": "p08", "title": "Chapter 08", "sub": "#176–#200 · 7 Okt 2022 – 4 Nov 2022", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6e1e8eed-6e07-47e6-829b-ca787fd105f7", "current": false}, {"key": "p09", "title": "Chapter 09", "sub": "#201–#225 · 4 Nov 2022 – 10 Des 2022", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3ac6a46a-3ca6-412e-9f19-07c2e6c17c20", "current": false}, {"key": "p10", "title": "Chapter 10", "sub": "#226–#250 · 14 Des 2022 – 13 Jan 2023", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5007e9d1-7bdf-4303-b0e9-102d16b412b4", "current": false}, {"key": "p11", "title": "Chapter 11", "sub": "#251–#275 · 14 Jan 2023 – 7 Feb 2023", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5643ca2a-ed7d-42ce-b80e-a468246e9d82", "current": false}, {"key": "p12", "title": "Chapter 12", "sub": "#276–#300 · 7 Feb 2023 – 11 Mar 2023", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/91bbf5c2-e58a-4998-9f1d-4bd1cf5c6d6b", "current": false}, {"key": "p13", "title": "Chapter 13", "sub": "#301–#325 · 13 Mar 2023 – 19 Apr 2023", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5f5ad347-6c13-4e71-8071-01c62d3fa302", "current": false}, {"key": "p14", "title": "Chapter 14", "sub": "#326–#350 · 20 Apr 2023 – 26 Mei 2023", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/72a0654e-a354-4f8c-9b5c-f98ee3a0bdb1", "current": false}, {"key": "p15", "title": "Chapter 15", "sub": "#351–#375 · 28 Mei 2023 – 27 Jun 2023", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/b9a2772e-b820-4d76-b0eb-ab2957f844f5", "current": false}, {"key": "p16", "title": "Chapter 16", "sub": "#376–#400 · 29 Jun 2023 – 4 Agu 2023", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f109fbb4-4376-40b9-8e57-ead7e3398f56", "current": false}, {"key": "p17", "title": "Chapter 17", "sub": "#401–#425 · 5 Agu 2023 – 4 Sep 2023", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/73f730f8-a28b-499f-8a7b-f37cfcbfc018", "current": false}, {"key": "p18", "title": "Chapter 18", "sub": "#426–#450 · 8 Sep 2023 – 20 Okt 2023", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/74b387ad-55e6-4830-8661-517c1dd04c55", "current": false}, {"key": "p19", "title": "Chapter 19", "sub": "#451–#475 · 24 Okt 2023 – 16 Des 2023", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f9b4263e-a9a0-490f-804f-bf5e759de2c1", "current": true}, {"key": "p20", "title": "Chapter 20", "sub": "#476–#500 · 18 Des 2023 – 25 Jan 2024", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/67ba1cae-67f9-4fb6-95b3-b3ed73ae6816", "current": false}, {"key": "p21", "title": "Chapter 21", "sub": "#501–#525 · 26 Jan 2024 – 28 Feb 2024", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ec111534-6a2e-41eb-bb69-42771c18f61e", "current": false}, {"key": "p22", "title": "Chapter 22", "sub": "#526–#550 · 4 Mar 2024 – 18 Apr 2024", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/55dea4a7-9902-4806-998a-7ef4d941f850", "current": false}, {"key": "p23", "title": "Chapter 23", "sub": "#551–#575 · 20 Apr 2024 – 2 Jun 2024", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c55b7308-20fc-4ccb-8ae3-509cce91dfb2", "current": false}, {"key": "p24", "title": "Chapter 24", "sub": "#576–#600 · 5 Jun 2024 – 23 Jul 2024", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/16076696-e5ab-4a07-be9d-0cc865ad4e2c", "current": false}, {"key": "p25", "title": "Chapter 25", "sub": "#601–#625 · 26 Jul 2024 – 3 Sep 2024", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f23115a2-8079-4967-86cf-035ce87e9b85", "current": false}, {"key": "p26", "title": "Chapter 26", "sub": "#626–#650 · 4 Sep 2024 – 11 Nov 2024", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/cccea009-50d2-49bc-8c6d-a5798e85071a", "current": false}, {"key": "p27", "title": "Chapter 27", "sub": "#651–#675 · 15 Nov 2024 – 31 Des 2024", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/fba3f27f-5d11-440e-9bdb-ab2f29832e88", "current": false}, {"key": "p28", "title": "Chapter 28", "sub": "#676–#700 · 1 Jan 2025 – 23 Feb 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/e78c015e-6316-4f6b-a3a8-a792633f0b78", "current": false}, {"key": "p29", "title": "Chapter 29", "sub": "#701–#725 · 27 Feb 2025 – 14 Mei 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/d3ece9af-9dd1-4c7f-8209-d5b9a71732b1", "current": false}, {"key": "p30", "title": "Chapter 30", "sub": "#726–#750 · 19 Mei 2025 – 22 Jul 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/29eb7c98-d88d-4974-9d19-b7a168995bd6", "current": false}, {"key": "p31", "title": "Chapter 31", "sub": "#751–#775 · 23 Jul 2025 – 16 Sep 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/1a62097d-7261-4dc0-83be-00dbe3583125", "current": false}, {"key": "p32", "title": "Chapter 32", "sub": "#776–#800 · 19 Sep 2025 – 29 Nov 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3e1ab9a2-99e2-4c36-b79e-b16ee135719c", "current": false}, {"key": "p33", "title": "Chapter 33", "sub": "#801–#825 · 3 Des 2025 – 31 Jan 2026", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/1003146b-2519-4121-914b-c209576d952d", "current": false}, {"key": "p34", "title": "Chapter 34", "sub": "#826–#850 · 1 Feb 2026 – 4 Apr 2026", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f6b9e294-ee03-4e97-94c7-f2804dcfb774", "current": false}, {"key": "p35", "title": "Chapter 35", "sub": "#851–#875 · 7 Apr 2026 – 14 Jun 2026", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/45cf25de-6059-4d7c-8f0b-1c654fa827c2", "current": false}, {"key": "p36", "title": "Chapter 36", "sub": "#876–#900 · 17 Jun 2026 – 17 Agu 2026", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/d3231c01-ede9-4ae2-91de-5120cef6ce64", "current": false}, {"key": "p37", "title": "Chapter 37", "sub": "#901–#925 · 20 Agu 2026 – 10 Nov 2026", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/b5dea508-b601-4b20-ab29-3e6227955b1e", "current": false}, {"key": "p38", "title": "Chapter 38", "sub": "#926–#938 · 14 Nov 2026 – 22 Des 2026", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/27b33d43-bca6-44c3-938b-54d0885c4346", "current": false}];
const POSTS: Post[] = [{"n": 451, "id": "1716777921875165685", "date": "24 Okt 2023", "time": "18:25", "text": "❄️❄️❄️……❄️→❄️❄️❄️", "tr": "", "likes": 99782, "imgs": [{"k": "451-1", "i": 1}, {"k": "451-2", "i": 2}, {"k": "451-3", "i": 3}, {"k": "451-4", "i": 4}], "series": "other", "cont": false, "quote": false, "replyOther": false}, {"n": 452, "id": "1717146954982211603", "date": "25 Okt 2023", "time": "18:51", "text": "💦（❄️）❄️❄️", "tr": "", "likes": 35047, "imgs": [{"k": "452-1", "i": 1}, {"k": "452-2", "i": 2}, {"k": "452-3", "i": 3}], "series": "other", "cont": true, "quote": false, "replyOther": false}, {"n": 453, "id": "1718233419186876890", "date": "28 Okt 2023", "time": "18:49", "text": "Enjoy🐱\n#Furina #Arlecchino #Lynette", "tr": "Nikmati 🐱", "likes": 104372, "imgs": [{"k": "453-1", "i": 1}, {"k": "453-2", "i": 2}, {"k": "453-3", "i": 3}, {"k": "453-4", "i": 4}], "series": "other", "cont": false, "quote": false, "replyOther": false}, {"n": 454, "id": "1719313589280854172", "date": "31 Okt 2023", "time": "18:21", "text": "Happy Halloween👻🎃\n\n#PaimonCandyJar #パイモンのキャンディ缶", "tr": "Selamat Halloween 👻🎃", "likes": 86138, "imgs": [{"k": "454-1", "i": 1}, {"k": "454-2", "i": 2}, {"k": "454-3", "i": 3}, {"k": "454-4", "i": 4}], "series": "other", "cont": false, "quote": false, "replyOther": false}, {"n": 455, "id": "1720043097105838096", "date": "2 Nov 2023", "time": "18:40", "text": "🐱🎣", "tr": "", "likes": 44900, "imgs": [{"k": "455-1", "i": 1}, {"k": "455-2", "i": 2}, {"k": "455-3", "i": 3}, {"k": "455-4", "i": 4}], "series": "other", "cont": true, "quote": false, "replyOther": false}, {"n": 456, "id": "1720667197352149273", "date": "4 Nov 2023", "time": "12:00", "text": "好多好多邦布，一口一个!😋", "tr": "Banyak sekali Bangboo, sekali lahap satu! 😋", "likes": 3689, "imgs": [{"k": "456-1", "i": 1}], "series": "other", "cont": false, "quote": false, "replyOther": false}, {"n": 457, "id": "1720674447642808415", "date": "4 Nov 2023", "time": "12:28", "text": "😢", "tr": "", "likes": 111166, "imgs": [{"k": "457-1", "i": 1}, {"k": "457-2", "i": 2}, {"k": "457-3", "i": 3}], "series": "other", "cont": false, "quote": false, "replyOther": false}, {"n": 458, "id": "1721768349116350611", "date": "7 Nov 2023", "time": "12:55", "text": "✨👔🎩✨", "tr": "", "likes": 31973, "imgs": [{"k": "458-1", "i": 1}, {"k": "458-2", "i": 2}, {"k": "458-3", "i": 3}, {"k": "458-4", "i": 4}], "series": "other", "cont": true, "quote": false, "replyOther": false}, {"n": 459, "id": "1722100017630945438", "date": "8 Nov 2023", "time": "10:53", "text": "☺️💦", "tr": "", "likes": 19980, "imgs": [{"k": "459-1", "i": 1}, {"k": "459-2", "i": 2}, {"k": "459-3", "i": 3}], "series": "other", "cont": false, "quote": false, "replyOther": false}, {"n": 460, "id": "1722109816464712108", "date": "8 Nov 2023", "time": "11:32", "text": "这是代价", "tr": "Ini harganya", "likes": 3963, "imgs": [{"k": "460-1", "i": 1}, {"k": "460-2", "i": 2}], "series": "other", "cont": true, "quote": false, "replyOther": false}, {"n": 461, "id": "1723301678139490657", "date": "11 Nov 2023", "time": "18:28", "text": "❄️buff争夺战\n#Ganyu #Shenhe\n#KamisatoAyaka", "tr": "❄️Perebutan buff ❄️", "likes": 68869, "imgs": [{"k": "461-1", "i": 1}, {"k": "461-2", "i": 2}, {"k": "461-3", "i": 3}, {"k": "461-4", "i": 4}], "series": "genshin", "cont": false, "quote": false, "replyOther": false}, {"n": 462, "id": "1723642539893215669", "date": "12 Nov 2023", "time": "17:02", "text": "👍", "tr": "", "likes": 34271, "imgs": [{"k": "462-1", "i": 1}, {"k": "462-2", "i": 2}, {"k": "462-3", "i": 3}], "series": "other", "cont": true, "quote": false, "replyOther": false}, {"n": 463, "id": "1724752009222606999", "date": "15 Nov 2023", "time": "18:31", "text": "😋🍰☕️🐱🐱🐠\n#Furina #kokomi\n#Lynette #kirara", "tr": "", "likes": 108848, "imgs": [{"k": "463-1", "i": 1}, {"k": "463-2", "i": 2}, {"k": "463-3", "i": 3}], "series": "other", "cont": false, "quote": false, "replyOther": false}, {"n": 464, "id": "1725113681892331660", "date": "16 Nov 2023", "time": "18:28", "text": "Nailed it", "tr": "Berhasil sempurna", "likes": 48455, "imgs": [{"k": "464-1", "i": 1}], "series": "other", "cont": true, "quote": false, "replyOther": false}, {"n": 465, "id": "1725477673495900292", "date": "17 Nov 2023", "time": "18:35", "text": "🐠：I'm back，with a friend！\n#HuTao #Furina #kokomi", "tr": "🐠: Aku kembali, bersama teman!", "likes": 117713, "imgs": [{"k": "465-1", "i": 1}, {"k": "465-2", "i": 2}, {"k": "465-3", "i": 3}, {"k": "465-4", "i": 4}], "series": "other", "cont": false, "quote": false, "replyOther": false}, {"n": 466, "id": "1726568243211747836", "date": "20 Nov 2023", "time": "18:48", "text": "🎶💃🦊✨👏👏👏👏", "tr": "", "likes": 101873, "imgs": [{"k": "466-1", "i": 1}, {"k": "466-2", "i": 2}], "series": "other", "cont": false, "quote": false, "replyOther": false}, {"n": 467, "id": "1727935009905136123", "date": "24 Nov 2023", "time": "13:19", "text": "Just hanging out", "tr": "Sekadar berkumpul", "likes": 14722, "imgs": [{"k": "467-1", "i": 1}, {"k": "467-2", "i": 2}, {"k": "467-3", "i": 3}, {"k": "467-4", "i": 4}], "series": "other", "cont": false, "quote": false, "replyOther": false}, {"n": 468, "id": "1728017883257790552", "date": "24 Nov 2023", "time": "18:49", "text": "🖥🎮", "tr": "", "likes": 46552, "imgs": [{"k": "468-1", "i": 1}, {"k": "468-2", "i": 2}, {"k": "468-3", "i": 3}], "series": "other", "cont": false, "quote": false, "replyOther": false}, {"n": 469, "id": "1729098940975558757", "date": "27 Nov 2023", "time": "18:24", "text": "🦊🔥\n#yaemiko #Huohuo #RaidenEi", "tr": "", "likes": 114184, "imgs": [{"k": "469-1", "i": 1}, {"k": "469-2", "i": 2}, {"k": "469-3", "i": 3}, {"k": "469-4", "i": 4}], "series": "other", "cont": false, "quote": false, "replyOther": false}, {"n": 470, "id": "1729463112502542444", "date": "28 Nov 2023", "time": "18:31", "text": "Surprise?✨", "tr": "Kejutan? ✨", "likes": 43889, "imgs": [{"k": "470-1", "i": 1}, {"k": "470-2", "i": 2}], "series": "other", "cont": true, "quote": false, "replyOther": false}, {"n": 471, "id": "1730915321853132977", "date": "2 Des 2023", "time": "18:42", "text": "师徒情深🎂🐏🐦💪\n#甘雨生誕祭 #Ganyu", "tr": "Kasih sayang guru dan murid 🎂", "likes": 80390, "imgs": [{"k": "471-1", "i": 1}, {"k": "471-2", "i": 2}, {"k": "471-3", "i": 3}], "series": "genshin", "cont": false, "quote": false, "replyOther": false}, {"n": 472, "id": "1732366983272751130", "date": "6 Des 2023", "time": "18:50", "text": "Having a good time☺️\n#zzzero  #ゼンゼロ", "tr": "Bersenang-senang ☺️", "likes": 73961, "imgs": [{"k": "472-1", "i": 1}, {"k": "472-2", "i": 2}, {"k": "472-3", "i": 3}, {"k": "472-4", "i": 4}], "series": "zzz", "cont": false, "quote": false, "replyOther": false}, {"n": 473, "id": "1733700036922585204", "date": "10 Des 2023", "time": "11:07", "text": "お荷物です~😺📦✨\n#原神 #今年もキラキラ #きららちゃん", "tr": "Ini barang bawaan~ 😺📦✨", "likes": 92838, "imgs": [{"k": "473-1", "i": 1}, {"k": "473-2", "i": 2}, {"k": "473-3", "i": 3}, {"k": "473-4", "i": 4}], "series": "genshin", "cont": false, "quote": false, "replyOther": false}, {"n": 474, "id": "1734169727776530467", "date": "11 Des 2023", "time": "18:14", "text": "🐟🍴", "tr": "", "likes": 28344, "imgs": [{"k": "474-1", "i": 1}], "series": "other", "cont": true, "quote": false, "replyOther": false}, {"n": 475, "id": "1735872480906973368", "date": "16 Des 2023", "time": "11:00", "text": "😆🎸🔥🎶😟😦😑😐😐😐\n#原神 #Genshin", "tr": "", "likes": 78008, "imgs": [{"k": "475-1", "i": 1}, {"k": "475-2", "i": 2}, {"k": "475-3", "i": 3}, {"k": "475-4", "i": 4}], "series": "genshin", "cont": false, "quote": false, "replyOther": false}];
const SPRITES: Record<string, Spr> = {"451-1": {"s": "p19a", "x": 0.002611, "y": 0.000514, "w": 0.496084, "h": 0.054763, "ar": 1.78404, "pw": 760, "ph": 426}, "451-2": {"s": "p19a", "x": 0.501305, "y": 0.000514, "w": 0.496084, "h": 0.054763, "ar": 1.78404, "pw": 760, "ph": 426}, "451-3": {"s": "p19a", "x": 0.002611, "y": 0.055791, "w": 0.496084, "h": 0.054763, "ar": 1.78404, "pw": 760, "ph": 426}, "451-4": {"s": "p19a", "x": 0.501305, "y": 0.055791, "w": 0.496084, "h": 0.054763, "ar": 1.78404, "pw": 760, "ph": 426}, "452-1": {"s": "p19a", "x": 0.002611, "y": 0.111068, "w": 0.496084, "h": 0.07096, "ar": 1.37681, "pw": 760, "ph": 552}, "452-2": {"s": "p19a", "x": 0.501305, "y": 0.111068, "w": 0.496084, "h": 0.07096, "ar": 1.37681, "pw": 760, "ph": 552}, "452-3": {"s": "p19a", "x": 0.002611, "y": 0.182543, "w": 0.496084, "h": 0.07096, "ar": 1.37681, "pw": 760, "ph": 552}, "453-1": {"s": "p19a", "x": 0.501305, "y": 0.182543, "w": 0.496084, "h": 0.12598, "ar": 0.77551, "pw": 760, "ph": 980}, "453-2": {"s": "p19a", "x": 0.002611, "y": 0.309037, "w": 0.496084, "h": 0.12598, "ar": 0.77551, "pw": 760, "ph": 980}, "453-3": {"s": "p19a", "x": 0.501305, "y": 0.309037, "w": 0.496084, "h": 0.13575, "ar": 0.7197, "pw": 760, "ph": 1056}, "453-4": {"s": "p19a", "x": 0.002611, "y": 0.445301, "w": 0.496084, "h": 0.062862, "ar": 1.55419, "pw": 760, "ph": 489}, "454-1": {"s": "p19a", "x": 0.501305, "y": 0.445301, "w": 0.496084, "h": 0.138193, "ar": 0.70698, "pw": 760, "ph": 1075}, "454-2": {"s": "p19a", "x": 0.002611, "y": 0.584008, "w": 0.496084, "h": 0.138193, "ar": 0.70698, "pw": 760, "ph": 1075}, "454-3": {"s": "p19a", "x": 0.501305, "y": 0.584008, "w": 0.496084, "h": 0.138193, "ar": 0.70698, "pw": 760, "ph": 1075}, "454-4": {"s": "p19a", "x": 0.002611, "y": 0.722715, "w": 0.496084, "h": 0.138193, "ar": 0.70698, "pw": 760, "ph": 1075}, "455-1": {"s": "p19a", "x": 0.501305, "y": 0.722715, "w": 0.496084, "h": 0.068775, "ar": 1.42056, "pw": 760, "ph": 535}, "455-2": {"s": "p19a", "x": 0.002611, "y": 0.861422, "w": 0.496084, "h": 0.068775, "ar": 1.42056, "pw": 760, "ph": 535}, "455-3": {"s": "p19a", "x": 0.501305, "y": 0.861422, "w": 0.496084, "h": 0.068775, "ar": 1.42056, "pw": 760, "ph": 535}, "455-4": {"s": "p19a", "x": 0.002611, "y": 0.930711, "w": 0.496084, "h": 0.068775, "ar": 1.42056, "pw": 760, "ph": 535}, "456-1": {"s": "p19a", "x": 0.501305, "y": 0.930711, "w": 0.496084, "h": 0.041265, "ar": 2.3676, "pw": 760, "ph": 321}, "457-1": {"s": "p19b", "x": 0.002611, "y": 0.000503, "w": 0.496084, "h": 0.055905, "ar": 1.70787, "pw": 760, "ph": 445}, "457-2": {"s": "p19b", "x": 0.501305, "y": 0.000503, "w": 0.496084, "h": 0.072111, "ar": 1.32404, "pw": 760, "ph": 574}, "457-3": {"s": "p19b", "x": 0.002611, "y": 0.073116, "w": 0.496084, "h": 0.126382, "ar": 0.75547, "pw": 760, "ph": 1006}, "458-1": {"s": "p19b", "x": 0.501305, "y": 0.073116, "w": 0.496084, "h": 0.073116, "ar": 1.30584, "pw": 760, "ph": 582}, "458-2": {"s": "p19b", "x": 0.002611, "y": 0.2, "w": 0.496084, "h": 0.073116, "ar": 1.30584, "pw": 760, "ph": 582}, "458-3": {"s": "p19b", "x": 0.501305, "y": 0.2, "w": 0.496084, "h": 0.073116, "ar": 1.30584, "pw": 760, "ph": 582}, "458-4": {"s": "p19b", "x": 0.002611, "y": 0.273618, "w": 0.496084, "h": 0.073116, "ar": 1.30584, "pw": 760, "ph": 582}, "459-1": {"s": "p19b", "x": 0.501305, "y": 0.273618, "w": 0.496084, "h": 0.125879, "ar": 0.75848, "pw": 760, "ph": 1002}, "459-2": {"s": "p19b", "x": 0.002611, "y": 0.4, "w": 0.496084, "h": 0.040955, "ar": 2.33129, "pw": 760, "ph": 326}, "459-3": {"s": "p19b", "x": 0.501305, "y": 0.4, "w": 0.496084, "h": 0.049121, "ar": 1.94373, "pw": 760, "ph": 391}, "460-1": {"s": "p19b", "x": 0.002611, "y": 0.449623, "w": 0.496084, "h": 0.040829, "ar": 2.33846, "pw": 760, "ph": 325}, "460-2": {"s": "p19b", "x": 0.501305, "y": 0.449623, "w": 0.496084, "h": 0.041206, "ar": 2.31707, "pw": 760, "ph": 328}, "461-1": {"s": "p19b", "x": 0.002611, "y": 0.491332, "w": 0.496084, "h": 0.159925, "ar": 0.59701, "pw": 760, "ph": 1273}, "461-2": {"s": "p19b", "x": 0.501305, "y": 0.491332, "w": 0.496084, "h": 0.13794, "ar": 0.69217, "pw": 760, "ph": 1098}, "461-3": {"s": "p19b", "x": 0.002611, "y": 0.651759, "w": 0.496084, "h": 0.13794, "ar": 0.69217, "pw": 760, "ph": 1098}, "461-4": {"s": "p19b", "x": 0.501305, "y": 0.651759, "w": 0.496084, "h": 0.116709, "ar": 0.81808, "pw": 760, "ph": 929}, "462-1": {"s": "p19b", "x": 0.002611, "y": 0.790201, "w": 0.496084, "h": 0.061809, "ar": 1.54472, "pw": 760, "ph": 492}, "462-2": {"s": "p19b", "x": 0.501305, "y": 0.790201, "w": 0.496084, "h": 0.061809, "ar": 1.54472, "pw": 760, "ph": 492}, "462-3": {"s": "p19b", "x": 0.002611, "y": 0.852513, "w": 0.496084, "h": 0.061809, "ar": 1.54472, "pw": 760, "ph": 492}, "463-1": {"s": "p19b", "x": 0.501305, "y": 0.852513, "w": 0.496084, "h": 0.146985, "ar": 0.64957, "pw": 760, "ph": 1170}, "463-2": {"s": "p19c", "x": 0.002611, "y": 0.000537, "w": 0.496084, "h": 0.157005, "ar": 0.64957, "pw": 760, "ph": 1170}, "463-3": {"s": "p19c", "x": 0.501305, "y": 0.000537, "w": 0.496084, "h": 0.06562, "ar": 1.55419, "pw": 760, "ph": 489}, "464-1": {"s": "p19c", "x": 0.002611, "y": 0.158078, "w": 0.496084, "h": 0.070585, "ar": 1.44487, "pw": 760, "ph": 526}, "465-1": {"s": "p19c", "x": 0.501305, "y": 0.158078, "w": 0.496084, "h": 0.077026, "ar": 1.32404, "pw": 760, "ph": 574}, "465-2": {"s": "p19c", "x": 0.002611, "y": 0.235641, "w": 0.496084, "h": 0.135132, "ar": 0.75472, "pw": 760, "ph": 1007}, "465-3": {"s": "p19c", "x": 0.501305, "y": 0.235641, "w": 0.496084, "h": 0.135132, "ar": 0.75472, "pw": 760, "ph": 1007}, "465-4": {"s": "p19c", "x": 0.002611, "y": 0.37131, "w": 0.496084, "h": 0.143049, "ar": 0.71295, "pw": 760, "ph": 1066}, "466-1": {"s": "p19c", "x": 0.501305, "y": 0.37131, "w": 0.496084, "h": 0.072732, "ar": 1.40221, "pw": 760, "ph": 542}, "466-2": {"s": "p19c", "x": 0.002611, "y": 0.514895, "w": 0.496084, "h": 0.072732, "ar": 1.40221, "pw": 760, "ph": 542}, "467-1": {"s": "p19c", "x": 0.501305, "y": 0.514895, "w": 0.496084, "h": 0.055958, "ar": 1.82254, "pw": 760, "ph": 417}, "467-2": {"s": "p19c", "x": 0.002611, "y": 0.588164, "w": 0.496084, "h": 0.05569, "ar": 1.83133, "pw": 760, "ph": 415}, "467-3": {"s": "p19c", "x": 0.501305, "y": 0.588164, "w": 0.496084, "h": 0.055958, "ar": 1.82254, "pw": 760, "ph": 417}, "467-4": {"s": "p19c", "x": 0.002611, "y": 0.644659, "w": 0.496084, "h": 0.055287, "ar": 1.84466, "pw": 760, "ph": 412}, "468-1": {"s": "p19c", "x": 0.501305, "y": 0.644659, "w": 0.496084, "h": 0.057434, "ar": 1.7757, "pw": 760, "ph": 428}, "468-2": {"s": "p19c", "x": 0.002611, "y": 0.70263, "w": 0.496084, "h": 0.072732, "ar": 1.40221, "pw": 760, "ph": 542}, "468-3": {"s": "p19c", "x": 0.501305, "y": 0.70263, "w": 0.496084, "h": 0.072732, "ar": 1.40221, "pw": 760, "ph": 542}, "469-1": {"s": "p19c", "x": 0.002611, "y": 0.775899, "w": 0.496084, "h": 0.138084, "ar": 0.73858, "pw": 760, "ph": 1029}, "469-2": {"s": "p19c", "x": 0.501305, "y": 0.775899, "w": 0.496084, "h": 0.072866, "ar": 1.39963, "pw": 760, "ph": 543}, "469-3": {"s": "p19c", "x": 0.002611, "y": 0.91452, "w": 0.496084, "h": 0.084944, "ar": 1.20063, "pw": 760, "ph": 633}, "469-4": {"s": "p19c", "x": 0.501305, "y": 0.91452, "w": 0.496084, "h": 0.072866, "ar": 1.39963, "pw": 760, "ph": 543}, "470-1": {"s": "p19d", "x": 0.002611, "y": 0.000532, "w": 0.496084, "h": 0.086094, "ar": 1.17465, "pw": 760, "ph": 647}, "470-2": {"s": "p19d", "x": 0.501305, "y": 0.000532, "w": 0.496084, "h": 0.072255, "ar": 1.39963, "pw": 760, "ph": 543}, "471-1": {"s": "p19d", "x": 0.002611, "y": 0.087159, "w": 0.496084, "h": 0.107518, "ar": 0.94059, "pw": 760, "ph": 808}, "471-2": {"s": "p19d", "x": 0.501305, "y": 0.087159, "w": 0.496084, "h": 0.107518, "ar": 0.94059, "pw": 760, "ph": 808}, "471-3": {"s": "p19d", "x": 0.002611, "y": 0.19521, "w": 0.496084, "h": 0.168596, "ar": 0.59984, "pw": 760, "ph": 1267}, "472-1": {"s": "p19d", "x": 0.501305, "y": 0.19521, "w": 0.496084, "h": 0.067465, "ar": 1.49901, "pw": 760, "ph": 507}, "472-2": {"s": "p19d", "x": 0.002611, "y": 0.364338, "w": 0.496084, "h": 0.067465, "ar": 1.49901, "pw": 760, "ph": 507}, "472-3": {"s": "p19d", "x": 0.501305, "y": 0.364338, "w": 0.496084, "h": 0.067465, "ar": 1.49901, "pw": 760, "ph": 507}, "472-4": {"s": "p19d", "x": 0.002611, "y": 0.432335, "w": 0.496084, "h": 0.067465, "ar": 1.49901, "pw": 760, "ph": 507}, "473-1": {"s": "p19d", "x": 0.501305, "y": 0.432335, "w": 0.496084, "h": 0.077844, "ar": 1.29915, "pw": 760, "ph": 585}, "473-2": {"s": "p19d", "x": 0.002611, "y": 0.510712, "w": 0.496084, "h": 0.13147, "ar": 0.76923, "pw": 760, "ph": 988}, "473-3": {"s": "p19d", "x": 0.501305, "y": 0.510712, "w": 0.496084, "h": 0.13147, "ar": 0.76923, "pw": 760, "ph": 988}, "473-4": {"s": "p19d", "x": 0.002611, "y": 0.642715, "w": 0.496084, "h": 0.075449, "ar": 1.34039, "pw": 760, "ph": 567}, "474-1": {"s": "p19d", "x": 0.501305, "y": 0.642715, "w": 0.496084, "h": 0.077844, "ar": 1.29915, "pw": 760, "ph": 585}, "475-1": {"s": "p19d", "x": 0.002611, "y": 0.721091, "w": 0.496084, "h": 0.138922, "ar": 0.72797, "pw": 760, "ph": 1044}, "475-2": {"s": "p19d", "x": 0.501305, "y": 0.721091, "w": 0.496084, "h": 0.138922, "ar": 0.72797, "pw": 760, "ph": 1044}, "475-3": {"s": "p19d", "x": 0.002611, "y": 0.860546, "w": 0.496084, "h": 0.138922, "ar": 0.72797, "pw": 760, "ph": 1044}, "475-4": {"s": "p19d", "x": 0.501305, "y": 0.860546, "w": 0.496084, "h": 0.060679, "ar": 1.66667, "pw": 760, "ph": 456}};
const SHEETS: Record<string, string> = {"p19a": "../assets/f76df5c6181bae4b5862ac26.webp", "p19b": "../assets/71840576c81e9134f8c0bb01.webp", "p19c": "../assets/291ffc56256214d0576abb12.webp", "p19d": "../assets/6f1b65c6deb1adef6316d6f7.webp"};
const IS_COVER = false;
const COVER: { k: string; label: string }[] = [];
const STATS: { posts?: number; images?: number; pages?: number } = {};
const PROFILE = "https://x.com/xinzoruo";

const INK = "#1f3b3a";
const PAPER = "#fbfefd";
const TEAL = "#0f9d94";
const TEAL_D = "#0b6f6a";
const CORAL = "#ff7a6b";
const CORAL_D = "#e2554a";
const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";

const SERIES: Record<string, { label: string; bg: string; fg: string }> = {
  genshin: { label: "Genshin Impact · 原神", bg: "#d9f5f1", fg: "#0b6f6a" },
  zzz: { label: "Zenless Zone Zero · 绝区零", bg: "#ffe6e1", fg: "#c2410c" },
  other: { label: "Ilustrasi", bg: "#f1f5f4", fg: "#475569" },
};

function useVisible(margin: string) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || vis) return;
    if (typeof IntersectionObserver === "undefined") { setVis(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setVis(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [vis]);
  return { ref, vis };
}

function SpriteImg({ k, alt }: { k: string; alt: string }) {
  const m = SPRITES[k];
  const { ref, vis } = useVisible("600px");
  if (!m) return <div style={{ padding: 20, color: "#64748b", fontSize: 13 }}>{alt}</div>;
  return (
    <div ref={ref} style={{ position: "relative", width: "100%", aspectRatio: String(m.ar), overflow: "hidden", background: "#ffffff" }}>
      {vis ? (
        <div style={{ position: "absolute", width: (100 / m.w) + "%", left: (-m.x / m.w * 100) + "%", top: (-m.y / m.h * 100) + "%" }}>
          <Image src={SHEETS[m.s]} alt={alt} width="100%" />
        </div>
      ) : null}
    </div>
  );
}

type Cropped = { blob: Blob; url: string; name: string; w: number; h: number };
type SheetSource = { img?: HTMLImageElement; blob?: Blob };

function fileNameFor(p: Post, im: Img): string {
  return "xinzoruo_" + String(p.n).padStart(3, "0") + (p.imgs.length > 1 ? "_" + im.i : "") + ".jpg";
}

function isTouchDevice(): boolean {
  try {
    if (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches) return true;
    return navigator.maxTouchPoints > 0 && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  } catch {
    return false;
  }
}

const sheetCache: Record<string, Promise<SheetSource>> = {};

function sheetFromDom(sheet: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    let tries = 0;
    const tick = () => {
      const img = document.querySelector('img[alt="arsip-sheet:' + sheet + '"]') as HTMLImageElement | null;
      if (img && img.complete && img.naturalWidth > 0) { resolve(img); return; }
      if (++tries > 80) { resolve(null); return; }
      setTimeout(tick, 150);
    };
    tick();
  });
}

function loadSheet(sheet: string): Promise<SheetSource> {
  if (!sheetCache[sheet]) {
    sheetCache[sheet] = (async () => {
      const dom = await sheetFromDom(sheet);
      if (dom) {
        try {
          const c = document.createElement("canvas");
          c.width = 2; c.height = 2;
          const ctx = c.getContext("2d");
          if (ctx) { ctx.drawImage(dom, 0, 0, 2, 2); ctx.getImageData(0, 0, 1, 1); return { img: dom }; }
        } catch { /* tainted: try fetching the bytes instead */ }
        try {
          const r = await fetch(dom.src);
          const b = await r.blob();
          return { blob: b };
        } catch { /* fall through */ }
      }
      throw new Error("sheet unavailable");
    })();
    sheetCache[sheet].catch(() => { delete sheetCache[sheet]; });
  }
  return sheetCache[sheet];
}

function decodeBlob(b: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(b);
    const img = document.createElement("img");
    img.onload = () => resolve(img);
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("decode failed")); };
    img.src = url;
  });
}

async function cropPanel(k: string, name: string): Promise<Cropped> {
  const m = SPRITES[k];
  if (!m) throw new Error("no sprite");
  const src = await loadSheet(m.s);
  const img = src.img ?? (src.blob ? await decodeBlob(src.blob) : null);
  if (!img) throw new Error("no image");
  const W = img.naturalWidth, H = img.naturalHeight;
  const sx = Math.round(m.x * W), sy = Math.round(m.y * H);
  const sw = Math.max(1, Math.round((m.x + m.w) * W) - sx), sh = Math.max(1, Math.round((m.y + m.h) * H) - sy);
  const c = document.createElement("canvas");
  c.width = sw; c.height = sh;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("no canvas");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, sw, sh);
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
  const blob = await new Promise<Blob | null>((resolve) => c.toBlob((b) => resolve(b), "image/jpeg", 0.93));
  if (!blob) throw new Error("toBlob failed");
  return { blob, url: URL.createObjectURL(blob), name, w: sw, h: sh };
}

function triggerDownload(c: Cropped): boolean {
  try {
    const a = document.createElement("a");
    if (!("download" in a)) return false;
    a.href = c.url;
    a.download = c.name;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return true;
  } catch {
    return false;
  }
}

type SaveState = { name: string; crop: Cropped | null; note: string; k: string };
type OpenFn = (p: Post, im: Img) => void;
type SaveFn = (s: SaveState) => void;

const btnBase: CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 5, cursor: "pointer", borderRadius: 999, padding: "6px 12px", fontSize: 12.5, fontWeight: 800, textDecoration: "none", whiteSpace: "nowrap", border: "2px solid " + TEAL, lineHeight: 1.2 };

function DownloadButton({ p, im, onSave }: { p: Post; im: Img; onSave: SaveFn }) {
  const [busy, setBusy] = useState(false);
  const name = fileNameFor(p, im);
  const onClick = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const c = await cropPanel(im.k, name);
      if (isTouchDevice()) {
        onSave({ name, crop: c, k: im.k, note: "Di HP: tekan tombol Unduh di bawah. Kalau file tidak tersimpan, tekan lama gambar lalu pilih \"Download image\" / \"Simpan gambar\"." });
      } else {
        const ok = triggerDownload(c);
        onSave({ name, crop: c, k: im.k, note: ok ? "Unduhan " + name + " dimulai. Kalau tidak muncul, tekan tombol Unduh di bawah atau klik kanan gambar lalu \"Save image as\"." : "Unduhan otomatis tidak didukung di sini. Tekan tombol Unduh di bawah atau klik kanan gambar lalu \"Save image as\"." });
      }
    } catch {
      onSave({ name, crop: null, k: im.k, note: "Gambar tidak bisa disiapkan otomatis. Tekan lama gambar di bawah untuk menyimpannya." });
    }
    setBusy(false);
  };
  return (
    <button type="button" onClick={onClick} aria-label={"Unduh gambar " + name} style={{ ...btnBase, color: "#ffffff", background: CORAL, boxShadow: "0 2px 6px rgba(226,85,74,0.35)", cursor: busy ? "progress" : "pointer" }}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 20h16" /></svg>
      {busy ? "Menyiapkan…" : "Unduh gambar"}
    </button>
  );
}

function XLink({ p }: { p: Post }) {
  return (
    <a href={"https://x.com/xinzoruo/status/" + p.id} target="_blank" rel="noopener noreferrer" style={{ ...btnBase, color: TEAL_D, background: "#ffffff", boxShadow: "0 2px 6px rgba(15,157,148,0.18)" }}>Buka di X ↗</a>
  );
}

function SavePanel({ s, onClose }: { s: SaveState; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div role="dialog" aria-label={"Unduh gambar " + s.name} style={{ position: "fixed", inset: 0, zIndex: 1100, background: "rgba(10,10,14,0.94)", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", color: "#ffffff" }}>
        <div style={{ flex: 1, minWidth: 0, fontSize: 13, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.crop ? s.crop.name : s.name}</div>
        <button type="button" onClick={onClose} aria-label="Tutup unduhan" style={{ cursor: "pointer", border: "none", background: "#ffffff", color: INK, borderRadius: 10, padding: "7px 12px", fontSize: 13, fontWeight: 800 }}>✕ Tutup</button>
      </div>
      <div style={{ padding: "0 12px 10px", display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ color: "#e2e8f0", fontSize: 12.5, lineHeight: 1.45 }}>{s.note}</div>
        {s.crop ? (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <a href={s.crop.url} download={s.crop.name} aria-label={"Unduh file " + s.crop.name} style={{ display: "inline-flex", alignItems: "center", padding: "9px 14px", borderRadius: 10, background: CORAL, color: "#ffffff", fontSize: 13.5, fontWeight: 800, textDecoration: "none" }}>⬇ Unduh {s.crop.name}</a>
            <a href={s.crop.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", padding: "9px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.35)", background: "rgba(255,255,255,0.12)", color: "#ffffff", fontSize: 13.5, fontWeight: 700, textDecoration: "none" }}>Buka di tab baru ↗</a>
          </div>
        ) : null}
      </div>
      <div style={{ flex: 1, overflow: "auto", WebkitOverflowScrolling: "touch", padding: "0 8px 12px" }}>
        {s.crop ? (
          <img src={s.crop.url} alt={"Gambar " + s.name + " untuk disimpan"} style={{ display: "block", width: "100%", maxWidth: 1100, height: "auto", margin: "0 auto", background: "#ffffff", borderRadius: 6 }} />
        ) : (
          <div style={{ maxWidth: 1100, margin: "0 auto", background: "#ffffff", borderRadius: 6, overflow: "hidden" }}>
            <SpriteImg k={s.k} alt={"Gambar " + s.name} />
          </div>
        )}
        {s.crop ? <div style={{ color: "#cbd5e1", fontSize: 12, textAlign: "center", marginTop: 8 }}>{s.crop.w}×{s.crop.h} px · hanya {s.crop.name}</div> : null}
      </div>
    </div>
  );
}

type Flat = { p: Post; im: Img };

function Lightbox({ list, idx, onIdx, onClose, onSave }: { list: Flat[]; idx: number; onIdx: (i: number) => void; onClose: () => void; onSave: SaveFn }) {
  const [zoom, setZoom] = useState(false);
  const cur = list[idx];
  useEffect(() => { setZoom(false); }, [idx]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && idx < list.length - 1) onIdx(idx + 1);
      if (e.key === "ArrowLeft" && idx > 0) onIdx(idx - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx, list.length, onClose, onIdx]);
  if (!cur) return null;
  const { p, im } = cur;
  const navBtn: CSSProperties = { cursor: "pointer", border: "2px solid #ffffff", background: "rgba(255,255,255,0.12)", color: "#ffffff", borderRadius: 10, padding: "7px 12px", fontSize: 14, fontWeight: 800 };
  return (
    <div role="dialog" aria-label={"Gambar postingan " + p.n} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(10,10,14,0.94)", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", color: "#ffffff" }}>
        <div style={{ flex: 1, minWidth: 0, fontSize: 13, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>#{String(p.n).padStart(3, "0")} · {p.date}{p.imgs.length > 1 ? " · gambar " + im.i + "/" + p.imgs.length : ""}</div>
        <button type="button" onClick={() => setZoom(!zoom)} style={navBtn}>{zoom ? "Perkecil" : "Perbesar"}</button>
        <button type="button" onClick={onClose} aria-label="Tutup" style={{ cursor: "pointer", border: "none", background: "#ffffff", color: INK, borderRadius: 10, padding: "7px 12px", fontSize: 13, fontWeight: 800 }}>✕ Tutup</button>
      </div>
      <div onClick={onClose} style={{ flex: 1, overflow: "auto", WebkitOverflowScrolling: "touch", padding: "0 6px 8px" }}>
        <div onClick={(e) => { e.stopPropagation(); setZoom(!zoom); }} style={{ width: zoom ? "230%" : "100%", maxWidth: zoom ? "none" : 1100, margin: "0 auto", background: "#ffffff", border: "3px solid #ffffff", cursor: zoom ? "zoom-out" : "zoom-in" }}>
          <SpriteImg k={im.k} alt={"Gambar " + im.i + " dari postingan " + p.n + " oleh 心臓弱眞君"} />
        </div>
        {p.text ? <div style={{ color: "#f1f5f9", fontSize: 13.5, textAlign: "center", margin: "10px auto 0", maxWidth: 700, whiteSpace: "pre-wrap" }}>{p.text}</div> : null}
        {p.tr ? <div style={{ color: "#cbd5e1", fontSize: 12.5, textAlign: "center", margin: "4px auto 0", maxWidth: 700, fontStyle: "italic" }}>{p.tr}</div> : null}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "8px 10px 12px", flexWrap: "wrap" }}>
        <button type="button" disabled={idx === 0} onClick={() => onIdx(idx - 1)} aria-label="Gambar sebelumnya" style={{ ...navBtn, opacity: idx === 0 ? 0.35 : 1 }}>‹ Sebelumnya</button>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
          <DownloadButton p={p} im={im} onSave={onSave} />
          <XLink p={p} />
        </div>
        <button type="button" disabled={idx >= list.length - 1} onClick={() => onIdx(idx + 1)} aria-label="Gambar berikutnya" style={{ ...navBtn, opacity: idx >= list.length - 1 ? 0.35 : 1 }}>Berikutnya ›</button>
      </div>
    </div>
  );
}

function SheetPreload() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", opacity: 0, pointerEvents: "none", left: -9999, top: 0 }}>
      {Object.keys(SHEETS).map((k) => <Image key={k} src={SHEETS[k]} alt={"arsip-sheet:" + k} width={64} />)}
    </div>
  );
}

function Panel({ p, im, onOpen, onSave, full }: { p: Post; im: Img; onOpen: OpenFn; onSave: SaveFn; full: boolean }) {
  return (
    <figure className={full ? "cm-panel cm-full" : "cm-panel"}>
      <button type="button" onClick={() => onOpen(p, im)} aria-label={"Perbesar gambar " + im.i + " postingan " + p.n} className="cm-pic">
        <SpriteImg k={im.k} alt={"Gambar " + im.i + " dari postingan " + p.n + " (" + p.date + ") oleh 心臓弱眞君"} />
        {p.imgs.length > 1 ? <span className="cm-idx">{im.i}/{p.imgs.length}</span> : null}
      </button>
      <figcaption className="cm-actions">
        <DownloadButton p={p} im={im} onSave={onSave} />
        <XLink p={p} />
      </figcaption>
    </figure>
  );
}

function Bubble({ p }: { p: Post }) {
  if (!p.text && !p.tr) return null;
  return (
    <div className="cm-bubble">
      {p.text ? <div className="cm-jp">{p.text}</div> : null}
      {p.tr ? <div className="cm-tr">{p.tr}</div> : null}
    </div>
  );
}

function PostBlock({ p, onOpen, onSave }: { p: Post; onOpen: OpenFn; onSave: SaveFn }) {
  const n = p.imgs.length;
  const s = SERIES[p.series] ?? SERIES.other;
  const layout = n === 1 ? "one" : n === 2 ? "two" : n === 3 ? "three" : "grid";
  const panels = p.imgs.map((im, j) => {
    const full = layout === "one" || layout === "three" && j === 0 || n >= 5 && j === 0 && n % 2 === 1;
    return <Panel key={im.k} p={p} im={im} onOpen={onOpen} onSave={onSave} full={full} />;
  });
  return (
    <article className="cm-post" id={"post-" + p.n}>
      <header className="cm-head">
        <span className="cm-num">#{String(p.n).padStart(3, "0")}</span>
        <span className="cm-date">{p.date} · {p.time} WIB</span>
        <span className="cm-likes">♥ {p.likes.toLocaleString("id-ID")}</span>
      </header>
      <div className="cm-tags">
        <span className="cm-series" style={{ background: s.bg, color: s.fg }}>{s.label}</span>
        {p.cont ? <span className="cm-series" style={{ background: "#ede9fe", color: "#5b21b6" }}>↳ lanjutan utas</span> : null}
        {p.quote ? <span className="cm-series" style={{ background: "#f1f5f9", color: "#334155" }}>kutipan</span> : null}
        {p.replyOther ? <span className="cm-series" style={{ background: "#f1f5f9", color: "#334155" }}>balasan</span> : null}
        {n > 1 ? <span className="cm-series" style={{ background: "#ffffff", color: INK }}>{n} panel</span> : null}
      </div>
      <Bubble p={p} />
      <div className={"cm-strip cm-" + layout}>{panels}</div>
    </article>
  );
}

function ChapterNav() {
  const [open, setOpen] = useState(false);
  const cur = NAV.find((x) => x.current);
  return (
    <nav className="cm-nav" aria-label="Navigasi chapter">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="cm-navbtn">
        <span>📚 Chapter: {cur ? cur.title : ""}</span>
        <span>{open ? "Tutup ▲" : "Lihat semua ▼"}</span>
      </button>
      {open ? (
        <div className="cm-navlist">
          {NAV.map((x) => x.current ? (
            <span key={x.key} className="cm-navitem cur">{x.title}<small>{x.sub}</small></span>
          ) : x.url ? (
            <a key={x.key} className="cm-navitem" href={x.url} target="_top">{x.title}<small>{x.sub}</small></a>
          ) : (
            <span key={x.key} className="cm-navitem">{x.title}<small>{x.sub}</small></span>
          ))}
        </div>
      ) : null}
    </nav>
  );
}

function PrevNext() {
  const i = NAV.findIndex((x) => x.current);
  const prev = i > 0 ? NAV[i - 1] : null;
  const next = i >= 0 && i < NAV.length - 1 ? NAV[i + 1] : null;
  const st: CSSProperties = { ...btnBase, padding: "10px 14px", fontSize: 13.5, background: "#ffffff", color: INK, boxShadow: "0 3px 8px rgba(15,157,148,0.18)", flex: "1 1 140px", borderRadius: 999 };
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "6px 0" }}>
      {prev && prev.url ? <a href={prev.url} target="_top" style={st}>‹ {prev.title}</a> : null}
      {next && next.url ? <a href={next.url} target="_top" style={{ ...st, background: "#d9f5f1", color: TEAL_D }}>{next.title} ›</a> : null}
    </div>
  );
}

function Credit() {
  return (
    <footer className="cm-credit">
      <div>Karya <a href={PROFILE} target="_blank" rel="noopener noreferrer">@xinzoruo (心臓弱眞君)</a> ↗</div>
      <div className="cm-note">Arsip pribadi penggemar, bukan akun resmi. Semua gambar adalah milik seniman. Mohon dukung karya aslinya di X.</div>
    </footer>
  );
}

const CSS = [
  ".cm-root{font-family:" + FONT + ";color:" + INK + ";background-color:" + PAPER + ";background-image:radial-gradient(rgba(15,157,148,0.13) 1.4px, transparent 1.6px),radial-gradient(rgba(255,122,107,0.12) 1.2px, transparent 1.5px);background-size:18px 18px,18px 18px;background-position:0 0,9px 9px;padding:10px 8px 18px;border-radius:22px;display:flex;flex-direction:column;gap:14px}",
  ".cm-banner{position:relative;border-radius:26px;background:linear-gradient(135deg,#e3f8f5 0%,#ffffff 55%,#ffe9e4 100%);border:2px solid #bfe9e4;box-shadow:0 8px 22px rgba(15,157,148,0.14);padding:18px 18px 16px;overflow:hidden}",
  ".cm-banner:before{content:'';position:absolute;right:-40px;top:-50px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle,rgba(255,122,107,0.28) 0 38%,transparent 39%),radial-gradient(rgba(255,122,107,0.55) 2px,transparent 2.5px);background-size:100% 100%,10px 10px;pointer-events:none}",
  ".cm-banner:after{content:'';position:absolute;left:-30px;bottom:-60px;width:150px;height:150px;border-radius:50%;border:3px dashed rgba(15,157,148,0.35);pointer-events:none}",
  ".cm-kicker{position:relative;display:inline-block;background:" + CORAL + ";color:#ffffff;font-weight:800;font-size:11px;letter-spacing:1.6px;padding:4px 12px;border-radius:999px;box-shadow:0 2px 6px rgba(226,85,74,0.3)}",
  ".cm-title{position:relative;font-family:" + DISPLAY + ";font-weight:900;font-size:32px;line-height:1.1;margin-top:10px;color:" + TEAL_D + ";letter-spacing:0.2px}",
  ".cm-sub{position:relative;font-size:13px;font-weight:700;margin-top:6px;color:#3b5452}",
  ".cm-nav{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;box-shadow:0 4px 12px rgba(15,157,148,0.10)}",
  ".cm-navbtn{width:100%;display:flex;justify-content:space-between;gap:8px;align-items:center;cursor:pointer;border:none;background:transparent;padding:10px 14px;font-size:13.5px;font-weight:800;color:" + TEAL_D + ";text-align:left}",
  ".cm-navlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;padding:0 10px 10px}",
  ".cm-navitem{display:flex;flex-direction:column;gap:1px;padding:7px 10px;border:1.5px solid #cfeeea;border-radius:12px;text-decoration:none;color:" + INK + ";font-size:12.5px;font-weight:800;background:#f6fdfc}",
  ".cm-navitem small{font-weight:600;font-size:11px;color:#5b7371}",
  ".cm-navitem.cur{background:" + TEAL + ";color:#ffffff;border-color:" + TEAL + "}",
  ".cm-navitem.cur small{color:#e6fffc}",
  ".cm-post{position:relative;border:2px solid " + TEAL + ";border-radius:22px;background:#ffffff;box-shadow:0 6px 16px rgba(15,157,148,0.14),0 0 0 5px #ffffff,0 0 0 7px rgba(255,122,107,0.35);padding:12px 10px 12px;margin:3px 3px}",
  ".cm-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:0 2px 6px}",
  ".cm-num{font-family:" + DISPLAY + ";font-weight:900;font-size:15px;background:" + TEAL + ";color:#ffffff;padding:2px 11px;border-radius:999px}",
  ".cm-date{font-size:12px;font-weight:700;color:#3b5452}",
  ".cm-likes{margin-left:auto;font-size:12.5px;font-weight:800;color:" + CORAL_D + ";background:#fff1ee;border:1.5px solid #ffd2ca;border-radius:999px;padding:1px 9px}",
  ".cm-tags{display:flex;gap:5px;flex-wrap:wrap;padding:0 2px 8px}",
  ".cm-series{font-size:11px;font-weight:800;border-radius:999px;padding:2px 9px;border:1.5px solid rgba(15,157,148,0.22)}",
  ".cm-bubble{position:relative;margin:4px 6px 22px;padding:10px 14px 11px;border:2px solid " + CORAL + ";border-radius:22px 22px 22px 6px;background:#fff8f6;box-shadow:0 3px 8px rgba(255,122,107,0.16)}",
  ".cm-bubble:before{content:'';position:absolute;left:22px;bottom:-9px;width:13px;height:13px;border-radius:50%;background:#fff8f6;border:2px solid " + CORAL + "}",
  ".cm-bubble:after{content:'';position:absolute;left:12px;bottom:-18px;width:7px;height:7px;border-radius:50%;background:#fff8f6;border:2px solid " + CORAL + "}",
  ".cm-jp{font-size:15px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;font-weight:600}",
  ".cm-tr{font-size:12.5px;line-height:1.45;color:#6b5a57;margin-top:4px;font-style:italic;white-space:pre-wrap}",
  ".cm-strip{display:grid;gap:8px;padding:8px;background:#eaf8f6;border:2px dotted " + TEAL + ";border-radius:16px}",
  ".cm-one{grid-template-columns:1fr}",
  ".cm-two{grid-template-columns:1fr 1fr}",
  ".cm-three{grid-template-columns:1fr 1fr}",
  ".cm-grid{grid-template-columns:1fr 1fr}",
  ".cm-panel{margin:0;background:#ffffff;border:2px solid #ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 6px rgba(15,60,58,0.14);display:flex;flex-direction:column;min-width:0}",
  ".cm-full{grid-column:1 / -1}",
  ".cm-pic{position:relative;display:block;width:100%;padding:0;border:none;background:#ffffff;cursor:zoom-in}",
  ".cm-idx{position:absolute;right:6px;top:6px;background:" + CORAL + ";color:#ffffff;font-size:10.5px;font-weight:800;border-radius:999px;padding:1px 7px}",
  ".cm-actions{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;padding:7px 4px;background:#fbfefd;border-top:2px dotted #bfe9e4}",
  ".cm-chapter{display:flex;align-items:center;gap:10px;margin:4px 0 0}",
  ".cm-chapter span{font-family:" + DISPLAY + ";font-weight:900;font-size:17px;background:#ffffff;color:" + TEAL_D + ";border:2px solid " + TEAL + ";box-shadow:0 3px 8px rgba(15,157,148,0.16);padding:4px 16px;border-radius:999px}",
  ".cm-chapter i{flex:1;height:0;border-top:3px dotted " + CORAL + "}",
  ".cm-credit{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;font-weight:800;text-align:center}",
  ".cm-credit a{color:" + TEAL_D + "}",
  ".cm-note{font-weight:500;font-size:11.5px;color:#5b7371;margin-top:3px}",
  ".cm-coverhero{display:grid;grid-template-columns:1.35fr 1fr;gap:10px;align-items:stretch}",
  ".cm-covermain{position:relative;background:#ffffff;border:3px solid " + TEAL + ";border-radius:22px;overflow:hidden;box-shadow:0 8px 18px rgba(15,157,148,0.18)}",
  ".cm-coverside{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-content:start}",
  ".cm-covercell{position:relative;background:#ffffff;border:2px solid #ffffff;border-radius:14px;overflow:hidden;box-shadow:0 3px 9px rgba(15,60,58,0.14)}",
  ".cm-covercell b,.cm-covermain b{position:absolute;left:8px;bottom:8px;background:" + CORAL + ";color:#ffffff;border-radius:999px;font-size:11.5px;padding:3px 10px;box-shadow:0 2px 5px rgba(226,85,74,0.35)}",
  ".cm-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}",
  ".cm-stat{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;box-shadow:0 4px 10px rgba(15,157,148,0.10);text-align:center;padding:9px 4px}",
  ".cm-stat b{display:block;font-family:" + DISPLAY + ";font-weight:900;font-size:22px;color:" + TEAL_D + "}",
  ".cm-stat small{font-size:11px;font-weight:700;color:#3b5452}",
  ".cm-toc{display:grid;grid-template-columns:1fr;gap:7px}",
  ".cm-toc a,.cm-toc span{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:9px 13px;border:2px solid #bfe9e4;border-radius:14px;background:#ffffff;color:" + INK + ";text-decoration:none;font-weight:800;font-size:13.5px;box-shadow:0 3px 8px rgba(15,157,148,0.08)}",
  ".cm-toc small{font-weight:600;color:#5b7371;font-size:11.5px;text-align:right}",
  "@media (min-width: 760px){.cm-two{grid-template-columns:1fr 1fr}.cm-coverside{grid-template-columns:1fr 1fr}.cm-toc{grid-template-columns:1fr 1fr}.cm-root{padding:16px}}",
  "@media (max-width: 520px){.cm-coverhero{grid-template-columns:1fr}}",
].join("");

function ChapterHeader({ label }: { label: string }) {
  return <div className="cm-chapter"><span>{label}</span><i /></div>;
}

export default function App() {
  const [lb, setLb] = useState<number | null>(null);
  const [save, setSave] = useState<SaveState | null>(null);
  const flat: Flat[] = [];
  POSTS.forEach((p) => p.imgs.forEach((im) => flat.push({ p, im })));
  const onOpen: OpenFn = (p, im) => { const i = flat.findIndex((f) => f.im.k === im.k); if (i >= 0) setLb(i); };
  const onSave: SaveFn = (s) => setSave(s);
  const closeSave = () => setSave((s) => { if (s?.crop) setTimeout(() => URL.revokeObjectURL(s.crop!.url), 60000); return null; });

  let lastChapter = "";
  return (
    <Page title={TITLE} summary={"Arsip pribadi bergaya komik karya @xinzoruo (心臓弱眞君). " + RANGE} width="wide">
      <style>{CSS}</style>
      <div className="cm-root">
        <div className="cm-banner">
          <span className="cm-kicker">ARSIP KOMIK · 漫画アーカイブ ✦</span>
          <div className="cm-title">{HEAD}</div>
          <div className="cm-sub">{RANGE}</div>
        </div>
        <ChapterNav />
        {IS_COVER ? (
          <>
            <div className="cm-stats">
              <div className="cm-stat"><b>{STATS.posts}</b><small>postingan</small></div>
              <div className="cm-stat"><b>{STATS.images}</b><small>gambar</small></div>
              <div className="cm-stat"><b>{STATS.pages}</b><small>chapter</small></div>
            </div>
            <div className="cm-coverhero">
              {COVER.slice(0, 1).map((c) => (
                <div key={c.k} className="cm-covermain">
                  <SpriteImg k={c.k} alt={"Contoh karya 心臓弱眞君: " + c.label} />
                  <b>{c.label}</b>
                </div>
              ))}
              <div className="cm-coverside">
                {COVER.slice(1).map((c) => (
                  <div key={c.k} className="cm-covercell">
                    <SpriteImg k={c.k} alt={"Contoh karya 心臓弱眞君: " + c.label} />
                    <b>{c.label}</b>
                  </div>
                ))}
              </div>
            </div>
            <ChapterHeader label="Daftar chapter" />
            <div className="cm-toc">
              {NAV.filter((x) => x.key !== "cover").map((x) => x.url ? (
                <a key={x.key} href={x.url} target="_top"><span style={{ border: "none", boxShadow: "none", padding: 0 }}>{x.title}</span><small>{x.sub}</small></a>
              ) : (
                <span key={x.key}>{x.title}<small>{x.sub}</small></span>
              ))}
            </div>
            <div style={{ fontSize: 12.5, lineHeight: 1.5, padding: "0 4px" }}>Cara baca: urut dari yang terlama ke terbaru seperti komik. Ketuk gambar untuk melihat ukuran penuh, geser ke gambar sebelum atau sesudahnya. Tiap panel punya tombol <b>Unduh gambar</b> dan <b>Buka di X ↗</b>. Teks asli ditampilkan apa adanya dalam balon ucapan, dengan terjemahan Indonesia bila teksnya punya arti.</div>
          </>
        ) : (
          POSTS.map((p) => {
            const ch = p.date.slice(-4);
            const show = ch !== lastChapter;
            lastChapter = ch;
            return (
              <div key={p.n} style={{ display: "contents" }}>
                {show ? <ChapterHeader label={"Tahun " + ch} /> : null}
                <PostBlock p={p} onOpen={onOpen} onSave={onSave} />
              </div>
            );
          })
        )}
        <PrevNext />
        <Credit />
      </div>
      {lb !== null ? <Lightbox list={flat} idx={lb} onIdx={setLb} onClose={() => setLb(null)} onSave={onSave} /> : null}
      {save ? <SavePanel s={save} onClose={closeSave} /> : null}
      <SheetPreload />
    </Page>
  );
}
