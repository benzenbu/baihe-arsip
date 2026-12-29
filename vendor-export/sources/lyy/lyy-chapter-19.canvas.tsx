import { Page, Image, useState, useEffect, useRef, type CSSProperties } from "grok/canvas";

type Img = { k: string; i: number };
type Post = { n: number; id: string; date: string; time: string; text: string; tr: string; likes: number; imgs: Img[]; series: string; cont: boolean; quote: boolean; replyOther: boolean };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Arsip Komik @Lyytoaoitori · Chapter 19";
const HEAD = "Chapter 19";
const RANGE = "Postingan #451–#475 · 5 Apr 2026 – 10 Agu 2026 · 25 postingan";
const NAV: Nav[] = [{"key": "cover", "title": "Sampul", "sub": "Daftar chapter & cara baca", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/68f1a9c8-d540-4d99-a2fd-f446c294719f", "current": false}, {"key": "p01", "title": "Chapter 01", "sub": "#001–#025 · 6 Agu 2018 – 4 Okt 2018", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/e3cf6f86-29f1-4343-9c72-65528bf29edb", "current": false}, {"key": "p02", "title": "Chapter 02", "sub": "#026–#050 · 7 Okt 2018 – 18 Des 2018", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/97dcc145-856b-49b0-b69b-43301149de27", "current": false}, {"key": "p03", "title": "Chapter 03", "sub": "#051–#075 · 24 Des 2018 – 13 Apr 2019", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/fb8a761f-fc95-4604-a229-56b344a8ca76", "current": false}, {"key": "p04", "title": "Chapter 04", "sub": "#076–#100 · 14 Apr 2019 – 24 Jul 2019", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/44b0f559-7774-4f23-8191-eb7291d512a4", "current": false}, {"key": "p05", "title": "Chapter 05", "sub": "#101–#125 · 27 Jul 2019 – 7 Nov 2019", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/81dc6a0b-f5a2-4ed4-8ee9-3df35d0cce57", "current": false}, {"key": "p06", "title": "Chapter 06", "sub": "#126–#150 · 13 Nov 2019 – 20 Feb 2020", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/dd9805ea-e150-4864-acc2-003752685bfb", "current": false}, {"key": "p07", "title": "Chapter 07", "sub": "#151–#175 · 27 Feb 2020 – 17 Jun 2020", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/20ddac31-8b0d-4939-bdd2-0d7acc59f5f1", "current": false}, {"key": "p08", "title": "Chapter 08", "sub": "#176–#200 · 18 Jun 2020 – 21 Agu 2020", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/704063f3-91ba-41ac-841d-d682f9dfd44e", "current": false}, {"key": "p09", "title": "Chapter 09", "sub": "#201–#225 · 27 Agu 2020 – 24 Des 2020", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4a919cb1-09d8-4d92-9075-99f3ca6f7666", "current": false}, {"key": "p10", "title": "Chapter 10", "sub": "#226–#250 · 31 Des 2020 – 8 Jun 2021", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/45959c0c-67af-49b0-8b71-f80e366b6e9c", "current": false}, {"key": "p11", "title": "Chapter 11", "sub": "#251–#275 · 16 Jun 2021 – 12 Okt 2021", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ab053ff0-6871-4734-8fc4-778927438ae1", "current": false}, {"key": "p12", "title": "Chapter 12", "sub": "#276–#300 · 17 Okt 2021 – 18 Jun 2022", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/0f63978e-4ef5-43d5-b266-e76ab430c45c", "current": false}, {"key": "p13", "title": "Chapter 13", "sub": "#301–#325 · 2 Jul 2022 – 7 Agu 2024", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/059c56c9-ea68-4225-afa5-19290891e40a", "current": false}, {"key": "p14", "title": "Chapter 14", "sub": "#326–#350 · 27 Agu 2024 – 20 Jan 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/e8a35a6e-727f-4d0e-95d3-449ea79e13c0", "current": false}, {"key": "p15", "title": "Chapter 15", "sub": "#351–#375 · 24 Jan 2025 – 10 Apr 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/19d311b4-7b64-4efb-b77f-bdffeab8aecd", "current": false}, {"key": "p16", "title": "Chapter 16", "sub": "#376–#400 · 12 Apr 2025 – 22 Jul 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/2ad44121-8593-4ef5-99d9-7067b757bd68", "current": false}, {"key": "p17", "title": "Chapter 17", "sub": "#401–#425 · 26 Jul 2025 – 5 Des 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/2dd2f19a-6d0f-42d0-a2da-2a9b1620d970", "current": false}, {"key": "p18", "title": "Chapter 18", "sub": "#426–#450 · 14 Des 2025 – 2 Apr 2026", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5f28f03c-bc11-4f0e-8783-c56cf1e14bfb", "current": false}, {"key": "p19", "title": "Chapter 19", "sub": "#451–#475 · 5 Apr 2026 – 10 Agu 2026", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/b40a0467-3580-437e-99f4-63416d7e4a07", "current": true}, {"key": "p20", "title": "Chapter 20", "sub": "#476–#498 · 14 Agu 2026 – 18 Des 2026", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/45daea09-8ae0-4c87-ab16-078a0ad0dfb1", "current": false}];
const POSTS: Post[] = [{"n": 451, "id": "2040747603416224044", "date": "5 Apr 2026", "time": "18:05", "text": "あっ\n#MyGO", "tr": "Ah #MyGO", "likes": 16927, "imgs": [{"k": "451-1", "i": 1}, {"k": "451-2", "i": 2}, {"k": "451-3", "i": 3}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 452, "id": "2041838951036809645", "date": "8 Apr 2026", "time": "18:21", "text": "🐶🐶\n#MyGO #AveMujica", "tr": "", "likes": 34153, "imgs": [{"k": "452-1", "i": 1}, {"k": "452-2", "i": 2}, {"k": "452-3", "i": 3}, {"k": "452-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 453, "id": "2042923261487648789", "date": "11 Apr 2026", "time": "18:10", "text": "🥺☹️", "tr": "", "likes": 19210, "imgs": [{"k": "453-1", "i": 1}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 454, "id": "2044373605849690457", "date": "15 Apr 2026", "time": "18:13", "text": "一日四食\n#MyGO", "tr": "Makan empat kali sehari #MyGO", "likes": 19447, "imgs": [{"k": "454-1", "i": 1}, {"k": "454-2", "i": 2}, {"k": "454-3", "i": 3}, {"k": "454-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 455, "id": "2046909031386906689", "date": "22 Apr 2026", "time": "18:08", "text": "☹️→🏠🥰\n#MyGO", "tr": "", "likes": 31775, "imgs": [{"k": "455-1", "i": 1}, {"k": "455-2", "i": 2}, {"k": "455-3", "i": 3}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 456, "id": "2048360583586873571", "date": "26 Apr 2026", "time": "18:16", "text": "😉🌟", "tr": "", "likes": 20532, "imgs": [{"k": "456-1", "i": 1}, {"k": "456-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 457, "id": "2050537575044235406", "date": "2 Mei 2026", "time": "18:27", "text": "soyorin❤️\n#MyGO", "tr": "Soyorin ❤️ #MyGO", "likes": 26557, "imgs": [{"k": "457-1", "i": 1}, {"k": "457-2", "i": 2}, {"k": "457-3", "i": 3}, {"k": "457-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 458, "id": "2051981228690350307", "date": "6 Mei 2026", "time": "18:03", "text": "🥺", "tr": "", "likes": 13862, "imgs": [{"k": "458-1", "i": 1}, {"k": "458-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 459, "id": "2054514999146725742", "date": "13 Mei 2026", "time": "17:52", "text": "🤓😎\n#MyGO #AveMujica", "tr": "", "likes": 22835, "imgs": [{"k": "459-1", "i": 1}, {"k": "459-2", "i": 2}, {"k": "459-3", "i": 3}, {"k": "459-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 460, "id": "2055968088768860597", "date": "17 Mei 2026", "time": "18:06", "text": "😏", "tr": "", "likes": 21049, "imgs": [{"k": "460-1", "i": 1}, {"k": "460-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 461, "id": "2057421323413188976", "date": "21 Mei 2026", "time": "18:20", "text": "anon❤️\n#MyGO", "tr": "Anon ❤️ #MyGO", "likes": 18014, "imgs": [{"k": "461-1", "i": 1}, {"k": "461-2", "i": 2}, {"k": "461-3", "i": 3}, {"k": "461-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 462, "id": "2059581241264153069", "date": "27 Mei 2026", "time": "17:23", "text": "Happy birthdayそよ！！🎁🎁🎁🎁\n#MyGO", "tr": "Selamat ulang tahun, Soyo！！ 🎁🎁🎁🎁 #MyGO", "likes": 20251, "imgs": [{"k": "462-1", "i": 1}, {"k": "462-2", "i": 2}, {"k": "462-3", "i": 3}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 463, "id": "2061041670410600494", "date": "31 Mei 2026", "time": "18:06", "text": "愛音ちゃん×5🌃", "tr": "Anon ×5 🌃", "likes": 24846, "imgs": [{"k": "463-1", "i": 1}, {"k": "463-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 464, "id": "2063940197876912590", "date": "8 Jun 2026", "time": "18:04", "text": "😢😰👓\n#MyGO", "tr": "", "likes": 30915, "imgs": [{"k": "464-1", "i": 1}, {"k": "464-2", "i": 2}, {"k": "464-3", "i": 3}, {"k": "464-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 465, "id": "2065392125764878731", "date": "12 Jun 2026", "time": "18:13", "text": "問題解決🥰", "tr": "Masalah terpecahkan 🥰", "likes": 17332, "imgs": [{"k": "465-1", "i": 1}, {"k": "465-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 466, "id": "2068292974912627046", "date": "20 Jun 2026", "time": "18:20", "text": "😐❤️😐\n#MyGO", "tr": "", "likes": 28873, "imgs": [{"k": "466-1", "i": 1}, {"k": "466-2", "i": 2}, {"k": "466-3", "i": 3}, {"k": "466-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 467, "id": "2070462694764023967", "date": "26 Jun 2026", "time": "18:02", "text": "😰😢\n#MyGO", "tr": "", "likes": 30577, "imgs": [{"k": "467-1", "i": 1}, {"k": "467-2", "i": 2}, {"k": "467-3", "i": 3}, {"k": "467-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 468, "id": "2072536915585479116", "date": "2 Jul 2026", "time": "11:24", "text": "みぞれ、お誕生日おめでとう!!🎉🎂🎉\n#リズと青い鳥", "tr": "Mizore, selamat ulang tahun!! 🎉🎂🎉 #Liz to Aoi Tori", "likes": 12946, "imgs": [{"k": "468-1", "i": 1}], "series": "liz", "cont": false, "quote": false, "replyOther": false}, {"n": 469, "id": "2073001853911195912", "date": "3 Jul 2026", "time": "18:12", "text": "☺️😌", "tr": "", "likes": 19698, "imgs": [{"k": "469-1", "i": 1}, {"k": "469-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 470, "id": "2075538755818283033", "date": "10 Jul 2026", "time": "18:12", "text": "morning🌞\n#MyGO", "tr": "morning 🌞 (selamat pagi) #MyGO", "likes": 18969, "imgs": [{"k": "470-1", "i": 1}, {"k": "470-2", "i": 2}, {"k": "470-3", "i": 3}, {"k": "470-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 471, "id": "2078074037541163102", "date": "17 Jul 2026", "time": "18:07", "text": "第一印象 (ep.02)\n#MyGO", "tr": "Kesan pertama (ep.02) #MyGO", "likes": 19997, "imgs": [{"k": "471-1", "i": 1}, {"k": "471-2", "i": 2}, {"k": "471-3", "i": 3}, {"k": "471-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 472, "id": "2079889575053582596", "date": "22 Jul 2026", "time": "18:21", "text": "続き", "tr": "Lanjutan", "likes": 20392, "imgs": [{"k": "472-1", "i": 1}, {"k": "472-2", "i": 2}, {"k": "472-3", "i": 3}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 473, "id": "2082426270240080040", "date": "29 Jul 2026", "time": "18:21", "text": "😚😟☂️\n#MyGO", "tr": "", "likes": 23829, "imgs": [{"k": "473-1", "i": 1}, {"k": "473-2", "i": 2}, {"k": "473-3", "i": 3}, {"k": "473-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 474, "id": "2084234929328808021", "date": "3 Agu 2026", "time": "18:08", "text": "お詫び", "tr": "Permintaan maaf", "likes": 17371, "imgs": [{"k": "474-1", "i": 1}, {"k": "474-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 475, "id": "2086771044132827242", "date": "10 Agu 2026", "time": "18:06", "text": "🥰🧘‍♀️\n#MyGO", "tr": "", "likes": 25089, "imgs": [{"k": "475-1", "i": 1}, {"k": "475-2", "i": 2}, {"k": "475-3", "i": 3}, {"k": "475-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}];
const SPRITES: Record<string, Spr> = {"451-1": {"s": "p19a", "x": 0.002611, "y": 0.000571, "w": 0.496084, "h": 0.155286, "ar": 0.69917, "pw": 760, "ph": 1087}, "451-2": {"s": "p19a", "x": 0.501305, "y": 0.000571, "w": 0.496084, "h": 0.155286, "ar": 0.69917, "pw": 760, "ph": 1087}, "451-3": {"s": "p19a", "x": 0.002611, "y": 0.156429, "w": 0.496084, "h": 0.155286, "ar": 0.69917, "pw": 760, "ph": 1087}, "452-1": {"s": "p19a", "x": 0.501305, "y": 0.156429, "w": 0.496084, "h": 0.152857, "ar": 0.71028, "pw": 760, "ph": 1070}, "452-2": {"s": "p19a", "x": 0.002611, "y": 0.312286, "w": 0.496084, "h": 0.217143, "ar": 0.5, "pw": 760, "ph": 1520}, "452-3": {"s": "p19a", "x": 0.501305, "y": 0.312286, "w": 0.496084, "h": 0.217143, "ar": 0.5, "pw": 760, "ph": 1520}, "452-4": {"s": "p19a", "x": 0.002611, "y": 0.53, "w": 0.496084, "h": 0.152857, "ar": 0.71028, "pw": 760, "ph": 1070}, "453-1": {"s": "p19a", "x": 0.501305, "y": 0.53, "w": 0.496084, "h": 0.054286, "ar": 2.0, "pw": 760, "ph": 380}, "454-1": {"s": "p19a", "x": 0.002611, "y": 0.683429, "w": 0.496084, "h": 0.081, "ar": 1.34039, "pw": 760, "ph": 567}, "454-2": {"s": "p19a", "x": 0.501305, "y": 0.683429, "w": 0.496084, "h": 0.081, "ar": 1.34039, "pw": 760, "ph": 567}, "454-3": {"s": "p19a", "x": 0.002611, "y": 0.765, "w": 0.496084, "h": 0.081, "ar": 1.34039, "pw": 760, "ph": 567}, "454-4": {"s": "p19a", "x": 0.501305, "y": 0.765, "w": 0.496084, "h": 0.081, "ar": 1.34039, "pw": 760, "ph": 567}, "455-1": {"s": "p19a", "x": 0.002611, "y": 0.846571, "w": 0.496084, "h": 0.152857, "ar": 0.71028, "pw": 760, "ph": 1070}, "455-2": {"s": "p19a", "x": 0.501305, "y": 0.846571, "w": 0.496084, "h": 0.152857, "ar": 0.71028, "pw": 760, "ph": 1070}, "455-3": {"s": "p19b", "x": 0.002611, "y": 0.000516, "w": 0.496084, "h": 0.138011, "ar": 0.71028, "pw": 760, "ph": 1070}, "456-1": {"s": "p19b", "x": 0.501305, "y": 0.000516, "w": 0.496084, "h": 0.140849, "ar": 0.69597, "pw": 760, "ph": 1092}, "456-2": {"s": "p19b", "x": 0.002611, "y": 0.141881, "w": 0.496084, "h": 0.13685, "ar": 0.71631, "pw": 760, "ph": 1061}, "457-1": {"s": "p19b", "x": 0.501305, "y": 0.141881, "w": 0.496084, "h": 0.138011, "ar": 0.71028, "pw": 760, "ph": 1070}, "457-2": {"s": "p19b", "x": 0.002611, "y": 0.280408, "w": 0.496084, "h": 0.138011, "ar": 0.71028, "pw": 760, "ph": 1070}, "457-3": {"s": "p19b", "x": 0.501305, "y": 0.280408, "w": 0.496084, "h": 0.071585, "ar": 1.36937, "pw": 760, "ph": 555}, "457-4": {"s": "p19b", "x": 0.002611, "y": 0.418935, "w": 0.496084, "h": 0.071585, "ar": 1.36937, "pw": 760, "ph": 555}, "458-1": {"s": "p19b", "x": 0.501305, "y": 0.418935, "w": 0.496084, "h": 0.150135, "ar": 0.65292, "pw": 760, "ph": 1164}, "458-2": {"s": "p19b", "x": 0.002611, "y": 0.569586, "w": 0.496084, "h": 0.140978, "ar": 0.69533, "pw": 760, "ph": 1093}, "459-1": {"s": "p19b", "x": 0.501305, "y": 0.569586, "w": 0.496084, "h": 0.138011, "ar": 0.71028, "pw": 760, "ph": 1070}, "459-2": {"s": "p19b", "x": 0.002611, "y": 0.71108, "w": 0.496084, "h": 0.143944, "ar": 0.681, "pw": 760, "ph": 1116}, "459-3": {"s": "p19b", "x": 0.501305, "y": 0.71108, "w": 0.496084, "h": 0.143944, "ar": 0.681, "pw": 760, "ph": 1116}, "459-4": {"s": "p19b", "x": 0.002611, "y": 0.85554, "w": 0.496084, "h": 0.143944, "ar": 0.681, "pw": 760, "ph": 1116}, "460-1": {"s": "p19b", "x": 0.501305, "y": 0.85554, "w": 0.496084, "h": 0.14201, "ar": 0.69028, "pw": 760, "ph": 1101}, "460-2": {"s": "p19c", "x": 0.002611, "y": 0.000613, "w": 0.496084, "h": 0.159258, "ar": 0.73147, "pw": 760, "ph": 1039}, "461-1": {"s": "p19c", "x": 0.501305, "y": 0.000613, "w": 0.496084, "h": 0.16401, "ar": 0.71028, "pw": 760, "ph": 1070}, "461-2": {"s": "p19c", "x": 0.002611, "y": 0.165236, "w": 0.496084, "h": 0.16401, "ar": 0.71028, "pw": 760, "ph": 1070}, "461-3": {"s": "p19c", "x": 0.501305, "y": 0.165236, "w": 0.496084, "h": 0.16401, "ar": 0.71028, "pw": 760, "ph": 1070}, "461-4": {"s": "p19c", "x": 0.002611, "y": 0.329859, "w": 0.496084, "h": 0.087216, "ar": 1.33568, "pw": 760, "ph": 569}, "462-1": {"s": "p19c", "x": 0.501305, "y": 0.329859, "w": 0.496084, "h": 0.073421, "ar": 1.58664, "pw": 760, "ph": 479}, "462-2": {"s": "p19c", "x": 0.002611, "y": 0.417689, "w": 0.496084, "h": 0.171061, "ar": 0.681, "pw": 760, "ph": 1116}, "462-3": {"s": "p19c", "x": 0.501305, "y": 0.417689, "w": 0.496084, "h": 0.073268, "ar": 1.58996, "pw": 760, "ph": 478}, "463-1": {"s": "p19c", "x": 0.002611, "y": 0.589362, "w": 0.496084, "h": 0.166156, "ar": 0.70111, "pw": 760, "ph": 1084}, "463-2": {"s": "p19c", "x": 0.501305, "y": 0.589362, "w": 0.496084, "h": 0.164776, "ar": 0.70698, "pw": 760, "ph": 1075}, "464-1": {"s": "p19c", "x": 0.002611, "y": 0.756131, "w": 0.496084, "h": 0.243256, "ar": 0.47889, "pw": 760, "ph": 1587}, "464-2": {"s": "p19c", "x": 0.501305, "y": 0.756131, "w": 0.496084, "h": 0.243256, "ar": 0.47889, "pw": 760, "ph": 1587}, "464-3": {"s": "p19d", "x": 0.002611, "y": 0.000523, "w": 0.496084, "h": 0.207641, "ar": 0.47889, "pw": 760, "ph": 1587}, "464-4": {"s": "p19d", "x": 0.501305, "y": 0.000523, "w": 0.496084, "h": 0.069999, "ar": 1.42056, "pw": 760, "ph": 535}, "465-1": {"s": "p19d", "x": 0.002611, "y": 0.208688, "w": 0.496084, "h": 0.145623, "ar": 0.68284, "pw": 760, "ph": 1113}, "465-2": {"s": "p19d", "x": 0.501305, "y": 0.208688, "w": 0.496084, "h": 0.143138, "ar": 0.6947, "pw": 760, "ph": 1094}, "466-1": {"s": "p19d", "x": 0.002611, "y": 0.354834, "w": 0.496084, "h": 0.142091, "ar": 0.69982, "pw": 760, "ph": 1086}, "466-2": {"s": "p19d", "x": 0.501305, "y": 0.354834, "w": 0.496084, "h": 0.207641, "ar": 0.47889, "pw": 760, "ph": 1587}, "466-3": {"s": "p19d", "x": 0.002611, "y": 0.562999, "w": 0.496084, "h": 0.142091, "ar": 0.69982, "pw": 760, "ph": 1086}, "466-4": {"s": "p19d", "x": 0.501305, "y": 0.562999, "w": 0.496084, "h": 0.142091, "ar": 0.69982, "pw": 760, "ph": 1086}, "467-1": {"s": "p19d", "x": 0.002611, "y": 0.705613, "w": 0.496084, "h": 0.15125, "ar": 0.65744, "pw": 760, "ph": 1156}, "467-2": {"s": "p19d", "x": 0.501305, "y": 0.705613, "w": 0.496084, "h": 0.15125, "ar": 0.65744, "pw": 760, "ph": 1156}, "467-3": {"s": "p19d", "x": 0.002611, "y": 0.857386, "w": 0.496084, "h": 0.142091, "ar": 0.69982, "pw": 760, "ph": 1086}, "467-4": {"s": "p19d", "x": 0.501305, "y": 0.857386, "w": 0.496084, "h": 0.068821, "ar": 1.44487, "pw": 760, "ph": 526}, "468-1": {"s": "p19e", "x": 0.002611, "y": 0.000525, "w": 0.496084, "h": 0.118744, "ar": 0.84071, "pw": 760, "ph": 904}, "469-1": {"s": "p19e", "x": 0.501305, "y": 0.000525, "w": 0.496084, "h": 0.212268, "ar": 0.4703, "pw": 760, "ph": 1616}, "469-2": {"s": "p19e", "x": 0.002611, "y": 0.213319, "w": 0.496084, "h": 0.140024, "ar": 0.71295, "pw": 760, "ph": 1066}, "470-1": {"s": "p19e", "x": 0.501305, "y": 0.213319, "w": 0.353786, "h": 0.148693, "ar": 0.4788, "pw": 542, "ph": 1132}, "470-2": {"s": "p19e", "x": 0.002611, "y": 0.362538, "w": 0.496084, "h": 0.212794, "ar": 0.46914, "pw": 760, "ph": 1620}, "470-3": {"s": "p19e", "x": 0.501305, "y": 0.362538, "w": 0.496084, "h": 0.212794, "ar": 0.46914, "pw": 760, "ph": 1620}, "470-4": {"s": "p19e", "x": 0.002611, "y": 0.575857, "w": 0.496084, "h": 0.142651, "ar": 0.69982, "pw": 760, "ph": 1086}, "471-1": {"s": "p19e", "x": 0.501305, "y": 0.575857, "w": 0.496084, "h": 0.212794, "ar": 0.46914, "pw": 760, "ph": 1620}, "471-2": {"s": "p19e", "x": 0.002611, "y": 0.789176, "w": 0.496084, "h": 0.142651, "ar": 0.69982, "pw": 760, "ph": 1086}, "471-3": {"s": "p19e", "x": 0.501305, "y": 0.789176, "w": 0.496084, "h": 0.210298, "ar": 0.4747, "pw": 760, "ph": 1601}, "471-4": {"s": "p19f", "x": 0.002611, "y": 0.000535, "w": 0.496084, "h": 0.145343, "ar": 0.69982, "pw": 760, "ph": 1086}, "472-1": {"s": "p19f", "x": 0.501305, "y": 0.000535, "w": 0.496084, "h": 0.141729, "ar": 0.71766, "pw": 760, "ph": 1059}, "472-2": {"s": "p19f", "x": 0.002611, "y": 0.146413, "w": 0.496084, "h": 0.141729, "ar": 0.71766, "pw": 760, "ph": 1059}, "472-3": {"s": "p19f", "x": 0.501305, "y": 0.146413, "w": 0.496084, "h": 0.068255, "ar": 1.4902, "pw": 760, "ph": 510}, "473-1": {"s": "p19f", "x": 0.002611, "y": 0.288678, "w": 0.496084, "h": 0.141729, "ar": 0.71766, "pw": 760, "ph": 1059}, "473-2": {"s": "p19f", "x": 0.501305, "y": 0.288678, "w": 0.496084, "h": 0.141729, "ar": 0.71766, "pw": 760, "ph": 1059}, "473-3": {"s": "p19f", "x": 0.002611, "y": 0.430942, "w": 0.496084, "h": 0.141729, "ar": 0.71766, "pw": 760, "ph": 1059}, "473-4": {"s": "p19f", "x": 0.501305, "y": 0.430942, "w": 0.496084, "h": 0.070262, "ar": 1.44762, "pw": 760, "ph": 525}, "474-1": {"s": "p19f", "x": 0.002611, "y": 0.573207, "w": 0.496084, "h": 0.141729, "ar": 0.71766, "pw": 760, "ph": 1059}, "474-2": {"s": "p19f", "x": 0.501305, "y": 0.573207, "w": 0.496084, "h": 0.141729, "ar": 0.71766, "pw": 760, "ph": 1059}, "475-1": {"s": "p19f", "x": 0.002611, "y": 0.715471, "w": 0.496084, "h": 0.141729, "ar": 0.71766, "pw": 760, "ph": 1059}, "475-2": {"s": "p19f", "x": 0.501305, "y": 0.715471, "w": 0.496084, "h": 0.141729, "ar": 0.71766, "pw": 760, "ph": 1059}, "475-3": {"s": "p19f", "x": 0.002611, "y": 0.857736, "w": 0.496084, "h": 0.141729, "ar": 0.71766, "pw": 760, "ph": 1059}, "475-4": {"s": "p19f", "x": 0.501305, "y": 0.857736, "w": 0.496084, "h": 0.141729, "ar": 0.71766, "pw": 760, "ph": 1059}};
const SHEETS: Record<string, string> = {"p19a": "../assets/73b9b0f8214c2454207bbd67.webp", "p19b": "../assets/e79211231cf5ba07ee89dfde.webp", "p19c": "../assets/976d107ee30b0886c24db7e1.webp", "p19d": "../assets/9a391cda54833c5c8f3b1071.webp", "p19e": "../assets/a1195fd52ae6b9fcb0b0da3c.webp", "p19f": "../assets/bd9e2b1327bca63bc1be0352.webp"};
const IS_COVER = false;
const COVER: { k: string; label: string }[] = [];
const STATS: { posts?: number; images?: number; pages?: number } = {};
const PROFILE = "https://x.com/Lyytoaoitori";

const INK = "#16161a";
const PAPER = "#fffdf8";
const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";

const SERIES: Record<string, { label: string; bg: string; fg: string }> = {
  liz: { label: "Liz to Aoi Tori", bg: "#dbeafe", fg: "#1e40af" },
  mygo: { label: "MyGO!!!!! / Ave Mujica", bg: "#fce7f3", fg: "#9d174d" },
  other: { label: "Lainnya", bg: "#fef3c7", fg: "#92400e" },
  early: { label: "Masa awal · 初期", bg: "#fef3c7", fg: "#92400e" },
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
  return "Lyytoaoitori_" + String(p.n).padStart(3, "0") + (p.imgs.length > 1 ? "_" + im.i : "") + ".jpg";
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

const btnBase: CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 5, cursor: "pointer", borderRadius: 8, padding: "6px 10px", fontSize: 12.5, fontWeight: 800, textDecoration: "none", whiteSpace: "nowrap", border: "2px solid " + INK, lineHeight: 1.2 };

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
    <button type="button" onClick={onClick} aria-label={"Unduh gambar " + name} style={{ ...btnBase, color: "#ffffff", background: "#0f766e", boxShadow: "2px 2px 0 " + INK, cursor: busy ? "progress" : "pointer" }}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 20h16" /></svg>
      {busy ? "Menyiapkan…" : "Unduh gambar"}
    </button>
  );
}

function XLink({ p }: { p: Post }) {
  return (
    <a href={"https://x.com/Lyytoaoitori/status/" + p.id} target="_blank" rel="noopener noreferrer" style={{ ...btnBase, color: INK, background: "#ffffff", boxShadow: "2px 2px 0 " + INK }}>Buka di X ↗</a>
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
            <a href={s.crop.url} download={s.crop.name} aria-label={"Unduh file " + s.crop.name} style={{ display: "inline-flex", alignItems: "center", padding: "9px 14px", borderRadius: 10, background: "#0d9488", color: "#ffffff", fontSize: 13.5, fontWeight: 800, textDecoration: "none" }}>⬇ Unduh {s.crop.name}</a>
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
          <SpriteImg k={im.k} alt={"Gambar " + im.i + " dari postingan " + p.n + " oleh Lyy"} />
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
        <SpriteImg k={im.k} alt={"Gambar " + im.i + " dari postingan " + p.n + " (" + p.date + ") oleh Lyy"} />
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
  const st: CSSProperties = { ...btnBase, padding: "10px 14px", fontSize: 13.5, background: "#ffffff", color: INK, boxShadow: "3px 3px 0 " + INK, flex: "1 1 140px" };
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "6px 0" }}>
      {prev && prev.url ? <a href={prev.url} target="_top" style={st}>‹ {prev.title}</a> : null}
      {next && next.url ? <a href={next.url} target="_top" style={{ ...st, background: "#fde047" }}>{next.title} ›</a> : null}
    </div>
  );
}

function Credit() {
  return (
    <footer className="cm-credit">
      <div>Karya <a href={PROFILE} target="_blank" rel="noopener noreferrer">@Lyytoaoitori (Lyy)</a> ↗</div>
      <div className="cm-note">Arsip pribadi penggemar, bukan akun resmi. Semua gambar adalah milik seniman. Mohon dukung karya aslinya di X.</div>
    </footer>
  );
}

const CSS = [
  ".cm-root{font-family:" + FONT + ";color:" + INK + ";background-color:" + PAPER + ";background-image:radial-gradient(rgba(22,22,26,0.10) 1px, transparent 1.2px);background-size:14px 14px;padding:10px 8px 18px;border-radius:14px;display:flex;flex-direction:column;gap:14px}",
  ".cm-banner{position:relative;border:3px solid " + INK + ";border-radius:6px;background:#fde047;box-shadow:5px 5px 0 " + INK + ";padding:14px 14px 12px;overflow:hidden}",
  ".cm-banner:before{content:'';position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 100% 0%, rgba(255,255,255,0.55) 0deg 6deg, transparent 6deg 12deg);pointer-events:none;opacity:.7}",
  ".cm-kicker{position:relative;display:inline-block;background:" + INK + ";color:#fde047;font-weight:900;font-size:11px;letter-spacing:1.2px;padding:3px 8px;transform:rotate(-2deg)}",
  ".cm-title{position:relative;font-family:" + DISPLAY + ";font-weight:900;font-size:26px;line-height:1.05;margin-top:8px;letter-spacing:-0.5px;text-shadow:2px 2px 0 #ffffff}",
  ".cm-sub{position:relative;font-size:13px;font-weight:700;margin-top:6px}",
  ".cm-nav{border:2.5px solid " + INK + ";border-radius:6px;background:#ffffff;box-shadow:3px 3px 0 " + INK + "}",
  ".cm-navbtn{width:100%;display:flex;justify-content:space-between;gap:8px;align-items:center;cursor:pointer;border:none;background:transparent;padding:10px 12px;font-size:13.5px;font-weight:800;color:" + INK + ";text-align:left}",
  ".cm-navlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;padding:0 10px 10px}",
  ".cm-navitem{display:flex;flex-direction:column;gap:1px;padding:7px 9px;border:2px solid " + INK + ";border-radius:5px;text-decoration:none;color:" + INK + ";font-size:12.5px;font-weight:800;background:#fffdf8}",
  ".cm-navitem small{font-weight:600;font-size:11px;color:#52525b}",
  ".cm-navitem.cur{background:#fde047}",
  ".cm-post{position:relative;border:3px solid " + INK + ";border-radius:4px;background:#ffffff;box-shadow:5px 5px 0 rgba(22,22,26,0.92);padding:10px 8px 10px}",
  ".cm-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:0 2px 6px}",
  ".cm-num{font-family:" + DISPLAY + ";font-weight:900;font-size:15px;background:" + INK + ";color:#ffffff;padding:2px 8px;border-radius:3px;transform:skew(-8deg)}",
  ".cm-date{font-size:12px;font-weight:700;color:#3f3f46}",
  ".cm-likes{margin-left:auto;font-size:12.5px;font-weight:800;color:#be123c;background:#fff1f2;border:1.5px solid #fecdd3;border-radius:999px;padding:1px 8px}",
  ".cm-tags{display:flex;gap:5px;flex-wrap:wrap;padding:0 2px 8px}",
  ".cm-series{font-size:11px;font-weight:800;border-radius:999px;padding:2px 8px;border:1.5px solid rgba(22,22,26,0.18)}",
  ".cm-bubble{position:relative;margin:2px 4px 16px;padding:9px 12px;border:2.5px solid " + INK + ";border-radius:18px;background:#ffffff;box-shadow:2px 2px 0 rgba(22,22,26,0.25)}",
  ".cm-bubble:after{content:'';position:absolute;left:26px;bottom:-11px;width:16px;height:16px;background:#ffffff;border-right:2.5px solid " + INK + ";border-bottom:2.5px solid " + INK + ";transform:rotate(45deg) skew(8deg,8deg)}",
  ".cm-jp{font-size:15px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;font-weight:600}",
  ".cm-tr{font-size:12.5px;line-height:1.45;color:#52525b;margin-top:4px;font-style:italic;white-space:pre-wrap}",
  ".cm-strip{display:grid;gap:8px;padding:6px;background:" + INK + ";border-radius:2px}",
  ".cm-one{grid-template-columns:1fr}",
  ".cm-two{grid-template-columns:1fr 1fr}",
  ".cm-three{grid-template-columns:1fr 1fr}",
  ".cm-grid{grid-template-columns:1fr 1fr}",
  ".cm-panel{margin:0;background:#ffffff;border:2px solid #ffffff;display:flex;flex-direction:column;min-width:0}",
  ".cm-full{grid-column:1 / -1}",
  ".cm-pic{position:relative;display:block;width:100%;padding:0;border:none;background:#ffffff;cursor:zoom-in}",
  ".cm-idx{position:absolute;left:5px;top:5px;background:rgba(22,22,26,0.78);color:#ffffff;font-size:10.5px;font-weight:800;border-radius:4px;padding:1px 6px}",
  ".cm-actions{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;padding:6px 4px;background:#fafaf7;border-top:2px solid " + INK + "}",
  ".cm-chapter{display:flex;align-items:center;gap:10px;margin:4px 0 0}",
  ".cm-chapter span{font-family:" + DISPLAY + ";font-weight:900;font-size:16px;background:#60a5fa;color:#ffffff;border:2.5px solid " + INK + ";box-shadow:3px 3px 0 " + INK + ";padding:4px 12px;transform:rotate(-1.5deg);text-shadow:1.5px 1.5px 0 " + INK + "}",
  ".cm-chapter i{flex:1;height:3px;background:" + INK + "}",
  ".cm-credit{border:2.5px solid " + INK + ";border-radius:6px;background:#ffffff;padding:10px 12px;font-size:13px;font-weight:800;text-align:center}",
  ".cm-credit a{color:#1d4ed8}",
  ".cm-note{font-weight:500;font-size:11.5px;color:#52525b;margin-top:3px}",
  ".cm-covergrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:8px;background:" + INK + "}",
  ".cm-covercell{position:relative;background:#ffffff;border:2px solid #ffffff;overflow:hidden}",
  ".cm-covercell b{position:absolute;left:6px;bottom:6px;background:#fde047;border:2px solid " + INK + ";font-size:11.5px;padding:2px 7px;transform:rotate(-2deg)}",
  ".cm-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}",
  ".cm-stat{border:2.5px solid " + INK + ";background:#ffffff;box-shadow:3px 3px 0 " + INK + ";text-align:center;padding:8px 4px}",
  ".cm-stat b{display:block;font-family:" + DISPLAY + ";font-size:20px}",
  ".cm-stat small{font-size:11px;font-weight:700;color:#3f3f46}",
  ".cm-toc{display:flex;flex-direction:column;gap:7px}",
  ".cm-toc a,.cm-toc span{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:9px 11px;border:2.5px solid " + INK + ";border-radius:5px;background:#ffffff;color:" + INK + ";text-decoration:none;font-weight:800;font-size:13.5px;box-shadow:3px 3px 0 " + INK + "}",
  ".cm-toc small{font-weight:600;color:#52525b;font-size:11.5px;text-align:right}",
  "@media (min-width: 760px){.cm-two{grid-template-columns:1fr 1fr}.cm-covergrid{grid-template-columns:repeat(3,1fr)}.cm-root{padding:16px}}",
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
    <Page title={TITLE} summary={"Arsip pribadi bergaya komik karya @Lyytoaoitori (Lyy). " + RANGE} width="wide">
      <style>{CSS}</style>
      <div className="cm-root">
        <div className="cm-banner">
          <span className="cm-kicker">ARSIP KOMIK · アーカイブ</span>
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
            <div className="cm-covergrid">
              {COVER.map((c) => (
                <div key={c.k} className="cm-covercell">
                  <SpriteImg k={c.k} alt={"Contoh karya Lyy: " + c.label} />
                  <b>{c.label}</b>
                </div>
              ))}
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
