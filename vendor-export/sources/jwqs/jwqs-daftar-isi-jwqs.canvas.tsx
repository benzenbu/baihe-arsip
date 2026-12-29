import { Page, useState, useEffect, useMemo, type CSSProperties, type ChangeEvent, type MouseEvent } from "grok/canvas";

type Doc = [string, string];
type Ch = [number, string, number, string | 0];

const DOCS: Doc[] = [["1C2vhWHmFIhOEXPYnBWcOknPc3KHKeOSuArVSBhRFyXk", "JWQS CH1"], ["1YtDbxFqO4k8NqgYPQ7Z59jevYODYsiYV7ESdgRvj8zs", "JWQS CH2"], ["1HJDR3oN3I-Gad_w3oBQkddW9D-CTxNtwLjH2nAh2x4Q", "JWQS CH3"], ["13RN97UjPZYR0P0wWHoZxh-xVYgHbdhXUgw_E-knkP00", "JWQS CH4"], ["1ZGstIn0RZjeK90eVl4MJThkdYuv2_WuoJpq86OtRfRM", "JWQS CH5"], ["1g7T7zCLeU3tqO_iLX3EKwvernCGWuYCDp7nm8SNhw9k", "JWQS CH6"], ["1j3P1X2S9ASNgl8Mzhvay3WFXbPuu7cO_FkE1jeJdHC4", "JWQS CH7"], ["1rIIJhs9nR4G5JTo9UBucNK2CNHH1-BaRCOzT0RTGjKE", "JWQS CH8"], ["1ytjL06s4iacD3I4V3d4_FsQrkBIdFqhGFs4dzv18UCw", "JWQS CH9"], ["1cdMHYoYv2dazZkxgyyPXnhoVg7bUIFbCMmUMt5rL-yE", "JWQS CH10"], ["1d09XXrdyxOgoix9eoJlFLXwPI6pyLcCPSB1XgWnQEk8", "JWQS CH 11-20"], ["17D18SDkmRKnlo4oyPc6WniJUhlsomit8jApN1GLRIBk", "JWQS CH 21-30"], ["1rKq0wcIm3kZbbbbntZR0L6JogZqRRltJxIPFkJqA8qo", "JWQS CH 31-40"], ["1DH3eqS0gOFe4Ii3eLWK4Yuc5XIT5l0knmaBFeAFz2Ug", "JWQS CH 41-50"], ["1NszUIISJkCcelfa3A1TC3ShLJrqRx5g32cD9Qn7l86s", "JWQS CH 51 -60"], ["12i_u4GQ9FgxmSmu7K28Rm5L-An4SBzIGLCG_EGy_OEM", "JWQS CH 61-70"], ["1rTHYOpanoeHdusVztBQrts9XA6MOLrtb5pwcfUn4Pfs", "JWQS CH 71-80"], ["104VLERNNwBY41yzFIYXr8OndNPNiwPL5bshwkqoym7Q", "JWQS CH 81-90"], ["1H95j6UZmQjPKO0c1g4C0fN_hbLdpazRBA9nhfej5uPE", "JWQS CH 91-100"], ["1t4ZlHjfNCKFbUOASyf3U3Ou-7_nK-J2fwtONV0xXxvQ", "JWQS CH 101-110"], ["1JNfvHrn3Z-GYIDISF3rO3chatH6SrgnMn7u2PVV0aSo", "JWQS CH 111-120"], ["1U3eIG03j5AVMrlLRvKOPxHg9oM68BrnI9I_afo80Z6g", "JWQS CH 121-130"], ["1lft2tVtG_t0fAf8MVuhjFeadKnf7GLXQeKLzmFWtVhM", "JWQS CH 131-140"], ["19MMTXc6wPVowB4QI4Y82tPgHTZMZ-c7a6tXXo8URO_4", "JWQS CH 141-150"], ["1AfuSsFwyoMC8c-4_4uriItObt8W34ICXguulc0R7te0", "JWQS CH 151-160"], ["1-qh6LbkKx48AvxTupx6o51egnJj0E68e6dm-o-qS9t8", "JWQS CH 161-170"], ["1UydCLugo6ydc5OvJha-NumYfgRdnA4Spvm68_bCcxKc", "JWQS CH 171-180"], ["1copYi_SX3nZv7BB9b4mMsUiqR4SOW5iNT7gaMBT_YIk", "JWQS CH 181-190"], ["1YgZ59n4JcN9RvFe_9dP77HfZPv3wmeNMjc2HzXzkvI0", "JWQS CH 191-200"], ["1UIpC7Wg5IevxilGlCr5M7FYmOEBWOsuzb7a6BwIF0vw", "JWQS CH 201-210"], ["1gUzGyTGwWSqqucn28k7qfvFAG9_4_3SqFsNizsbFZsA", "JWQS CH 211-220"], ["1FP65Z2dSmYe1eNcTRC6ooqmgf-WEt0qJEOxt9EcdczM", "JWQS CH 221-230"], ["1tLJUJ5NwLnjoGUm477hesEwOhAmTXok5N3Kdnqsry8Y", "JWQS CH 231-240"], ["15rPTHHFbAfU5HUmDERO-PVoJHLnVx8n7zdQ7sJ9WrBQ", "JWQS CH 241-250"], ["1k-SDuBQugfVM-Du-xQCPH9DGldxiVDWmz2zjsB3oyeQ", "JWQS CH 251-260"], ["15w1ABO8W91nder0WezLvDpq1nee6TzHsZ0Tp8k8SBb0", "JWQS CH 261-270"], ["1x3yrvCsJ0V11jYCic8iiDRjSRbe8CZFHux36-cZ0qrU", "JWQS CH 271-280"], ["1_gP-_gpf5E-flYN1aM1XwWp2n7P75Uuh6B1e5lLVEX8", "JWQS CH 281-290"], ["1OfHzUQHt_jEh4CIXZNJmtv_pzUFLShLDEcgJPo7bvbk", "JWQS CH 291-300"], ["1qgUZfDk58GDd0yIyzNRoHbcmtDP2LOohCgB18jutdRE", "JWQS CH 301-303"], ["1seQ3VaqkfygMbIMhZs1XVEymQ0pZhnDGxXHoIi99648", "JWQS EXTRAS CH 304-307"]];
const CH: Ch[] = [[1,"And so, a beautiful girl was made a son",0,0],[2,"Passionate youths become sworn Andas",1,0],[3,"A divine gift, taming a treasure horse",2,0],[4,"Unsuccessful offering of a girl, burying the seed of calamity",3,0],[5,"Outsiders attracted, calamity rises in the grass plains",4,0],[6,"All has settled over the kingdom, a gap forms between the sovereign and his subjects",5,0],[7,"Unaware that the kingdom was lost, her home was destroyed",6,0],[8,"Reborn under great agony to settle a bloody debt",7,0],[9,"The past washed away by rain, blown away by wind",8,0],[10,"Traces of a good conscience remained among revenge and suffering",9,0],[11,"Planning every step in making a new friend",10,"h.ft6mzrm8urfx"],[12,"An unintentional gift of writing plants cause and effect",10,"h.85j2s1oxn3wf"],[13,"A mishap leads to the second daughter appreciating a fan",10,"h.luvaug35kzom"],[14,"Interpretation of a strange dream, a fierce omen loomed",10,"h.c23gfm2ekjc7"],[15,"It has come and gone before I knew",10,"h.hfhwabns43n2"],[16,"Deep familial love, a dark scheme forms",10,"h.cu472pv6tawl"],[17,"A volunteer sits alone, waiting for the bait to catch",10,"h.q3chmk9dlv2s"],[18,"The dragon gates open, old friends reunite",10,"h.2xzdt2w5u3yr"],[19,"The sea has changed into mulberry fields | a broken-hearted person",10,"h.wjggcp5z8r4s"],[20,"Obtain a degree in civil examinations | things take their natural course",10,"h.5i6ky7r1c3ub"],[21,"The Flower Seeker coincidentally breached etiquette before the streets",11,"h.meiv40b828zw"],[22,"A joyous event arrived in pairs, two daughters married",11,"h.qn8nol99a90f"],[23,"Each holding their own thoughts among the tied knot",11,"h.o7xfvalc26lr"],[24,"Going out of one’s way to curry favor, laying out the chessboard in secret",11,"h.fwn70brb9hgr"],[25,"Checking for dropped red at the bride’s homecoming after three mornings",11,"h.10026jn0weag"],[26,"A strange play of four roles caused by marriage",11,"h.3er9d1jx83q"],[27,"A soft knife reaches best into the heart",11,"h.sp28hry42ydp"],[28,"Only an undertone of quiet grief",11,"h.fykl4i8us3q"],[29,"Unknowing of the song’s meaning as it is first heard",11,"h.aeynibce2rim"],[30,"To suddenly realize that one has become the person in the song",11,"h.ww59hhk4rz0o"],[31,"Fangs revealed in the dark, cutting away wings",12,"h.i5a9vn4fvr4c"],[32,"The hopeless sweetness of newlyweds",12,"h.ov3y7zvb8tb9"],[33,"An amorous disaster occurred without any warning",12,"h.6ikwxjrdztwy"],[34,"Temporarily forgetting old hatred without regard of safety",12,"h.7ow58xvhp4xj"],[35,"Doing my best to protect you before things are done",12,"h.a3upnayz8uh1"],[36,"An undercurrent rises in the New Year’s Eve banquet",12,"h.pzx4n8s7qvct"],[37,"A Princess saves her husband at the New Year’s Eve banquet",12,"h.fxwwqxddnebw"],[38,"A promise shot through the heart | there was no way out",12,"h.b7ubux55ct00"],[39,"Jingnü’s drunken venting from the heart",12,"h.dwoiqmvjfoke"],[40,"Second Lu’s accumulated grudges expressed in foul words",12,"h.emb30v3gol26"],[41,"Sharing the same quilt and pillow on the night of New Year’s Eve",13,"h.f9wumkaop0up"],[42,"The Shangyuan Festival of Jingjia Ninth Year",13,"h.2y98vzuossoy"],[43,"Touring the market of Shangyuan festival hand in hand",13,"h.wqz5qk2jvsmu"],[44,"The lantern riddle game before Tingyu inn",13,"h.vnj8xqobt6pk"],[45,"Take apart a hand of ingeniously excellent poetry",13,"h.51b4yj4xjfe"],[46,"Who would make a brave retreat before success to avoid potential crisis",13,"h.41dcvxt9vxc6"],[47,"Two woes in a set of mutual feelings",13,"h.w82kemwcxt0e"],[48,"Gift of an ink treasure as a handle",13,"h.3izyswowrk4z"],[49,"Throwing a brick to lure jade, meet the true master",13,"h.utfxr0ozbjxs"],[50,"Offering a plan to burn the Weiyang Palace",13,"h.wk6fl4h55ovb"],[51,"The dawning of love as spring begins",14,"h.aa0tdl3av1po"],[52,"It was a tenderness within guilt",14,"h.yqxvh9dkv0so"],[53,"To hold you in my arms",14,"h.d4q8mznye0u7"],[54,"Mistaking the chirp of a warbler as the quack of a goose",14,"h.92l7il8bgstc"],[55,"With everything prepared, all that is left is just wind from the east",14,"h.szcwazbuqqhl"],[56,"An east wind rises, the light of fire floods the sky",14,"h.dj3s4axdis8x"],[57,"A hidden shot, the horse loses control",14,"h.rcir3eykxyvz"],[58,"I will disregard my safety for you too",14,"h.8pfy7wfdchj7"],[59,"It has never been easy for water and fire to coexist",14,"h.k0weguspgt31"],[60,"Confounding the enemy by making a move of undressing",14,"h.r2652kloduu5"],[61,"Real or fake Qiyan Agula",15,"h.gnjkffs2sriu"],[62,"Shocking news of the loss of Yi province",15,"h.ay2cepgpaxu"],[63,"A war between Jing and Wei was imminent",15,"h.ktwldisx1kvg"],[64,"It is human nature to seek bitterly for spring in the midst of it",15,"h.7r2u11orwt90"],[65,"Interlocking strategies hits two birds with one stone",15,"h.4b5iemhlg162"],[66,"Wholehearted protection sends a loyal servant away",15,"h.vck704s0i9pk"],[67,"How great of a stone heart and iron guts",15,"h.z9sqhuu16fuv"],[68,"There will be no rest until this oceanic debt of blood is settled",15,"h.wemi4bksbpvb"],[69,"Filled with unventable wrath",15,"h.4vu4kr4icysl"],[70,"Cruel to others, cruel to the self",15,"h.ch2ppq4yzke"],[71,"As fallen flowers drift and water runs their way",16,"h.m3s01f5od6jv"],[72,"How could a vendetta possibly be evened",16,"h.hnwlqwofxz3y"],[73,"The bright pearl of the grass plains enters the imperial city",16,"h.gs2rlg81t2y9"],[74,"A public proposal shocks the whole crowd",16,"h.3anlieaql93c"],[75,"A variable occurs, blessing and disasters are hard to predict",16,"h.5pvlhcfnjlxf"],[76,"Lad Qi is a woman after all",16,"h.oauepxaviay7"],[77,"Love and hate will harm the self first",16,"h.cwjcr3qyy9g5"],[78,"A question to the world, what love is",16,"h.dnnrwu852ogp"],[79,"Ninth Month, Ninth Day, the Fuma estate has been completed",16,"h.whh4f490k1kf"],[80,"Unrepaid favors may be repaid with death",16,"h.sys190m8eqys"],[81,"Old history of the North Jing kingdom",17,"h.mzhodzq63lxe"],[82,"The puzzle hidden in the past",17,"h.qj351gyc36tl"],[83,"Snatch a little leisure in an unsettled life",17,"h.yh5oi95i2dho"],[84,"One who has no way back is one who is abandoned",17,"h.pa9hmwt2638k"],[85,"All of the crows under the sky are the same black",17,"h.w4zllpqtyomo"],[86,"Fangs bared, an abrupt progress from accumulated strength",17,"h.t1ffo6okn8za"],[87,"Luck in marital harmony, two concurrent events",17,"h.21zxjjgcy552"],[88,"An unfinished duel",17,"h.pk3pyakudkpj"],[89,"Crossing swords once again, offering a plan to kill",17,"h.zdfcnbycezxy"],[90,"An impassable chasm",17,"h.jy5eg7d0gs7c"],[91,"It’s worthwhile growing languid for my dear coquette",18,"h.uzkwdicuvrx6"],[92,"Wine in the miserable heart leads to yearning",18,"h.7x18u9951b3p"],[93,"Flowers should be picked as they are blooming",18,"h.lby1w6jvdx4s"],[94,"A reunion after eleven years",18,"h.qzng23ookptv"],[95,"All I ask is to start over with you",18,"h.2rx2nt1cy7nx"],[96,"When love is deep, spilled water is hard to keep",18,"h.hbmz7i8cya4m"],[97,"The boundless forest sheds its leaves shower by shower",18,"h.sa811ww1wkj"],[98,"This belated joy",18,"h.6034u1f5lwmp"],[99,"A rising wind forebodes the coming storm",18,"h.mnwzg2u0whbe"],[100,"Pleased to say that the east wind is a sentimental one",18,"h.ak2ac55xxn71"],[101,"Signs of failure finally appear for the Wei kingdom of the south",19,"h.ul0k14vhc0i3"],[102,"They all say that the east wind is a sentimental one",19,"h.a7h37ogystpx"],[103,"All parents of the world worry for their children",19,"h.e7d57wzcwc1z"],[104,"The winded path into the court",19,"h.74gvroz5t089"],[105,"All is silent on the east and west of the boat",19,"h.86hs5bfnz07s"],[106,"How great to have destroyed the bridge after crossing the river",19,"h.99an84q1rpyv-2"],[107,"The kingdom now has a matured daughter of the Emperor",19,"h.k3jnl3aypw9z"],[108,"Deeply bound with tender feelings in their first separation",19,"h.pxoul5h9m96c"],[109,"To gain without loss",19,"h.5x7t1j1ipomc"],[110,"It was by the rules of destiny",19,"h.exocx7tl31zg"],[111,"Old matters from the past are where a heart breaks",20,"h.i5r1c3x8hibm"],[112,"To slaughter the world from a bloody grudge",20,"h.1mcrwmxhm256"],[113,"The song ends here in a whimper",20,"h.oxqt44nti0rj"],[114,"The things stay, but the people have changed. Everything ceases",20,"h.r2quxnaxqiaf"],[115,"A past script causes dispute",20,"h.6xtatkvokyfq"],[116,"Half for your sake and half for Taoism I seek",20,"h.k6b0cn9skuxm"],[117,"A heart out of control gradually drifts afar",20,"h.kboj1786bem1"],[118,"The secret hidden in the restricted palace",20,"h.ehyhknfqtqnx"],[119,"The grudge of a petty person is sinister and destructive",20,"h.8xrx9k4mkp1w"],[120,"Everything that you see has been planned",20,"h.7xo9jkvxg0p3"],[121,"A muddled dream of spring",21,"h.achdn3ggy5gk"],[122,"The entanglement of love and hate was ultimately fated",21,"h.ysg70tbhyzu9"],[123,"The curtains draw open for a new age",21,"h.lpndzoihnl6b"],[124,"Spring wishes to be late in the lonesome and empty courtyard",21,"h.w743tdx23b1h"],[125,"Wind and rain has already extinguished the candle flames",21,"h.8vbjyge7kzdg"],[126,"Such was dyed with souls and blood",21,"h.a8dfaolgjjou"],[127,"Yearning for an uncertain day where we may meet again",21,"h.ukgzovg9vnbx"],[128,"It’s hard to have a long life with a near-supernatural intellect",21,"h.cpr5g289ydpa"],[129,"Fields of leaves deep in the lotus pond",21,"h.6pgd805zs5ef"],[130,"Hastily entrusting a son to others",21,"h.7uym28hd41n"],[131,"And now I enquire if you are safe and well",22,"h.bgcdza39rz3d"],[132,"Chasing away the stars and waning crescent moon",22,"h.ny861f4frml1"],[133,"A parting of three years, only to see you in my dreams",22,"h.tay1altnliez"],[134,"Nothing more than a drop in the ocean",22,"h.ylqy6qye7zw0"],[135,"Fragrance hiding behind a curtain of stringed beads",22,"h.ip37j9u896b4"],[136,"Reuniting with a hundred sensations, a mystery of time",22,"h.jt3r98s66gwn"],[137,"But the feeling’s like a beautiful fan",22,"h.hhimw8pxgyq"],[138,"Where in the world was there a way to satisfy both",22,"h.lrcoqat9hdf4"],[139,"Transferring deep sentiment in a losing board of chess",22,"h.cd0b2jd0hvb"],[140,"A family reunion inside the room gathers sentiment",22,"h.jg80o8rwknkb"],[141,"A natural grace in calculation and schemes, understanding anyone",23,"h.72zd7rgjprpr"],[142,"My melancholy to see you in adversity",23,"h.rutssdnlnxt5"],[143,"Piling up imported mutton on the golden plate",23,"h.mlh4t58bbpv9"],[144,"A meeting need not be an acquaintance",23,"h.8qqtj3hn97ui"],[145,"I’ll drink and laugh with you thousands of times",23,"h.rwoqtsem96p4"],[146,"How great of a helping weather",23,"h.ewmowi178y99"],[147,"The flower’s lingering thoughts for the butterfly, a captivating scenery at the end of the secret canal",23,"h.cpf9kzs4ku72"],[148,"The light of fire rising in the night confuses the palace watchtowers",23,"h.xlm24aw5z1pe"],[149,"Remnants of late night fire, our past sentiment",23,"h.zco88ixcv8lg"],[150,"Losing to the one in the city who does not sleep",23,"h.7bhynscouzj5"],[151,"A thousand sails float past the sunken ship",24,"h.6zhakuwgsmay"],[152,"The drop of a pebble sets off a thousand ripples",24,"h.n2b8dxdwssc2"],[153,"The talent of Su province, Liu YuAn",24,"h.y3qagjtbcs5s"],[154,"The Emperor was the most heartless of all",24,"h.iwc99muqmvul"],[155,"One has no say in the crime of carrying wealth",24,"h.2b8wzpfzfwod"],[156,"Nothing could be done to stop the falling of flowers",24,"h.3ouvy5iejmiu"],[157,"To bear deceiving the Emperor while one is already hurt and history drawn",24,"h.jarbddr9y3mx"],[158,"Working under a secret imperial decree",24,"h.q7wdyvv1ams8"],[159,"A trivial night conversation could also be heard",24,"h.4z6ll5xwo0io"],[160,"I can still return to discuss plans with you",24,"h.gw44rxtyfkur"],[161,"Disconsolate was the good-looking poet with a head full of frost",25,"h.ivakkxrn6wki-2"],[162,"The whistle of wind thoroughly cools within a dream",25,"h.amz81497fvzs"],[163,"The autumn rain hits the lotus flowers, rouses up the bamboo leaves, here for the people",25,"h.y550maaqaz5"],[164,"The blood of the grass plains, softness and toughness",25,"h.5dp90uiyyypc"],[165,"Do you still safely remember the old matters of our youth",25,"h.ctwb7ymce6l8"],[166,"I’m willing to give up everything I have for you",25,"h.s2j11nnyln7v"],[167,"What was lost in one’s growth",25,"h.xlnfe0mi3883"],[168,"It was quite a different place of disconsolation",25,"h.madvpos008i3"],[169,"Reluctance to part and distress of separation has made me lose all measures",25,"h.of4xr9m51t4p"],[170,"To judge and weigh again and again in path of a female Emperor",25,"h.sont0vdpizjp"],[171,"Cherishing the time left with that dear rosy red face",26,"h.cnd955w0fd5h"],[172,"Unable to help but plan and scheme",26,"h.cpokexpkzuct"],[173,"To have given away a bride and lose one’s army on top of it",26,"h.41x5y2lvqs7f"],[174,"A choice beyond one’s wishes, to part once again",26,"h.z169mmz6mjjg"],[175,"Yet to part, but longing has already risen",26,"h.yplfhalocq60"],[176,"A round of karma",26,"h.llae2jdhpplz"],[177,"The time has come to settle accounts, ridding Xie An",26,"h.txkifbkde08l"],[178,"A revisit to my homeland, laughable am I",26,"h.qtq8yliir226"],[179,"The mysterious Yanran estate",26,"h.pv42xr1m43ze"],[180,"A wandering soul in the grass plains racing under the night",26,"h.u6u1bqjs10ac"],[181,"Trouble never comes alone | a trial of life and death",27,"h.uj2cafe8ecz4"],[182,"At the end of the grass plains, there was Wulan city",27,"h.ucyxvbeikupf"],[183,"Let the strumming of strings rouse the troop’s morale",27,"h.o8rmlscn0e7y"],[184,"Just like the past times of our youth",27,"h.acxg9f8fk92z"],[185,"Winds bent the grass low, showing the cattle and sheep",27,"h.k8qr7fpzin0x"],[186,"The map ultimately unfurls to reveal a dagger",27,"h.ajlv7ugvt3bp"],[187,"A final letter for you with thanks to the wind and smoke",27,"h.u1f8w1a9qbeb"],[188,"There are no ways in the world that could satisfy both",27,"h.ct09gil82tm6"],[189,"I want mommy and meimei",27,"h.xrkuu3fvws54"],[190,"The weight of fifteen imperial decrees",27,"h.co04v40me95"],[191,"Do you know that such sentiment cannot stay",28,"h.jifx4yd30tud-2"],[192,"Deep sentiment is hard to let down, love is hard to keep",28,"h.ynuezaaimep5"],[193,"The synchronized hearts of a married couple could break metal",28,"h.7i3pv8lglnyh"],[194,"Growing up through the years, one has already become a forest",28,"h.cjtm9woz8gwf"],[195,"Half of the spring mud trampled by horses are flowers",28,"h.2gwzx9t5oyou"],[196,"Presenting a gift of words from the heart",28,"h.9t44ars9v9u4"],[197,"An unexpected danger",28,"h.wsk4095mn79y"],[198,"The word called sentiment deludes one’s eyes",28,"h.4qnc0prigtca"],[199,"Only wishing that your heart would be like mine",28,"h.vih4l23kp66e"],[200,"Devising strategies with a complete grasp of the situation inside a prison room",28,"h.fm97dfmspae9"],[201,"An ultimatum of one year",29,"h.h6i4xhes8pem"],[202,"Tender moments before the impasse",29,"h.4pqtbbjfmsnd"],[203,"Let’s sing and drink to our heart’s content on this fine day",29,"h.hq0ujdqsfcxe"],[204,"A dangerous sign emerged, surrounded by peril",29,"h.bjwi3p8k1n77"],[205,"Lightly delighting in plain tea with no other matters",29,"h.g87dfuhvwpij"],[206,"A clever scheme splits the Commandant estate into three",29,"h.3zq1lvidn3h0"],[207,"A plan that kills two birds with one stone was progressing discreetly",29,"h.okzrnaw4ujsp"],[208,"A shady event of blame shifting",29,"h.sr06mfv641x"],[209,"Leisurely even towards fake poison",29,"h.d54eircx04u0"],[210,"Please take me with you if you want to die",29,"h.yvu8ksgn0323"],[211,"This heart and this sentiment was witnessed by the sun and moon",30,"h.nxo7c9gwr2if"],[212,"When love is deep, spilled water is hard to keep",30,"h.4vwdlgnjr0m6"],[213,"Everything has been arranged for the road of the female Emperor",30,"h.5xn4cp6huxwe"],[214,"For ten years, the dead and living dim and draw apart",30,"h.cs3prlxba6v3"],[215,"To look up and find that there is no path left to advance or retreat",30,"h.bffafr142a57"],[216,"The expiring candle flickers in the freezing winter wind",30,"h.ly37otef3mzy"],[217,"Planning and preparing before the winds change",30,"h.unnly0h52n3e"],[218,"Autumn frost fills the hall, intoxicating three thousand guests",30,"h.6cevabgh42h1"],[219,"When could one rest in half a lifetime of desolation",30,"h.5z0tuh5ia3vu"],[220,"Life fills and wanes like the moon; sorrow, joy, and separation",30,"h.8gpsgokcq251"],[221,"There were indeed jackals and wolves in every direction",31,"h.7pfnhtujbsgk"],[222,"The fickleness of the world, the coldness of people’s hearts",31,"h.pmedwyuuvog0"],[223,"Was there anything to fear about a narrow escape from death",31,"h.udxsj6harmtw"],[224,"The ways of the world had always been paved by history",31,"h.aconlc6ifin"],[225,"Innumerable twists and turns, to sigh that it was destiny",31,"h.xcva35kma9du"],[226,"An accident occurred, a catastrophe is imminent",31,"h.vndur89g7git"],[227,"The warm rain and soft breeze breaks winter’s grasp",31,"h.gb0d9hmcq7ow"],[228,"The heaven and earth settles, a female Emperor ascends to the throne",31,"h.auspwlf8wn6c"],[229,"A change of heaven and earth, the court’s situation is set",31,"h.yudmekn8o5r0"],[230,"Even the cleverest housewife can’t cook without rice",31,"h.wga3epuu8drl"],[231,"To give up everything that I have just for you",32,"h.73cld2udvama"],[232,"Directly resulting in three lives outside of mortal dust",32,"h.mxi7sor2pmr8"],[233,"Refrain from harboring suspicion towards flying butterflies",32,"h.ufdroaxeo441"],[234,"Both the migrating geese and swallows that pass each other are troubled",32,"h.map3e4c7dmam"],[235,"It has always been hard to start over from the beginning",32,"h.ice8jdynvn5"],[236,"For once, words spoken from the heart",32,"h.whea96ax2qm6"],[237,"Nowhere to hide or escape from retribution",32,"h.fc57vxx7qg44"],[238,"The pain of separation is difficult to disclose, resulting in painful separation",32,"h.9khkbmmhdkso"],[239,"Cutting off all means of retreat this birthday night",32,"h.73i7rpsa41zp"],[240,"A wretched plan destroys the way back",32,"h.9kdcvd9k20d0"],[241,"This was something within a story",33,"h.hxpz226h0jst"],[242,"The burning of jade and stone, it all comes to light",33,"h.86jaaggdmq46"],[243,"Qi Yan was originally Agula",33,"h.tebavxemj0ac"],[244,"If life was only like first meetings",33,"h.iloyv2sc3f1b"],[245,"Settling accounts after the event, the death of Boren",33,"h.fslzehm29byl"],[246,"Partners in crime with the intention to rid the weeds from the roots",33,"h.7woryt6jlh37"],[247,"A thousand sensations with no one to tell",33,"h.kyncxakcx8v9"],[248,"Eruptive fury for the sake of a beauty",33,"h.xtlu44lvpzil"],[249,"What crime was it to be a woman",33,"h.5uupdyngkypv"],[250,"Only the drinker knows the temperature of water",33,"h.16hbk1nffydk"],[251,"Words spoken without sincerity were the most hurtful",34,"h.l2upfefo3fuq"],[252,"If you do not leave, I will be with you till death do us apart",34,"h.gar4p0imbrul"],[253,"The road ahead will be long, even endless",34,"h.aihh45okrerm-2"],[254,"Mail from the south to the north",34,"h.92ffn4vnpph4"],[255,"A plate full of schemes and calculations just for your sake",34,"h.xjba50aey8t3"],[256,"Do you know of the yearning deep in my bones",34,"h.hyk7wnffgy1v"],[257,"From henceforth, to our separate ways",34,"h.fradg1z1d4is"],[258,"What is there to speak of where the heart breaks today",34,"h.lyly3er9ztn7"],[259,"When will the blossoms in spring and the moon in autumn come to an end",34,"h.g3vpbp86w3ko"],[260,"Human sentiment was as thin as sheets of paper",34,"h.4mgk931sh3zc"],[261,"The crowd of officials forces the Emperor into a tough spot",35,"h.6f71zrnkexw8"],[262,"The big topic of a female Emperor divorcing her husband",35,"h.a47vvm6ocypu"],[263,"The wooden sculpture that was kept silently for many years",35,"h.yu5ny1y8tcey"],[264,"To look at the close horizon with nothing to say",35,"h.kxyw1xq2sbql"],[265,"The difficulty in seeking sentiment and the difficulty in protecting love",35,"h.wgzcd4uvmz3i"],[266,"Just a pair of sad people",35,"h.sbc1s6wcitdj"],[267,"Jiya, one who seeks revenge for the slightest grievance",35,"h.r0s6lsfegybz"],[268,"Those ten years had gone in a snap",35,"h.rask2kbnpshf"],[269,"Human sentiment changes like the cycle of day and night",35,"h.b1uxr2fl3y5d"],[270,"The BeiAn noble’s whereabouts are unknown",35,"h.5kpr16fkqdwd"],[271,"Spending a spring night warm behind lotus drapes",36,"h.s2sxuuk44r1g"],[272,"Only to wish that your heart was like mine",36,"h.blsraxxf5hjr"],[273,"How does one assure the world with a divided family",36,"h.inpg1kiakk1m"],[274,"Too much glory attracts the side glances of the crowd",36,"h.fep6meqr2yoj"],[275,"Spilling words from the heart in a soft voice and a gentle tone",36,"h.sszmys6c1w01"],[276,"Before one could fully delight in the fragrance brought forth by cutting candles",36,"h.dzfuqvj68s0"],[277,"A crisis at the grand ceremony of enthronement",36,"h.hskzpqg5zvxj"],[278,"The sisters join hands to make it through the crisis",36,"h.3iert3u8tj8l-2"],[279,"It has come and gone before I knew",36,"h.bnuknxr9wu33"],[280,"The inevitable meeting of the loved, the hated, and the suffering of separation",36,"h.jg490wi9dv1s"],[281,"The political maneuvers of the female Emperor",37,"h.wrrdf5iexfap"],[282,"A long-cherished wish of the previous Dynasty crosses into the present age",37,"h.guicab1r161c"],[283,"The heavy burden of a family, the kingdom, and the world",37,"h.lkf5yx7r6xfr"],[284,"Pouring out words from the heart, a promise between Jing and Wei",37,"h.eynky8glh6wj"],[285,"Only to wish for a dream that never ends",37,"h.d1cuvqsvc3q2"],[286,"The north wind blows, smoke signals of war rises on all sides",37,"h.w5scxpe1v6dr"],[287,"Shouts echo on all sides along the border when the bugle blows",37,"h.syj437yq3ouj"],[288,"Agula returns to the grass plains once again",37,"h.c907z91uuesl"],[289,"The majority conspired to force the female Emperor to marry",37,"h.oynrw1187j8h"],[290,"The rain batters on pear blossoms as I dwell deep behind shut doors",37,"h.h5y2ssn3vmhr"],[291,"The public learns of the Emperor’s wrath",38,"h.d7za78vit3yy"],[292,"The bond of Andas that was stronger than gold",38,"h.v4405wyub3kb"],[293,"The bond of Andas will be no more",38,"h.n4dv2trgxg9h"],[294,"Sound the drums for court, the injustice gets redressed",38,"h.ekzo692aww9k"],[295,"An edict of self-blame welcomes back the Imperial Husband",38,"h.2m2kozn17lr7"],[296,"An outpour of my yearning through this lingering kiss",38,"h.o4rknlywi5na"],[297,"I return your gift of pearls as tears stream down my cheeks",38,"h.6ynlpq884t50"],[298,"The sovereign attends morning court no more",38,"h.3d1um91ptcwo"],[299,"No cloud is beautiful but that which crowns the peak",38,"h.yd7yuvk95hmw"],[300,"The female Emperor’s skill of checking and balancing",38,"h.mxbyej6bdevp"],[301,"The song ends, part one",39,"h.v5ar886dqau"],[302,"The song ends, part two",39,"h.7q5fdmxx4ho"],[303,"The song ends, final part",39,"h.a1i6qabaqwt7"],[304,"Those past years",40,"h.34f8f1aw7juy"],[305,"The hidden story",40,"h.xt9lcz9uam26"],[306,"To follow through life and death",40,"h.826rvahjwcys"],[307,"Loss of love hurts no more",40,"h.moa47dqk259o"]];

const INFO_ID = "1tiWyAskQKvBRQPXBPD9uEQ4NkUXRpm3Rfab9UAaZ56A";
const CHARS_ID = "1Xy8fJouRYOPNmlvtU0HPn5uS985jucAWPdzYTkXVMjo";
const EXTRAS_ID = "1seQ3VaqkfygMbIMhZs1XVEymQ0pZhnDGxXHoIi99648";
const QIXI_NOTE_ID = "1Mxu-mYGWvjMuDRQ_2K_4nfJVxkjV_qOBMjPnwb6cJsI";
const QIXI_ID = "1-GNUK8iZnndHM3Qb40z1BIHNwCkesDEVyO0sWGnKlGI";
const FULL271_ID = "1dezQYtULtSarsnMo3hzM7w69mh2uEUxQsw_xDZUMOXc";
const BONUS279_ID = "1E3es5aWgSWB6SkUmHsgtwiAl7xs8T9XBu7Gm-ez6_lQ";
const FOLDER = "https://drive.google.com/drive/folders/1GVVb2LGSfKmv7fZh9whXbCIXXohaBCnj";
const SUBFOLDER = "https://drive.google.com/drive/folders/1xZjjRPQXvxtUf2t2ERC40-xwgs2ciL-m";

const mb = (id: string) => "https://docs.google.com/document/d/" + id + "/mobilebasic";

type Alt = { label: string; href: string };
const ALT: Record<number, Alt> = {
  271: { label: "🔞 JWQS CH 271 [full]", href: mb(FULL271_ID) },
  279: { label: "🔞 JWQS CH 279 [bonus]", href: mb(BONUS279_ID) },
};

function chUrl(c: Ch): string {
  const base = mb(DOCS[c[2]][0]);
  return c[3] ? base + "#" + c[3] : base;
}

type Group = { key: string; label: string; items: Ch[] };
const GROUPS: Group[] = (() => {
  const out: Group[] = [];
  for (let start = 1; start <= 301; start += 10) {
    const end = Math.min(start + 9, 303);
    out.push({ key: "g" + start, label: "Chapter " + start + "–" + end, items: CH.filter((c) => c[0] >= start && c[0] <= end) });
  }
  out.push({ key: "g304", label: "Extras · Chapter 304–307", items: CH.filter((c) => c[0] >= 304) });
  return out;
})();

const KEY_LAST = "jwqs_last_chapter";
const KEY_READ = "jwqs_read_chapters";

function loadLast(): number | null {
  try {
    const v = window.localStorage.getItem(KEY_LAST);
    const n = v ? parseInt(v, 10) : NaN;
    return n >= 1 && n <= 307 ? n : null;
  } catch {
    return null;
  }
}
function loadRead(): number[] {
  try {
    const v = window.localStorage.getItem(KEY_READ);
    const arr = v ? (JSON.parse(v) as unknown) : [];
    return Array.isArray(arr) ? arr.filter((x): x is number => typeof x === "number") : [];
  } catch {
    return [];
  }
}
function save(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* penyimpanan tidak tersedia */
  }
}

const SERIF = "Georgia, 'Times New Roman', 'Noto Serif', serif";
const SANS = "'Noto Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

const CSS = [
  ".jq{font-family:" + SANS + ";color:#3b2f2a;background:#fbf6ec;border:1px solid #eadfcb;border-radius:18px;padding:14px 12px 18px;display:flex;flex-direction:column;gap:14px;max-width:100%;overflow-x:hidden;box-sizing:border-box}",
  ".jq *{box-sizing:border-box}",
  ".jq-hero{background:linear-gradient(160deg,#fffaf0 0%,#f6ead6 100%);border:1px solid #e3d2b4;border-radius:16px;padding:18px 16px 16px;text-align:center;box-shadow:0 2px 10px rgba(120,90,50,0.08)}",
  ".jq-kicker{font-size:11px;letter-spacing:2px;color:#9a6b3f;font-weight:700}",
  ".jq-h1{font-family:" + SERIF + ";font-size:30px;line-height:1.15;margin:6px 0 2px;color:#5a3a22;font-weight:700}",
  ".jq-orig{font-family:" + SERIF + ";font-size:15px;color:#7a5a3a;font-style:italic}",
  ".jq-meta{font-size:12.5px;color:#7b6757;margin-top:6px}",
  ".jq-card{background:#fffdf8;border:1px solid #eadfcb;border-radius:14px;padding:12px}",
  ".jq-h2{font-family:" + SERIF + ";font-size:19px;color:#5a3a22;margin:0 0 8px;font-weight:700}",
  ".jq-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
  ".jq-btn{display:flex;align-items:center;justify-content:center;text-align:center;min-height:48px;padding:8px 10px;border-radius:12px;border:1.5px solid #d9c3a0;background:#fdf4e3;color:#5a3a22;text-decoration:none;font-weight:600;font-size:14px;line-height:1.25;overflow-wrap:anywhere}",
  ".jq-btn small{display:block;font-weight:500;font-size:11.5px;color:#8a6a4a}",
  ".jq-cont{display:flex;flex-direction:column;gap:8px}",
  ".jq-contlink{display:flex;align-items:center;gap:10px;min-height:56px;padding:10px 14px;border-radius:12px;background:#7a4b2a;color:#fff8ee;text-decoration:none}",
  ".jq-contlink .t{font-family:" + SERIF + ";font-size:17px;font-weight:700}",
  ".jq-contlink .s{font-size:12.5px;opacity:.9;overflow-wrap:anywhere}",
  ".jq-muted{font-size:13px;color:#7b6757}",
  ".jq-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}",
  ".jq-smallbtn{border:1px solid #d9c3a0;background:#fffdf8;color:#6b4a2e;border-radius:10px;padding:8px 12px;font-size:13px;min-height:40px;cursor:pointer;font-family:inherit}",
  ".jq-input{width:100%;min-height:48px;border:1.5px solid #c9a97c;border-radius:12px;padding:10px 12px;font-size:16px;background:#fffdf8;color:#3b2f2a;font-family:inherit;outline:none}",
  ".jq-prog{height:8px;border-radius:99px;background:#efe3cf;overflow:hidden}",
  ".jq-prog>div{height:100%;background:#a8703f}",
  ".jq-grp{border:1px solid #e6d6bb;border-radius:14px;background:#fffdf8;overflow:hidden}",
  ".jq-grp+.jq-grp{margin-top:8px}",
  ".jq-sum{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:54px;padding:10px 14px;font-family:" + SERIF + ";font-size:17px;font-weight:700;color:#5a3a22;background:#f9efdd}",
  ".jq-sum::-webkit-details-marker{display:none}",
  ".jq-sum .r{font-family:" + SANS + ";font-size:12px;font-weight:600;color:#8a6a4a;white-space:nowrap}",
  ".jq-sum .chev{transition:transform .15s}",
  "details[open]>.jq-sum .chev{transform:rotate(90deg)}",
  ".jq-note{font-size:13px;color:#6b4a2e;background:#fdf4e3;border:1px dashed #d9c3a0;border-radius:12px;padding:9px 12px;text-align:center;line-height:1.4}",
  ".jq-doc{font-size:12px;color:#8a6a4a;padding:8px 14px 4px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
  ".jq-doclink{display:inline-flex;align-items:center;gap:4px;border:1px solid #d9c3a0;background:#fdf4e3;color:#6b4a2e;border-radius:99px;padding:4px 10px;font-size:12px;font-weight:600;text-decoration:none;min-height:30px}",
  ".jq-doclink b{font-weight:700}",
  ".jq-doc a{color:#8a6a4a}",
  ".jq-ch{display:flex;align-items:stretch;border-top:1px solid #f0e5d2}",
  ".jq-ch.hl{background:#fff3cf}",
  ".jq-cha{flex:1 1 auto;min-width:0;display:flex;gap:10px;align-items:flex-start;padding:12px 8px 12px 14px;min-height:56px;text-decoration:none;color:#3b2f2a}",
  ".jq-num{flex:0 0 auto;min-width:38px;font-family:" + SERIF + ";font-weight:700;font-size:16px;color:#9a6b3f;padding-top:1px}",
  ".jq-tt{flex:1 1 auto;min-width:0;font-family:" + SERIF + ";font-size:15.5px;line-height:1.35;overflow-wrap:anywhere}",
  ".jq-tt .done{color:#3f7d4a;font-family:" + SANS + ";font-weight:700;margin-right:4px}",
  ".jq-tt .last{display:inline-block;margin-left:6px;font-family:" + SANS + ";font-size:11px;font-weight:700;color:#fff;background:#a8703f;border-radius:99px;padding:1px 7px;vertical-align:middle}",
  ".jq-alt{display:block;margin-top:6px;font-family:" + SANS + ";font-size:12.5px;font-weight:600;color:#8b3a62}",
  ".jq-mark{flex:0 0 48px;border:none;border-left:1px solid #f0e5d2;background:transparent;font-size:20px;color:#b9a58a;cursor:pointer}",
  ".jq-mark.on{color:#3f7d4a}",
  ".jq-list{display:flex;flex-direction:column;gap:8px}",
  ".jq-item{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border:1px solid #eadfcb;border-radius:12px;background:#fffdf8;text-decoration:none;color:#3b2f2a;min-height:48px}",
  ".jq-item b{font-family:" + SERIF + ";color:#5a3a22}",
  ".jq-item small{color:#7b6757;font-size:12px}",
  ".jq-foot{font-size:12px;color:#7b6757;text-align:center;line-height:1.5}",
  ".jq-foot a{color:#7a4b2a}",
  "@media (max-width:360px){.jq-btns{grid-template-columns:1fr}}",
].join("\n");

function ChapterRow({ c, read, last, hl, onOpen, onToggle }: { c: Ch; read: boolean; last: boolean; hl: boolean; onOpen: (n: number) => void; onToggle: (n: number) => void }) {
  const alt = ALT[c[0]];
  return (
    <div className={"jq-ch" + (hl ? " hl" : "")} id={"bab-" + c[0]}>
      <a className="jq-cha" href={chUrl(c)} target="_blank" rel="noopener noreferrer" onClick={() => onOpen(c[0])}>
        <span className="jq-num">{c[0]}</span>
        <span className="jq-tt">
          {read ? <span className="done">✓</span> : null}
          {"Chapter " + c[0] + ": " + c[1]}
          {last ? <span className="last">terakhir</span> : null}
          {alt ? (
            <span
              className="jq-alt"
              role="link"
              onClick={(e: MouseEvent<HTMLSpanElement>) => {
                e.preventDefault();
                e.stopPropagation();
                window.open(alt.href, "_blank", "noopener");
              }}
            >
              {alt.label} ↗
            </span>
          ) : null}
        </span>
      </a>
      <button type="button" className={"jq-mark" + (read ? " on" : "")} aria-label={(read ? "Tandai belum dibaca: " : "Tandai sudah dibaca: ") + "Chapter " + c[0]} onClick={() => onToggle(c[0])}>
        {read ? "◉" : "○"}
      </button>
    </div>
  );
}

export default function App() {
  const [q, setQ] = useState("");
  const [last, setLast] = useState<number | null>(null);
  const [read, setRead] = useState<number[]>([]);
  const [hl, setHl] = useState<number | null>(null);
  const [openAll, setOpenAll] = useState(false);

  useEffect(() => {
    setLast(loadLast());
    setRead(loadRead());
  }, []);

  const readSet = useMemo(() => new Set(read), [read]);

  const onOpen = (n: number) => {
    setLast(n);
    save(KEY_LAST, String(n));
  };
  const onToggle = (n: number) => {
    setRead((prev) => {
      const next = prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n].sort((a, b) => a - b);
      save(KEY_READ, JSON.stringify(next));
      return next;
    });
  };
  const clearRead = () => {
    setRead([]);
    save(KEY_READ, "[]");
  };

  const query = q.trim().toLowerCase();
  const numMatch = query.match(/^(?:chapter|ch|bab)?\s*(\d{1,3})$/);
  const jumpNum = numMatch ? parseInt(numMatch[1], 10) : null;
  const filtered: Ch[] | null = query
    ? CH.filter((c) => (jumpNum !== null ? c[0] === jumpNum || String(c[0]).startsWith(String(jumpNum)) : ("chapter " + c[0] + ": " + c[1]).toLowerCase().includes(query)))
    : null;

  const jump = () => {
    if (jumpNum === null || jumpNum < 1 || jumpNum > 307) return;
    setHl(jumpNum);
    setQ(String(jumpNum));
    setTimeout(() => {
      const el = document.getElementById("bab-" + jumpNum);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const lastCh = last !== null ? CH[last - 1] : null;
  const nextCh = last !== null && last < 307 ? CH[last] : null;

  return (
    <Page title="Daftar Isi JWQS">
      <style>{CSS}</style>
      <div className="jq">
        <header className="jq-hero">
          <div className="jq-kicker">GOOGLE DRIVE · JWQS TRANSLATIONS</div>
          <div className="jq-h1">Daftar Isi JWQS</div>
          <div className="jq-orig">泾渭情殇 · Jing Wei Qing Shang · Clear and Muddy Loss of Love</div>
          <div className="jq-meta">Chapter 1–303 + Extras 304–307 · 307 chapter · tampilan baca HP (mobilebasic)</div>
        </header>

        <section className="jq-card jq-cont">
          <div className="jq-h2">Lanjutkan membaca</div>
          {lastCh ? (
            <>
              <a className="jq-contlink" href={chUrl(lastCh)} target="_blank" rel="noopener noreferrer" onClick={() => onOpen(lastCh[0])}>
                <span style={{ fontSize: 22 }}>▶</span>
                <span>
                  <span className="t">{"Lanjut baca: Bab " + lastCh[0]}</span>
                  <span className="s" style={{ display: "block" }}>{lastCh[1]}</span>
                </span>
              </a>
              {nextCh ? (
                <a className="jq-btn" href={chUrl(nextCh)} target="_blank" rel="noopener noreferrer" onClick={() => onOpen(nextCh[0])}>
                  {"Chapter berikutnya: Chapter " + nextCh[0]}
                </a>
              ) : null}
            </>
          ) : (
            <div className="jq-muted">Belum ada chapter yang dibuka. Ketuk chapter di bawah untuk mulai.</div>
          )}
          <div className="jq-row">
            <span className="jq-muted">{"Sudah dibaca: " + read.length + " / 307"}</span>
            {read.length ? (
              <button type="button" className="jq-smallbtn" onClick={clearRead}>Hapus tanda baca</button>
            ) : null}
          </div>
          <div className="jq-prog"><div style={{ width: (read.length / 307) * 100 + "%" }} /></div>
        </section>

        <section className="jq-card">
          <div className="jq-h2">Info & Extra</div>
          <div className="jq-btns">
            <a className="jq-btn" href={mb(INFO_ID)} target="_blank" rel="noopener noreferrer"><span>1. Summary - Info - warnings</span></a>
            <a className="jq-btn" href={mb(CHARS_ID)} target="_blank" rel="noopener noreferrer"><span>2. List of characters</span></a>
            <a className="jq-btn" href={mb(EXTRAS_ID)} target="_blank" rel="noopener noreferrer"><span>JWQS EXTRAS CH 304-307</span></a>
            <a className="jq-btn" href={mb(QIXI_ID)} target="_blank" rel="noopener noreferrer"><span>Link to QIXI EXTRA<small>JWQS QIXI PRISON EXTRA</small></span></a>
          </div>
        </section>

        <div className="jq-note">Kalau tidak langsung lompat ke babnya, gulir ke bawah atau buka dokumennya.</div>

        <section className="jq-card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div className="jq-h2">Cari chapter</div>
          <input
            className="jq-input"
            type="text"
            inputMode="search"
            value={q}
            placeholder="Nomor chapter atau kata di judul…"
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              setQ(e.target.value);
              setHl(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") jump();
            }}
          />
          <div className="jq-row">
            <button type="button" className="jq-smallbtn" onClick={jump} disabled={jumpNum === null}>Lompat ke chapter</button>
            {q ? <button type="button" className="jq-smallbtn" onClick={() => { setQ(""); setHl(null); }}>Hapus pencarian</button> : null}
            {!q ? <button type="button" className="jq-smallbtn" onClick={() => setOpenAll((v) => !v)}>{openAll ? "Tutup semua" : "Buka semua"}</button> : null}
          </div>
          {filtered ? <div className="jq-muted">{filtered.length + " hasil"}</div> : null}
        </section>

        <section>
          {filtered ? (
            <div className="jq-grp">
              {filtered.length ? (
                filtered.map((c) => <ChapterRow key={c[0]} c={c} read={readSet.has(c[0])} last={last === c[0]} hl={hl === c[0] || jumpNum === c[0]} onOpen={onOpen} onToggle={onToggle} />)
              ) : (
                <div className="jq-muted" style={{ padding: 14 }}>Tidak ada chapter yang cocok.</div>
              )}
            </div>
          ) : (
            GROUPS.map((g, gi) => {
              const done = g.items.filter((c) => readSet.has(c[0])).length;
              const docNames = Array.from(new Set(g.items.map((c) => DOCS[c[2]][1])));
              const hasLast = last !== null && g.items.some((c) => c[0] === last);
              return (
                <details className="jq-grp" key={g.key + (openAll ? "-o" : "-c")} open={openAll || gi === 0 || hasLast}>
                  <summary className="jq-sum">
                    <span>{g.label}{hasLast ? <span className="jq-tt"><span className="last">terakhir</span></span> : null}</span>
                    <span className="r">{done + "/" + g.items.length + "  "}<span className="chev">›</span></span>
                  </summary>
                  <div className="jq-doc">
                    {docNames.map((dn) => {
                      const d = DOCS.find((x) => x[1] === dn);
                      return d ? (
                        <a key={dn} className="jq-doclink" href={mb(d[0])} target="_blank" rel="noopener noreferrer">
                          <b>Buka dokumen</b>
                          <span>{"· " + dn}</span>
                        </a>
                      ) : null;
                    })}
                  </div>
                  {g.items.map((c) => (
                    <ChapterRow key={c[0]} c={c} read={readSet.has(c[0])} last={last === c[0]} hl={false} onOpen={onOpen} onToggle={onToggle} />
                  ))}
                </details>
              );
            })
          )}
        </section>

        <section className="jq-card">
          <div className="jq-h2">🔞chapters</div>
          <div className="jq-list">
            <a className="jq-item" href={mb(FULL271_ID)} target="_blank" rel="noopener noreferrer" onClick={() => onOpen(271)}>
              <b>JWQS CH 271 [full]</b>
              <small>Chapter 271: Spending a spring night warm behind lotus drapes · DO NOT read past this page if you are under 18</small>
            </a>
            <a className="jq-item" href={mb(BONUS279_ID)} target="_blank" rel="noopener noreferrer">
              <b>JWQS CH 279 [bonus]</b>
              <small>Bonus after Chapter 279 · DO NOT read past this page if you are under 18</small>
            </a>
            <a className="jq-item" href={SUBFOLDER} target="_blank" rel="noopener noreferrer">
              <b>🔞chapters</b>
              <small>Folder di Google Drive</small>
            </a>
          </div>
        </section>

        <footer className="jq-foot">
          <div>Sumber: <a href={FOLDER} target="_blank" rel="noopener noreferrer">JWQS Translations · Google Drive</a> · <a href={mb(QIXI_NOTE_ID)} target="_blank" rel="noopener noreferrer">Link to QIXI EXTRA</a></div>
          <div>Halaman ini hanya daftar isi berisi tautan ke Google Docs; isi novel tidak disalin.</div>
        </footer>
      </div>
    </Page>
  );
}
