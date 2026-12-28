// Saved games keep the original 'spoor.v1' key in game.js so nobody loses progress.
// Species, places, seasons and weather. Edit numbers here to rebalance the hunts.
// H shoulder height, L body length, D body depth, W half width (metres). nl/na/nr neck length, angle, radius.
// hl/hr head length, radius. lr leg radius. trk track shape, ts track size. spd top speed, wary 0.5 calm to 1.4 jumpy.
const SPECIES = {
  elk:{fur:.022,saddle:'#8a6a45',n:'Elk',H:1.5,L:1.75,D:.74,W:.27,nl:.78,na:48,nr:.22,hl:.44,hr:.125,lr:.05,tail:.14,ear:.2,horn:'elk',c:'#a88355',b:'#7d5d3d',l:'#4b3526',f:'#5b4029',m:'#4f3623',r:'#e3cda0',trk:'cloven',ts:.17,spd:12,wary:1,herd:4},
  muley:{saddle:'#7d6650',n:'Mule deer',H:1.02,L:1.2,D:.48,W:.17,nl:.5,na:52,nr:.12,hl:.31,hr:.082,lr:.03,tail:.18,ear:.25,horn:'muley',c:'#9b8064',b:'#cfc0a6',l:'#927657',f:'#b9a68c',r:'#efe6d4',trk:'cloven',ts:.12,spd:12,wary:1.05,herd:3},
  whitetail:{saddle:'#7d5434',n:'Whitetail deer',H:.98,L:1.18,D:.47,W:.165,nl:.5,na:54,nr:.12,hl:.3,hr:.08,lr:.028,tail:.28,ear:.17,horn:'whitetail',c:'#a5734a',b:'#efe5d2',l:'#9a6b45',f:'#8f6442',r:'#a5734a',trk:'cloven',ts:.11,spd:12.5,wary:1.2,herd:2},
  bighorn:{n:'Bighorn sheep',H:1.02,L:1.3,D:.55,W:.21,nl:.42,na:46,nr:.17,hl:.31,hr:.1,lr:.038,tail:.08,ear:.09,horn:'ram',c:'#8a6a4c',b:'#cbb698',l:'#5e4632',f:'#a68a6a',r:'#efe7d8',trk:'cloven',ts:.11,spd:10,wary:.95,herd:4},
  dall:{n:'Dall sheep',H:.98,L:1.25,D:.54,W:.2,nl:.42,na:46,nr:.17,hl:.3,hr:.1,lr:.036,tail:.08,ear:.09,horn:'ram',c:'#ece6d8',b:'#dcd3c0',l:'#d8cfbc',f:'#efe9dc',trk:'cloven',ts:.11,spd:10,wary:.95,herd:4},
  moose:{heavy:1,n:'Moose',H:1.95,L:2.15,D:.86,W:.31,nl:.62,na:26,nr:.27,hl:.68,hr:.15,lr:.058,tail:.08,ear:.24,horn:'moose',hump:.2,bell:1,c:'#46342a',b:'#33261f',l:'#8d7a66',f:'#4d3a2e',trk:'cloven',ts:.2,spd:11,wary:.7,herd:1},
  caribou:{beard:1,n:'Caribou',H:1.2,L:1.5,D:.6,W:.22,nl:.55,na:34,nr:.17,hl:.4,hr:.1,lr:.042,tail:.12,ear:.13,horn:'caribou',both:1,c:'#7a6250',b:'#d9cdb8',l:'#574436',f:'#6a5444',m:'#e6dccb',r:'#efe8da',trk:'caribou',ts:.16,spd:12,wary:.8,herd:6},
  blackbear:{n:'Black bear',H:.92,L:1.35,D:.62,W:.27,nl:.26,na:18,nr:.24,hl:.36,hr:.15,lr:.085,tail:.06,ear:.1,round:1,c:'#24201f',b:'#1d1a19',l:'#1f1b1a',f:'#2a2523',muz:'#8d6a48',trk:'bear',ts:.2,spd:11,wary:.85,herd:1},
  brownbear:{n:'Brown bear',H:1.25,L:1.85,D:.84,W:.38,nl:.36,na:14,nr:.33,hl:.46,hr:.2,lr:.12,tail:.07,ear:.12,round:1,hump:.17,c:'#6d4a2d',b:'#523620',l:'#442c1b',f:'#7d5937',muz:'#94714d',trk:'bear',ts:.29,spd:11.5,wary:.6,herd:1},
  turkey:{n:'Wild turkey',bird:1,H:.62,L:.6,D:.36,W:.16,nl:.34,lr:.014,tail:.42,c:'#3f2c1f',b:'#6b4a2c',l:'#b06a55',f:'#7fa3b5',wat:'#c4342b',trk:'bird',ts:.13,spd:7.5,wary:1.3,herd:4},
  grouse:{n:'Sharp-tailed grouse',bird:1,H:.3,L:.32,D:.2,W:.085,nl:.1,lr:.009,tail:.14,c:'#94774f',b:'#e0d2b4',l:'#a08a62',f:'#a98c62',trk:'bird',ts:.075,spd:9,wary:1,herd:5},
  guinea:{n:'Guineafowl',bird:1,H:.44,L:.4,D:.28,W:.13,nl:.14,lr:.012,tail:.1,c:'#3c4048',b:'#4a4f58',l:'#3a3a3c',f:'#3f7fb0',wat:'#b53a2c',spot:1,trk:'bird',ts:.09,spd:7,wary:1,herd:5},
  hare:{n:'Snowshoe hare',stub:1,hop:1,H:.23,L:.38,D:.18,W:.075,nl:.05,na:40,nr:.05,hl:.12,hr:.045,lr:.018,tail:.04,ear:.1,tall:1,rump:1.22,c:'#8a6c4e',b:'#e6dfd2',l:'#a08565',f:'#8a6c4e',winter:'#f1efe9',trk:'hare',ts:.13,spd:10,wary:1,herd:2},
  cottontail:{n:'Cottontail rabbit',stub:1,hop:1,H:.2,L:.33,D:.165,W:.07,nl:.04,na:40,nr:.05,hl:.11,hr:.043,lr:.015,tail:.055,ear:.08,tall:1,rump:1.22,c:'#93795a',b:'#efe8da',l:'#a88d69',f:'#93795a',r:'#fbf8f0',trk:'hare',ts:.1,spd:9,wary:.9,herd:3},
  jack:{n:'Jackrabbit',stub:1,hop:1,H:.3,L:.46,D:.19,W:.08,nl:.07,na:46,nr:.05,hl:.13,hr:.045,lr:.017,tail:.07,ear:.17,tall:1,rump:1.2,c:'#a18a69',b:'#efe7d6',l:'#a89270',f:'#a18a69',trk:'hare',ts:.13,spd:14,wary:1.1,herd:2},
  coyote:{fur:.018,saddle:'#5f513e',n:'Coyote',dog:1,H:.58,L:.78,D:.27,W:.1,nl:.26,na:36,nr:.085,hl:.26,hr:.075,lr:.024,tail:.4,ear:.12,c:'#94805f',b:'#d6c6a6',l:'#a5834f',f:'#a3885d',trk:'canine',ts:.09,spd:13,wary:1.25,herd:1},
  wolf:{fur:.03,saddle:'#4a4743',n:'Gray wolf',dog:1,H:.8,L:1.05,D:.38,W:.14,nl:.34,na:32,nr:.13,hl:.33,hr:.1,lr:.034,tail:.48,ear:.12,c:'#737270',b:'#cfc9bd',l:'#b3a994',f:'#8d8a84',trk:'canine',ts:.14,spd:13,wary:1.1,herd:3},
  fox:{n:'Red fox',dog:1,H:.38,L:.56,D:.2,W:.075,nl:.18,na:38,nr:.06,hl:.19,hr:.055,lr:.016,tail:.42,ear:.11,c:'#c1622a',b:'#efe4d2',l:'#2c211c',f:'#c96a30',tip:'#f5efe2',trk:'canine',ts:.07,spd:12,wary:1.2,herd:1},
  arcticfox:{n:'Arctic fox',dog:1,H:.31,L:.5,D:.21,W:.08,nl:.14,na:34,nr:.065,hl:.15,hr:.055,lr:.017,tail:.36,ear:.06,c:'#8c8070',b:'#d8cfbe',l:'#7a6e60',f:'#8c8070',winter:'#f4f2ec',trk:'canine',ts:.07,spd:11,wary:.8,herd:1},
  raccoon:{n:'Raccoon',H:.28,L:.5,D:.23,W:.1,nl:.08,na:24,nr:.08,hl:.17,hr:.07,lr:.022,tail:.32,ear:.055,round:1,c:'#6f6a64',b:'#8a837a',l:'#3a3533',f:'#cfc8bd',mask:1,ringtail:1,trk:'hand',ts:.09,spd:6,wary:.8,herd:2},
  pronghorn:{n:'Pronghorn',H:.92,L:1.15,D:.46,W:.17,nl:.46,na:52,nr:.11,hl:.31,hr:.085,lr:.024,tail:.08,ear:.14,horn:'prong',c:'#b98950',b:'#f3ece0',l:'#c89c66',f:'#5b4632',r:'#fbf7ef',throat:1,trk:'cloven',ts:.11,spd:16,wary:1.2,herd:4},
  bison:{beard:1,skirt:0,fur:.045,heavy:1,n:'Bison',H:1.75,L:2.3,D:1.0,W:.4,nl:.5,na:-14,nr:.33,hl:.6,hr:.21,lr:.075,tail:.45,ear:.1,horn:'bison',both:1,hump:.3,rump:.82,c:'#6b4a30',b:'#4b3423',l:'#33241b',f:'#35261d',m:'#3a291e',fore:'#4a3323',trk:'round2',ts:.2,spd:11,wary:.4,herd:4},
  impala:{lean:1,n:'Impala',H:.9,L:1.08,D:.4,W:.145,nl:.46,na:56,nr:.095,hl:.27,hr:.07,lr:.022,tail:.24,ear:.15,horn:'lyre',c:'#b5713b',b:'#f4ebdc',l:'#c08a55',f:'#b5713b',r:'#efe0c8',mid:'#cf9a66',trk:'cloven',ts:.1,spd:14,wary:1.1,herd:6},
  kudu:{n:'Greater kudu',H:1.42,L:1.6,D:.64,W:.2,nl:.72,na:54,nr:.15,hl:.4,hr:.1,lr:.036,tail:.35,ear:.25,horn:'kudu',c:'#978370',b:'#82705f',l:'#a98f6e',f:'#6d5b4c',stripes:'thin',mane:1,trk:'cloven',ts:.14,spd:12,wary:1.1,herd:3},
  warthog:{n:'Warthog',H:.72,L:1.12,D:.45,W:.18,nl:.16,na:8,nr:.18,hl:.42,hr:.12,lr:.034,tail:.38,uptail:1,ear:.11,horn:'tusk',both:1,c:'#736459',b:'#6a5a4e',l:'#665649',f:'#6e5e52',mane:1,trk:'cloven',ts:.1,spd:11,wary:.95,herd:3},
  buffalo:{heavy:1,n:'Cape buffalo',H:1.55,L:2.1,D:.92,W:.37,nl:.42,na:8,nr:.3,hl:.52,hr:.19,lr:.078,tail:.6,ear:.24,horn:'buffalo',both:1,c:'#38322f',b:'#2f2a27',l:'#2d2826',f:'#322c29',trk:'round2',ts:.21,spd:11,wary:.65,herd:5},
  wildebeest:{beard:1,n:'Blue wildebeest',H:1.35,L:1.7,D:.68,W:.22,nl:.46,na:20,nr:.2,hl:.5,hr:.115,lr:.04,tail:.6,ear:.15,horn:'gnu',both:1,rump:.88,c:'#6b6a6d',b:'#5f5c5d',l:'#7a6650',f:'#2e2a2a',m:'#4f4c4e',mane:1,stripes:'fore',trk:'cloven',ts:.14,spd:13,wary:.9,herd:6},
  zebra:{tuck:.4,n:'Plains zebra',H:1.32,L:1.7,D:.68,W:.25,nl:.62,na:46,nr:.17,hl:.44,hr:.115,lr:.045,tail:.5,ear:.16,mane:1,c:'#efeadf',b:'#efeadf',l:'#efeadf',f:'#efeadf',stripes:'zebra',trk:'equid',ts:.14,spd:13,wary:.95,herd:4},
  giraffe:{n:'Giraffe',H:3,L:2.1,D:1.05,W:.36,nl:2.05,na:66,nr:.27,hl:.6,hr:.14,lr:.085,tail:.8,ear:.2,horn:'ossi',both:1,rump:.84,mane:1,c:'#a4652f',b:'#e8d3aa',l:'#e4cfa8',f:'#c7a06b',patches:1,trk:'round2',ts:.28,spd:11,wary:.5,herd:2},
  elephant:{n:'Elephant',H:3,L:3.3,D:1.75,W:.72,nl:.45,na:12,nr:.62,hl:.95,hr:.5,lr:.24,tail:1.1,horn:'elephant',both:1,c:'#77716c',b:'#6c6661',l:'#6c6661',f:'#7a746f',trk:'pad',ts:.46,spd:8,wary:.35,herd:3},
  tiger:{n:'Tiger',cat:1,H:.98,L:1.5,D:.5,W:.2,nl:.3,na:26,nr:.19,hl:.32,hr:.15,lr:.062,tail:.95,ear:.09,c:'#d5782c',b:'#f3e9d8',l:'#d5813a',f:'#dc8636',muz:'#f5eee0',pat:'tiger',trk:'cat',ts:.15,spd:14,wary:.9,herd:1},
  lion:{n:'Lion',cat:1,H:1.05,L:1.5,D:.52,W:.2,nl:.32,na:28,nr:.19,hl:.34,hr:.15,lr:.064,tail:.9,ear:.09,tuft:1,ruff:'#5e3a1e',c:'#c79a5c',b:'#e2c897',l:'#c99f66',f:'#cda268',muz:'#e9d7b2',trk:'cat',ts:.14,spd:14,wary:.75,herd:3},
  leopard:{n:'Leopard',cat:1,H:.66,L:1.1,D:.34,W:.13,nl:.22,na:26,nr:.12,hl:.23,hr:.1,lr:.042,tail:.8,ear:.055,c:'#d2a158',b:'#f1e6cd',l:'#d0a463',f:'#d2a561',muz:'#f1e6cd',pat:'spots',trk:'cat',ts:.1,spd:14,wary:1.15,herd:1},
  cheetah:{lean:1,n:'Cheetah',cat:1,H:.82,L:1.14,D:.34,W:.115,nl:.28,na:36,nr:.1,hl:.2,hr:.085,lr:.03,tail:.75,ear:.05,c:'#dcb26c',b:'#f5ecd8',l:'#dab673',f:'#dcb571',muz:'#f3e8d0',pat:'spots',trk:'cat',ts:.09,spd:19,wary:1.1,herd:2},
  cougar:{n:'Mountain lion',cat:1,H:.7,L:1.15,D:.35,W:.13,nl:.24,na:28,nr:.11,hl:.23,hr:.095,lr:.042,tail:.8,ear:.06,c:'#b18a62',b:'#e7d9c2',l:'#b08c66',f:'#ae8961',muz:'#eee3d0',trk:'cat',ts:.1,spd:14,wary:1.25,herd:1},
  polarbear:{n:'Polar bear',H:1.35,L:2.15,D:.88,W:.38,nl:.62,na:16,nr:.31,hl:.5,hr:.18,lr:.13,tail:.08,ear:.09,round:1,c:'#efe9d8',b:'#e2d9c3',l:'#e8e0cc',f:'#f0eada',trk:'bear',ts:.32,spd:11,wary:.55,herd:1},
  muskox:{skirt:1,fur:.06,heavy:1,n:'Musk ox',H:1.35,L:1.9,D:.95,W:.38,nl:.42,na:-10,nr:.29,hl:.5,hr:.165,lr:.06,tail:.08,ear:.09,horn:'gnu',both:1,hump:.12,c:'#4a372a',b:'#35271d',l:'#b3a58f',f:'#3d2d22',trk:'round2',ts:.17,spd:9,wary:.45,herd:5},
  gazelle:{lean:1,n:"Thomson's gazelle",H:.64,L:.82,D:.29,W:.1,nl:.32,na:56,nr:.065,hl:.2,hr:.052,lr:.016,tail:.16,ear:.11,horn:'lyre',both:1,c:'#c48a4c',b:'#f8f3e8',l:'#cd9c62',f:'#c48a4c',r:'#f6f0e4',side:1,trk:'cloven',ts:.075,spd:16,wary:1.15,herd:6},
  hyena:{n:'Spotted hyena',dog:1,H:.82,L:1.02,D:.42,W:.15,nl:.36,na:30,nr:.16,hl:.3,hr:.11,lr:.04,tail:.28,ear:.09,rump:.86,c:'#a08a69',b:'#a99474',l:'#7d6a52',f:'#5d4d3e',pat:'spots',trk:'canine',ts:.11,spd:12,wary:.8,herd:3},
  chital:{n:'Chital deer',H:.9,L:1.12,D:.43,W:.15,nl:.48,na:54,nr:.105,hl:.28,hr:.074,lr:.025,tail:.24,ear:.16,horn:'muley',c:'#b8743c',b:'#f3e9d8',l:'#b98350',f:'#9f6a3d',r:'#d9b58a',pat:'fawn',trk:'cloven',ts:.1,spd:13,wary:1.1,herd:5},
  boar:{fur:.025,n:'Wild boar',H:.85,L:1.3,D:.52,W:.19,nl:.2,na:6,nr:.22,hl:.44,hr:.13,lr:.036,tail:.22,ear:.12,horn:'tusk',both:1,mane:1,c:'#3f3630',b:'#352d28',l:'#2a2420',f:'#463b34',trk:'cloven',ts:.1,spd:11,wary:.9,herd:3},
  skunk:{n:'Striped skunk',H:.2,L:.38,D:.17,W:.075,nl:.05,na:16,nr:.06,hl:.12,hr:.045,lr:.018,tail:.34,plume:1,ear:.022,round:1,c:'#1a1819',b:'#1a1819',l:'#1a1819',f:'#1a1819',topstripe:1,trk:'hand',ts:.06,spd:4,wary:.5,herd:1},
  squirrel:{n:'Gray squirrel',stub:1,hop:1,H:.13,L:.23,D:.1,W:.045,nl:.03,na:40,nr:.032,hl:.075,hr:.03,lr:.011,tail:.24,plume:1,ear:.026,round:1,rump:1.15,c:'#83817c',b:'#efece4',l:'#8d857a',f:'#8a857c',trk:'hare',ts:.065,spd:8,wary:1.1,herd:3},
  possum:{n:'Opossum',H:.23,L:.44,D:.19,W:.08,nl:.05,na:10,nr:.07,hl:.17,hr:.05,lr:.018,tail:.36,rat:1,ear:.032,round:1,c:'#9d9a94',b:'#c4c0b8',l:'#3a3634',f:'#f0ece2',trk:'hand',ts:.07,spd:4,wary:.5,herd:1},
  hippo:{n:'Hippo',hippo:1,aq:1,H:1.42,L:2.5,D:1.12,W:.56,nl:.34,na:4,nr:.42,hl:.78,hr:.3,lr:.13,tail:.3,ear:.1,c:'#6d5a56',b:'#a87c70',l:'#6a5753',f:'#705c57',trk:'pad',ts:.27,spd:8,wary:.4,herd:4},
  rhino:{n:'White rhino',pach:1,heavy:1,hump:.16,H:1.72,L:2.8,D:1.18,W:.5,nl:.5,na:-6,nr:.42,hl:.98,hr:.28,wm:.75,lr:.135,tail:.6,ear:.24,horn:'rhino',both:1,c:'#7f7a74',b:'#77706a',l:'#78736d',f:'#7e7973',trk:'pad',ts:.29,spd:11,wary:.6,herd:2},
  crocodile:{n:'Crocodile',croc:1,aq:1,H:.44,L:1.9,D:.42,W:.32,nl:.3,na:-4,nr:.18,hl:.68,hr:.17,lr:.05,tail:2.0,ear:.01,c:'#5c5b3d',b:'#c3b685',l:'#55543a',f:'#5a5a3e',trk:'hand',ts:.22,spd:7,wary:.55,herd:2},
  gemsbok:{n:'Gemsbok',H:1.2,L:1.5,D:.62,W:.2,nl:.52,na:40,nr:.16,hl:.4,hr:.1,lr:.034,tail:.6,tailc:'#1c1816',ear:.18,horn:'oryx',both:1,side:1,sidey:.22,mane:1,maneh:.05,c:'#a39382',b:'#f1ebe0',l:'#f1ebe0',f:'#efe8dc',trk:'cloven',ts:.13,spd:13,wary:1.05,herd:5},
  eland:{n:'Eland',heavy:1,H:1.6,L:2.05,D:.84,W:.3,nl:.6,na:36,nr:.23,hl:.46,hr:.125,lr:.05,tail:.6,ear:.2,horn:'eland',both:1,dewlap:1,mane:1,maneh:.06,c:'#b18a5c',b:'#c8a67a',l:'#a9855a',f:'#9f7c52',trk:'cloven',ts:.16,spd:11,wary:1.05,herd:5},
  bobcat:{n:'Bobcat',cat:1,H:.5,L:.76,D:.25,W:.095,nl:.16,na:28,nr:.085,hl:.17,hr:.075,lr:.03,tail:.13,ear:.065,lynxear:1,c:'#a1805a',b:'#ece1cc',l:'#a5875f',f:'#a68760',muz:'#efe6d6',pat:'spots',trk:'cat',ts:.07,spd:12,wary:1.25,herd:1},
  lynx:{n:'Canada lynx',cat:1,H:.58,L:.8,D:.27,W:.105,nl:.17,na:28,nr:.1,hl:.18,hr:.085,lr:.038,tail:.1,ear:.075,lynxear:1,fur:.022,c:'#9b9082',b:'#e6dfd2',l:'#a99d8c',f:'#a3988a',muz:'#efe9de',trk:'cat',ts:.1,spd:12,wary:1.2,herd:1},
  wolverine:{n:'Wolverine',round:1,claw:1,H:.42,L:.78,D:.3,W:.13,nl:.13,na:12,nr:.11,hl:.2,hr:.085,lr:.036,tail:.26,dog:1,ear:.04,fur:.026,vee:'#c09a62',c:'#3a2a1e',b:'#2a1e16',l:'#1f1611',f:'#4a382a',trk:'bear',ts:.11,spd:9,wary:.8,herd:1},
  javelina:{n:'Javelina',H:.52,L:.86,D:.34,W:.13,nl:.1,na:4,nr:.14,hl:.29,hr:.095,lr:.022,tail:.03,ear:.075,horn:'tusk',hs:.35,both:1,mane:2,maneh:.07,fur:.018,c:'#5d564d',b:'#4d463f',l:'#3c3631',f:'#6a6258',trk:'cloven',ts:.06,spd:10,wary:.85,herd:6},
  mgoat:{n:'Mountain goat',H:.98,L:1.35,D:.62,W:.23,nl:.34,na:30,nr:.18,hl:.32,hr:.095,lr:.045,tail:.1,ear:.11,horn:'goat',both:1,hump:.08,beard:1,skirt:1,fur:.05,mane:2,maneh:.08,c:'#ece7da',b:'#e2dbca',l:'#e6dfcf',f:'#ece6d8',trk:'cloven',ts:.11,spd:9,wary:.9,herd:4},
  badger:{n:'Badger',round:1,claw:1,badge:1,H:.27,L:.62,D:.25,W:.14,nl:.07,na:4,nr:.09,hl:.17,hr:.065,lr:.03,tail:.13,ear:.03,fur:.018,c:'#8b8376',b:'#4a423a',l:'#1f1a17',f:'#efeae0',trk:'hand',ts:.075,spd:6,wary:.8,herd:1},
  porcupine:{n:'Porcupine',stub:1,round:1,quill:1,H:.33,L:.58,D:.28,W:.13,nl:.05,na:6,nr:.09,hl:.14,hr:.06,lr:.027,tail:.2,ear:.02,fur:.02,c:'#3a3028',b:'#2a221c',l:'#241d18',f:'#3d322a',trk:'hand',ts:.075,spd:3,wary:.45,herd:1},
  beaver:{n:'Beaver',stub:1,round:1,aq:1,flat:1,H:.32,L:.68,D:.32,W:.17,nl:.05,na:4,nr:.12,hl:.17,hr:.08,lr:.03,tail:.32,ear:.024,c:'#5b3c25',b:'#6b4c33',l:'#3a281c',f:'#64442c',trk:'hand',ts:.1,spd:4,wary:1,herd:2},
  pheasant:{n:'Ring-necked pheasant',bird:1,H:.35,L:.42,D:.22,W:.095,nl:.14,lr:.009,tail:.2,tailm:.5,cheek:'#b8241c',wingtip:'#8a6a44',bill:'#d8cfa8',c:'#b8702c',b:'#6b4a2c',l:'#8d867a',f:'#113f38',tcol:'#a98450',trk:'bird',ts:.08,spd:11,wary:1.15,herd:4},
  quail:{n:"Gambel's quail",bird:1,H:.21,L:.21,D:.135,W:.062,nl:.05,lr:.006,tail:.07,crest:1,bill:'#2a2622',c:'#7d7365',b:'#d9c7a4',l:'#6b6358',f:'#7a4a2e',tcol:'#77808a',trk:'bird',ts:.05,spd:9,wary:1,herd:7},
  duck:{n:'Mallard',bird:1,aq:1,H:.3,L:.42,D:.19,W:.095,nl:.13,lr:.009,tail:.09,beak:'duck',bill:'#c9a63a',wingtip:'#2f4f8f',c:'#8f8a80',b:'#d9d4c8',l:'#d9702a',f:'#0f4a33',tcol:'#d8d2c4',trk:'bird',ts:.07,spd:14,wary:1.15,herd:6},
  goose:{n:'Canada goose',bird:1,aq:1,H:.52,L:.6,D:.28,W:.14,nl:.36,hr:.043,lr:.013,tail:.13,beak:'duck',bill:'#141210',c:'#7a6853',b:'#ece4d4',l:'#1e1b18',f:'#15130f',tcol:'#1a1714',trk:'bird',ts:.11,spd:13,wary:1.1,herd:7},
  redstag:{n:'Red stag',H:1.28,L:1.5,D:.62,W:.225,nl:.62,na:48,nr:.18,hl:.38,hr:.1,lr:.042,tail:.14,ear:.19,horn:'elk',hs:.82,c:'#96552c',b:'#a98a68',l:'#7a4a2c',f:'#7f5636',m:'#5f3a22',r:'#d9b98c',trk:'cloven',ts:.14,spd:12,wary:1.05,herd:4},
  ibex:{n:'Alpine ibex',H:.92,L:1.25,D:.54,W:.21,nl:.36,na:42,nr:.15,hl:.29,hr:.09,lr:.04,tail:.12,ear:.1,horn:'ibex',c:'#8d765c',b:'#d9ccb6',l:'#4d3d30',f:'#8a745c',trk:'cloven',ts:.1,spd:10,wary:.9,herd:4},
  wbuffalo:{n:'Water buffalo',heavy:1,H:1.6,L:2.2,D:.95,W:.38,nl:.46,na:8,nr:.29,hl:.54,hr:.18,lr:.075,tail:.6,ear:.22,horn:'wbuff',both:1,sock:'#a59c8e',c:'#4c4845',b:'#45413e',l:'#6d665d',f:'#47433f',trk:'round2',ts:.22,spd:10,wary:.65,herd:5},
  kangaroo:{n:'Red kangaroo',hop:1,roo:1,H:1.2,L:1.1,D:.42,W:.17,nl:.3,na:60,nr:.07,hl:.24,hr:.068,wm:.55,lr:.03,tail:.9,ear:.15,c:'#a8623a',b:'#e6d3ba',l:'#b98a66',f:'#a87450',trk:'hare',ts:.24,spd:14,wary:1.05,herd:5},
  jaguar:{n:'Jaguar',cat:1,H:.72,L:1.2,D:.41,W:.165,nl:.22,na:24,nr:.155,hl:.27,hr:.125,lr:.052,tail:.62,ear:.055,c:'#cf9648',b:'#f1e6cd',l:'#cc9850',f:'#cf9b52',muz:'#f3ead6',pat:'spots',trk:'cat',ts:.12,spd:13,wary:.95,herd:1},
};

const PLACES = {
  adk:{n:'Adirondack hardwoods',where:'New York',kind:'Big and small game',animals:['whitetail','blackbear','moose','coyote','turkey','fox','hare','raccoon','possum','skunk','squirrel','bobcat','porcupine','beaver','duck','goose'],amp:9,sc:70,backdrop:'hills',
    flora:{hardwood:560,pine:190,fern:260,thorn:150,rock:70,log:60},grass:.9,seasons:['autumn','winter','spring','summer'],
    pal:{autumn:['#6d553a','#7f6540','#94794a'],winter:['#e9eef2','#d4dfe8','#b3a48a'],spring:['#5a6340','#6d6343','#76874c'],summer:['#485836','#59603a','#5d7a40']}},
  rocky:{n:'Rocky Mountains',where:'Colorado',kind:'Big game',animals:['elk','muley','bighorn','moose','blackbear','cougar','coyote','fox','hare','mgoat','lynx','wolverine'],amp:20,sc:95,backdrop:'peaks',
    flora:{pine:470,aspen:210,rock:150,log:26,sage:120},grass:1,seasons:['autumn','winter','spring','summer'],
    pal:{autumn:['#94834f','#7d7448','#b99a52'],winter:['#eef2f5','#d5e0ea','#b9a981'],spring:['#6f7f48','#85804f','#8fae55'],summer:['#5f6f45','#74734b','#788d50']}},
  tundra:{n:'Alaska tundra',where:'Brooks Range',kind:'Big game',animals:['caribou','moose','brownbear','dall','wolf','blackbear','fox','hare','lynx','wolverine','beaver','goose'],amp:12,sc:110,backdrop:'peaks',
    flora:{spruce:130,sage:420,rock:210},grass:1,seasons:['autumn','winter','spring','summer'],
    pal:{autumn:['#73503c','#806a45','#9a6b45'],winter:['#eaf0f5','#cfdce8','#a89f8c'],spring:['#76784a','#8b8559','#8c9a58'],summer:['#5d7446','#7e8452','#7f9c54']}},
  arctic:{n:'Arctic coast',where:'Nunavut',kind:'Big game',animals:['polarbear','muskox','caribou','wolf','arcticfox','hare'],amp:7,sc:80,backdrop:'low',
    flora:{ice:190,rock:120},grass:.35,seasons:['winter','summer'],
    pal:{winter:['#edf3f7','#cddde9','#a9a595'],summer:['#80795c','#6f6d5a','#a39a68']}},
  savanna:{n:'East African savanna',where:'Tanzania',kind:'Safari',animals:['lion','leopard','cheetah','gazelle','wildebeest','buffalo','zebra','giraffe','elephant','hyena','warthog','rhino','hippo','crocodile','eland'],amp:5,sc:100,backdrop:'low',warm:1,
    flora:{acacia:95,thorn:120,rock:70,mound:26},grass:1.7,seasons:['dry','wet'],
    pal:{dry:['#c9a45a','#b98a45','#dcbc6c'],wet:['#7f8a43','#97894a','#8fae4c']}},
  bush:{n:'Limpopo bushveld',where:'South Africa',kind:'Safari',animals:['kudu','impala','warthog','wildebeest','buffalo','zebra','giraffe','elephant','leopard','guinea','gemsbok','eland','rhino','hippo','crocodile'],amp:4,sc:90,backdrop:'low',warm:1,
    flora:{acacia:170,thorn:330,rock:60,mound:36},grass:1.2,seasons:['dry','wet'],
    pal:{dry:['#c79a58','#b3763f','#dcb765'],wet:['#8a8343','#a8703e','#8fa645']}},
  terai:{n:'Terai forest',where:'Northern India',kind:'Safari',animals:['tiger','leopard','chital','boar','elephant','wbuffalo','porcupine'],amp:6,sc:75,backdrop:'hills',warm:1,
    flora:{hardwood:330,bamboo:120,fern:230,thorn:80,rock:40,log:26},grass:1.7,seasons:['dry','wet'],
    pal:{dry:['#a98a4c','#8f7440','#c9a95a'],wet:['#4a5b34','#5c6239','#647f3e']}},
  prairie:{n:'Dakota grassland',where:'South Dakota',kind:'Small game',animals:['cottontail','jack','grouse','turkey','coyote','pronghorn','muley','bison','fox','skunk','raccoon','pheasant','badger','duck','goose'],amp:7,sc:85,backdrop:'low',
    flora:{cottonwood:80,sage:360,rock:50},grass:1.7,seasons:['autumn','winter','spring','summer'],
    pal:{autumn:['#b8965a','#9c7f4b','#d0ab61'],winter:['#eceff1','#d6dfe6','#c9b58a'],spring:['#7d9148','#8f8b52','#9bb556'],summer:['#83884f','#968a58','#a0a360']}},
  alps:{n:'High Alps',where:'Austria',kind:'Big game',animals:['redstag','ibex','boar','fox','badger','hare'],amp:20,sc:100,backdrop:'peaks',
    flora:{spruce:200,pine:240,rock:200,hardwood:60,sage:90},grass:1.2,seasons:['autumn','winter','spring','summer'],
    pal:{autumn:['#83794a','#7c6e45','#a8965a'],winter:['#eef2f5','#d5e0ea','#b9a981'],spring:['#66803f','#7b8048','#8aad52'],summer:['#587a3a','#6e7d42','#7ba04a']}},
  sonora:{n:'Sonoran desert',where:'Arizona',kind:'Desert',animals:['javelina','muley','bighorn','cougar','bobcat','coyote','jack','quail'],amp:9,sc:80,backdrop:'hills',warm:1,dry:1,
    flora:{cactus:150,thorn:190,sage:380,rock:190},grass:.45,seasons:['dry','spring'],
    pal:{dry:['#b98f63','#a87c55','#c9ac74'],spring:['#ad8a5e','#9a8154','#a9ab5c']}},
  pantanal:{n:'Pantanal wetlands',where:'Brazil',kind:'Big game',animals:['jaguar','cougar','boar','wbuffalo','duck'],amp:3,sc:80,backdrop:'low',warm:1,
    flora:{palm:130,hardwood:170,fern:200,thorn:90,log:26},grass:1.8,seasons:['wet','dry'],
    pal:{wet:['#54692f','#6b7038','#74993f'],dry:['#998a4c','#8a7541','#bba75a']}},
  topend:{n:'The Top End',where:'Northern Australia',kind:'Big game',animals:['kangaroo','wbuffalo','boar','crocodile','duck'],amp:4,sc:90,backdrop:'low',warm:1,
    flora:{gum:210,palm:40,thorn:120,rock:80,mound:60},grass:1.6,seasons:['dry','wet'],
    pal:{dry:['#b8703f','#a35c33','#cfae62'],wet:['#8a7a40','#9a5f38','#93aa4c']}},
};
const SEASONS = {autumn:'Autumn',winter:'Winter',spring:'Spring',summer:'Summer',dry:'Dry season',wet:'Green season'};
const WEATHERS = {clear:'Clear',wind:'Windy',fog:'Fog',rain:'Rain',snow:'Snow'};
const TIMES = {dawn:'Dawn',day:'Midday',dusk:'Dusk'};
function weathersFor(place, season){
  const w=['clear','wind','fog'];
  if(season!=='winter'&&season!=='dry') w.push('rain');
  if(season==='winter'||(place==='tundra'||place==='rocky')&&(season==='autumn'||season==='spring')) w.push('snow');
  return w;
}
const RULES = {heart:100,lung:40,head:15,body:10,leg:5,recoverHeart:50,recoverOther:20,finish:60,miss:-25,wrong:-100,limit:300,goal:5};

// How much energy each size of animal calls for, in foot-pounds: [name, bullets, arrows].
// At the full figure a heart shot is a quick takedown; from 45% of it the shot is marginal; below that it won't reach.
const SIZE = {small:['small game',60,20],mid:['predator-sized game',300,25],deer:['deer-sized game',1000,40],large:['large game',1500,65],tough:['the toughest game',2600,85],giant:['elephants and rhinos',6000,300]};
const SIZES = {small:'bobcat lynx wolverine badger porcupine beaver pheasant quail duck goose turkey grouse guinea hare cottontail jack raccoon fox arcticfox skunk squirrel possum',mid:'coyote gazelle javelina',deer:'ibex mgoat kangaroo jaguar muley whitetail bighorn dall pronghorn impala chital wolf leopard cheetah cougar hyena warthog caribou',large:'redstag gemsbok crocodile eland elk moose blackbear boar kudu wildebeest zebra lion tiger',tough:'brownbear polarbear bison muskox buffalo giraffe wbuffalo hippo',giant:'elephant rhino'};
for(const k in SIZES)for(const id of SIZES[k].split(' '))SPECIES[id].size=k;

// gr projectile weight (grains), dia, v muzzle speed (fps), k speed lost per yard, eff effective range (yd), zero sight-in distance (yd),
// moa group size, sway hand wobble (milliradians), mag shots, cyc seconds between shots, load seconds to reload, zoom sight powers, noise how far animals hear it (m)
const WEAPONS = {
  w3006:{n:'.30-06 bolt rifle',cat:'Rifle',ammo:'180 gr soft point',dia:'.308 in',gr:180,v:2700,k:.0009,eff:300,zero:200,moa:1.5,sway:2.2,mag:4,cyc:1.5,load:4,zoom:[4,8],sight:'scope',noise:240,look:'rifle'},
  w375:{n:'.375 H&H rifle',cat:'Rifle',ammo:'300 gr soft point',dia:'.375 in',gr:300,v:2530,k:.0012,eff:200,zero:150,moa:1.8,sway:2.6,mag:3,cyc:1.7,load:4,zoom:[2,5],sight:'scope',noise:260,look:'rifle'},
  w22:{n:'.22 LR rifle',cat:'Rifle',ammo:'40 gr round nose',dia:'.224 in',gr:40,v:1240,k:.002,eff:75,zero:50,moa:2,sway:2,mag:10,cyc:.5,load:4,zoom:[4,8],sight:'scope',noise:80,look:'rifle'},
  s12slug:{n:'12 gauge, rifled slug',cat:'Shotgun',ammo:'1 oz Foster slug',dia:'.729 in bore',gr:437.5,v:1600,k:.0048,eff:75,zero:50,moa:6,sway:2.8,mag:5,cyc:.9,load:5,zoom:[1.8],sight:'dot',noise:240,look:'shotgun'},
  s12sabot:{n:'12 gauge, sabot slug',cat:'Shotgun',ammo:'300 gr sabot, rifled barrel',dia:'.50 in',gr:300,v:2000,k:.002,eff:150,zero:100,moa:2.5,sway:2.6,mag:4,cyc:.9,load:5,zoom:[3],sight:'scope',noise:240,look:'shotgun'},
  s12buck:{n:'12 gauge, 00 buckshot',cat:'Shotgun',ammo:'9 pellets, 54 gr each',dia:'.33 in pellets',gr:54,pel:9,cone:.0125,v:1325,k:.006,eff:35,zero:25,moa:4,sway:3,mag:5,cyc:.9,load:5,zoom:[1.6],sight:'bead',noise:240,look:'shotgun'},
  s12bird:{n:'12 gauge, No. 6 birdshot',cat:'Shotgun',ammo:'1¼ oz, about 280 pellets',dia:'.11 in pellets',gr:1.95,pel:280,sim:44,cone:.0135,v:1330,k:.013,eff:40,zero:25,moa:4,sway:3,mag:5,cyc:.9,load:5,zoom:[1.6],sight:'bead',noise:230,look:'shotgun'},
  h22:{n:'.22 LR pistol',cat:'Handgun',ammo:'40 gr round nose',dia:'.224 in',gr:40,v:1000,k:.0014,eff:30,zero:25,moa:7,sway:4.6,mag:10,cyc:.35,load:2.5,zoom:[1.8],sight:'iron',noise:75,look:'pistol'},
  h9:{n:'9mm semi-auto',cat:'Handgun',ammo:'124 gr hollow point',dia:'.355 in',gr:124,v:1110,k:.00155,eff:25,zero:25,moa:8,sway:4.8,mag:15,cyc:.4,load:2.5,zoom:[1.8],sight:'iron',noise:200,look:'pistol'},
  h10:{n:'10mm semi-auto',cat:'Handgun',ammo:'180 gr hollow point',dia:'.400 in',gr:180,v:1250,k:.0025,eff:50,zero:25,moa:7,sway:4.8,mag:10,cyc:.5,load:2.5,zoom:[1.8],sight:'iron',noise:215,look:'pistol'},
  h357:{n:'.357 Magnum revolver',cat:'Handgun',ammo:'158 gr hollow point',dia:'.357 in',gr:158,v:1235,k:.0021,eff:50,zero:25,moa:6,sway:4.5,mag:6,cyc:.8,load:6,zoom:[1.8],sight:'iron',noise:220,look:'revolver'},
  h44:{n:'.44 Magnum revolver',cat:'Handgun',ammo:'240 gr soft point',dia:'.429 in',gr:240,v:1180,k:.0017,eff:75,zero:50,moa:5,sway:4.6,mag:6,cyc:1,load:6,zoom:[2],sight:'iron',noise:235,look:'revolver'},
  m50in:{n:'.50 inline muzzleloader',cat:'Muzzleloader',ammo:'250 gr sabot, 100 gr powder',dia:'.45 in',gr:250,v:1785,k:.00177,eff:175,zero:100,moa:2.5,sway:2.4,mag:1,cyc:0,load:12,zoom:[3,7],sight:'scope',noise:230,look:'rifle',smoke:1},
  m50fl:{n:'.50 flintlock, round ball',cat:'Muzzleloader',ammo:'177 gr patched ball, 90 gr powder',dia:'.490 in',gr:177,v:1800,k:.0056,eff:75,zero:50,moa:5,sway:2.9,mag:1,cyc:0,load:16,zoom:[1.8],sight:'iron',noise:230,look:'flint',smoke:1,damp:1},
  bcomp:{n:'Compound bow, 65 lb',cat:'Bow',ammo:'400 gr arrow, broadhead',dia:'arrow',arrow:1,gr:400,v:280,k:.00175,eff:40,zero:20,moa:8,sway:2.8,mag:1,cyc:0,load:3,zoom:[1.8],sight:'pins',pins:[20,30,40,50],noise:22,look:'bow'},
  brec:{n:'Recurve bow, 50 lb',cat:'Bow',ammo:'450 gr arrow, broadhead',dia:'arrow',arrow:1,gr:450,v:180,k:.0018,eff:20,zero:15,moa:18,sway:3.8,mag:1,cyc:0,load:2.6,zoom:[1.5],sight:'tip',noise:16,look:'bow'},
  xbow:{n:'Crossbow, 400 fps',cat:'Crossbow',ammo:'400 gr bolt, broadhead',dia:'bolt',arrow:1,gr:400,v:400,k:.00175,eff:50,zero:20,moa:4,sway:2.2,mag:1,cyc:0,load:9,zoom:[3],sight:'scope',marks:[30,40,50,60],noise:38,look:'xbow'},
  xrec:{n:'Recurve crossbow, 330 fps',cat:'Crossbow',ammo:'400 gr bolt, broadhead',dia:'bolt',arrow:1,gr:400,v:330,k:.00175,eff:40,zero:20,moa:5,sway:2.4,mag:1,cyc:0,load:7,zoom:[2],sight:'scope',marks:[30,40,50],noise:30,look:'xbow'},
};
const CATS = ['Rifle','Shotgun','Handgun','Muzzleloader','Bow','Crossbow'];
const FPS=.3048, YD=.9144;
const energy=(gr,fps)=>gr*fps*fps/450240;
// Path of one shot through still air: height against the line of sight in inches, speed and energy at each distance.
function flight(w,dists){
  const run=(a,upto,out)=>{let x=0,y=0,vx=w.v*FPS*Math.cos(a),vy=w.v*FPS*Math.sin(a),i=0,t=0;const k=w.k/YD,dt=w.arrow?.002:.0006;while(i<upto.length&&t<6){const v=Math.hypot(vx,vy);const nx=x+vx*dt,ny=y+vy*dt;while(i<upto.length&&nx>=upto[i]*YD){const f=(upto[i]*YD-x)/(nx-x);out.push({yd:upto[i],y:(y+(ny-y)*f),v:v/FPS,t:t+dt*f});i++}x=nx;y=ny;vx-=k*v*vx*dt;vy-=(k*v*vy+9.81)*dt;t+=dt}return out};
  let a=0;for(let i=0;i<5;i++){const y=run(a,[w.zero],[])[0].y;a-=y/(w.zero*YD)}
  const r=run(a,dists,[]).map(p=>({...p,inch:p.y/.0254,e:energy(w.gr,p.v)*(w.pel?w.pel*Math.min(1,.9/(1+(p.yd/30)**2)+.1):1)}));r.angle=a;return r}

// Animals that can hurt you. hunt: chance it comes looking for you when near; hurt: chance it charges when wounded;
// near: distance (m) at which crowding it sets it off; dmg: health lost per hit out of 100; nerve: how likely it ignores a gunshot.
const DANGER = {
  jaguar:{hunt:.28,hurt:.65,near:18,dmg:38,nerve:.6}, crocodile:{hunt:.5,hurt:.4,near:9,dmg:60,nerve:.7,water:1}, hippo:{hunt:0,hurt:.6,near:22,dmg:70,nerve:.85,horn:1}, rhino:{hunt:0,hurt:.65,near:24,dmg:75,nerve:.8,horn:1},
  wbuffalo:{hunt:0,hurt:.5,near:14,dmg:48,nerve:.8,horn:1}, wolverine:{hunt:0,hurt:.4,near:5,dmg:14,nerve:.5,horn:1}, javelina:{hunt:0,hurt:.2,near:5,dmg:10,nerve:.2,horn:1}, badger:{hunt:0,hurt:.3,near:3,dmg:8,nerve:.5,horn:1},
  polarbear:{hunt:.5,hurt:.75,near:26,dmg:55,nerve:.8}, tiger:{hunt:.4,hurt:.75,near:22,dmg:45,nerve:.7}, lion:{hunt:.35,hurt:.7,near:26,dmg:45,nerve:.7},
  brownbear:{hunt:.22,hurt:.7,near:26,dmg:50,nerve:.75}, leopard:{hunt:.2,hurt:.7,near:15,dmg:30,nerve:.55}, hyena:{hunt:.2,hurt:.35,near:12,dmg:22,nerve:.3},
  wolf:{hunt:.14,hurt:.3,near:12,dmg:20,nerve:.25}, cougar:{hunt:.12,hurt:.45,near:12,dmg:28,nerve:.35}, blackbear:{hunt:.08,hurt:.4,near:13,dmg:32,nerve:.35},
  cheetah:{hunt:0,hurt:.25,near:7,dmg:18,nerve:.2}, coyote:{hunt:0,hurt:.12,near:0,dmg:10,nerve:.1},
  buffalo:{hunt:0,hurt:.6,near:16,dmg:50,nerve:.85,horn:1}, elephant:{hunt:0,hurt:.6,near:24,dmg:85,nerve:.8,horn:1}, bison:{hunt:0,hurt:.35,near:12,dmg:45,nerve:.6,horn:1},
  moose:{hunt:0,hurt:.35,near:12,dmg:40,nerve:.5,horn:1}, muskox:{hunt:0,hurt:.3,near:10,dmg:40,nerve:.6,horn:1}, boar:{hunt:0,hurt:.4,near:8,dmg:22,nerve:.4,horn:1},
};
