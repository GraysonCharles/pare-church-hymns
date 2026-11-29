const songs = [
    {
        id: 1,
        title: "Ezerire, Ezerire, Ezerire!",
        image: "images/PARE CHURCH HYMNS-001.jpg",
        searchText: "ezerire"
    },
    {
        id: 2,
        title: "Tumkaze Murungu",
        image: "images/PARE CHURCH HYMNS-002.jpg",
        searchText: "tumkaze murungu"
    },
    {
        id: 3,
        title: "Murungu Natogolwe",
        image: "images/PARE CHURCH HYMNS-003.jpg",
        searchText: "murungu natogolwe"
    },
    {
        id: 4,
        title: "Kezya Izina La Yesu",
        image: "images/PARE CHURCH HYMNS-004.jpg",
        searchText: "Kezya Izina La Yesu"
    },
    {
        id: 5,
        title: "Tumkodekie Mfumwa Mbaha",
        image: "images/PARE CHURCH HYMNS-005.jpg",
        searchText: "Tumkodekie Mfumwa Mbaha"
    },
    {
        id: 6,
        title: "Hachi Nento Haangaa",
        image: "images/PARE CHURCH HYMNS-006.jpg",
        searchText: "Hachi Nento Haangaa"
    },
    {
        id: 7,
        title: "Murungu Mwajenja Wetu",
        image: "images/PARE CHURCH HYMNS-007.jpg",
        searchText: "Murungu Mwajenja Wetu"
    },
    {
        id: 8,
        title: "We Mwajenja Uze",
        image: "images/PARE CHURCH HYMNS-008.jpg",
        searchText: "We Mwajenja Uze"
    },
    {
        id: 9,
        title: "Mwarumba Na Mfumwa",
        image: "images/PARE CHURCH HYMNS-009.jpg",
        searchText: "Mwarumba Na Mfumwa"
    },
    {
        id: 10,
        title: "Ngoro Yangu Ikukaze",
        image: "images/PARE CHURCH HYMNS-010.jpg",
        searchText: "Ngoro Yangu Ikukaze"
    },
    {
        id: 11,
        title: "Izina La Mfumwa Ni Ledi",
        image: "images/PARE CHURCH HYMNS-011.jpg",
        searchText: "Izina La Mfumwa Ni Ledi"
    },
    {
        id: 12,
        title: "Togolani Mfumwa Wedi",
        image: "images/PARE CHURCH HYMNS-012.jpg",
        searchText: "Togolani Mfumwa Wedi"
    },
    {
        id: 13,
        title: "Yesu Utetie Kiariro",
        image: "images/PARE CHURCH HYMNS-013.jpg",
        searchText: "Yesu Utetie Kiariro"
    },
    {
        id: 14,
        title: "Shiga Niange Na We",
        image: "images/PARE CHURCH HYMNS-014.jpg",
        searchText: "Shiga Niange Na We"
    },
    {
        id: 15,
        title: "Gaya Na Ngoro Yangu",
        image: "images/PARE CHURCH HYMNS-015.jpg",
        searchText: "Gaya Na Ngoro Yangu"
    },
    {
        id: 16,
        title: "Mfumwa Wa Lute Lwedi",
        image: "images/PARE CHURCH HYMNS-016.jpg",
       searchText: "Mfumwa Wa Lute Lwedi"
    },
    {
        id: 17,
        title: "Si Mi Mira Yesu",
        image: "images/PARE CHURCH HYMNS-017.jpg",
        searchText: "Si Mi Mira Yesu"
    },
    {
        id: 18,
        title: "Mkiža Wetu Mrisha",
        image: "images/PARE CHURCH HYMNS-018.jpg",
        searchText: "Mkiža Wetu Mrisha"
    },
    {
        id: 19,
        title: "Aho Si He Musalaba",
        image: "images/PARE CHURCH HYMNS-019.jpg",
        searchText: "Aho Si He Musalaba"
    },
    {
        id: 20,
        title: "Mfumwa Ni Mpanga Yetu",
        image: "images/PARE CHURCH HYMNS-020.jpg",
        searchText: "Mfumwa Ni Mpanga Yetu"
    },
    {
        id: 21,
        title: "Vava Twakuzia",
        image: "images/PARE CHURCH HYMNS-021.jpg",
        searchText: "Vava Twakuzia"
    },
    {
        id: 22,
        title: "Usiniveche Mkiža",
        image: "images/PARE CHURCH HYMNS-022.jpg",
        searchText: "Usiniveche Mkiža"
    },
    {
        id: 23,
        title: "Yesu Luzihiro Lwangu",
        image: "images/PARE CHURCH HYMNS-023.jpg",
        searchText: "Yesu Luzihiro Lwangu"
    },
    {
        id: 24,
        title: "Izina Lakwe Yesu Ledi Twekilisikia",
        image: "images/PARE CHURCH HYMNS-024.jpg",
        searchText: "Izina Lakwe Yesu Ledi Twekilisikia"
    },
    {
        id: 25,
        title: "Mdokeni Bundu",
        image: "images/PARE CHURCH HYMNS-025.jpg",
        searchText: "Mdokeni Bundu"
    },
    {
        id: 26,
        title: "Mfumwa Uchunge Tufume",
        image: "images/PARE CHURCH HYMNS-026.jpg",
        searchText: "Mfumwa Uchunge Tufume"
    },
    {
        id: 27,
        title: "Mkiža Tulikaza Kangi Izina Lako",
        image: "images/PARE CHURCH HYMNS-027.jpg",
        searchText: "Mkiža Tulikaza Kangi Izina Lako"
    },
    {
        id: 28,
        title: "Izina La Yesu Langa!",
        image: "images/PARE CHURCH HYMNS-028.jpg",
        searchText: "Izina La Yesu Langa!"
    },
    {
        id: 29,
        title: "Yesu Nikukunda",
        image: "images/PARE CHURCH HYMNS-029.jpg",
        searchText: "Yesu Nikukunda"
    },
    {
        id: 30,
        title: "Yesu Wenikundie",
        image: "images/PARE CHURCH HYMNS-030.jpg",
        searchText: "Yesu Wenikundie"
    },
    {
        id: 31,
        title: "Nineimba Lukundo",
        image: "images/PARE CHURCH HYMNS-031.jpg",
        searchText: "Nineimba Lukundo"
    },
    {
        id: 32,
        title: "Nina Lumbo Nekundie Kuimba",
        image: "images/PARE CHURCH HYMNS-032.jpg",
        searchText: "Nina Lumbo Nekundie Kuimba"
    },
    {
        id: 33,
        title: "Nionja Hafuhisha Nawe",
        image: "images/PARE CHURCH HYMNS-033.jpg",
        searchText: "Nionja Hafuhisha Nawe"
    },
    {
        id: 34,
        title: "Gaya Mburi Ya Mkiža",
        image: "images/PARE CHURCH HYMNS-034.jpg",
        searchText: "Gaya Mburi Ya Mkiža"
    },
    {
        id: 35,
        title: "Ye Enikombole Ni Yesu",
        image: "images/PARE CHURCH HYMNS-035.jpg",
        searchText: "Ye Enikombole Ni Yesu"
    },
    {
        id: 36,
        title: "M'si Mbaha M'si Ula",
        image: "images/PARE CHURCH HYMNS-036.jpg",
        searchText: "M'si Mbaha M'si Ula"
    },
    {
        id: 37,
        title: "Lukundo Lwako We Mkiža",
        image: "images/PARE CHURCH HYMNS-037.jpg",
        searchText: "Lukundo Lwako We Mkiža"
    },
    {
        id: 38,
        title: "Nikaze Nzinya Ya Murungu",
        image: "images/PARE CHURCH HYMNS-038.jpg",
        searchText: "Nikaze Nzinya Ya Murungu"
    },
    {
        id: 39,
        title: "Nidi Hena Mvua Yedi",
        image: "images/PARE CHURCH HYMNS-039.jpg",
        searchText: "Nidi Hena Mvua Yedi"
    },
    {
        id: 40,
        title: "Zo Mpeho Ezerire",
        image: "images/PARE CHURCH HYMNS-040.jpg",
        searchText: "Zo Mpeho Ezerire"
    },
    {
        id: 41,
        title: "Mpeho Ezerire",
        image: "images/PARE CHURCH HYMNS-041.jpg",
        searchText: "Mpeho Ezerire"
    },
    {
        id: 42,
        title: "We Mpeho Wa Uko Wanga",
        image: "images/PARE CHURCH HYMNS-042.jpg",
        searchText: "We Mpeho Wa Uko Wanga"
    },
    {
        id: 43,
        title: "Ni Shanga Ani Na Kuzihirwa",
        image: "images/PARE CHURCH HYMNS-043.jpg",
        searchText: "Ni Shanga Ani Na Kuzihirwa"
    },
    {
        id: 44,
        title: "Tehena 'Mbwie Kumkela",
        image: "images/PARE CHURCH HYMNS-044.jpg",
        searchText: "Tehena 'Mbwie Kumkela"
    },
    {
        id: 45,
        title: "Hena Kianga He Ntuvi",
        image: "images/PARE CHURCH HYMNS-045.jpg",
        searchText: "Hena Kianga He Ntuvi"
    },
    {
        id: 46,
        title: "Nikae Si He Yesu",
        image: "images/PARE CHURCH HYMNS-046.jpg",
        searchText: "Nikae Si He Yesu"
    },
    {
        id: 47,
        title: "Lute Lwedi Lwetuchunga",
        image: "images/PARE CHURCH HYMNS-047.jpg",
        searchText: "Lute Lwedi Lwetuchunga"
    },
    {
        id: 48,
        title: "Nimanyiže Nikukunda Mfumwa",
        image: "images/PARE CHURCH HYMNS-048.jpg",
        searchText: "Nimanyiže Nikukunda Mfumwa"
    },
    {
        id: 49,
        title: "Namvona 'Mbwie Wedi",
        image: "images/PARE CHURCH HYMNS-049.jpg",
        searchText: "Namvona 'Mbwie Wedi"
    },
    {
        id: 50,
        title: "Murungu Anamurindishe",
        image: "images/PARE CHURCH HYMNS-050.jpg",
        searchText: "Murungu Anamurindishe"
    },
    {
        id: 51,
        title: "Kiariro Yesu Ni Wangu",
        image: "images/PARE CHURCH HYMNS-051.jpg",
        searchText: "Kiariro Yesu Ni Wangu"
    },
    {
        id: 52,
        title: "Ninka Biblia",
        image: "images/PARE CHURCH HYMNS-052.jpg",
        searchText: "Ninka Biblia"
    },
    {
        id: 53,
        title: "Nikunda Kuukula",
        image: "images/PARE CHURCH HYMNS-053.jpg",
        searchText: "Nikunda Kuukula"
    },
    {
        id: 54,
        title: "Nienda Nimmanye Yesu",
        image: "images/PARE CHURCH HYMNS-054.jpg",
        searchText: "Nienda Nimmanye Yesu"
    },
    {
        id: 55,
        title: "Tuhande Isanza",
        image: "images/PARE CHURCH HYMNS-055.jpg",
        searchText: "Tuhande Isanza"
    },
    {
        id: 56,
        title: "Vakiženi Vantu",
        image: "images/PARE CHURCH HYMNS-056.jpg",
        searchText: "Vakiženi Vantu"
    },
    {
        id: 57,
        title: "Usisue Kuza He Ndima",
        image: "images/PARE CHURCH HYMNS-057.jpg",
        searchText: "Usisue Kuza He Ndima"
    },
    {
        id: 58,
        title: "Niendisha Lila Isanga",
        image: "images/PARE CHURCH HYMNS-058.jpg",
        searchText: "Niendisha Lila Isanga"
    },
    {
        id: 59,
        title: "Rongani Ndima Fia",
        image: "images/PARE CHURCH HYMNS-059.jpg",
        searchText: "Rongani Ndima Fia"
    },
    {
        id: 60,
        title: "Wekinituma Ninetonga",
        image: "images/PARE CHURCH HYMNS-060.jpg",
        searchText: "Wekinituma Ninetonga"
    },
    {
        id: 61,
        title: "Nina 'Mbwie Wedisha",
        image: "images/PARE CHURCH HYMNS-061.jpg",
        searchText: "Nina 'Mbwie Wedisha"
    },
    {
        id: 62,
        title: "Nikunda Kitabu Chakwe",
        image: "images/PARE CHURCH HYMNS-062.jpg",
        searchText: "Nikunda Kitabu Chakwe"
    },
    {
        id: 63,
        title: "Nekirereha Msalaba",
        image: "images/PARE CHURCH HYMNS-063.jpg",
        searchText: "Nekirereha Msalaba"
    },
    {
        id: 64,
        title: "Birikira Mburi Yedi",
        image: "images/PARE CHURCH HYMNS-064.jpg",
        searchText: "Birikira Mburi Yedi"
    },
    {
        id: 65,
        title: "Vashikari Va Yesu",
        image: "images/PARE CHURCH HYMNS-065.jpg",
        searchText: "Vashikari Va Yesu"
    },
    {
        id: 66,
        title: "Ngoro Yangu Vuka Iki",
        image: "images/PARE CHURCH HYMNS-066.jpg",
        searchText: "Ngoro Yangu Vuka Iki"
    },
    {
        id: 67,
        title: "Ngoro Yangu Vuka Vanzo",
        image: "images/PARE CHURCH HYMNS-067.jpg",
        searchText: "Ngoro Yangu Vuka Vanzo"
    },
    {
        id: 68,
        title: "Tumuke Ndi he Ikamba",
        image: "images/PARE CHURCH HYMNS-068.jpg",
        searchText: "Tumuke Ndi he Ikamba"
    },
    {
        id: 69,
        title: "Tehena Cho Nearira",
        image: "images/PARE CHURCH HYMNS-069.jpg",
        searchText: "Tehena Cho Nearira"
    },
    {
        id: 70,
        title: "Vakunde Va Murungu",
        image: "images/PARE CHURCH HYMNS-070.jpg",
        searchText: "Vakunde Va Murungu"
    },
    {
        id: 71,
        title: "Shinjia Meso Tasa",
        image: "images/PARE CHURCH HYMNS-071.jpg",
        searchText: "Shinjia Meso Tasa"
    },
    {
        id: 72,
        title: "Tunejenga Hena Ikamba",
        image: "images/PARE CHURCH HYMNS-072.jpg",
        searchText: "Tunejenga Hena Ikamba"
    },
    {
        id: 73,
        title: "Mfumwa Unirongorire Wanga",
        image: "images/PARE CHURCH HYMNS-073.jpg",
        searchText: "Mfumwa Unirongorire Wanga"
    },
    {
        id: 74,
        title: "Murinji Nirirase",
        image: "images/PARE CHURCH HYMNS-074.jpg",
        searchText: "Murinji Nirirase"
    },
    {
        id: 75,
        title: "Kivanza Cha Vezerire",
        image: "images/PARE CHURCH HYMNS-075.jpg",
        searchText: "Kivanza Cha Vezerire"
    },
    {
        id: 76,
        title: "Mpali Wa Vufumwa",
        image: "images/PARE CHURCH HYMNS-076.jpg",
        searchText: "Mpali Wa Vufumwa"
    },
    {
        id: 77,
        title: "Mwe Varinji Va Sioni",
        image: "images/PARE CHURCH HYMNS-077.jpg",
        searchText: "Mwe Varinji Va Sioni"
    },
    {
        id: 78,
        title: "Mkiža Uza Rini?",
        image: "images/PARE CHURCH HYMNS-078.jpg",
        searchText: "Mkiža Uza Rini?"
    },
    {
        id: 79,
        title: "He Migwirishiže",
        image: "images/PARE CHURCH HYMNS-079.jpg",
        searchText: "He Migwirishiže"
    },
    {
        id: 80,
        title: "Luverevere Lwekalama",
        image: "images/PARE CHURCH HYMNS-080.jpg",
        searchText: "Luverevere Lwekalama"
    },
    {
        id: 81,
        title: "Misi Mtandatu Yavecha",
        image: "images/PARE CHURCH HYMNS-081.jpg",
        searchText: "Misi Mtandatu Yavecha"
    },
    {
        id: 82,
        title: "Ni Musi Wa Kusihirwa",
        image: "images/PARE CHURCH HYMNS-082.jpg",
        searchText: "Ni Musi Wa Kusihirwa"
    },
    {
        id: 83,
        title: "We Ni Shule Ya Sabato",
        image: "images/PARE CHURCH HYMNS-083.jpg",
        searchText: "We Ni Shule Ya Sabato"
    },
    {
        id: 84,
        title: "Kumbuka Sabato",
        image: "images/PARE CHURCH HYMNS-084.jpg",
        searchText: "Kumbuka Sabato"
    },
    {
        id: 85,
        title: "Tuvechiže Banana",
        image: "images/PARE CHURCH HYMNS-085.jpg",
        searchText: "Tuvechiže Banana"
    },
    {
        id: 86,
        title: "Zo Hetu Musi Wa Kkuzihirwa",
        image: "images/PARE CHURCH HYMNS-086.jpg",
        searchText: "Zo Hetu Musi Wa Kkuzihirwa"
    },
    {
        id: 87,
        title: "Musi Wa Sabato",
        image: "images/PARE CHURCH HYMNS-087.jpg",
        searchText: "Musi Wa Sabato"
    },
    {
        id: 88,
        title: "Musi Wa Sabato Musi Wezerire",
        image: "images/PARE CHURCH HYMNS-088.jpg",
        searchText: "Musi Wa Sabato Musi Wezerire"
    },
    {
        id: 89,
        title: "Mfumwa Cha Heavo",
        image: "images/PARE CHURCH HYMNS-089.jpg",
        searchText: "Mfumwa Cha Heavo"
    },
    {
        id: 90,
        title: "Lukundo Lwako Lushaa",
        image: "images/PARE CHURCH HYMNS-090.jpg",
        searchText: "Lukundo Lwako Lushaa"
    },
    {
        id: 91,
        title: "Kaa Nami Ambu Haswi",
        image: "images/PARE CHURCH HYMNS-091.jpg",
        searchText: "Kaa Nami Ambu Haswi"
    },
    {
        id: 92,
        title: "Izuva Ligwa",
        image: "images/PARE CHURCH HYMNS-092.jpg",
        searchText: "Izuva Ligwa"
    },
    {
        id: 93,
        title: "Izuva La He Ngoro",
        image: "images/PARE CHURCH HYMNS-093.jpg",
        searchText: "Izuva La He Ngoro"
    },
    {
        id: 94,
        title: "Hantu Hose Migunda",
        image: "images/PARE CHURCH HYMNS-094.jpg",
        searchText: "Hantu Hose Migunda"
    },
    {
        id: 95,
        title: "Eteni Zaka",
        image: "images/PARE CHURCH HYMNS-095.jpg",
        searchText: "Eteni Zaka"
    },
    {
        id: 96,
        title: "Mari Yako Mfumwa",
        image: "images/PARE CHURCH HYMNS-096.jpg",
        searchText: "Mari Yako Mfumwa"
    },
    {
        id: 97,
        title: "Niože-ze Mabanu?",
        image: "images/PARE CHURCH HYMNS-097.jpg",
        searchText: "Niože-ze Mabanu?"
    },
    {
        id: 98,
        title: "Nifwie He Muti",
        image: "images/PARE CHURCH HYMNS-098.jpg",
        searchText: "Nifwie He Muti"
    },
    {
        id: 99,
        title: "Uze He Mkiža Utonge Yoo",
        image: "images/PARE CHURCH HYMNS-099.jpg",
        searchText: "Uze He Mkiža Utonge Yoo"
    },
    {
        id: 100,
        title: "Kuzavaenda Vo Vetekie",
        image: "images/PARE CHURCH HYMNS-100.jpg",
        searchText: "Kuzavaenda Vo Vetekie"
    },
    {
        id: 101,
        title: "Yesu Etanga Yoo",
        image: "images/PARE CHURCH HYMNS-101.jpg",
        searchText: "Yesu Etanga Yoo"
    },
    {
        id: 102,
        title: "Hena Mjeni Mpengeni",
        image: "images/PARE CHURCH HYMNS-102.jpg",
        searchText: "Hena Mjeni Mpengeni"
    },
    {
        id: 103,
        title: "Yesu Etanga Vantu Na Vuholo",
        image: "images/PARE CHURCH HYMNS-103.jpg",
        searchText: "Yesu Etanga Vantu Na Vuholo"
    },
    {
        id: 104,
        title: "Nisikie Yesu Ekitanga",
        image: "images/PARE CHURCH HYMNS-104.jpg",
        searchText: "Nisikie Yesu Ekitanga"
    },
    {
        id: 105,
        title: "Mrisha Mkunde",
        image: "images/PARE CHURCH HYMNS-105.jpg",
        searchText: "Mrisha Mkunde"
    },
    {
        id: 106,
        title: "Tuna Cho Wena He Yesu",
        image: "images/PARE CHURCH HYMNS-106.jpg",
        searchText: "Tuna Cho Wena He Yesu"
    },
    {
        id: 107,
        title: "Yesu Etanga",
        image: "images/PARE CHURCH HYMNS-107.jpg",
        searchText: "Yesu Etanga"
    },
    {
        id: 108,
        title: "Tusikie Mwambero",
        image: "images/PARE CHURCH HYMNS-108.jpg",
        searchText: "Tusikie Mwambero"
    },
    {
        id: 109,
        title: "Yesu Enenisikia",
        image: "images/PARE CHURCH HYMNS-109.jpg",
        searchText: "Yesu Enenisikia"
    },
    {
        id: 110,
        title: "Hena Mvera Weho Mwaži",
        image: "images/PARE CHURCH HYMNS-110.jpg",
        searchText: "Hena Mvera Weho Mwaži"
    },
    {
        id: 111,
        title: "Mganga Mbaha",
        image: "images/PARE CHURCH HYMNS-111.jpg",
        searchText: "Mganga Mbaha"
    },
    {
        id: 112,
        title: "Wekifikwa Wekivona Iti",
        image: "images/PARE CHURCH HYMNS-112.jpg",
        searchText: "Wekifikwa Wekivona Iti"
    },
    {
        id: 113,
        title: "Sakame Imimituka",
        image: "images/PARE CHURCH HYMNS-113.jpg",
        searchText: "Sakame Imimituka"
    },
    {
        id: 114,
        title: "Yesu Nienda Kuzerižwa",
        image: "images/PARE CHURCH HYMNS-114.jpg",
        searchText: "Yesu Nienda Kuzerižwa"
    },
    {
        id: 115,
        title: "Niuzia Msalaba",
        image: "images/PARE CHURCH HYMNS-115.jpg",
        searchText: "Niuzia Msalaba"
    },
    {
        id: 116,
        title: "Unizeriže Mkiža",
        image: "images/PARE CHURCH HYMNS-116.jpg",
        searchText: "Unizeriže Mkiža"
    },
    {
        id: 117,
        title: "Wamtongia Yesu akuzeriže",
        image: "images/PARE CHURCH HYMNS-117.jpg",
        searchText: "Wamtongia Yesu akuzeriže"
    },
    {
        id: 118,
        title: "Nekitekie Na Hale",
        image: "images/PARE CHURCH HYMNS-118.jpg",
        searchText: "Nekitekie Na Hale"
    },
    {
        id: 119,
        title: "Nisikia Izii La Mkiža",
        image: "images/PARE CHURCH HYMNS-119.jpg",
        searchText: "Nisikia Izii La Mkiža"
    },
    {
        id: 120,
        title: "Nikae Hafuhisha He Msalaba",
        image: "images/PARE CHURCH HYMNS-120.jpg",
        searchText: "Nikae Hafuhisha He Msalaba"
    },
    {
        id: 121,
        title: "Ziaho Mi Ni Mbanu",
        image: "images/PARE CHURCH HYMNS-121.jpg",
        searchText: "Ziaho Mi Ni Mbanu"
    },
    {
        id: 122,
        title: "Vyose Nivimunka Yesu",
        image: "images/PARE CHURCH HYMNS-122.jpg",
        searchText: "Vyose Nivimunka Yesu"
    },
    {
        id: 123,
        title: "Yesu Nagwirisha",
        image: "images/PARE CHURCH HYMNS-123.jpg",
        searchText: "Yesu Nagwirisha"
    },
    {
        id: 124,
        title: "Kave Wafikwa",
        image: "images/PARE CHURCH HYMNS-124.jpg",
        searchText: "Kave Wafikwa"
    },
    {
        id: 125,
        title: "Hena Lukio Kumrereha",
        image: "images/PARE CHURCH HYMNS-125.jpg",
        searchText: "Hena Lukio Kumrereha"
    },
    {
        id: 126,
        title: "Nikukunda Mkiža",
        image: "images/PARE CHURCH HYMNS-126.jpg",
        searchText: "Nikukunda Mkiža"
    },
    {
        id: 127,
        title: "Nina Mhorere He Ngoro",
        image: "images/PARE CHURCH HYMNS-127.jpg",
        searchText: "Nina Mhorere He Ngoro"
    },
    {
        id: 128,
        title: "Ninemratera Mfumwa",
        image: "images/PARE CHURCH HYMNS-128.jpg",
        searchText: "Ninemratera Mfumwa"
    },
    {
        id: 129,
        title: "Kumwariria Mkiža",
        image: "images/PARE CHURCH HYMNS-129.jpg",
        searchText: "Kumwariria Mkiža"
    },
    {
        id: 130,
        title: "Yesu Ni Mbwie Wetu",
        image: "images/PARE CHURCH HYMNS-130.jpg",
        searchText: "Yesu Ni Mbwie Wetu"
    },
    {
        id: 131,
        title: "Sikatanje Vya Iyavo",
        image: "images/PARE CHURCH HYMNS-131.jpg",
        searchText: "Sikatanje Vya Iyavo"
    },
    {
        id: 132,
        title: "Mfumwa Ni Mrisha",
        image: "images/PARE CHURCH HYMNS-132.jpg",
        searchText: "Mfumwa Ni Mrisha"
    },
    {
        id: 133,
        title: "Hantu Hose Nena Ne Yesu",
        image: "images/PARE CHURCH HYMNS-133.jpg",
        searchText: "Hantu Hose Nena Ne Yesu"
    },
    {
        id: 134,
        title: "Uendishe Genda Kkukuzeriža",
        image: "images/PARE CHURCH HYMNS-134.jpg",
        searchText: "Uendishe Genda Kkukuzeriža"
    },
    {
        id: 135,
        title: "Mitaso Inizihiža",
        image: "images/PARE CHURCH HYMNS-135.jpg",
        searchText: "Mitaso Inizihiža"
    },
    {
        id: 136,
        title: "Nioke Se Yesu",
        image: "images/PARE CHURCH HYMNS-136.jpg",
        searchText: "Nioke Se Yesu"
    },
    {
        id: 137,
        title: "Marongo A Mtaso",
        image: "images/PARE CHURCH HYMNS-137.jpg",
        searchText: "Marongo A Mtaso"
    },
    {
        id: 138,
        title: "Ninemratera Mkiža Wangu",
        image: "images/PARE CHURCH HYMNS-138.jpg",
        searchText: "Ninemratera Mkiža Wangu"
    },
    {
        id: 139,
        title: "Kangi Niimbia",
        image: "images/PARE CHURCH HYMNS-139.jpg",
        searchText: "Kangi Niimbia"
    },
    {
        id: 140,
        title: "Niguha Vuntu Nerekaa",
        image: "images/PARE CHURCH HYMNS-140.jpg",
        searchText: "Niguha Vuntu Nerekaa"
    },
    {
        id: 141,
        title: "Si He Msalaba",
        image: "images/PARE CHURCH HYMNS-141.jpg",
        searchText: "Si He Msalaba"
    },
    {
        id: 142,
        title: "Nasikiaa Mtango",
        image: "images/PARE CHURCH HYMNS-142.jpg",
        searchText: "Nasikiaa Mtango"
    },
    {
        id: 143,
        title: "Vava Nigwira Mkono",
        image: "images/PARE CHURCH HYMNS-143.jpg",
        searchText: "Vava Nigwira Mkono"
    },
    {
        id: 144,
        title: "Ni Wako Mfumwa",
        image: "images/PARE CHURCH HYMNS-144.jpg",
        searchText: "Ni Wako Mfumwa"
    },
    {
        id: 145,
        title: "Guha Vya Isanga",
        image: "images/PARE CHURCH HYMNS-145.jpg",
        searchText: "Guha Vya Isanga"
    },
    {
        id: 146,
        title: "Guha Ngoro Yangu",
        image: "images/PARE CHURCH HYMNS-146.jpg",
        searchText: "Guha Ngoro Yangu"
    },
    {
        id: 147,
        title: "Tua He Ngoro Yangu",
        image: "images/PARE CHURCH HYMNS-147.jpg",
        searchText: "Tua He Ngoro Yangu"
    },
    {
        id: 148,
        title: "Unikote Hafuhi Nawe",
        image: "images/PARE CHURCH HYMNS-148.jpg",
        searchText: "Unikote Hafuhi Nawe"
    },
    {
        id: 149,
        title: "Uenda Kutonga Ne Yesu",
        image: "images/PARE CHURCH HYMNS-149.jpg",
        searchText: "Uenda Kutonga Ne Yesu"
    },
    {
        id: 150,
        title: "Mburi žesive žisize",
        image: "images/PARE CHURCH HYMNS-150.jpg",
        searchText: "Mburi žesive žisize"
    },
    {
        id: 151,
        title: "Mikiža Enirongorira",
        image: "images/PARE CHURCH HYMNS-151.jpg",
        searchText: "Mikiža Enirongorira"
    },
    {
        id: 152,
        title: "Ni Hafuhi Nawe",
        image: "images/PARE CHURCH HYMNS-152.jpg",
        searchText: "Ni Hafuhi Nawe"
    },
    {
        id: 153,
        title: "Idunganyo Imwe",
        image: "images/PARE CHURCH HYMNS-153.jpg",
        searchText: "Idunganyo Imwe"
    },
    {
        id: 154,
        title: "Kinitala Nikae Naye",
        image: "images/PARE CHURCH HYMNS-154.jpg",
        searchText: "Kinitala Nikae Naye"
    },
    {
        id: 155,
        title: "Mfumwa Rongora",
        image: "images/PARE CHURCH HYMNS-155.jpg",
        searchText: "Mfumwa Rongora"
    },
    {
        id: 156,
        title: "We Jehova Rongora",
        image: "images/PARE CHURCH HYMNS-156.jpg",
        searchText: "We Jehova Rongora"
    },
    {
        id: 157,
        title: "Mkiža Eho Hafuhisha",
        image: "images/PARE CHURCH HYMNS-157.jpg",
        searchText: "Mkiža Eho Hafuhisha"
    },
    {
        id: 158,
        title: "Uho Hale-ze Na Kaya",
        image: "images/PARE CHURCH HYMNS-158.jpg",
        searchText: "Uho Hale-ze Na Kaya"
    },
    {
        id: 159,
        title: "Eza Fia",
        image: "images/PARE CHURCH HYMNS-159.jpg",
        searchText: "Eza Fia"
    },
    {
        id: 160,
        title: "Valanga Muyae Meso",
        image: "images/PARE CHURCH HYMNS-160.jpg",
        searchText: "Valanga Muyae Meso"
    },
    {
        id: 161,
        title: "Biga Lugunda",
        image: "images/PARE CHURCH HYMNS-161.jpg",
        searchText: "Biga Lugunda"
    },
    {
        id: 162,
        title: "Kiariri Cheangaa",
        image: "images/PARE CHURCH HYMNS-162.jpg",
        searchText: "Kiariri Cheangaa"
    },
    {
        id: 163,
        title: "Ni Isanza Hekicha",
        image: "images/PARE CHURCH HYMNS-163.jpg",
        searchText: "Ni Isanza Hekicha"
    },
    {
        id: 164,
        title: "Mizanze Ya Kianga",
        image: "images/PARE CHURCH HYMNS-164.jpg",
        searchText: "Mizanze Ya Kianga"
    },
    {
        id: 165,
        title: "Kiariro Chetetiwe",
        image: "images/PARE CHURCH HYMNS-165.jpg",
        searchText: "Kiariro Chetetiwe"
    },
    {
        id: 166,
        title: "luzihiro He Isanga",
        image: "images/PARE CHURCH HYMNS-166.jpg",
        searchText: "luzihiro He Isanga"
    },
    {
        id: 167,
        title: "Ekalama Ekalama",
        image: "images/PARE CHURCH HYMNS-167.jpg",
        searchText: "Ekalama Ekalama"
    },
    {
        id: 168,
        title: "Lugund Lwa Mwanangwa",
        image: "images/PARE CHURCH HYMNS-168.jpg",
        searchText: "Lugund Lwa Mwanangwa"
    },
    {
        id: 169,
        title: "Yesu Ekineaživuganya",
        image: "images/PARE CHURCH HYMNS-169.jpg",
        searchText: "Yesu Ekineaživuganya"
    },
    {
        id: 170,
        title: "Izina Langu Ligondiwe?",
        image: "images/PARE CHURCH HYMNS-170.jpg",
        searchText: "Izina Langu Ligondiwe?"
    },
    {
        id: 171,
        title: "Kumuka He Mulango",
        image: "images/PARE CHURCH HYMNS-171.jpg",
        searchText: "Kumuka He Mulango"
    },
    {
        id: 172,
        title: "Mfumwa Ekiza Vanduu",
        image: "images/PARE CHURCH HYMNS-172.jpg",
        searchText: "Mfumwa Ekiza Vanduu"
    },
    {
        id: 173,
        title: "Tetumanyiže Marongo",
        image: "images/PARE CHURCH HYMNS-173.jpg",
        searchText: "Tetumanyiže Marongo"
    },
    {
        id: 174,
        title: "Tetumanya Kkuza Kwakwe",
        image: "images/PARE CHURCH HYMNS-174.jpg",
        searchText: "Tetumanya Kkuza Kwakwe"
    },
    {
        id: 175,
        title: "Vusho He Vusho",
        image: "images/PARE CHURCH HYMNS-175.jpg",
        searchText: "Vusho He Vusho"
    },
    {
        id: 176,
        title: "Tuvonane Mweteni",
        image: "images/PARE CHURCH HYMNS-176.jpg",
        searchText: "Tuvonane Mweteni"
    },
    {
        id: 177,
        title: "Ndima Yangu Yekisia",
        image: "images/PARE CHURCH HYMNS-177.jpg",
        searchText: "Ndima Yangu Yekisia"
    },
    {
        id: 178,
        title: "He Majevu A Yordani",
        image: "images/PARE CHURCH HYMNS-178.jpg",
        searchText: "He Majevu A Yordani"
    },
    {
        id: 179,
        title: "Venevona Luzihiro",
        image: "images/PARE CHURCH HYMNS-179.jpg",
        searchText: "Venevona Luzihiro"
    },
    {
        id: 180,
        title: "Hantu Hedisha Kukela",
        image: "images/PARE CHURCH HYMNS-180.jpg",
        searchText: "Hantu Hedisha Kukela"
    },
    {
        id: 181,
        title: "Tunekaa Hantu Hena Mpombe",
        image: "images/PARE CHURCH HYMNS-181.jpg",
        searchText: "Tunekaa Hantu Hena Mpombe"
    },
    {
        id: 182,
        title: "Isanga Lesina Kio",
        image: "images/PARE CHURCH HYMNS-182.jpg",
        searchText: "Isanga Lesina Kio"
    },
    {
        id: 183,
        title: "Tehena Kianda Chena Kiža",
        image: "images/PARE CHURCH HYMNS-183.jpg",
        searchText: "Tehena Kianda Chena Kiža"
    },
    {
        id: 184,
        title: "Lukundo Kaya",
        image: "images/PARE CHURCH HYMNS-184.jpg",
        searchText: "Lukundo Kaya"
    },
    {
        id: 185,
        title: "Murungu Lukundo Lwa Idi",
        image: "images/PARE CHURCH HYMNS-185.jpg",
        searchText: "Murungu Lukundo Lwa Idi"
    },
    {
        id: 186,
        title: "Hantu Twevoneia Vambwie",
        image: "images/PARE CHURCH HYMNS-186.jpg",
        searchText: "Hantu Twevoneia Vambwie"
    },
    {
        id: 187,
        title: "Kufwa He Yesu",
        image: "images/PARE CHURCH HYMNS-187.jpg",
        searchText: "Kufwa He Yesu"
    },
    {
        id: 188,
        title: "Iki Navona Maimbi Erotome",
        image: "images/PARE CHURCH HYMNS-188.jpg",
        searchText: "Iki Navona Maimbi Erotome"
    },
    {
        id: 189,
        title: "Tubatize Kishaa",
        image: "images/PARE CHURCH HYMNS-189.jpg",
        searchText: "Tubatize Kishaa"
    },
    {
        id: 190,
        title: "Mihemie Yangu Yose Mfumwa",
        image: "images/PARE CHURCH HYMNS-190.jpg",
        searchText: "Mihemie Yangu Yose Mfumwa"
    },
    {
        id: 191,
        title: "Mgate Wa Nkalamo",
        image: "images/PARE CHURCH HYMNS-191.jpg",
        searchText: "Mgate Wa Nkalamo"
    },
    {
        id: 192,
        title: "He Ikamba La Kale",
        image: "images/PARE CHURCH HYMNS-192.jpg",
        searchText: "He Ikamba La Kale"
    },
    {
        id: 193,
        title: "Izii La Ula Mrisha",
        image: "images/PARE CHURCH HYMNS-193.jpg",
        searchText: "Izii La Ula Mrisha"
    },
    {
        id: 194,
        title: "Tutanja Lute Lwedi",
        image: "images/PARE CHURCH HYMNS-194.jpg",
        searchText: "Tutanja Lute Lwedi"
    },
    {
        id: 195,
        title: "Kivanza Cha Ikumba",
        image: "images/PARE CHURCH HYMNS-195.jpg",
        searchText: "Kivanza Cha Ikumba"
    },
    {
        id: 196,
        title: "Aho Mfumwa Ekineza",
        image: "images/PARE CHURCH HYMNS-196.jpg",
        searchText: "Aho Mfumwa Ekineza"
    },
    {
        id: 197,
        title: "Enikunda KIdidi",
        image: "images/PARE CHURCH HYMNS-197.jpg",
        searchText: "Enikunda KIdidi"
    },
    {
        id: 198,
        title: "Niožiže Mikono Isanza",
        image: "images/PARE CHURCH HYMNS-198.jpg",
        searchText: "Niožiže Mikono Isanza"
    },
    {
        id: 199,
        title: "Lukundo Lutuinka Kuzihirwa",
        image: "images/PARE CHURCH HYMNS-199.jpg",
        searchText: "Lukundo Lutuinka Kuzihirwa"
    },
    {
        id: 200,
        title: "Vava Wetu Weho Uko Wanga",
        image: "images/PARE CHURCH HYMNS-200.jpg",
        searchText: "Vava Wetu Weho Uko Wanga"
    },
    {
        id: 201,
        title: "Murungu Erinda Vudeje",
        image: "images/PARE CHURCH HYMNS-201.jpg",
        searchText: "Murungu Erinda Vudeje"
    },
    {
        id: 202,
        title: "Tereža Vupesa",
        image: "images/PARE CHURCH HYMNS-202.jpg",
        searchText: "Tereža Vupesa"
    },
    {
        id: 203,
        title: "Valao Va He Kianga",
        image: "images/PARE CHURCH HYMNS-203.jpg",
        searchText: "Valao Va He Kianga"
    },
    {
        id: 204,
        title: "Yesu Ni Mfumwa Wetu",
        image: "images/PARE CHURCH HYMNS-204.jpg",
        searchText: "Yesu Ni Mfumwa Wetu"
    },
    {
        id: 205,
        title: "Yesu He Mikono Yako",
        image: "images/PARE CHURCH HYMNS-205.jpg",
        searchText: "Yesu He Mikono Yako"
    },
    {
        id: 206,
        title: "Iboma Letu Ni Mfumwa",
        image: "images/PARE CHURCH HYMNS-206.jpg",
        searchText: "Iboma Letu Ni Mfumwa"
    },
    {
        id: 207,
        title: "Ni Wako Mfumwa Wangu",
        image: "images/PARE CHURCH HYMNS-207.jpg",
        searchText: "Ni Wako Mfumwa Wangu"
    },
    {
        id: 208,
        title: "Vava Wangu Murungu Wangu",
        image: "images/PARE CHURCH HYMNS-208.jpg",
        searchText: "Vava Wangu Murungu Wangu"
    },
        
        {
        id: 209,
        title: "Gwira Maganza Angu",
        image: "images/PARE CHURCH HYMNS-209.jpg",
        searchText: "Gwira Maganza Angu"
    },
    {
        id: 210,
        title: "Kaya Yetu Yedi Ya Wanga",
        image: "images/PARE CHURCH HYMNS-210.jpg",
        searchText: "Kaya Yetu Yedi Ya Wanga"
    },
    {
        id: 211,
        title: "Isanga Lekikurisha Vwasi",
        image: "images/PARE CHURCH HYMNS-211.jpg",
        searchText: "Isanga Lekikurisha Vwasi"
    },
    {
        id: 212,
        title: "Mfumwa Ni Mrisha Wangu",
        image: "images/PARE CHURCH HYMNS-212.jpg",
        searchText: "Mfumwa Ni Mrisha Wangu"
    },
    {
        id: 213,
        title: "Yesu Eturisha",
        image: "images/PARE CHURCH HYMNS-213.jpg",
        searchText: "Yesu Eturisha"
    },
    {
        id: 214,
        title: "Ngoro Yangu Tereža",
        image: "images/PARE CHURCH HYMNS-214.jpg",
        searchText: "Ngoro Yaangu Tereža"
    },
    {
        id: 215,
        title: "Sari Nnekunda Kuvoteka",
        image: "images/PARE CHURCH HYMNS-215.jpg",
        searchText: "Sari Nnekunda Kuvoteka"
    },
    {
        id: 216,
        title: "Ula 'Mbwiye Wa Vana",
        image: "images/PARE CHURCH HYMNS-216.jpg",
        searchText: "Ula 'Mbwiye Wa Vana"
    },
    {
        id: 217,
        title: "Twazihirwa Twekironga Ndima",
        image: "images/PARE CHURCH HYMNS-217.jpg",
        searchText: "Twazihirwa Twekironga Ndima"
    },
    {
        id: 218,
        title: "Hena Mburi Yedisha",
        image: "images/PARE CHURCH HYMNS-218.jpg",
        searchText: "Hena Mburi Yedisha"
    },
    {
        id: 219,
        title: "Muironge Ndimangwa",
        image: "images/PARE CHURCH HYMNS-219.jpg",
        searchText: "Muironge Ndimangwa"
    },
    {
        id: 220,
        title: "Mfumwa Kai Una Ndima",
        image: "images/PARE CHURCH HYMNS-220.jpg",
        searchText: "Mfumwa Kai Una Ndima"
    },
    {
        id: 221,
        title: "Ho Tunevonana Uko?",
        image: "images/PARE CHURCH HYMNS-221.jpg",
        searchText: "Ho Tunevonana Uko?"
    },
    {
        id: 222,
        title: "Yesu Mnazareti Evecha",
        image: "images/PARE CHURCH HYMNS-222.jpg",
        searchText: "Yesu Mnazareti Evecha"
    },
    {
        id: 223,
        title: "Mfumwa Nkungu",
        image: "images/PARE CHURCH HYMNS-223.jpg",
        searchText: "Mfumwa Nkungu"
    },
    {
        id: 224,
        title: "Yesu Etanga Shigani",
        image: "images/PARE CHURCH HYMNS-224.jpg",
        searchText: "Yesu Etanga Shigani"
    },
    {
        id: 225,
        title: "Nywi Valao Vedisha",
        image: "images/PARE CHURCH HYMNS-225.jpg",
        searchText: "Nywi Valao Vedisha"
    },
    {
        id: 226,
        title: "Izuvaa Wetuinkie Lwagwi",
        image: "images/PARE CHURCH HYMNS-226.jpg",
        searchText: "Izuvaa Wetuinkie Lwagwi"
    },
    {
        id: 227,
        title: "Hekokontwa Ni Ani?",
        image: "images/PARE CHURCH HYMNS-227.jpg",
        searchText: "Hekokontwa Ni Ani?"
    },
    {
        id: 228,
        title: "Mfumwa Ukae Naswi",
        image: "images/PARE CHURCH HYMNS-228.jpg",
        searchText: "Mfumwa Ukae Naswi"
    },
    {
        id: 229,
        title: "Hena Muzi Wedi Kula Hale",
        image: "images/PARE CHURCH HYMNS-229.jpg",
        searchText: "Hena Muzi Wedi Kula Hale"
    },
    {
        id: 230,
        title: "Malumi Elufu",
        image: "images/PARE CHURCH HYMNS-230.jpg",
        searchText: "Malumi Elufu"
    },
    {
        id: 231,
        title: "Rerehani Niye Ula",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-231.jpg",
        searchText: "Rerehani Niye Ula"
    },
    {
        id: 232,
        title: "Mwasemba Azi Yoo",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-232.jpg",
        searchText: "Mwasemba Azi Yoo"
    },
    {
        id: 233,
        title: "Sakame Ya Lute Lwedi",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-233.jpg",
        searchText: "Sakame Ya Lute Lwedi"
    },
    {
        id: 234,
        title: "Enifisa, Enifisa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-234.jpg",
        searchText: "Enifisa, Enifisa"
    },
    {
        id: 235,
        title: "Mbonea Na Mhorere",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-235.jpg",
        searchText: "Mbonea Na Mhorere"
    },
    {
        id: 236,
        title: "Mi Ni Nzia Ya Idi",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-236.jpg",
        searchText: "Mi Ni Nzia Ya Idi"
    },
    {
        id: 237,
        title: "Mfumwa Belishaza He Mbao",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-237.jpg",
        searchText: "Mfumwa Belishaza He Mbao"
    },
    {
        id: 238,
        title: "He Masanga Visimbiko",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-238.jpg",
        searchText: "He Masanga Visimbiko"
    },
    {
        id: 239,
        title: "Kivoko Mfumwa Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-239.jpg",
        searchText: "Kivoko Mfumwa Yesu"
    },
    {
        id: 240,
        title: "Vaadivendo He Marago",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-240.jpg",
        searchText: "Vaadivendo He Marago"
    },
    {
        id: 241,
        title: "Mfumwa Nirongorira Nento",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-241.jpg",
        searchText: "Mfumwa Nirongorira Nento"
    },
    {
        id: 242,
        title: "Nifikie He Isanga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-242.jpg",
        searchText: "Nifikie He Isanga"
    },
    {
        id: 243,
        title: "Kajana Ni Kakweni",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-243.jpg",
        searchText: "Kajana Ni Kakweni"
    },
    {
        id: 244,
        title: "We Ra Vava Uko Wanga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-244.jpg",
        searchText: "We Ra Vava Uko Wanga"
    },
    {
        id: 245,
        title: "Yesu Ekokonta  Ngoro",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-245.jpg",
        searchText: "Yesu Ekokonta  Ngoro"
    },
    {
        id: 246,
        title: "Zo He Yesu Iko",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-246.jpg",
        searchText: "Zo He Yesu Iko"
    },
    {
        id: 247,
        title: "Varisha Veho Verinda",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-247.jpg",
        searchText: "Varisha Veho Verinda"
    },
    {
        id: 248,
        title: "Neki Kio Cha Mnane",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-248.jpg",
        searchText: "Neki Kio Cha Mnane"
    },
    {
        id: 249,
        title: "Tuimbe Lumbo",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-249.jpg",
        searchText: "Tuimbe Lumbo"
    },
       {
        id: 250,
        title: "Mulwanieni Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-250.jpg",
        searchText: "Mulwanieni Yesu"
    },
    {
        id: 251,
        title: "Hena Mweta",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-251.jpg",
        searchText: "Hena Mweta"
    },
    {
        id: 252,
        title: "Ukia He Msalaba",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-252.jpg",
        searchText: "Ukraine He Msalaba"
    },
    {
        id: 253,
        title: "Hunduka, Hunduka",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-253.jpg",
        searchText: "Hunduka, Hunduka"
    },
    {
        id: 254,
        title: "Yoa Eza Na Mavunde",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-254.jpg",
        searchText: "Yoa Eza Na Mavunde"
    },
    {
        id: 255,
        title: "Ninekuariria Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-255.jpg",
        searchText: "Ninekuariria Yesu"
    },
    {
        id: 256,
        title: "Tuenda kumngiža Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-256.jpg",
        searchText: "Tuenda kumngoža Yesu"
    },
    {
        id: 257,
        title: "Vo Vehanda Mbeu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-257.jpg",
        searchText: "Vo Vehanda Mbeu"
    },
    {
        id: 258,
        title: "Misi Yetu Midori",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-258.jpg",
        searchText: "Misi Yetu Midori"
    },
    {
        id: 259,
        title: "Sikasonike He Mfumwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-259.jpg",
        searchText: "Sikasonike He Mfumwa"
    },
    {
        id: 260,
        title: "Rereha Misi Ituzia",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-260.jpg",
        searchText: "Rereha Misi Ituzia"
    },
     {
        id: 261,
        title: "Terežani Vantungwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-261.jpg",
        searchText: "Terežani Vantungwa"
    },
    {
        id: 262,
        title: "Navahache Mfumwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-262.jpg",
        searchText: "Navahache Mfumwa"
    },
    {
        id: 263,
        title: "Mfumwa Ere Aha",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-263.jpg",
        searchText: "Mfumwa Ere Aha"
    },
    {
        id: 264,
        title: "Mfumwa Yesu Tuzie",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-264.jpg",
        searchText: "Mfumwa Yesu Tuzie"
    },
    {
        id: 265,
        title: "Mbonea Ya Mfumwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-265.jpg",
        searchText: "Mbonea Ya Mfumwa"
    },
    {
        id: 266,
        title: "Murungu We Uko Wanga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-266.jpg",
        searchText: "Meringue We Uko Wanga"
    },
    {
        id: 267,
        title: "Murungu Tukuimbia",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-267.jpg",
        searchText: "Murungu Tukuimbia"
    },
    {
        id: 268,
        title: "Togolani Mfumwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-268.jpg",
        searchText: "Togolani Mfumwa"
    },
    {
        id: 269,
        title: "Tumtogoleni Murungu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-269.jpg",
        searchText: "Tumtogoleni Murungu"
    },
    {
        id: 270,
        title: "Nikutogolisha Murungu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-270.jpg",
        searchText: "Nikutogolisha Murungu"
    },
    {
        id: 271,
        title: "Nikukaza Mfumwa Murungu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-271.jpg",
        searchText: "Nikukaza Mfumwa Murungu"
    },
    {
        id: 272,
        title: "Ngoro žetu Žizihirwe",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-272.jpg",
        searchText: "Ngoro žetu Žizihirwe"
    },
    {
        id: 273,
        title: "We Murungu Vava",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-273.jpg",
        searchText: "We Murungu Vava"
    },
    {
        id: 274,
        title: "Nifuma Wanga He M'rungu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-274.jpg",
        searchText: "Nifuma Wanga He M'rungu"
    },
    {
        id: 275,
        title: "Mfumwa Wangu Nikukezya",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-275.jpg",
        searchText: "Mfumwa Wangu Nikukezya"
    },
    {
        id: 276,
        title: "Mkari Mbaha Mfumwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-276.jpg",
        searchText: "Mkari Mbaha Mfumwa"
    },
    {
        id: 277,
        title: "Zoni Varisha Tumange Tonga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-277.jpg",
        searchText: "Zoni Varisha Tumange Tonga"
    },
    {
        id: 278,
        title: "Hashosha Isukuži",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-278.jpg",
        searchText: "Hashosha Isukuži"
    },
    {
        id: 279,
        title: "Vava Wetu Vana Vako",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-279.jpg",
        searchText: "Vava Wetu Vana Vako"
    },
    {
        id: 280,
        title: "Nimzihirwa Mkiža Wangu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-280.jpg",
        searchText: "Nimzihirwa Mkiža Wangu"
    },
    {
        id: 281,
        title: "We Ung'onji Yefwie",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-281.jpg",
        searchText: "We Ung'onji Yefwie"
    },
    {
        id: 282,
        title: "Munaze Nywi Vana",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-282.jpg",
        searchText: "Munaze Nywi Vana"
    },
    {
        id: 283,
        title: "Mutwingwa Wegwishiže",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-283.jpg",
        searchText: "Mutwingwa Wegwishiže"
    },
    {
        id: 284,
        title: "Vantu Ngwa Va Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-284.jpg",
        searchText: "Vantu Ngwa Va Yesu"
    },
    {
        id: 285,
        title: "Kutege Ngoro Yangu ",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-285.jpg",
        searchText: "Kutege Ngoro Yangu "
    },
    {
        id: 286,
        title: "Togolani Mfumwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-286.jpg",
        searchText: "Togolani Mfumwa"
    },
    {
        id: 287,
        title: "Wedi Ni Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-287.jpg",
        searchText: "Wedi Ni Yesu"
    },
    {
        id: 288,
        title: "Kai Nina Ne Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-288.jpg",
        searchText: "Kai Nina Ne Yesu"
    },
    {
        id: 289,
        title: "Ninzihirwa Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-289.jpg",
        searchText: "Ninzihirwa Yesu"
    },
    {
        id: 290,
        title: "Murungu Eninkie Mbonea",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-290.jpg",
        searchText: "Murungu Eninkie Mbonea"
    },
    {
        id: 291,
        title: "Tereža, Tereža",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-291.jpg",
        searchText: "Tereža, Tereža"
    },
    {
        id: 292,
        title: "We 'Mbwie Wetu Wa Wanga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-292.jpg",
        searchText: "We 'Mbwie Wetu Wa Wanga"
    },
    {
        id: 293,
        title: "Yoo Ni Sabato",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-293.jpg",
        searchText: "Yoo Ni Sabato"
    },
    {
        id: 294,
        title: "Ngoro Yangu Izihirwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-294.jpg",
        searchText: "Ngoro Yangu Izihirwa"
    },
    {
        id: 295,
        title: "Rerehani Vantungwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-295.jpg",
        searchText: "Rerehani Vantungwa"
    },
    {
        id: 296,
        title: "Izuva Likanagwi",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-296.jpg",
        searchText: "Izuva Likanagwi"
    },
    {
        id: 297,
        title: "Vufumwa Vwa M'rungu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-297.jpg",
        searchText: "Vufumwa Vwa M'rungu"
    },
    {
        id: 298,
        title: "Mkiža Yesu Eteta",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-298.jpg",
        searchText: "Mkiža Yesu Eteta"
    },
    {
        id: 299,
        title: "Twazihirwa Cha He Avo",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-299.jpg",
        searchText: "Twazihirwa Cha He Avo"
    },
    {
        id: 300,
        title: "Izuva La Mtaso Wetu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-300.jpg",
        searchText: "Izuva La Mtaso Wetu"
    },
    {
        id: 301,
        title: "Musi Wa Sabato",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-301.jpg",
        searchText: "Musi Wa Sabato"
    },
    {
        id: 302,
        title: "Murungu Mwarumba",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-302.jpg",
        searchText: "Murungu Mwarumba"
    },
    {
        id: 303,
        title: "Mihemie Ya Murungu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-303.jpg",
        searchText: "Mihemie Ya Murungu"
    },
    {
        id: 304,
        title: "Ni Ani Enitwaa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-304.jpg",
        searchText: "Ni Ani Enitwaa"
    },
    {
        id: 305,
        title: "Ngoro Inevona Kaya",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-305.jpg",
        searchText: "Ngoro Inevona Kaya"
    },
    {
        id: 306,
        title: "Nina Nkwina Niaroka",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-306.jpg",
        searchText: "Nina Nkwina Niaroka"
    },
    {
        id: 307,
        title: "Yerusalemu Muzi Wejengiwe",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-307.jpg",
        searchText: "Yerusalemu Muzi Wejengiwe"
    },
    {
        id: 308,
        title: "Turatera Momo Wako",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-308.jpg",
        searchText: "Turatera Momo Wako"
    },
    {
        id: 309,
        title: "Mrisha Wangu Ni Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-309.jpg",
        searchText: "Mrisha Wangu Ni Yesu"
    },
    {
        id: 310,
        title: "Mwana Emkundisha Mkiža",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-310.jpg",
        searchText: "Mwana Emkundisha Mkiža"
    },
    {
        id: 311,
        title: "Murungu Mbonea Yako",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-311.jpg",
        searchText: "Murungu Mbonea Yako"
    },
    {
        id: 312,
        title: "Kaa Na Mbonea Yako",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-312.jpg",
        searchText: "Kaa Na Mbonea Yako"
    },
 {
        id: 313,
        title: "Univoneie Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-313.jpg",
        searchText: "Univoneie Yesu"
    },
 {
        id: 314,
        title: "Mfumwa Eneza Gumiriža",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-314.jpg",
        searchText: "Mfumwa Eneza Gumiriža"
    },
{
        id: 315,
        title: "Ngoro Yangu Umtogole",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-315.jpg",
        searchText: "Ngoro Yangu Umtogole"
    },
{
        id: 316,
        title: "Yesu Mkiža Unijenje",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-316.jpg",
        searchText: "Yesu Mkiža Unijenje"
    },
{
        id: 317,
        title: "Musi Yesu Enezia",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-317.jpg",
        searchText: "Musi Yesu Enezia"
    },
{
        id: 318,
        title: "Tumkundishe Mnduu Wetu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-318.jpg",
        searchText: "Tumkundishe Mnduu Wetu"
    },
{
        id: 319,
        title: "Yesu Ni Nzinya Yangu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-319.jpg",
        searchText: "Yesu Ni Nzinya Yangu"
    },
{
        id: 320,
        title: "Iboma Langu Lukuta",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-320.jpg",
        searchText: "Iboma Langu Lukuta"
    },
{
        id: 321,
        title: "Yedi Ni Nyumba",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-321.jpg",
        searchText: "Yedi Ni Nyumba"
    },
{
        id: 322,
        title: "Yesu Niye Enirongorira",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-322.jpg",
        searchText: "Yesu Niye Enirongorira"
    },
{
        id: 323,
        title: "Mi Navo Vangu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-323.jpg",
        searchText: "Mi Navo Vangu"
    },
{
        id: 324,
        title: "Kianga He Ngoro",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-324.jpg",
        searchText: "Kianga He Ngoro"
    },
{
        id: 325,
        title: "Kio Chagwi",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-325.jpg",
        searchText: "Kio Chagwi"
    },
    {
        id: 326,
        title: "Tehena Mburi Ndori",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-326.jpg",
        searchText: "Tehena Mburi Ndori"
    },
    {
        id: 327,
        title: "Zo Mkiža Wangu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-327.jpg",
        searchText: "Zo Mkiža Wangu"
    },
    {
        id: 328,
        title: "Nanga Sekina Nawe",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-328.jpg",
        searchText: "Nanga Sekina Nawe"
    },
    {
        id: 329,
        title: "Aho Nekiježa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-329.jpg",
        searchText: "Aho Nekiježa"
    },
    {
        id: 330,
        title: "Murungu Uturinde",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-330.jpg",
        searchText: "Murungu Uturinde"
    },
    {
        id: 331,
        title: "Si Iti Ni Vadori Du",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-331.jpg",
        searchText: "Si Iti Ni Vadori Du"
    },
    {
        id: 332,
        title: "Mfumwa Murungu Wetu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-332.jpg",
        searchText: "Mfumwa Murungu Wetu"
    },
    {
        id: 333,
        title: "Uswi Twe Vana Va Murungu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-333.jpg",
        searchText: "Uswi Twe Vana Va Murungu"
    },
    {
        id: 334,
        title: "Utonga Hio We Mntambo",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-334.jpg",
        searchText: "Utonga Hio We Mntambo"
    },
    {
        id: 335,
        title: "Kimwire Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-335.jpg",
        searchText: "Kimwire Yesu"
    },
     {
        id: 336,
        title: "Nanitonge, Nanitonge",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-336.jpg",
        searchText: "Nanitonge, Nanitonge"
    },
     {
        id: 337,
        title: "Murungu Wetu Tukuzia",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-337.jpg",
        searchText: "Murungu Wetu Tukuzia"
    },
     {
        id: 338,
        title: "We Mfumwa Wetu Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-338.jpg",
        searchText: "We Mfumwa Wetu Yesu"
    },
     {
        id: 339,
        title: "Ukutege Ngoro Yangu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-339.jpg",
        searchText: "Ukutege Ngoro Yangu"
    },
     {
        id: 340,
        title: "Mfumwa Uturinganyiže",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-340.jpg",
        searchText: "Mfumwa Uturinganyiže"
    },
     {
        id: 341,
        title: "Nabatizwa Nizihirwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-341.jpg",
        searchText: "Nabatizwa Nizihirwa"
    },
     {
        id: 342,
        title: "Kukaa Na Murungu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-342.jpg",
        searchText: "Kukaa Na Murungu"
    },
     {
        id: 343,
        title: "Nimzihirwa Mkiža Wangu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-343.jpg",
        searchText: "Nimzihirwa Mkiža Wangu"
    },
     {
        id: 344,
        title: "E Aho He Ngoro Yangu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-344.jpg",
        searchText: "E Aho He Ngoro Yangu"
    },
     {
        id: 345,
        title: "Ninekutogola Nikuimbie",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-345.jpg",
        searchText: "Ninekutogola Nikuimbie"
    },
     {
        id: 346,
        title: "Vyose Vyekusikiža Vukiva",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-346.jpg",
        searchText: "Vyose Vyekusikiža Vukiva"
    },
     {
        id: 347,
        title: "Wenirereha Mfumwa Wenimanya",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-347.jpg",
        searchText: "Wenirereha Mfumwa Wenimanya"
    },
     {
        id: 348,
        title: "Sikamshige Murungu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-348.jpg",
        searchText: "Sikamshige Murungu"
    },
     {
        id: 349,
        title: "Utukumbuke Yesu We",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-349.jpg",
        searchText: "Utukumbuke Yesu We"
    },
     {
        id: 350,
        title: "Yesu Wangu Nikuagia",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-350.jpg",
        searchText: "Yesu Wangu Nikuagia"
    },
     {
        id: 351,
        title: "We Kabumba Kuhužiže",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-351.jpg",
        searchText: "We Kabumba Kuhužiže"
    },
     {
        id: 352,
        title: "Nekimkaža Mkiža",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-352.jpg",
        searchText: "Nekimkaža Mkiža"
    },
     {
        id: 353,
        title: "Yesu U Nzia Ya Idi",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-353.jpg",
        searchText: "Yesu U Nzia Ya Idi"
    },
    {
        id: 354,
        title: "Wedi, Wedi, Wedisha",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-354.jpg",
        searchText: "Wedi, Wedi, Wedisha"
    },
    {
        id: 355,
        title: "Kale Yesu Emogiwe",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-355.jpg",
        searchText: "Kale Yesu Emogiwe"
    },
    {
        id: 356,
        title: "Mpeho Yedi Utuzie",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-356.jpg",
        searchText: "Mpeho Yedi Utuzie"
    },
    {
        id: 357,
        title: "Kio Chedi Hahuža Chwi",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-357.jpg",
        searchText: "Kio Chedi Hahuža Chwi"
    },
    {
        id: 358,
        title: "Mpeho Wedi Uze Hetu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-358.jpg",
        searchText: "Mpeho Wedi Uze Hetu"
    },
    {
        id: 359,
        title: "Zihirwani Vantu Vose",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-359.jpg",
        searchText: "Zihirwani Vantu Vose"
    },
    {
        id: 360,
        title: "Ula Emwarira Murungu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-360.jpg",
        searchText: "Ula Emwarira Murungu"
    },
    {
        id: 361,
        title: "Sikushiga, Sikushiga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-361.jpg",
        searchText: "Sikushiga, Sikushiga"
    },
    {
        id: 362,
        title: "Nnemratera Yesu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-362.jpg",
        searchText: "Nnemratera Yesu"
    },
    {
        id: 363,
        title: "Iki Navona Mituie",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-363.jpg",
        searchText: "Iki Navona Mituie"
    },
    {
        id: 364,
        title: "Umwarire Mfumwa Ngoro",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-364.jpg",
        searchText: "Umwarire Mfumwa Ngoro"
    },
    {
        id: 365,
        title: "Iki Kangi Nafikwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-365.jpg",
        searchText: "Iki Kangi Nafikwa"
    },
    {
        id: 366,
        title: "Murungu Wa Si Na Wanga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-366.jpg",
        searchText: "Murungu Wa Si Na Wanga"
    },
    {
        id: 367,
        title: "Hala Nekishinjia",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-367.jpg",
        searchText: "Hala Nekishinjia"
    },
    {
        id: 368,
        title: "Ngoro Yangu Uvuke",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-368.jpg",
        searchText: "Ngoro Yangu Uvuke"
    },
    {
        id: 369,
        title: "Vose Turonga Ndimangwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-369.jpg",
        searchText: "Vose Turonga Ndimangwa"
    },
    {
        id: 370,
        title: "Tongani Na Mhorere",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-370.jpg",
        searchText: "Tongani Na Mhorere"
    },
    {
        id: 371,
        title: "Murungu Niye Lukundo",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-371.jpg",
        searchText: "Murungu Niye Lukundo"
    },
    {
        id: 372,
        title: "Yesu Rongora",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-372.jpg",
        searchText: "Yesu Rongora"
    },
    {
        id: 373,
        title: "Yesu Anakae NanywiHoziana Mesia",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-373.jpg",
        searchText: "Yesu Anakae NanywiHoziana Mesia"
    },
    {
        id: 374,
        title: "Hoziana Mesia",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-374.jpg",
        searchText: "Hoziana Mesia"
    },
    {
        id: 375,
        title: "Vukani Ambu Tutangwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-375.jpg",
        searchText: "Vukani Ambu Tutangwa"
    },
    {
        id: 376,
        title: "Nikuzane Ze Nento",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-376.jpg",
        searchText: "Nikuzane Ze Nento"
    },
    {
        id: 377,
        title: "Mwana Sion Uzihirwe",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-377.jpg",
        searchText: "Mwana Sion Uzihirwe"
    },
    {
        id: 378,
        title: "Vakristo Vose Muzoche",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-378.jpg",
        searchText: "Vakristo Vose Muzoche"
    },
    {
        id: 379,
        title: "Vanduu Musiheme",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-379.jpg",
        searchText: "Vanduu Musiheme"
    },
    {
        id: 380,
        title: "Niendisha Kuhangia",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-380.jpg",
        searchText: "Niendisha Kuhangia"
    },
    {
        id: 381,
        title: "Sa Vuntu Murungu Ekunda",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-381.jpg",
        searchText: "Sa Vuntu Murungu Ekunda"
    },
    {
        id: 382,
        title: "Murungu Uremanyisha",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-382.jpg",
        searchText: "Murungu Uremanyisha"
    },
    {
        id: 383,
        title: "Yee Kididi Kiziha",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-383.jpg",
        searchText: "Yee Kididi Kiziha"
    },
    {
        id: 384,
        title: "Uko Hale Hena Kiža",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-384.jpg",
        searchText: "Uko Hale Hena Kiža"
    },
    {
        id: 385,
        title: "Avuka He Vefwie  Haleluya",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-385.jpg",
        searchText: "Avuka He Vefwie  Haleluya"
    },
    {
        id: 386,
        title: "Yee Ehanda Na Mashoži",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-386.jpg",
        searchText: "Yee Ehanda Na Mashoži"
    },
    {
        id: 387,
        title: "Mfumwa Etuinka Izuva",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-387.jpg",
        searchText: "Mfumwa Etuinka Izuva"
    },
    {
        id: 388,
        title: "Kyanga Chedi Cha Wanga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-388.jpg",
        searchText: "Kyanga Chedi Cha Wanga"
    },
    {
        id: 389,
        title: "Vanduu Ni Vani",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-389.jpg",
        searchText: "Vanduu Ni Vani"
    },
    {
        id: 390,
        title: "Mfumwa Twakuetia",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-390.jpg",
        searchText: "Mfumwa Twakuetia"
    },
    {
        id: 391,
        title: "Nienda Nifike Hafuhisha",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-391.jpg",
        searchText: "Nienda Nifike Hafuhisha"
    },
    {
        id: 392,
        title: "Galilea, Galilea",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-392.jpg",
        searchText: "Galilea, Galilea"
    },
    {
        id: 393,
        title: "Ninekukundisha Mzinya Wangu",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-393.jpg",
        searchText: "Ninekukundisha Mzinya Wangu"
    },
    {
        id: 394,
        title: "Musi Wa Mfumwa",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-394.jpg",
        searchText: "Musi Wa Mfumwa"
    },
    {
        id: 395,
        title: "Tuime Migunda",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-395.jpg",
        searchText: "Tuime Migunda"
    },
    {
        id: 396,
        title: "Vava Mlanga Wanga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-396.jpg",
        searchText: "Vava Mlanga Wanga"
    },
    {
        id: 397,
        title: "Mavuri Avecha",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-397.jpg",
        searchText: "Mavuri Avecha"
    },
    {
        id: 398,
        title: "He Mapara A Wanga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-398.jpg",
        searchText: "He Mapara A Wanga"
    },
    {
        id: 399,
        title: "Vakristo Vose Zoni Se",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-399.jpg",
        searchText: "Vakristo Vose Zoni Se"
    },
  
     {
        id: 400,
        title: "Swi Vaana Vadori",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-400.jpg",
        searchText: "Swi Vaana Vadori"
    },
     {
        id: 401,
        title: "Nitonga He Mkiža",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-401.jpg",
        searchText: "Nitonga He Mkiža"
    },
     {
        id: 402,
        title: "Mfumwa Etutanga Yordani",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-402.jpg",
        searchText: "Mfumwa Etutanga Yordani"
    },
     {
        id: 403,
        title: "Nafikwa Na Vya Isanga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-403.jpg",
        searchText: "Nafikwa Na Vya Isanga"
    },
     {
        id: 404,
        title: "Nienda Kutonga Wanga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-404.jpg",
        searchText: "Nienda Kutonga Wanga"
    },
     {
        id: 405,
        title: "Tereža Mtango Wa Mbonea",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-405.jpg",
        searchText: "Tereža Mtango Wa Mbonea"
    },
     {
        id: 406,
        title: "Nekisononoye He Ngoro",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-406.jpg",
        searchText: "Nekisononoye He Ngoro"
    },
     {
        id: 407,
        title: "Hena Ikamba Hala Sela",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-407.jpg",
        searchText: "Hena Ikamba Hala Sela"
    },
     {
        id: 408,
        title: "Musi Mwe Neshinjie",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-408.jpg",
        searchText: "Musi Mwe Neshinjie"
    },
     {
        id: 409,
        title: "Sienda Vwedi Vwa Isanga",
        subtitle: "",
        image: "images/PARE CHURCH HYMNS-409.jpg",
        searchText: "Sienda Vwedi Vwa Isanga"
    }
];
