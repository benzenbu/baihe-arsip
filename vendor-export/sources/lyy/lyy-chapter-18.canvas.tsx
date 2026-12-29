import { Page, Image, useState, useEffect, useRef, type CSSProperties } from "grok/canvas";

type Img = { k: string; i: number };
type Post = { n: number; id: string; date: string; time: string; text: string; tr: string; likes: number; imgs: Img[]; series: string; cont: boolean; quote: boolean; replyOther: boolean };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Arsip Komik @Lyytoaoitori · Chapter 18";
const HEAD = "Chapter 18";
const RANGE = "Postingan #426–#450 · 14 Des 2025 – 2 Apr 2026 · 25 postingan";
const NAV: Nav[] = [{"key": "cover", "title": "Sampul", "sub": "Daftar chapter & cara baca", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/68f1a9c8-d540-4d99-a2fd-f446c294719f", "current": false}, {"key": "p01", "title": "Chapter 01", "sub": "#001–#025 · 6 Agu 2018 – 4 Okt 2018", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/e3cf6f86-29f1-4343-9c72-65528bf29edb", "current": false}, {"key": "p02", "title": "Chapter 02", "sub": "#026–#050 · 7 Okt 2018 – 18 Des 2018", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/97dcc145-856b-49b0-b69b-43301149de27", "current": false}, {"key": "p03", "title": "Chapter 03", "sub": "#051–#075 · 24 Des 2018 – 13 Apr 2019", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/fb8a761f-fc95-4604-a229-56b344a8ca76", "current": false}, {"key": "p04", "title": "Chapter 04", "sub": "#076–#100 · 14 Apr 2019 – 24 Jul 2019", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/44b0f559-7774-4f23-8191-eb7291d512a4", "current": false}, {"key": "p05", "title": "Chapter 05", "sub": "#101–#125 · 27 Jul 2019 – 7 Nov 2019", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/81dc6a0b-f5a2-4ed4-8ee9-3df35d0cce57", "current": false}, {"key": "p06", "title": "Chapter 06", "sub": "#126–#150 · 13 Nov 2019 – 20 Feb 2020", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/dd9805ea-e150-4864-acc2-003752685bfb", "current": false}, {"key": "p07", "title": "Chapter 07", "sub": "#151–#175 · 27 Feb 2020 – 17 Jun 2020", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/20ddac31-8b0d-4939-bdd2-0d7acc59f5f1", "current": false}, {"key": "p08", "title": "Chapter 08", "sub": "#176–#200 · 18 Jun 2020 – 21 Agu 2020", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/704063f3-91ba-41ac-841d-d682f9dfd44e", "current": false}, {"key": "p09", "title": "Chapter 09", "sub": "#201–#225 · 27 Agu 2020 – 24 Des 2020", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4a919cb1-09d8-4d92-9075-99f3ca6f7666", "current": false}, {"key": "p10", "title": "Chapter 10", "sub": "#226–#250 · 31 Des 2020 – 8 Jun 2021", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/45959c0c-67af-49b0-8b71-f80e366b6e9c", "current": false}, {"key": "p11", "title": "Chapter 11", "sub": "#251–#275 · 16 Jun 2021 – 12 Okt 2021", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ab053ff0-6871-4734-8fc4-778927438ae1", "current": false}, {"key": "p12", "title": "Chapter 12", "sub": "#276–#300 · 17 Okt 2021 – 18 Jun 2022", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/0f63978e-4ef5-43d5-b266-e76ab430c45c", "current": false}, {"key": "p13", "title": "Chapter 13", "sub": "#301–#325 · 2 Jul 2022 – 7 Agu 2024", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/059c56c9-ea68-4225-afa5-19290891e40a", "current": false}, {"key": "p14", "title": "Chapter 14", "sub": "#326–#350 · 27 Agu 2024 – 20 Jan 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/e8a35a6e-727f-4d0e-95d3-449ea79e13c0", "current": false}, {"key": "p15", "title": "Chapter 15", "sub": "#351–#375 · 24 Jan 2025 – 10 Apr 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/19d311b4-7b64-4efb-b77f-bdffeab8aecd", "current": false}, {"key": "p16", "title": "Chapter 16", "sub": "#376–#400 · 12 Apr 2025 – 22 Jul 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/2ad44121-8593-4ef5-99d9-7067b757bd68", "current": false}, {"key": "p17", "title": "Chapter 17", "sub": "#401–#425 · 26 Jul 2025 – 5 Des 2025", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/2dd2f19a-6d0f-42d0-a2da-2a9b1620d970", "current": false}, {"key": "p18", "title": "Chapter 18", "sub": "#426–#450 · 14 Des 2025 – 2 Apr 2026", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5f28f03c-bc11-4f0e-8783-c56cf1e14bfb", "current": true}, {"key": "p19", "title": "Chapter 19", "sub": "#451–#475 · 5 Apr 2026 – 10 Agu 2026", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/b40a0467-3580-437e-99f4-63416d7e4a07", "current": false}, {"key": "p20", "title": "Chapter 20", "sub": "#476–#498 · 14 Agu 2026 – 18 Des 2026", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/45daea09-8ae0-4c87-ab16-078a0ad0dfb1", "current": false}];
const POSTS: Post[] = [{"n": 426, "id": "2000159836038955171", "date": "14 Des 2025", "time": "18:04", "text": "😺👍\n#MyGO", "tr": "", "likes": 26232, "imgs": [{"k": "426-1", "i": 1}, {"k": "426-2", "i": 2}, {"k": "426-3", "i": 3}, {"k": "426-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 427, "id": "2001248987618402373", "date": "17 Des 2025", "time": "18:11", "text": "👍😼", "tr": "", "likes": 17799, "imgs": [{"k": "427-1", "i": 1}, {"k": "427-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 428, "id": "2003785215253356713", "date": "24 Des 2025", "time": "18:09", "text": "🐰🎁🎄🌨\n#MyGO", "tr": "", "likes": 28983, "imgs": [{"k": "428-1", "i": 1}, {"k": "428-2", "i": 2}, {"k": "428-3", "i": 3}, {"k": "428-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 429, "id": "2005235305386000720", "date": "28 Des 2025", "time": "18:12", "text": "💢💢💢", "tr": "", "likes": 24921, "imgs": [{"k": "429-1", "i": 1}, {"k": "429-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 430, "id": "2006398113653969204", "date": "31 Des 2025", "time": "23:12", "text": "Happy New Year～！！🎉⭐️❤️", "tr": "Selamat Tahun Baru～！！ 🎉⭐️❤️", "likes": 4414, "imgs": [{"k": "430-1", "i": 1}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 431, "id": "2006684984355299421", "date": "1 Jan 2026", "time": "18:12", "text": "🐎❤️\n#MyGO", "tr": "", "likes": 26750, "imgs": [{"k": "431-1", "i": 1}, {"k": "431-2", "i": 2}, {"k": "431-3", "i": 3}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 432, "id": "2008499544791867779", "date": "6 Jan 2026", "time": "18:23", "text": "😏", "tr": "", "likes": 17885, "imgs": [{"k": "432-1", "i": 1}, {"k": "432-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 433, "id": "2011034689923137727", "date": "13 Jan 2026", "time": "18:16", "text": "夢🍰\n#MyGO", "tr": "", "likes": 43818, "imgs": [{"k": "433-1", "i": 1}, {"k": "433-2", "i": 2}, {"k": "433-3", "i": 3}, {"k": "433-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 434, "id": "2012482161501430185", "date": "17 Jan 2026", "time": "18:08", "text": "🍭", "tr": "", "likes": 39129, "imgs": [{"k": "434-1", "i": 1}, {"k": "434-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 435, "id": "2015022670786748635", "date": "24 Jan 2026", "time": "18:23", "text": "🤓📖\n#MyGO", "tr": "", "likes": 31046, "imgs": [{"k": "435-1", "i": 1}, {"k": "435-2", "i": 2}, {"k": "435-3", "i": 3}, {"k": "435-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 436, "id": "2016468754629312941", "date": "28 Jan 2026", "time": "18:09", "text": "🔥🔥🔥", "tr": "", "likes": 21466, "imgs": [{"k": "436-1", "i": 1}, {"k": "436-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 437, "id": "2017941352408027267", "date": "1 Feb 2026", "time": "19:41", "text": "🐎🍽", "tr": "", "likes": 4024, "imgs": [{"k": "437-1", "i": 1}, {"k": "437-2", "i": 2}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 438, "id": "2019009778497077477", "date": "4 Feb 2026", "time": "18:26", "text": "😽🥒\n#AveMujica #MyGO", "tr": "", "likes": 25826, "imgs": [{"k": "438-1", "i": 1}, {"k": "438-2", "i": 2}, {"k": "438-3", "i": 3}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 439, "id": "2020455276051136574", "date": "8 Feb 2026", "time": "18:10", "text": "😤😠", "tr": "", "likes": 15677, "imgs": [{"k": "439-1", "i": 1}, {"k": "439-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 440, "id": "2022631671959638169", "date": "14 Feb 2026", "time": "18:19", "text": "バレンタインデー💝💛\n#MyGO", "tr": "Hari Valentine 💝💛 #MyGO", "likes": 24200, "imgs": [{"k": "440-1", "i": 1}, {"k": "440-2", "i": 2}, {"k": "440-3", "i": 3}, {"k": "440-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 441, "id": "2024441626706444397", "date": "19 Feb 2026", "time": "18:11", "text": "🥶", "tr": "", "likes": 14544, "imgs": [{"k": "441-1", "i": 1}, {"k": "441-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 442, "id": "2025528695415534014", "date": "22 Feb 2026", "time": "18:10", "text": "楽奈ちゃんHappy Birthday 😺🎂🎉\n#MyGO #AveMujica", "tr": "Selamat ulang tahun, Rana 😺🎂🎉 #MyGO #AveMujica", "likes": 15544, "imgs": [{"k": "442-1", "i": 1}, {"k": "442-2", "i": 2}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 443, "id": "2028069713629339847", "date": "1 Mar 2026", "time": "18:27", "text": "😃💓💞💕\n#MyGO", "tr": "", "likes": 23773, "imgs": [{"k": "443-1", "i": 1}, {"k": "443-2", "i": 2}, {"k": "443-3", "i": 3}, {"k": "443-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 444, "id": "2031331999798190406", "date": "10 Mar 2026", "time": "18:31", "text": "😠→😄\n#MyGO", "tr": "", "likes": 37090, "imgs": [{"k": "444-1", "i": 1}, {"k": "444-2", "i": 2}, {"k": "444-3", "i": 3}, {"k": "444-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 445, "id": "2033501569099198949", "date": "16 Mar 2026", "time": "18:12", "text": "🥰", "tr": "", "likes": 20566, "imgs": [{"k": "445-1", "i": 1}, {"k": "445-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 446, "id": "2034942581944320459", "date": "20 Mar 2026", "time": "17:38", "text": "📸", "tr": "", "likes": 5580, "imgs": [{"k": "446-1", "i": 1}, {"k": "446-2", "i": 2}, {"k": "446-3", "i": 3}, {"k": "446-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 447, "id": "2035679862606991675", "date": "22 Mar 2026", "time": "18:27", "text": "おそい!\n#MyGO", "tr": "Telat! #MyGO", "likes": 21215, "imgs": [{"k": "447-1", "i": 1}, {"k": "447-2", "i": 2}, {"k": "447-3", "i": 3}, {"k": "447-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 448, "id": "2037128452567154917", "date": "26 Mar 2026", "time": "18:24", "text": "🤯", "tr": "", "likes": 17110, "imgs": [{"k": "448-1", "i": 1}, {"k": "448-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}, {"n": 449, "id": "2038574815586791697", "date": "30 Mar 2026", "time": "18:11", "text": "？？🔃☀️\n#MyGO", "tr": "", "likes": 19891, "imgs": [{"k": "449-1", "i": 1}, {"k": "449-2", "i": 2}, {"k": "449-3", "i": 3}, {"k": "449-4", "i": 4}], "series": "mygo", "cont": false, "quote": false, "replyOther": false}, {"n": 450, "id": "2039659599951986711", "date": "2 Apr 2026", "time": "18:01", "text": "👐😄", "tr": "", "likes": 15867, "imgs": [{"k": "450-1", "i": 1}, {"k": "450-2", "i": 2}], "series": "mygo", "cont": false, "quote": true, "replyOther": false}];
const SPRITES: Record<string, Spr> = {"426-1": {"s": "p18a", "x": 0.002611, "y": 0.000551, "w": 0.496084, "h": 0.15124, "ar": 0.69217, "pw": 760, "ph": 1098}, "426-2": {"s": "p18a", "x": 0.501305, "y": 0.000551, "w": 0.496084, "h": 0.15124, "ar": 0.69217, "pw": 760, "ph": 1098}, "426-3": {"s": "p18a", "x": 0.002611, "y": 0.152342, "w": 0.496084, "h": 0.15124, "ar": 0.69217, "pw": 760, "ph": 1098}, "426-4": {"s": "p18a", "x": 0.501305, "y": 0.152342, "w": 0.496084, "h": 0.072452, "ar": 1.44487, "pw": 760, "ph": 526}, "427-1": {"s": "p18a", "x": 0.002611, "y": 0.304132, "w": 0.496084, "h": 0.072452, "ar": 1.44487, "pw": 760, "ph": 526}, "427-2": {"s": "p18a", "x": 0.501305, "y": 0.304132, "w": 0.496084, "h": 0.072452, "ar": 1.44487, "pw": 760, "ph": 526}, "428-1": {"s": "p18a", "x": 0.002611, "y": 0.377135, "w": 0.496084, "h": 0.134986, "ar": 0.77551, "pw": 760, "ph": 980}, "428-2": {"s": "p18a", "x": 0.501305, "y": 0.377135, "w": 0.496084, "h": 0.15124, "ar": 0.69217, "pw": 760, "ph": 1098}, "428-3": {"s": "p18a", "x": 0.002611, "y": 0.528926, "w": 0.496084, "h": 0.157025, "ar": 0.66667, "pw": 760, "ph": 1140}, "428-4": {"s": "p18a", "x": 0.501305, "y": 0.528926, "w": 0.496084, "h": 0.076446, "ar": 1.36937, "pw": 760, "ph": 555}, "429-1": {"s": "p18a", "x": 0.002611, "y": 0.686501, "w": 0.496084, "h": 0.143526, "ar": 0.72937, "pw": 760, "ph": 1042}, "429-2": {"s": "p18a", "x": 0.501305, "y": 0.686501, "w": 0.496084, "h": 0.143939, "ar": 0.72727, "pw": 760, "ph": 1045}, "430-1": {"s": "p18a", "x": 0.002611, "y": 0.830992, "w": 0.496084, "h": 0.139532, "ar": 0.75025, "pw": 760, "ph": 1013}, "431-1": {"s": "p18a", "x": 0.501305, "y": 0.830992, "w": 0.496084, "h": 0.168457, "ar": 0.62142, "pw": 760, "ph": 1223}, "431-2": {"s": "p18b", "x": 0.002611, "y": 0.000521, "w": 0.496084, "h": 0.144905, "ar": 0.68345, "pw": 760, "ph": 1112}, "431-3": {"s": "p18b", "x": 0.501305, "y": 0.000521, "w": 0.496084, "h": 0.072974, "ar": 1.35714, "pw": 760, "ph": 560}, "432-1": {"s": "p18b", "x": 0.002611, "y": 0.145947, "w": 0.496084, "h": 0.138389, "ar": 0.71563, "pw": 760, "ph": 1062}, "432-2": {"s": "p18b", "x": 0.501305, "y": 0.145947, "w": 0.496084, "h": 0.136174, "ar": 0.72727, "pw": 760, "ph": 1045}, "433-1": {"s": "p18b", "x": 0.002611, "y": 0.284858, "w": 0.496084, "h": 0.143081, "ar": 0.69217, "pw": 760, "ph": 1098}, "433-2": {"s": "p18b", "x": 0.501305, "y": 0.284858, "w": 0.496084, "h": 0.143081, "ar": 0.69217, "pw": 760, "ph": 1098}, "433-3": {"s": "p18b", "x": 0.002611, "y": 0.42846, "w": 0.496084, "h": 0.143081, "ar": 0.69217, "pw": 760, "ph": 1098}, "433-4": {"s": "p18b", "x": 0.501305, "y": 0.42846, "w": 0.496084, "h": 0.143081, "ar": 0.69217, "pw": 760, "ph": 1098}, "434-1": {"s": "p18b", "x": 0.002611, "y": 0.572062, "w": 0.496084, "h": 0.136044, "ar": 0.72797, "pw": 760, "ph": 1044}, "434-2": {"s": "p18b", "x": 0.501305, "y": 0.572062, "w": 0.496084, "h": 0.140214, "ar": 0.70632, "pw": 760, "ph": 1076}, "435-1": {"s": "p18b", "x": 0.002611, "y": 0.712796, "w": 0.496084, "h": 0.143081, "ar": 0.69217, "pw": 760, "ph": 1098}, "435-2": {"s": "p18b", "x": 0.501305, "y": 0.712796, "w": 0.496084, "h": 0.143081, "ar": 0.69217, "pw": 760, "ph": 1098}, "435-3": {"s": "p18b", "x": 0.002611, "y": 0.856398, "w": 0.496084, "h": 0.143081, "ar": 0.69217, "pw": 760, "ph": 1098}, "435-4": {"s": "p18b", "x": 0.501305, "y": 0.856398, "w": 0.496084, "h": 0.143081, "ar": 0.69217, "pw": 760, "ph": 1098}, "436-1": {"s": "p18c", "x": 0.002611, "y": 0.000527, "w": 0.496084, "h": 0.137867, "ar": 0.72658, "pw": 760, "ph": 1046}, "436-2": {"s": "p18c", "x": 0.501305, "y": 0.000527, "w": 0.496084, "h": 0.14393, "ar": 0.69597, "pw": 760, "ph": 1092}, "437-1": {"s": "p18c", "x": 0.002611, "y": 0.144985, "w": 0.496084, "h": 0.075129, "ar": 1.33333, "pw": 760, "ph": 570}, "437-2": {"s": "p18c", "x": 0.501305, "y": 0.144985, "w": 0.496084, "h": 0.133518, "ar": 0.75025, "pw": 760, "ph": 1013}, "438-1": {"s": "p18c", "x": 0.002611, "y": 0.27903, "w": 0.496084, "h": 0.141294, "ar": 0.70896, "pw": 760, "ph": 1072}, "438-2": {"s": "p18c", "x": 0.501305, "y": 0.27903, "w": 0.496084, "h": 0.141294, "ar": 0.70896, "pw": 760, "ph": 1072}, "438-3": {"s": "p18c", "x": 0.002611, "y": 0.420851, "w": 0.496084, "h": 0.123237, "ar": 0.81283, "pw": 760, "ph": 935}, "439-1": {"s": "p18c", "x": 0.501305, "y": 0.420851, "w": 0.496084, "h": 0.136154, "ar": 0.73572, "pw": 760, "ph": 1033}, "439-2": {"s": "p18c", "x": 0.002611, "y": 0.557533, "w": 0.496084, "h": 0.142612, "ar": 0.7024, "pw": 760, "ph": 1082}, "440-1": {"s": "p18c", "x": 0.501305, "y": 0.557533, "w": 0.496084, "h": 0.150257, "ar": 0.66667, "pw": 760, "ph": 1140}, "440-2": {"s": "p18c", "x": 0.002611, "y": 0.708317, "w": 0.496084, "h": 0.150257, "ar": 0.66667, "pw": 760, "ph": 1140}, "440-3": {"s": "p18c", "x": 0.501305, "y": 0.708317, "w": 0.496084, "h": 0.150257, "ar": 0.66667, "pw": 760, "ph": 1140}, "440-4": {"s": "p18c", "x": 0.002611, "y": 0.859101, "w": 0.496084, "h": 0.071833, "ar": 1.3945, "pw": 760, "ph": 545}, "441-1": {"s": "p18c", "x": 0.501305, "y": 0.859101, "w": 0.496084, "h": 0.140372, "ar": 0.71362, "pw": 760, "ph": 1065}, "441-2": {"s": "p18d", "x": 0.002611, "y": 0.000518, "w": 0.496084, "h": 0.135951, "ar": 0.7245, "pw": 760, "ph": 1049}, "442-1": {"s": "p18d", "x": 0.501305, "y": 0.000518, "w": 0.496084, "h": 0.076594, "ar": 1.28596, "pw": 760, "ph": 591}, "442-2": {"s": "p18d", "x": 0.002611, "y": 0.136988, "w": 0.496084, "h": 0.076594, "ar": 1.28596, "pw": 760, "ph": 591}, "443-1": {"s": "p18d", "x": 0.501305, "y": 0.136988, "w": 0.496084, "h": 0.149041, "ar": 0.66087, "pw": 760, "ph": 1150}, "443-2": {"s": "p18d", "x": 0.002611, "y": 0.286547, "w": 0.496084, "h": 0.209694, "ar": 0.46972, "pw": 760, "ph": 1618}, "443-3": {"s": "p18d", "x": 0.501305, "y": 0.286547, "w": 0.496084, "h": 0.149041, "ar": 0.66087, "pw": 760, "ph": 1150}, "443-4": {"s": "p18d", "x": 0.002611, "y": 0.49676, "w": 0.496084, "h": 0.149041, "ar": 0.66087, "pw": 760, "ph": 1150}, "444-1": {"s": "p18d", "x": 0.501305, "y": 0.49676, "w": 0.496084, "h": 0.149041, "ar": 0.66087, "pw": 760, "ph": 1150}, "444-2": {"s": "p18d", "x": 0.002611, "y": 0.646319, "w": 0.496084, "h": 0.209694, "ar": 0.46972, "pw": 760, "ph": 1618}, "444-3": {"s": "p18d", "x": 0.501305, "y": 0.646319, "w": 0.496084, "h": 0.149041, "ar": 0.66087, "pw": 760, "ph": 1150}, "444-4": {"s": "p18d", "x": 0.002611, "y": 0.856532, "w": 0.496084, "h": 0.14295, "ar": 0.68903, "pw": 760, "ph": 1103}, "445-1": {"s": "p18d", "x": 0.501305, "y": 0.856532, "w": 0.496084, "h": 0.138932, "ar": 0.70896, "pw": 760, "ph": 1072}, "445-2": {"s": "p18e", "x": 0.002611, "y": 0.000553, "w": 0.496084, "h": 0.144871, "ar": 0.72519, "pw": 760, "ph": 1048}, "446-1": {"s": "p18e", "x": 0.501305, "y": 0.000553, "w": 0.496084, "h": 0.078795, "ar": 1.33333, "pw": 760, "ph": 570}, "446-2": {"s": "p18e", "x": 0.002611, "y": 0.145977, "w": 0.496084, "h": 0.078795, "ar": 1.33333, "pw": 760, "ph": 570}, "446-3": {"s": "p18e", "x": 0.501305, "y": 0.145977, "w": 0.496084, "h": 0.078795, "ar": 1.33333, "pw": 760, "ph": 570}, "446-4": {"s": "p18e", "x": 0.002611, "y": 0.225325, "w": 0.496084, "h": 0.078795, "ar": 1.33333, "pw": 760, "ph": 570}, "447-1": {"s": "p18e", "x": 0.501305, "y": 0.225325, "w": 0.496084, "h": 0.130633, "ar": 0.80423, "pw": 760, "ph": 945}, "447-2": {"s": "p18e", "x": 0.002611, "y": 0.356511, "w": 0.496084, "h": 0.130633, "ar": 0.80423, "pw": 760, "ph": 945}, "447-3": {"s": "p18e", "x": 0.501305, "y": 0.356511, "w": 0.496084, "h": 0.130633, "ar": 0.80423, "pw": 760, "ph": 945}, "447-4": {"s": "p18e", "x": 0.002611, "y": 0.487697, "w": 0.496084, "h": 0.071468, "ar": 1.47002, "pw": 760, "ph": 517}, "448-1": {"s": "p18e", "x": 0.501305, "y": 0.487697, "w": 0.496084, "h": 0.146669, "ar": 0.71631, "pw": 760, "ph": 1061}, "448-2": {"s": "p18e", "x": 0.002611, "y": 0.634918, "w": 0.496084, "h": 0.145148, "ar": 0.72381, "pw": 760, "ph": 1050}, "449-1": {"s": "p18e", "x": 0.501305, "y": 0.634918, "w": 0.496084, "h": 0.071192, "ar": 1.47573, "pw": 760, "ph": 515}, "449-2": {"s": "p18e", "x": 0.002611, "y": 0.780619, "w": 0.496084, "h": 0.071192, "ar": 1.47573, "pw": 760, "ph": 515}, "449-3": {"s": "p18e", "x": 0.501305, "y": 0.780619, "w": 0.496084, "h": 0.071192, "ar": 1.47573, "pw": 760, "ph": 515}, "449-4": {"s": "p18e", "x": 0.002611, "y": 0.852364, "w": 0.496084, "h": 0.073403, "ar": 1.43126, "pw": 760, "ph": 531}, "450-1": {"s": "p18e", "x": 0.501305, "y": 0.852364, "w": 0.496084, "h": 0.147083, "ar": 0.71429, "pw": 760, "ph": 1064}, "450-2": {"s": "p18f", "x": 0.005208, "y": 0.003749, "w": 0.989583, "h": 0.992502, "ar": 0.71766, "pw": 760, "ph": 1059}};
const SHEETS: Record<string, string> = {"p18a": "../assets/2070e566fe6ebef26210c7c0.webp", "p18b": "../assets/15b1d700804d559d7101199d.webp", "p18c": "../assets/e102c0c7f1230ddf576b0b3f.webp", "p18d": "../assets/80034f95364f717102bf1b2a.webp", "p18e": "../assets/2988e6237e844e2e218400e1.webp", "p18f": "../assets/a2f98c08b3fdc90078389136.webp"};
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
