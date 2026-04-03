const locations = [
  {
    "city": "AMMON",
    "state": "ID",
    "store": "STAPLES #470",
    "full_address": "1999 S 25TH E, AMMON, ID 83406",
    "lat": 43.479399,
    "lng": -111.984949,
    "used": false,
    "id": 1
  },
  {
    "city": "BOISE",
    "state": "ID",
    "store": "CVS STORE # 11169",
    "full_address": "7402 W FAIRVIEW AVE, BOISE, ID 83704",
    "lat": 43.619361,
    "lng": -116.274268,
    "used": false,
    "id": 2
  },
  {
    "city": "BOISE",
    "state": "ID",
    "store": "MICHAELS STORE # 9515",
    "full_address": "8633 W FRANKLIN RD, BOISE, ID 83709",
    "lat": 43.558788,
    "lng": -116.290455,
    "used": false,
    "id": 3
  },
  {
    "city": "BOISE",
    "state": "ID",
    "store": "STAPLES # 662",
    "full_address": "8059 W PREECE DR, BOISE, ID 83704",
    "lat": 43.61393,
    "lng": -116.2826,
    "used": false,
    "id": 4
  },
  {
    "city": "BOISE",
    "state": "ID",
    "store": "STAPLES # 1409",
    "full_address": "6299 N EAGLE RD, BOISE, ID 83713",
    "lat": 43.662516,
    "lng": -116.357873,
    "used": false,
    "id": 5
  },
  {
    "city": "COEURDALENE",
    "state": "ID",
    "store": "MICHAELS STORE # 1593",
    "full_address": "225 W CANFIELD AVE STE B, COEUR D ALENE, ID 83815",
    "lat": 47.724874,
    "lng": -116.786902,
    "used": false,
    "id": 6
  },
  {
    "city": "COEURDALENE",
    "state": "ID",
    "store": "STAPLES # 942",
    "full_address": "206 W IRONWOOD DR, COEUR D ALENE, ID 83814",
    "lat": 47.694641,
    "lng": -116.790341,
    "used": false,
    "id": 7
  },
  {
    "city": "IDAHOFALLS",
    "state": "ID",
    "store": "MICHAELS STORE # 2077",
    "full_address": "2345 E 17TH ST B, IDAHO FALLS, ID 83404",
    "lat": 43.482207,
    "lng": -111.988177,
    "used": false,
    "id": 8
  },
  {
    "city": "IDAHOFALLS",
    "state": "ID",
    "store": "THE NICE SPOT",
    "full_address": "395 LINDSAY BLVD, IDAHO FALLS, ID 83402",
    "lat": 43.4948,
    "lng": -112.0466,
    "used": false,
    "id": 9
  },
  {
    "city": "LEWISTON",
    "state": "ID",
    "store": "STAPLES #619",
    "full_address": "2320 THAIN GRADE, LEWISTON, ID 83501",
    "lat": 46.396059,
    "lng": -117.002074,
    "used": false,
    "id": 10
  },
  {
    "city": "LEWISTON",
    "state": "ID",
    "store": "CVS STORE # 11643",
    "full_address": "1904 19TH AVE, LEWISTON, ID 83501",
    "lat": 46.39968,
    "lng": -117.00467,
    "used": false,
    "id": 11
  },
  {
    "city": "MERIDIAN",
    "state": "ID",
    "store": "MICHAELS STORE # 1252",
    "full_address": "2310 N EAGLE RD, MERIDIAN, ID 83646",
    "lat": 43.625748,
    "lng": -116.354348,
    "used": false,
    "id": 12
  },
  {
    "city": "MOSCOW",
    "state": "ID",
    "store": "MICHAELS STORE # 9534",
    "full_address": "1720 W PULLMAN RD, MOSCOW, ID 83843",
    "lat": 46.732747,
    "lng": -117.025458,
    "used": false,
    "id": 13
  },
  {
    "city": "MOSCOW",
    "state": "ID",
    "store": "STAPLES # 714",
    "full_address": "2254 W PULLMAN RD, MOSCOW, ID 83843",
    "lat": 46.733032,
    "lng": -117.035113,
    "used": false,
    "id": 14
  },
  {
    "city": "NAMPA",
    "state": "ID",
    "store": "MICHAELS STORE # 7728",
    "full_address": "16474 N MARKETPLACE BLVD, NAMPA, ID 83687",
    "lat": 43.608356,
    "lng": -116.528955,
    "used": false,
    "id": 15
  },
  {
    "city": "NAMPA",
    "state": "ID",
    "store": "STAPLES #622",
    "full_address": "1901 CALDWELL BLVD, NAMPA, ID 83651",
    "lat": 43.606702,
    "lng": -116.608965,
    "used": false,
    "id": 16
  },
  {
    "city": "PONDERAY",
    "state": "ID",
    "store": "STAPLES #572",
    "full_address": "260 BONNER MALL WAY, PONDERAY, ID 83852",
    "lat": 48.30205,
    "lng": -116.544102,
    "used": false,
    "id": 17
  },
  {
    "city": "RATHDRUM",
    "state": "ID",
    "store": "TWIN LAKES MARKET",
    "full_address": "4800 W VILLAGE BLVD, RATHDRUM, ID 83858",
    "lat": 47.86756,
    "lng": -116.85078,
    "used": false,
    "id": 18
  },
  {
    "city": "TWINFALLS",
    "state": "ID",
    "store": "MICHAELS STORE # 2715",
    "full_address": "1988 BRIDGEVIEW BLVD, TWIN FALLS, ID 83301",
    "lat": 42.596425,
    "lng": -114.4546,
    "used": false,
    "id": 19
  },
  {
    "city": "CASPER",
    "state": "WY",
    "store": "MICHAELS STORE # 1381",
    "full_address": "445 NEWPORT, CASPER, WY 82609",
    "lat": 42.845867,
    "lng": -106.252628,
    "used": false,
    "id": 20
  },
  {
    "city": "CASPER",
    "state": "WY",
    "store": "STAPLES # 1418",
    "full_address": "4160 E 2ND ST, CASPER, WY 82609",
    "lat": 42.850178,
    "lng": -106.27566,
    "used": false,
    "id": 21
  },
  {
    "city": "CHEYENNE",
    "state": "WY",
    "store": "AMERICAN STORAGE & POSTAL",
    "full_address": "1903 S GREELEY HWY, CHEYENNE, WY 82007",
    "lat": 41.100027,
    "lng": -104.800507,
    "used": false,
    "id": 22
  },
  {
    "city": "CHEYENNE",
    "state": "WY",
    "store": "MICHAELS STORE # 7768",
    "full_address": "5204 RUE TERRE, CHEYENNE, WY 82009",
    "lat": 41.166573,
    "lng": -104.799668,
    "used": false,
    "id": 23
  },
  {
    "city": "GREENRIVER",
    "state": "WY",
    "store": "WYOMING EMBROIDERY & SPORTING",
    "full_address": "520 WILKES DR 1, GREEN RIVER, WY 82935",
    "lat": 41.517778,
    "lng": -109.492632,
    "used": false,
    "id": 24
  },
  {
    "city": "JACKSON",
    "state": "WY",
    "store": "STAPLES # 1383",
    "full_address": "520 W BROADWAY AVE PO BOX 3937 HOMESTEAD PLAZA, JACKSON, WY 83001",
    "lat": 43.471259,
    "lng": -110.811073,
    "used": false,
    "id": 25
  },
  {
    "city": "LANDER",
    "state": "WY",
    "store": "WIND RIVER OUTPOST",
    "full_address": "320 MAIN ST, LANDER, WY 82520",
    "lat": 42.844476,
    "lng": -108.746568,
    "used": false,
    "id": 26
  },
  {
    "city": "ROCKSPRINGS",
    "state": "WY",
    "store": "STAPLES # 1408",
    "full_address": "1405 DEWAR DR, ROCK SPRINGS, WY 82901",
    "lat": 41.575021,
    "lng": -109.240474,
    "used": false,
    "id": 27
  },
  {
    "city": "BERESFORD",
    "state": "SD",
    "store": "CARLSON'S BODY SHOP",
    "full_address": "121 E MAIN ST, BERESFORD, SD 57004",
    "lat": 43.080279,
    "lng": -96.772855,
    "used": false,
    "id": 28
  },
  {
    "city": "DESMET",
    "state": "SD",
    "store": "GENERAL STORE",
    "full_address": "104 US HIGHWAY 14 W, DE SMET, SD 57231",
    "lat": 44.383741,
    "lng": -97.550456,
    "used": false,
    "id": 29
  },
  {
    "city": "HOWARD",
    "state": "SD",
    "store": "SHANE'S HARDWARE HANK",
    "full_address": "117 S MAIN ST, HOWARD, SD 57349",
    "lat": 44.01057,
    "lng": -97.527397,
    "used": false,
    "id": 30
  },
  {
    "city": "MIDLAND",
    "state": "SD",
    "store": "STROPPEL HOTEL AND MINERAL",
    "full_address": "602 MAIN ST, MIDLAND, SD 57552",
    "lat": 44.070789,
    "lng": -101.154035,
    "used": false,
    "id": 31
  },
  {
    "city": "RAPIDCITY",
    "state": "SD",
    "store": "MICHAELS STORE # 9012",
    "full_address": "1707 EGLIN ST, RAPID CITY, SD 57701",
    "lat": 44.097849,
    "lng": -103.183375,
    "used": false,
    "id": 32
  },
  {
    "city": "SIOUXFALLS",
    "state": "SD",
    "store": "MICHAELS STORE # 9602",
    "full_address": "3801 W 34TH ST STE 103, SIOUX FALLS, SD 57106",
    "lat": 43.520221,
    "lng": -96.773612,
    "used": false,
    "id": 33
  },
  {
    "city": "BISMARCK",
    "state": "ND",
    "store": "CVS STORE # 8628",
    "full_address": "525 S 3RD ST, BISMARCK, ND 58504",
    "lat": 46.800858,
    "lng": -100.787835,
    "used": false,
    "id": 34
  },
  {
    "city": "BISMARCK",
    "state": "ND",
    "store": "MICHAELS STORE # 1242",
    "full_address": "1459 E LASALLE DR, BISMARCK, ND 58503",
    "lat": 46.859486,
    "lng": -100.770021,
    "used": false,
    "id": 35
  },
  {
    "city": "BISMARCK",
    "state": "ND",
    "store": "CVS STORE # 8614",
    "full_address": "1225 E CALGARY AVE, BISMARCK, ND 58503",
    "lat": 46.845298,
    "lng": -100.772288,
    "used": false,
    "id": 36
  },
  {
    "city": "CARSON",
    "state": "ND",
    "store": "A&S COUNTRY MARKET",
    "full_address": "201 S MAIN ST, CARSON, ND 58529",
    "lat": 46.41878,
    "lng": -101.563983,
    "used": false,
    "id": 37
  },
  {
    "city": "CAVALIER",
    "state": "ND",
    "store": "NORTH STAR COOP",
    "full_address": "1304 HIGHWAY 5, CAVALIER, ND 58220",
    "lat": 48.791826,
    "lng": -97.642902,
    "used": false,
    "id": 38
  },
  {
    "city": "FARGO",
    "state": "ND",
    "store": "CVS STORE # 8613",
    "full_address": "1321 19TH AVE N, FARGO, ND 58102",
    "lat": 46.904802,
    "lng": -96.798317,
    "used": false,
    "id": 39
  },
  {
    "city": "FARGO",
    "state": "ND",
    "store": "CVS STORE # 8612",
    "full_address": "2425 13TH AVE S, FARGO, ND 58103",
    "lat": 46.861601,
    "lng": -96.818693,
    "used": false,
    "id": 40
  },
  {
    "city": "GRANDFORKS",
    "state": "ND",
    "store": "CVS STORE # 8620",
    "full_address": "1950 32ND AVE S, GRAND FORKS, ND 58201",
    "lat": 47.889462,
    "lng": -97.055399,
    "used": false,
    "id": 41
  },
  {
    "city": "GRANDFORKS",
    "state": "ND",
    "store": "MICHAELS STORE # 1583",
    "full_address": "3861 32ND AVE S, GRAND FORKS, ND 58201",
    "lat": 47.88943,
    "lng": -97.084074,
    "used": false,
    "id": 42
  },
  {
    "city": "MINOT",
    "state": "ND",
    "store": "CVS STORE # 8611",
    "full_address": "1520 20TH AVE SW, MINOT, ND 58701",
    "lat": 48.211469,
    "lng": -101.314634,
    "used": false,
    "id": 43
  },
  {
    "city": "WAHPETON",
    "state": "ND",
    "store": "BOLD PRINT",
    "full_address": "118 1/2 6TH ST N, WAHPETON, ND 58075",
    "lat": 46.264673,
    "lng": -96.60784,
    "used": false,
    "id": 44
  },
  {
    "city": "WESTFARGO",
    "state": "ND",
    "store": "MICHAELS STORE # 4818",
    "full_address": "1638 13TH AVE E STE 1, WEST FARGO, ND 58078",
    "lat": 46.863982,
    "lng": -96.873746,
    "used": false,
    "id": 45
  },
  {
    "city": "ANACONDA",
    "state": "MT",
    "store": "CVS STORE # 8618",
    "full_address": "1300 E PARK AVE, ANACONDA, MT 59711",
    "lat": 46.126409,
    "lng": -112.935818,
    "used": false,
    "id": 46
  },
  {
    "city": "BILLINGS",
    "state": "MT",
    "store": "CVS STORE # 5301",
    "full_address": "1311 GRAND AVE, BILLINGS, MT 59102",
    "lat": 45.784111,
    "lng": -108.548934,
    "used": false,
    "id": 47
  },
  {
    "city": "BILLINGS",
    "state": "MT",
    "store": "CVS STORE # 5302",
    "full_address": "425 MAIN ST, BILLINGS, MT 59105",
    "lat": 45.806308,
    "lng": -108.475087,
    "used": false,
    "id": 48
  },
  {
    "city": "BILLINGS",
    "state": "MT",
    "store": "MICHAELS STORE # 9916",
    "full_address": "2800 KING AVE W SUITE C, BILLINGS, MT 59102",
    "lat": 45.755128,
    "lng": -108.583736,
    "used": false,
    "id": 49
  },
  {
    "city": "BOZEMAN",
    "state": "MT",
    "store": "MICHAELS STORE # 3734",
    "full_address": "2855 N 19TH AVE STE B, BOZEMAN, MT 59718",
    "lat": 45.709389,
    "lng": -111.06753,
    "used": false,
    "id": 50
  },
  {
    "city": "BOZEMAN",
    "state": "MT",
    "store": "STAPLES # 1404",
    "full_address": "2975 MAX AVE, BOZEMAN, MT 59718",
    "lat": 45.709508,
    "lng": -111.073643,
    "used": false,
    "id": 51
  },
  {
    "city": "BOZEMAN",
    "state": "MT",
    "store": "STAPLES #469",
    "full_address": "200 S 23RD AVE, BOZEMAN, MT 59718",
    "lat": 45.678079,
    "lng": -111.068256,
    "used": false,
    "id": 52
  },
  {
    "city": "BUTTE",
    "state": "MT",
    "store": "STAPLES #484",
    "full_address": "3636 HARRISON AVE SUITE 3, BUTTE, MT 59701",
    "lat": 45.971881,
    "lng": -112.509686,
    "used": false,
    "id": 53
  },
  {
    "city": "GREATFALLS",
    "state": "MT",
    "store": "MICHAELS STORE # 1534",
    "full_address": "1601 MARKET PLACE DR SUITE 25, GREAT FALLS, MT 59404",
    "lat": 47.482603,
    "lng": -111.341749,
    "used": false,
    "id": 54
  },
  {
    "city": "GREATFALLS",
    "state": "MT",
    "store": "STAPLES #529",
    "full_address": "207 NORTHWEST BYP, GREAT FALLS, MT 59404",
    "lat": 47.518193,
    "lng": -111.318021,
    "used": false,
    "id": 55
  },
  {
    "city": "HARDIN",
    "state": "MT",
    "store": "WILD HARE MOTORSPORTS LLC",
    "full_address": "95 SAWYER LOOP, HARDIN, MT 59034",
    "lat": 45.728806,
    "lng": -107.605514,
    "used": false,
    "id": 56
  },
  {
    "city": "HELENA",
    "state": "MT",
    "store": "CVS STORE # 4278",
    "full_address": "3095 N MONTANA AVE, HELENA, MT 59601",
    "lat": 46.616177,
    "lng": -112.020945,
    "used": false,
    "id": 57
  },
  {
    "city": "HELENA",
    "state": "MT",
    "store": "CVS STORE # 8617",
    "full_address": "603 N MONTANA AVE, HELENA, MT 59601",
    "lat": 46.589811,
    "lng": -112.020345,
    "used": false,
    "id": 58
  },
  {
    "city": "HELENA",
    "state": "MT",
    "store": "STAPLES # 955",
    "full_address": "2020 CROMWELL DIXON LN, HELENA, MT 59602",
    "lat": 46.615604,
    "lng": -112.009132,
    "used": false,
    "id": 59
  },
  {
    "city": "KALISPELL",
    "state": "MT",
    "store": "MICHAELS STORE # 1262",
    "full_address": "145 TREELINE RD, KALISPELL, MT 59901",
    "lat": 48.237521,
    "lng": -114.334706,
    "used": false,
    "id": 60
  },
  {
    "city": "KALISPELL",
    "state": "MT",
    "store": "STAPLES # 830",
    "full_address": "1290 US HIGHWAY 2 E, KALISPELL, MT 59901",
    "lat": 48.211853,
    "lng": -114.284385,
    "used": false,
    "id": 61
  },
  {
    "city": "LAUREL",
    "state": "MT",
    "store": "CVS STORE # 5305",
    "full_address": "307 SE 4TH ST, LAUREL, MT 59044",
    "lat": 45.665325,
    "lng": -108.768624,
    "used": false,
    "id": 62
  },
  {
    "city": "MISSOULA",
    "state": "MT",
    "store": "MICHAELS STORE # 9812",
    "full_address": "2850 N RESERVE ST, MISSOULA, MT 59808",
    "lat": 46.891343,
    "lng": -114.036763,
    "used": false,
    "id": 63
  },
  {
    "city": "MISSOULA",
    "state": "MT",
    "store": "CVS STORE # 8622",
    "full_address": "1902 BROOKS ST, MISSOULA, MT 59801",
    "lat": 46.85287,
    "lng": -114.0117,
    "used": false,
    "id": 64
  },
  {
    "city": "MISSOULA",
    "state": "MT",
    "store": "STAPLES #588",
    "full_address": "2230 N RESERVE ST STE 300, MISSOULA, MT 59808",
    "lat": 46.885483,
    "lng": -114.036592,
    "used": false,
    "id": 65
  },
  {
    "city": "ABILENE",
    "state": "TX",
    "store": "MICHAELS STORE # 4823",
    "full_address": "3343 CATCLAW DR, ABILENE, TX 79606",
    "lat": 32.410835,
    "lng": -99.778343,
    "used": false,
    "id": 66
  },
  {
    "city": "ABILENE",
    "state": "TX",
    "store": "CVS STORE # 7443",
    "full_address": "965 N JUDGE ELY BLVD, ABILENE, TX 79601",
    "lat": 32.459245,
    "lng": -99.706023,
    "used": false,
    "id": 67
  },
  {
    "city": "ALLEN",
    "state": "TX",
    "store": "CVS STORE # 8394",
    "full_address": "1210 N ALMA DR, ALLEN, TX 75013",
    "lat": 33.115934,
    "lng": -96.69824,
    "used": false,
    "id": 68
  },
  {
    "city": "ALLEN",
    "state": "TX",
    "store": "CVS STORE # 3718",
    "full_address": "1550 STACY RD, ALLEN, TX 75002",
    "lat": 33.129522,
    "lng": -96.630009,
    "used": false,
    "id": 69
  },
  {
    "city": "ALLEN",
    "state": "TX",
    "store": "STAPLES # 1085",
    "full_address": "812 W MCDERMOTT DR, ALLEN, TX 75013",
    "lat": 33.1037,
    "lng": -96.683846,
    "used": false,
    "id": 70
  },
  {
    "city": "ALVIN",
    "state": "TX",
    "store": "TICK TOCK GROCERY #9",
    "full_address": "620 E SOUTH ST, ALVIN, TX 77511",
    "lat": 29.40907,
    "lng": -95.237,
    "used": false,
    "id": 71
  },
  {
    "city": "ALVIN",
    "state": "TX",
    "store": "CVS STORE # 6727",
    "full_address": "1600 S BYPASS 35, ALVIN, TX 77511",
    "lat": 33.357846,
    "lng": -97.704569,
    "used": false,
    "id": 72
  },
  {
    "city": "AMARILLO",
    "state": "TX",
    "store": "MICHAELS STORE # 9173",
    "full_address": "2203 S WESTERN ST STE 600, AMARILLO, TX 79109",
    "lat": 35.189291,
    "lng": -101.884028,
    "used": false,
    "id": 73
  },
  {
    "city": "AMARILLO",
    "state": "TX",
    "store": "CVS STORE # 7757",
    "full_address": "3340 S WESTERN ST, AMARILLO, TX 79109",
    "lat": 35.187211,
    "lng": -101.883975,
    "used": false,
    "id": 74
  },
  {
    "city": "AMARILLO",
    "state": "TX",
    "store": "CVS STORE # 7762",
    "full_address": "2012 S WASHINGTON ST, AMARILLO, TX 79109",
    "lat": 35.192636,
    "lng": -101.84856,
    "used": false,
    "id": 75
  },
  {
    "city": "AMARILLO",
    "state": "TX",
    "store": "CVS STORE # 1543",
    "full_address": "7301 HILLSIDE RD, AMARILLO, TX 79119",
    "lat": 35.146806,
    "lng": -101.920187,
    "used": false,
    "id": 76
  },
  {
    "city": "ANGLETON",
    "state": "TX",
    "store": "CVS STORE # 6725",
    "full_address": "601 N LOOP 274, ANGLETON, TX 77515",
    "lat": 29.171059,
    "lng": -95.433589,
    "used": false,
    "id": 77
  },
  {
    "city": "ANNA",
    "state": "TX",
    "store": "CVS STORE # 10402",
    "full_address": "2740 W WHITE ST, ANNA, TX 75409",
    "lat": 33.34608,
    "lng": -96.58445,
    "used": false,
    "id": 78
  },
  {
    "city": "ARGYLE",
    "state": "TX",
    "store": "CVS STORE # 11091",
    "full_address": "111 FM 407 E, ARGYLE, TX 76226",
    "lat": 33.101262,
    "lng": -97.188968,
    "used": false,
    "id": 79
  },
  {
    "city": "ARGYLE",
    "state": "TX",
    "store": "CVS STORE # 5002",
    "full_address": "7000 JUSTIN RD, ARGYLE, TX 76226",
    "lat": 33.07214,
    "lng": -97.109572,
    "used": false,
    "id": 80
  },
  {
    "city": "ARLINGTON",
    "state": "TX",
    "store": "CVS STORE # 7624",
    "full_address": "1800 BROWN BLVD, ARLINGTON, TX 76006",
    "lat": 32.773247,
    "lng": -97.082986,
    "used": false,
    "id": 81
  },
  {
    "city": "ARLINGTON",
    "state": "TX",
    "store": "CVS STORE # 5718",
    "full_address": "3401 S COLLINS ST, ARLINGTON, TX 76014",
    "lat": 32.691751,
    "lng": -97.097577,
    "used": false,
    "id": 82
  },
  {
    "city": "ARLINGTON",
    "state": "TX",
    "store": "CVS STORE # 3707",
    "full_address": "6151 MATLOCK RD, ARLINGTON, TX 76018",
    "lat": 32.645984,
    "lng": -97.115594,
    "used": false,
    "id": 83
  },
  {
    "city": "ARLINGTON",
    "state": "TX",
    "store": "CVS STORE # 6968",
    "full_address": "901 E PIONEER PKWY, ARLINGTON, TX 76010",
    "lat": 32.708379,
    "lng": -97.116099,
    "used": false,
    "id": 84
  },
  {
    "city": "ARLINGTON",
    "state": "TX",
    "store": "MICHAELS STORE # 1092",
    "full_address": "130 LINCOLN SQ, ARLINGTON, TX 76011",
    "lat": 32.756919,
    "lng": -97.099822,
    "used": false,
    "id": 85
  },
  {
    "city": "ARLINGTON",
    "state": "TX",
    "store": "CVS STORE # 7650",
    "full_address": "3801 SW GREEN OAKS BLVD, ARLINGTON, TX 76017",
    "lat": 32.658373,
    "lng": -97.166965,
    "used": false,
    "id": 86
  },
  {
    "city": "ATHENS",
    "state": "TX",
    "store": "CVS STORE # 7295",
    "full_address": "702 E TYLER ST, ATHENS, TX 75751",
    "lat": 32.205841,
    "lng": -95.846284,
    "used": false,
    "id": 87
  },
  {
    "city": "ATLANTA",
    "state": "TX",
    "store": "CVS STORE # 1368",
    "full_address": "101 LOOP 59, ATLANTA, TX 75551",
    "lat": 33.112556,
    "lng": -94.182992,
    "used": false,
    "id": 88
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "MUSTANG FOOD MART",
    "full_address": "10050 US HIGHWAY 183 S, AUSTIN, TX 78747",
    "lat": 30.0939,
    "lng": -97.694432,
    "used": false,
    "id": 89
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 7607",
    "full_address": "13510 W HIGHWAY 290, AUSTIN, TX 78737",
    "lat": 30.196669,
    "lng": -97.998115,
    "used": false,
    "id": 90
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 59",
    "full_address": "4001 W WILLIAM CANNON DR, AUSTIN, TX 78749",
    "lat": 30.218255,
    "lng": -97.835303,
    "used": false,
    "id": 91
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 7210",
    "full_address": "1950 W WILLIAM CANNON DR # 147, AUSTIN, TX 78745",
    "lat": 30.202266,
    "lng": -97.804446,
    "used": false,
    "id": 92
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 6892",
    "full_address": "2402 GUADALUPE ST, AUSTIN, TX 78705",
    "lat": 30.287877,
    "lng": -97.741902,
    "used": false,
    "id": 93
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 6893",
    "full_address": "3569 FAR WEST BLVD, AUSTIN, TX 78731",
    "lat": 30.353774,
    "lng": -97.754029,
    "used": false,
    "id": 94
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 6964",
    "full_address": "2610 LAKE AUSTIN BLVD, AUSTIN, TX 78703",
    "lat": 30.281539,
    "lng": -97.775637,
    "used": false,
    "id": 95
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 10139",
    "full_address": "7300 N FM 620 RD, AUSTIN, TX 78726",
    "lat": 30.405707,
    "lng": -97.852991,
    "used": false,
    "id": 96
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 8925",
    "full_address": "14057 BEE CAVE PKWY, AUSTIN, TX 78738",
    "lat": 30.315627,
    "lng": -97.951952,
    "used": false,
    "id": 97
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 8387",
    "full_address": "3500 W SLAUGHTER LN, AUSTIN, TX 78749",
    "lat": 30.183616,
    "lng": -97.849795,
    "used": false,
    "id": 98
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 10888",
    "full_address": "500 CONGRESS AVE, AUSTIN, TX 78701",
    "lat": 30.267223,
    "lng": -97.743126,
    "used": false,
    "id": 99
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 10669",
    "full_address": "8200 STATE HIGHWAY 45, AUSTIN, TX 78739",
    "lat": 30.19356,
    "lng": -97.923811,
    "used": false,
    "id": 100
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "MICHAELS STORE # 1304",
    "full_address": "10225 RESEARCH BLVD STE 2000, AUSTIN, TX 78759",
    "lat": 30.39469,
    "lng": -97.744055,
    "used": false,
    "id": 101
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "MICHAELS STORE # 6700",
    "full_address": "12770 SHOPS PKWY STE 100, AUSTIN, TX 78738",
    "lat": 30.305784,
    "lng": -97.942294,
    "used": false,
    "id": 102
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "MICHAELS STORE # 5038",
    "full_address": "14028 N HIGHWAY 183 BLD C, AUSTIN, TX 78717",
    "lat": 30.477503,
    "lng": -97.80312,
    "used": false,
    "id": 103
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 11210",
    "full_address": "2213 AIRPORT BLVD, AUSTIN, TX 78722",
    "lat": 30.285963,
    "lng": -97.705459,
    "used": false,
    "id": 104
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 1430",
    "full_address": "2101 S LAMAR BLVD B, AUSTIN, TX 78704",
    "lat": 30.24753,
    "lng": -97.770342,
    "used": false,
    "id": 105
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 7719",
    "full_address": "2900 W ANDERSON LN STE 10, AUSTIN, TX 78757",
    "lat": 30.36013,
    "lng": -97.73767,
    "used": false,
    "id": 106
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 6822",
    "full_address": "5256 BURNET RD STE B, AUSTIN, TX 78756",
    "lat": 30.32547,
    "lng": -97.74027,
    "used": false,
    "id": 107
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "CVS STORE # 7243",
    "full_address": "3201 BEE CAVES RD, AUSTIN, TX 78746",
    "lat": 30.27208,
    "lng": -97.80083,
    "used": false,
    "id": 108
  },
  {
    "city": "AUSTIN",
    "state": "TX",
    "store": "MICHAELS STORE # 1328",
    "full_address": "3201 BEE CAVES RD STE 112, AUSTIN, TX 78746",
    "lat": 30.272564,
    "lng": -97.799409,
    "used": false,
    "id": 109
  },
  {
    "city": "AZLE",
    "state": "TX",
    "store": "ASCUBADIVING",
    "full_address": "149 W MAIN ST, AZLE, TX 76020",
    "lat": 32.891257,
    "lng": -97.543747,
    "used": false,
    "id": 110
  },
  {
    "city": "BALCHSPRINGS",
    "state": "TX",
    "store": "CVS STORE # 7417",
    "full_address": "11820 ELAM RD, BALCH SPRINGS, TX 75180",
    "lat": 32.719105,
    "lng": -96.623618,
    "used": false,
    "id": 111
  },
  {
    "city": "BANDERA",
    "state": "TX",
    "store": "CVS STORE # 10336",
    "full_address": "1202 MAIN ST, BANDERA, TX 78003",
    "lat": 41.321412,
    "lng": -85.697064,
    "used": false,
    "id": 112
  },
  {
    "city": "BASTROP",
    "state": "TX",
    "store": "COMMUNITY GARDENS",
    "full_address": "1067 HIGHWAY 71 W, BASTROP, TX 78602",
    "lat": 30.10956,
    "lng": -97.39984,
    "used": false,
    "id": 113
  },
  {
    "city": "BASTROP",
    "state": "TX",
    "store": "DROP ZONE SHIPPING RECEIVING",
    "full_address": "201 HUNTERS CROSSING BLVD 10, BASTROP, TX 78602",
    "lat": 30.107346,
    "lng": -97.357256,
    "used": false,
    "id": 114
  },
  {
    "city": "BAYCITY",
    "state": "TX",
    "store": "CVS STORE # 6723",
    "full_address": "2711 7TH ST, BAY CITY, TX 77414",
    "lat": 28.983289,
    "lng": -95.957989,
    "used": false,
    "id": 115
  },
  {
    "city": "BAYTOWN",
    "state": "TX",
    "store": "MICHAELS STORE # 8724",
    "full_address": "6614 GARTH RD, BAYTOWN, TX 77521",
    "lat": 29.798631,
    "lng": -94.979469,
    "used": false,
    "id": 116
  },
  {
    "city": "BAYTOWN",
    "state": "TX",
    "store": "CVS STORE # 5388",
    "full_address": "3923 GARTH RD, BAYTOWN, TX 77521",
    "lat": 29.765505,
    "lng": -94.977461,
    "used": false,
    "id": 117
  },
  {
    "city": "BEAUMONT",
    "state": "TX",
    "store": "MICHAELS STORE # 5059",
    "full_address": "4450 DOWLEN RD, BEAUMONT, TX 77706",
    "lat": 30.121875,
    "lng": -94.156768,
    "used": false,
    "id": 118
  },
  {
    "city": "BEAUMONT",
    "state": "TX",
    "store": "CVS STORE # 7472",
    "full_address": "6850 EASTEX FWY, BEAUMONT, TX 77708",
    "lat": 30.145406,
    "lng": -94.17814,
    "used": false,
    "id": 119
  },
  {
    "city": "BEAUMONT",
    "state": "TX",
    "store": "CVS STORE # 7813",
    "full_address": "3595 COLLEGE ST, BEAUMONT, TX 77701",
    "lat": 30.068315,
    "lng": -94.128135,
    "used": false,
    "id": 120
  },
  {
    "city": "BEDFORD",
    "state": "TX",
    "store": "CVS STORE # 7449",
    "full_address": "2900 CENTRAL DR, BEDFORD, TX 76021",
    "lat": 32.852135,
    "lng": -97.131768,
    "used": false,
    "id": 121
  },
  {
    "city": "BEEVILLE",
    "state": "TX",
    "store": "C.B.S. GROCERY STORE",
    "full_address": "801 W MILAM ST, BEEVILLE, TX 78102",
    "lat": 28.396933,
    "lng": -97.756428,
    "used": false,
    "id": 122
  },
  {
    "city": "BELTON",
    "state": "TX",
    "store": "CVS STORE # 10414",
    "full_address": "2849 N MAIN ST, BELTON, TX 76513",
    "lat": 31.084465,
    "lng": -97.457491,
    "used": false,
    "id": 123
  },
  {
    "city": "BENBROOK",
    "state": "TX",
    "store": "CVS STORE # 6981",
    "full_address": "8660 HIGHWAY 377 S, BENBROOK, TX 76126",
    "lat": 32.679733,
    "lng": -97.463568,
    "used": false,
    "id": 124
  },
  {
    "city": "BORGER",
    "state": "TX",
    "store": "CVS STORE # 3244",
    "full_address": "230 N CEDAR ST, BORGER, TX 79007",
    "lat": 35.669521,
    "lng": -101.397306,
    "used": false,
    "id": 125
  },
  {
    "city": "BROWNSVILLE",
    "state": "TX",
    "store": "MICHAELS STORE # 7807",
    "full_address": "571 E MORRISON RD, BROWNSVILLE, TX 78526",
    "lat": 25.967359,
    "lng": -97.507408,
    "used": false,
    "id": 126
  },
  {
    "city": "BROWNSVILLE",
    "state": "TX",
    "store": "CVS STORE # 2701",
    "full_address": "790 E ALTON GLOOR BLVD, BROWNSVILLE, TX 78526",
    "lat": 25.97891,
    "lng": -97.50523,
    "used": false,
    "id": 127
  },
  {
    "city": "BROWNSVILLE",
    "state": "TX",
    "store": "GET IMPORT & EXPORT INC",
    "full_address": "22 E 4TH ST, BROWNSVILLE, TX 78520",
    "lat": 25.90385,
    "lng": -97.506865,
    "used": false,
    "id": 128
  },
  {
    "city": "BROWNSVILLE",
    "state": "TX",
    "store": "STAPLES # 1086",
    "full_address": "2436 PABLO KISEL BLVD, BROWNSVILLE, TX 78526",
    "lat": 25.957519,
    "lng": -97.507119,
    "used": false,
    "id": 129
  },
  {
    "city": "BROWNWOOD",
    "state": "TX",
    "store": "CVS STORE # 7269",
    "full_address": "1319 AUSTIN AVE, BROWNWOOD, TX 76801",
    "lat": 31.710864,
    "lng": -98.978137,
    "used": false,
    "id": 130
  },
  {
    "city": "BRYAN",
    "state": "TX",
    "store": "CVS STORE # 6590",
    "full_address": "3000 S TEXAS AVE, BRYAN, TX 77802",
    "lat": 30.643461,
    "lng": -96.353426,
    "used": false,
    "id": 131
  },
  {
    "city": "BUDA",
    "state": "TX",
    "store": "CVS STORE # 10535",
    "full_address": "220 S FM 1626, BUDA, TX 78610",
    "lat": 30.096219,
    "lng": -97.874856,
    "used": false,
    "id": 132
  },
  {
    "city": "BURLESON",
    "state": "TX",
    "store": "MICHAELS STORE # 2722",
    "full_address": "1151 N BURLESON BLVD, BURLESON, TX 76028",
    "lat": 32.567076,
    "lng": -97.323071,
    "used": false,
    "id": 133
  },
  {
    "city": "CAMERON",
    "state": "TX",
    "store": "CVS STORE # 7729",
    "full_address": "1605 W 4TH ST, CAMERON, TX 76520",
    "lat": 30.856576,
    "lng": -96.988513,
    "used": false,
    "id": 134
  },
  {
    "city": "CANTON",
    "state": "TX",
    "store": "CVS STORE # 7466",
    "full_address": "1215 S TRADE DAYS BLVD, CANTON, TX 75103",
    "lat": 32.545947,
    "lng": -95.863071,
    "used": false,
    "id": 135
  },
  {
    "city": "CANYONLAKE",
    "state": "TX",
    "store": "CVS STORE # 10403",
    "full_address": "8049 FM 2673, CANYON LAKE, TX 78133",
    "lat": 29.8431,
    "lng": -98.26742,
    "used": false,
    "id": 136
  },
  {
    "city": "CARROLLTON",
    "state": "TX",
    "store": "TAX PREP AND MORE",
    "full_address": "3733 N JOSEY LN 112, CARROLLTON, TX 75007",
    "lat": 33.01262,
    "lng": -96.88797,
    "used": false,
    "id": 137
  },
  {
    "city": "CARROLLTON",
    "state": "TX",
    "store": "CVS STORE # 6960",
    "full_address": "2142 N JOSEY LN, CARROLLTON, TX 75006",
    "lat": 32.97337,
    "lng": -96.889833,
    "used": false,
    "id": 138
  },
  {
    "city": "CARTHAGE",
    "state": "TX",
    "store": "CVS STORE # 7463",
    "full_address": "801 W PANOLA ST, CARTHAGE, TX 75633",
    "lat": 32.157745,
    "lng": -94.35128,
    "used": false,
    "id": 139
  },
  {
    "city": "CEDARHILL",
    "state": "TX",
    "store": "MICHAELS STORE # 3765",
    "full_address": "751 N HIGHWAY 67, CEDAR HILL, TX 75104",
    "lat": 32.603958,
    "lng": -96.937278,
    "used": false,
    "id": 140
  },
  {
    "city": "CEDARPARK",
    "state": "TX",
    "store": "MICHAELS STORE # 1302",
    "full_address": "5001 183A TOLL RD SUITE 10, CEDAR PARK, TX 78613",
    "lat": 30.533889,
    "lng": -97.819643,
    "used": false,
    "id": 141
  },
  {
    "city": "CEDARPARK",
    "state": "TX",
    "store": "CVS STORE # 4186",
    "full_address": "1950 BAGDAD RD, CEDAR PARK, TX 78613",
    "lat": 30.529868,
    "lng": -97.844968,
    "used": false,
    "id": 142
  },
  {
    "city": "CELINA",
    "state": "TX",
    "store": "CVS STORE # 10413",
    "full_address": "310 S PRESTON RD, CELINA, TX 75009",
    "lat": 33.32028,
    "lng": -96.77647,
    "used": false,
    "id": 143
  },
  {
    "city": "CENTER",
    "state": "TX",
    "store": "CVS STORE # 7480",
    "full_address": "640 HURST ST, CENTER, TX 75935",
    "lat": 31.797337,
    "lng": -94.190369,
    "used": false,
    "id": 144
  },
  {
    "city": "CHANNELVIEW",
    "state": "TX",
    "store": "CVS STORE # 6742",
    "full_address": "814 SHELDON RD, CHANNELVIEW, TX 77530",
    "lat": 29.788764,
    "lng": -95.124548,
    "used": false,
    "id": 145
  },
  {
    "city": "CIBOLO",
    "state": "TX",
    "store": "CVS STORE # 10595",
    "full_address": "200 CIBOLO VALLEY DR, CIBOLO, TX 78108",
    "lat": 29.571933,
    "lng": -98.240515,
    "used": false,
    "id": 146
  },
  {
    "city": "CIBOLO",
    "state": "TX",
    "store": "CVS STORE # 11045",
    "full_address": "5334 FM 1103, CIBOLO, TX 78108",
    "lat": 29.58525,
    "lng": -98.21181,
    "used": false,
    "id": 147
  },
  {
    "city": "CLEBURNE",
    "state": "TX",
    "store": "CVS STORE # 6818",
    "full_address": "614 W HENDERSON ST, CLEBURNE, TX 76033",
    "lat": 32.346047,
    "lng": -97.393864,
    "used": false,
    "id": 148
  },
  {
    "city": "COLLEGESTATION",
    "state": "TX",
    "store": "MICHAELS STORE # 7782",
    "full_address": "1505 UNIVERSITY DR E 300, COLLEGE STATION, TX 77840",
    "lat": 30.639633,
    "lng": -96.316719,
    "used": false,
    "id": 149
  },
  {
    "city": "COLLEGESTATION",
    "state": "TX",
    "store": "CVS STORE # 6740",
    "full_address": "2411 TEXAS AVE S, COLLEGE STATION, TX 77840",
    "lat": 30.608293,
    "lng": -96.310336,
    "used": false,
    "id": 150
  },
  {
    "city": "CONROE",
    "state": "TX",
    "store": "THE SHIPPING STORE 3091",
    "full_address": "3091 COLLEGE PARK DR, CONROE, TX 77384",
    "lat": 30.205331,
    "lng": -95.463134,
    "used": false,
    "id": 151
  },
  {
    "city": "CONROE",
    "state": "TX",
    "store": "CVS STORE # 10580",
    "full_address": "9884 HIGHWAY 242, CONROE, TX 77385",
    "lat": 30.208436,
    "lng": -95.427465,
    "used": false,
    "id": 152
  },
  {
    "city": "CONROE",
    "state": "TX",
    "store": "CVS STORE # 10140",
    "full_address": "3705 FM 1488 RD, CONROE, TX 77384",
    "lat": 30.228138,
    "lng": -95.519404,
    "used": false,
    "id": 153
  },
  {
    "city": "CONROE",
    "state": "TX",
    "store": "MICHAELS STORE # 2023",
    "full_address": "19075 INTERSTATE 45 S 104, CONROE, TX 77385",
    "lat": 30.184257,
    "lng": -95.451896,
    "used": false,
    "id": 154
  },
  {
    "city": "CONROE",
    "state": "TX",
    "store": "MICHAELS STORE # 1324",
    "full_address": "361 S LOOP 336 W, CONROE, TX 77304",
    "lat": 30.278968,
    "lng": -95.459121,
    "used": false,
    "id": 155
  },
  {
    "city": "CONVERSE",
    "state": "TX",
    "store": "CVS STORE # 6955",
    "full_address": "8027 KITTY HAWK RD, CONVERSE, TX 78109",
    "lat": 29.535572,
    "lng": -98.330611,
    "used": false,
    "id": 156
  },
  {
    "city": "COPPELL",
    "state": "TX",
    "store": "CVS STORE # 7469",
    "full_address": "290 N DENTON TAP RD, COPPELL, TX 75019",
    "lat": 32.976166,
    "lng": -96.993533,
    "used": false,
    "id": 157
  },
  {
    "city": "COPPELL",
    "state": "TX",
    "store": "CVS STORE # 3187",
    "full_address": "1000 E SANDY LAKE RD, COPPELL, TX 75019",
    "lat": 32.969456,
    "lng": -96.959724,
    "used": false,
    "id": 158
  },
  {
    "city": "COPPERASCOVE",
    "state": "TX",
    "store": "THE UPS STORE",
    "full_address": "101 OAK ST A, COPPERAS COVE, TX 76522",
    "lat": 31.11997,
    "lng": -97.884857,
    "used": false,
    "id": 159
  },
  {
    "city": "CORINTH",
    "state": "TX",
    "store": "CVS STORE # 10642",
    "full_address": "1101 FM 2181, CORINTH, TX 76210",
    "lat": 33.132184,
    "lng": -97.09433,
    "used": false,
    "id": 160
  },
  {
    "city": "CORPUSCHRISTI",
    "state": "TX",
    "store": "CVS STORE # 7004",
    "full_address": "6601 EVERHART RD STE E, CORPUS CHRISTI, TX 78413",
    "lat": 27.69086,
    "lng": -97.39989,
    "used": false,
    "id": 161
  },
  {
    "city": "CORPUSCHRISTI",
    "state": "TX",
    "store": "CVS STORE # 2580",
    "full_address": "7442 S STAPLES ST, CORPUS CHRISTI, TX 78413",
    "lat": 27.669037,
    "lng": -97.394178,
    "used": false,
    "id": 162
  },
  {
    "city": "CORPUSCHRISTI",
    "state": "TX",
    "store": "CVS STORE # 6991",
    "full_address": "4166 S STAPLES ST, CORPUS CHRISTI, TX 78411",
    "lat": 27.725692,
    "lng": -97.378677,
    "used": false,
    "id": 163
  },
  {
    "city": "CORPUSCHRISTI",
    "state": "TX",
    "store": "CVS STORE # 7437",
    "full_address": "2102 AIRLINE RD, CORPUS CHRISTI, TX 78414",
    "lat": 27.692021,
    "lng": -97.363478,
    "used": false,
    "id": 164
  },
  {
    "city": "CORPUSCHRISTI",
    "state": "TX",
    "store": "CVS STORE # 7471",
    "full_address": "14525 S PADRE ISLAND DR, CORPUS CHRISTI, TX 78418",
    "lat": 27.617083,
    "lng": -97.221915,
    "used": false,
    "id": 165
  },
  {
    "city": "CORPUSCHRISTI",
    "state": "TX",
    "store": "CVS STORE # 2328",
    "full_address": "3205 S ALAMEDA ST, CORPUS CHRISTI, TX 78404",
    "lat": 27.756547,
    "lng": -97.38986,
    "used": false,
    "id": 166
  },
  {
    "city": "CORPUSCHRISTI",
    "state": "TX",
    "store": "MICHAELS STORE # 1681",
    "full_address": "4717 S PADRE ISLAND DR, CORPUS CHRISTI, TX 78411",
    "lat": 27.714231,
    "lng": -97.387496,
    "used": false,
    "id": 167
  },
  {
    "city": "CORSICANA",
    "state": "TX",
    "store": "CVS STORE # 6854",
    "full_address": "601 W 7TH AVE, CORSICANA, TX 75110",
    "lat": 32.089248,
    "lng": -96.467959,
    "used": false,
    "id": 168
  },
  {
    "city": "CROSBY",
    "state": "TX",
    "store": "CVS STORE # 7296",
    "full_address": "14630 FM 2100 RD, CROSBY, TX 77532",
    "lat": 29.898793,
    "lng": -95.063453,
    "used": false,
    "id": 169
  },
  {
    "city": "CYPRESS",
    "state": "TX",
    "store": "CVS STORE # 10602",
    "full_address": "10515 FRY RD A1, CYPRESS, TX 77433",
    "lat": 29.939156,
    "lng": -95.723081,
    "used": false,
    "id": 170
  },
  {
    "city": "CYPRESS",
    "state": "TX",
    "store": "CVS STORE # 5839",
    "full_address": "8960 BARKER CYPRESS RD, CYPRESS, TX 77433",
    "lat": 29.908033,
    "lng": -95.685914,
    "used": false,
    "id": 171
  },
  {
    "city": "CYPRESS",
    "state": "TX",
    "store": "CVS STORE # 4397",
    "full_address": "12550 LOUETTA RD, CYPRESS, TX 77429",
    "lat": 29.996574,
    "lng": -95.612174,
    "used": false,
    "id": 172
  },
  {
    "city": "CYPRESS",
    "state": "TX",
    "store": "MICHAELS STORE # 1069",
    "full_address": "25715 HIGHWAY 290, CYPRESS, TX 77429",
    "lat": 29.965892,
    "lng": -95.69165,
    "used": false,
    "id": 173
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "EAGLE POSTAL EXPRESS",
    "full_address": "12895 JOSEY LN 124, DALLAS, TX 75234",
    "lat": 32.9232,
    "lng": -96.8828,
    "used": false,
    "id": 174
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "FIESTA PHARMACY",
    "full_address": "2947 S BUCKNER BLVD, DALLAS, TX 75227",
    "lat": 32.761008,
    "lng": -96.685504,
    "used": false,
    "id": 175
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 10324",
    "full_address": "6420 GASTON AVE, DALLAS, TX 75214",
    "lat": 32.813934,
    "lng": -96.752155,
    "used": false,
    "id": 176
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 7748",
    "full_address": "10003 MARSH LN, DALLAS, TX 75229",
    "lat": 32.88116,
    "lng": -96.85686,
    "used": false,
    "id": 177
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 7672",
    "full_address": "3798 FOREST LN, DALLAS, TX 75244",
    "lat": 32.90897,
    "lng": -96.85201,
    "used": false,
    "id": 178
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 5314",
    "full_address": "1411 MAIN ST, DALLAS, TX 75202",
    "lat": 32.78056,
    "lng": -96.79985,
    "used": false,
    "id": 179
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "STAPLES # 1127",
    "full_address": "11700 PRESTON RD, DALLAS, TX 75230",
    "lat": 32.908286,
    "lng": -96.804449,
    "used": false,
    "id": 180
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "MICHAELS STORE # 8838",
    "full_address": "5301 BELT LINE RD STE 101, DALLAS, TX 75254",
    "lat": 32.955741,
    "lng": -96.815887,
    "used": false,
    "id": 181
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 5894",
    "full_address": "13033 COIT RD, DALLAS, TX 75240",
    "lat": 32.925754,
    "lng": -96.769214,
    "used": false,
    "id": 182
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 7412",
    "full_address": "5370 W LOVERS LN STE 310, DALLAS, TX 75209",
    "lat": 32.851165,
    "lng": -96.820468,
    "used": false,
    "id": 183
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 7413",
    "full_address": "10014 GARLAND RD, DALLAS, TX 75218",
    "lat": 32.838384,
    "lng": -96.696271,
    "used": false,
    "id": 184
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 7430",
    "full_address": "8555 FERGUSON RD, DALLAS, TX 75228",
    "lat": 32.811317,
    "lng": -96.702319,
    "used": false,
    "id": 185
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 7740",
    "full_address": "10455 N CENTRAL EXPY, DALLAS, TX 75231",
    "lat": 32.889308,
    "lng": -96.770047,
    "used": false,
    "id": 186
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 6965",
    "full_address": "7203 SKILLMAN ST, DALLAS, TX 75231",
    "lat": 32.878716,
    "lng": -96.73502,
    "used": false,
    "id": 187
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 7440",
    "full_address": "17410 MARSH LN, DALLAS, TX 75287",
    "lat": 32.987132,
    "lng": -96.8547,
    "used": false,
    "id": 188
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 7664",
    "full_address": "1235 S BUCKNER BLVD, DALLAS, TX 75217",
    "lat": 32.733639,
    "lng": -96.682941,
    "used": false,
    "id": 189
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 6963",
    "full_address": "7102 CAMPBELL RD, DALLAS, TX 75248",
    "lat": 32.979166,
    "lng": -96.785534,
    "used": false,
    "id": 190
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 3900",
    "full_address": "14041 NOEL RD, DALLAS, TX 75240",
    "lat": 32.93876,
    "lng": -96.817972,
    "used": false,
    "id": 191
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "MICHAELS STORE # 2712",
    "full_address": "5500 GREENVILLE AVE STE 700, DALLAS, TX 75206",
    "lat": 32.853458,
    "lng": -96.768562,
    "used": false,
    "id": 192
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 7643",
    "full_address": "6832 SNIDER PLZ, DALLAS, TX 75205",
    "lat": 32.84874,
    "lng": -96.787764,
    "used": false,
    "id": 193
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 2979",
    "full_address": "6120 E MOCKINGBIRD LN, DALLAS, TX 75214",
    "lat": 32.836468,
    "lng": -96.760831,
    "used": false,
    "id": 194
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 10056",
    "full_address": "5050 S LANCASTER RD, DALLAS, TX 75216",
    "lat": 32.686838,
    "lng": -96.789877,
    "used": false,
    "id": 195
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 10948",
    "full_address": "108 W DAVIS ST, DALLAS, TX 75208",
    "lat": 32.749441,
    "lng": -96.823354,
    "used": false,
    "id": 196
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 10909",
    "full_address": "6474 E NORTHWEST HWY, DALLAS, TX 75214",
    "lat": 32.8571,
    "lng": -96.7501,
    "used": false,
    "id": 197
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 10634",
    "full_address": "2350 N FITZHUGH AVE, DALLAS, TX 75204",
    "lat": 32.811516,
    "lng": -96.781386,
    "used": false,
    "id": 198
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 4985",
    "full_address": "8335 WESTCHESTER DR STE 140, DALLAS, TX 75225",
    "lat": 32.864065,
    "lng": -96.806593,
    "used": false,
    "id": 199
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 6824",
    "full_address": "8024 WALNUT HILL LN, DALLAS, TX 75231",
    "lat": 32.8801,
    "lng": -96.768484,
    "used": false,
    "id": 200
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 6781",
    "full_address": "2323 W ILLINOIS AVE, DALLAS, TX 75224",
    "lat": 32.720382,
    "lng": -96.856554,
    "used": false,
    "id": 201
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 6777",
    "full_address": "4207 LEMMON AVE, DALLAS, TX 75219",
    "lat": 32.815891,
    "lng": -96.81032,
    "used": false,
    "id": 202
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 296",
    "full_address": "2420 W WHEATLAND RD, DALLAS, TX 75237",
    "lat": 32.647519,
    "lng": -96.857442,
    "used": false,
    "id": 203
  },
  {
    "city": "DALLAS",
    "state": "TX",
    "store": "CVS STORE # 4272",
    "full_address": "4202 ROSS AVE, DALLAS, TX 75204",
    "lat": 32.800322,
    "lng": -96.783256,
    "used": false,
    "id": 204
  },
  {
    "city": "DECATUR",
    "state": "TX",
    "store": "CVS STORE # 4880",
    "full_address": "805 W BUSINESS 380, DECATUR, TX 76234",
    "lat": 33.276092,
    "lng": -97.514176,
    "used": false,
    "id": 205
  },
  {
    "city": "DEERPARK",
    "state": "TX",
    "store": "CVS STORE # 3699",
    "full_address": "3505 CENTER ST, DEER PARK, TX 77536",
    "lat": 29.680105,
    "lng": -95.123252,
    "used": false,
    "id": 206
  },
  {
    "city": "DELRIO",
    "state": "TX",
    "store": "CVS STORE # 10356",
    "full_address": "409 VETERANS BLVD, DEL RIO, TX 78840",
    "lat": 29.367687,
    "lng": -100.898883,
    "used": false,
    "id": 207
  },
  {
    "city": "DENISON",
    "state": "TX",
    "store": "CVS STORE # 6984",
    "full_address": "2910 W FM 120, DENISON, TX 75020",
    "lat": 33.762041,
    "lng": -96.578986,
    "used": false,
    "id": 208
  },
  {
    "city": "DENTON",
    "state": "TX",
    "store": "MICHAELS STORE # 3727",
    "full_address": "1800 S LOOP 288 106, DENTON, TX 76205",
    "lat": 33.194042,
    "lng": -97.099868,
    "used": false,
    "id": 209
  },
  {
    "city": "DENTON",
    "state": "TX",
    "store": "CVS STORE # 6856",
    "full_address": "116 W UNIVERSITY DR, DENTON, TX 76201",
    "lat": 33.23089,
    "lng": -97.132639,
    "used": false,
    "id": 210
  },
  {
    "city": "DESOTO",
    "state": "TX",
    "store": "CVS STORE # 8342",
    "full_address": "1305 W BELT LINE RD, DESOTO, TX 75115",
    "lat": 32.589883,
    "lng": -96.891359,
    "used": false,
    "id": 211
  },
  {
    "city": "DIANA",
    "state": "TX",
    "store": "DIANA HARDWARE",
    "full_address": "2114 US HIGHWAY 259 S, DIANA, TX 75640",
    "lat": 32.698528,
    "lng": -94.751358,
    "used": false,
    "id": 212
  },
  {
    "city": "DICKINSON",
    "state": "TX",
    "store": "MICHAELS STORE # 8759",
    "full_address": "3130 GULF FWY S, DICKINSON, TX 77539",
    "lat": 29.466359,
    "lng": -95.087155,
    "used": false,
    "id": 213
  },
  {
    "city": "DICKINSON",
    "state": "TX",
    "store": "CVS STORE # 6248",
    "full_address": "100 FM 517 RD E, DICKINSON, TX 77539",
    "lat": 29.449318,
    "lng": -95.076655,
    "used": false,
    "id": 214
  },
  {
    "city": "DONNA",
    "state": "TX",
    "store": "CVS STORE # 10412",
    "full_address": "618 N MAIN ST 5, DONNA, TX 78537",
    "lat": 26.179982,
    "lng": -98.052665,
    "used": false,
    "id": 215
  },
  {
    "city": "DUMAS",
    "state": "TX",
    "store": "CVS STORE # 4820",
    "full_address": "100 N DUMAS AVE, DUMAS, TX 79029",
    "lat": 35.866602,
    "lng": -101.97323,
    "used": false,
    "id": 216
  },
  {
    "city": "DUNCANVILLE",
    "state": "TX",
    "store": "CVS STORE # 7702",
    "full_address": "603 S CEDAR RIDGE DR, DUNCANVILLE, TX 75137",
    "lat": 32.647036,
    "lng": -96.925481,
    "used": false,
    "id": 217
  },
  {
    "city": "EDINBURG",
    "state": "TX",
    "store": "CVS STORE # 248",
    "full_address": "2121 W TRENTON RD, EDINBURG, TX 78539",
    "lat": 26.264712,
    "lng": -98.193116,
    "used": false,
    "id": 218
  },
  {
    "city": "EDINBURG",
    "state": "TX",
    "store": "CVS STORE # 10405",
    "full_address": "103 W MONTE CRISTO RD, EDINBURG, TX 78541",
    "lat": 26.337278,
    "lng": -98.156924,
    "used": false,
    "id": 219
  },
  {
    "city": "EDINBURG",
    "state": "TX",
    "store": "ALEX'S BOOT SHOE AND LUGGAGE R",
    "full_address": "608 E UNIVERSITY DR, EDINBURG, TX 78539",
    "lat": 26.30019,
    "lng": -98.15659,
    "used": false,
    "id": 220
  },
  {
    "city": "EDINBURG",
    "state": "TX",
    "store": "MICHAELS STORE # 5571",
    "full_address": "315 E TRENTON RD, EDINBURG, TX 78539",
    "lat": 26.261639,
    "lng": -98.169589,
    "used": false,
    "id": 221
  },
  {
    "city": "ELPASO",
    "state": "TX",
    "store": "MICHAELS STORE # 8377",
    "full_address": "6450 N DESERT BLVD 5, EL PASO, TX 79912",
    "lat": 31.886371,
    "lng": -106.578573,
    "used": false,
    "id": 222
  },
  {
    "city": "ELPASO",
    "state": "TX",
    "store": "CVS STORE # 11020",
    "full_address": "680 E REDD RD, EL PASO, TX 79912",
    "lat": 31.859364,
    "lng": -106.558693,
    "used": false,
    "id": 223
  },
  {
    "city": "ELPASO",
    "state": "TX",
    "store": "CVS STORE # 10995",
    "full_address": "12051 TIERRA ESTE RD, EL PASO, TX 79938",
    "lat": 31.784157,
    "lng": -106.259764,
    "used": false,
    "id": 224
  },
  {
    "city": "ELPASO",
    "state": "TX",
    "store": "CVS STORE # 11160",
    "full_address": "9060 DYER ST, EL PASO, TX 79904",
    "lat": 31.868858,
    "lng": -106.428702,
    "used": false,
    "id": 225
  },
  {
    "city": "ELPASO",
    "state": "TX",
    "store": "CVS STORE # 11044",
    "full_address": "1780 N LEE TREVINO DR, EL PASO, TX 79936",
    "lat": 31.764251,
    "lng": -106.318873,
    "used": false,
    "id": 226
  },
  {
    "city": "ELPASO",
    "state": "TX",
    "store": "CVS STORE # 10874",
    "full_address": "5305 MONTANA AVE, EL PASO, TX 79903",
    "lat": 31.783681,
    "lng": -106.426394,
    "used": false,
    "id": 227
  },
  {
    "city": "ELPASO",
    "state": "TX",
    "store": "MICHAELS STORE # 1672",
    "full_address": "1313 GEORGE DIETER DR STE C, EL PASO, TX 79936",
    "lat": 31.723683,
    "lng": -106.303061,
    "used": false,
    "id": 228
  },
  {
    "city": "ELPASO",
    "state": "TX",
    "store": "MICHAELS STORE # 1068",
    "full_address": "811 SUNLAND PARK DR, EL PASO, TX 79912",
    "lat": 31.818322,
    "lng": -106.545304,
    "used": false,
    "id": 229
  },
  {
    "city": "ELPASO",
    "state": "TX",
    "store": "CVS STORE # 10215",
    "full_address": "1212 MCRAE BLVD, EL PASO, TX 79925",
    "lat": 31.76196,
    "lng": -106.355141,
    "used": false,
    "id": 230
  },
  {
    "city": "ELPASO",
    "state": "TX",
    "store": "CVS STORE # 10600",
    "full_address": "3401 JOE BATTLE BLVD, EL PASO, TX 79936",
    "lat": 31.794954,
    "lng": -106.267765,
    "used": false,
    "id": 231
  },
  {
    "city": "ELGIN",
    "state": "TX",
    "store": "CVS STORE # 10337",
    "full_address": "1300 HIGHWAY 290 W, ELGIN, TX 78621",
    "lat": 30.35076,
    "lng": -97.387416,
    "used": false,
    "id": 232
  },
  {
    "city": "ELSA",
    "state": "TX",
    "store": "CVS STORE # 835",
    "full_address": "103 W EDINBURG AVE, ELSA, TX 78543",
    "lat": 26.293392,
    "lng": -97.993287,
    "used": false,
    "id": 233
  },
  {
    "city": "ENNIS",
    "state": "TX",
    "store": "CVS STORE # 7732",
    "full_address": "605 W ENNIS AVE, ENNIS, TX 75119",
    "lat": 32.325512,
    "lng": -96.631869,
    "used": false,
    "id": 234
  },
  {
    "city": "EULESS",
    "state": "TX",
    "store": "BRU CITY EULESS",
    "full_address": "13000 TRINITY BLVD, EULESS, TX 76040",
    "lat": 32.819605,
    "lng": -97.084724,
    "used": false,
    "id": 235
  },
  {
    "city": "EULESS",
    "state": "TX",
    "store": "MICHAELS STORE # 1269",
    "full_address": "2901 RIO GRANDE BLVD STE 700, EULESS, TX 76039",
    "lat": 32.87508,
    "lng": -97.101376,
    "used": false,
    "id": 236
  },
  {
    "city": "EULESS",
    "state": "TX",
    "store": "STAPLES # 1070",
    "full_address": "2800 STATE HIGHWAY 121 1000, EULESS, TX 76039",
    "lat": 32.877888,
    "lng": -97.099658,
    "used": false,
    "id": 237
  },
  {
    "city": "FLORESVILLE",
    "state": "TX",
    "store": "CVS STORE # 10842",
    "full_address": "744 US HIGHWAY 181 N, FLORESVILLE, TX 78114",
    "lat": 29.168525,
    "lng": -98.182085,
    "used": false,
    "id": 238
  },
  {
    "city": "FLOWERMOUND",
    "state": "TX",
    "store": "CVS STORE # 7787",
    "full_address": "2220 CROSS TIMBERS RD, FLOWER MOUND, TX 75028",
    "lat": 33.034491,
    "lng": -97.062439,
    "used": false,
    "id": 239
  },
  {
    "city": "FLOWERMOUND",
    "state": "TX",
    "store": "MICHAELS STORE # 5622",
    "full_address": "6101 LONG PRAIRIE RD STE 2400, FLOWER MOUND, TX 75028",
    "lat": 33.069468,
    "lng": -97.084544,
    "used": false,
    "id": 240
  },
  {
    "city": "FORESTHILL",
    "state": "TX",
    "store": "CVS STORE # 6903",
    "full_address": "3350 FOREST HILL CIR, FOREST HILL, TX 76140",
    "lat": 32.645614,
    "lng": -97.269913,
    "used": false,
    "id": 241
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 6817",
    "full_address": "6548 MEADOWBROOK DR, FORT WORTH, TX 76112",
    "lat": 32.74551,
    "lng": -97.21714,
    "used": false,
    "id": 242
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 8330",
    "full_address": "6320 RUFE SNOW DR, FORT WORTH, TX 76148",
    "lat": 32.8608,
    "lng": -97.2374,
    "used": false,
    "id": 243
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 11161",
    "full_address": "515 HOUSTON ST, FORT WORTH, TX 76102",
    "lat": 32.75383,
    "lng": -97.3314,
    "used": false,
    "id": 244
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "STAPLES # 1187",
    "full_address": "1660 S UNIVERSITY DR, FORT WORTH, TX 76107",
    "lat": 32.726941,
    "lng": -97.364555,
    "used": false,
    "id": 245
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 7278",
    "full_address": "4333 WESTERN CENTER BLVD, FORT WORTH, TX 76137",
    "lat": 32.861217,
    "lng": -97.291748,
    "used": false,
    "id": 246
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 10489",
    "full_address": "8601 BOAT CLUB RD, FORT WORTH, TX 76179",
    "lat": 32.879895,
    "lng": -97.425859,
    "used": false,
    "id": 247
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 10436",
    "full_address": "5201 GOLDEN TRIANGLE BLVD, FORT WORTH, TX 76244",
    "lat": 32.93151,
    "lng": -97.272248,
    "used": false,
    "id": 248
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 10886",
    "full_address": "7220 BLUE MOUND RD, FORT WORTH, TX 76131",
    "lat": 32.872959,
    "lng": -97.34244,
    "used": false,
    "id": 249
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 7600",
    "full_address": "9620 WHITE SETTLEMENT RD, FORT WORTH, TX 76108",
    "lat": 32.762341,
    "lng": -97.484439,
    "used": false,
    "id": 250
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 7642",
    "full_address": "6640 LAKE WORTH BLVD, FORT WORTH, TX 76135",
    "lat": 32.812252,
    "lng": -97.432341,
    "used": false,
    "id": 251
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 7631",
    "full_address": "2603 W BERRY ST, FORT WORTH, TX 76109",
    "lat": 32.706053,
    "lng": -97.354506,
    "used": false,
    "id": 252
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 7575",
    "full_address": "5012 TRAIL LAKE DR, FORT WORTH, TX 76133",
    "lat": 30.354995,
    "lng": -95.733472,
    "used": false,
    "id": 253
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "MICHAELS STORE # 2048",
    "full_address": "4921 OVERTON RIDGE BLVD, FORT WORTH, TX 76132",
    "lat": 32.674377,
    "lng": -97.401969,
    "used": false,
    "id": 254
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "MICHAELS STORE # 1300",
    "full_address": "6600 LAKE WORTH BLVD, FORT WORTH, TX 76135",
    "lat": 32.814247,
    "lng": -97.428909,
    "used": false,
    "id": 255
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "MICHAELS STORE # 1160",
    "full_address": "359 CARROLL ST, FORT WORTH, TX 76107",
    "lat": 32.755893,
    "lng": -97.351112,
    "used": false,
    "id": 256
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "GALACTIC GAMEZ WEST",
    "full_address": "9649 WHITE SETTLEMENT RD, FORT WORTH, TX 76108",
    "lat": 32.761289,
    "lng": -97.487713,
    "used": false,
    "id": 257
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 7678",
    "full_address": "5301 RIVER OAKS BLVD, FORT WORTH, TX 76114",
    "lat": 32.780719,
    "lng": -97.390081,
    "used": false,
    "id": 258
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 7455",
    "full_address": "700 W SEMINARY DR, FORT WORTH, TX 76115",
    "lat": 32.684996,
    "lng": -97.33174,
    "used": false,
    "id": 259
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 7237",
    "full_address": "3614 CAMP BOWIE BLVD, FORT WORTH, TX 76107",
    "lat": 32.747401,
    "lng": -97.370946,
    "used": false,
    "id": 260
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 5976",
    "full_address": "8560 S HULEN ST, FORT WORTH, TX 76123",
    "lat": 32.617946,
    "lng": -97.388563,
    "used": false,
    "id": 261
  },
  {
    "city": "FORTWORTH",
    "state": "TX",
    "store": "CVS STORE # 5255",
    "full_address": "3401 ALTA MERE DR, FORT WORTH, TX 76116",
    "lat": 32.721395,
    "lng": -97.441084,
    "used": false,
    "id": 262
  },
  {
    "city": "FREEPORT",
    "state": "TX",
    "store": "CVS STORE # 6767",
    "full_address": "1853 W 2ND ST, FREEPORT, TX 77541",
    "lat": 28.957679,
    "lng": -95.372803,
    "used": false,
    "id": 263
  },
  {
    "city": "FRISCO",
    "state": "TX",
    "store": "CVS STORE # 10524",
    "full_address": "1177 US HIGHWAY 380, FRISCO, TX 75033",
    "lat": 33.2187,
    "lng": -96.8212,
    "used": false,
    "id": 264
  },
  {
    "city": "FRISCO",
    "state": "TX",
    "store": "STAPLES # 1102",
    "full_address": "3333 PRESTON RD PRESTON RIDGE SHOPPING CTR, FRISCO, TX 75034",
    "lat": 33.108205,
    "lng": -96.845416,
    "used": false,
    "id": 265
  },
  {
    "city": "FRISCO",
    "state": "TX",
    "store": "CVS STORE # 10581",
    "full_address": "12740 ELDORADO PKWY, FRISCO, TX 75035",
    "lat": 33.175138,
    "lng": -96.767623,
    "used": false,
    "id": 266
  },
  {
    "city": "FRISCO",
    "state": "TX",
    "store": "CVS STORE # 7825",
    "full_address": "5401 LEBANON RD, FRISCO, TX 75034",
    "lat": 33.116311,
    "lng": -96.840898,
    "used": false,
    "id": 267
  },
  {
    "city": "FRISCO",
    "state": "TX",
    "store": "MICHAELS STORE # 1268",
    "full_address": "5255 ELDORADO PKWY, FRISCO, TX 75033",
    "lat": 33.172794,
    "lng": -96.84172,
    "used": false,
    "id": 268
  },
  {
    "city": "FRISCO",
    "state": "TX",
    "store": "CVS STORE # 7562",
    "full_address": "9075 LEGACY DR, FRISCO, TX 75033",
    "lat": 33.15394,
    "lng": -96.84878,
    "used": false,
    "id": 269
  },
  {
    "city": "GAINESVILLE",
    "state": "TX",
    "store": "CVS STORE # 6901",
    "full_address": "1520 N GRAND AVE, GAINESVILLE, TX 76240",
    "lat": 33.64015,
    "lng": -97.133318,
    "used": false,
    "id": 270
  },
  {
    "city": "GALVESTON",
    "state": "TX",
    "store": "CVS STORE # 7756",
    "full_address": "2425 BROADWAY ST, GALVESTON, TX 77550",
    "lat": 29.299603,
    "lng": -94.793349,
    "used": false,
    "id": 271
  },
  {
    "city": "GALVESTON",
    "state": "TX",
    "store": "CVS STORE # 6736",
    "full_address": "2326 61ST ST, GALVESTON, TX 77551",
    "lat": 29.276132,
    "lng": -94.83137,
    "used": false,
    "id": 272
  },
  {
    "city": "GARLAND",
    "state": "TX",
    "store": "MICHAELS STORE # 4721",
    "full_address": "5325 N GARLAND AVE, GARLAND, TX 75040",
    "lat": 32.966358,
    "lng": -96.64582,
    "used": false,
    "id": 273
  },
  {
    "city": "GARLAND",
    "state": "TX",
    "store": "CVS STORE # 7481",
    "full_address": "1372 BELT LINE RD, GARLAND, TX 75040",
    "lat": 32.945056,
    "lng": -96.647158,
    "used": false,
    "id": 274
  },
  {
    "city": "GARLAND",
    "state": "TX",
    "store": "PAGECALL WIRELESS",
    "full_address": "1402 NORTHWEST HWY STE 105B, GARLAND, TX 75041",
    "lat": 32.863664,
    "lng": -96.64896,
    "used": false,
    "id": 275
  },
  {
    "city": "GEORGETOWN",
    "state": "TX",
    "store": "MICHAELS STORE # 5724",
    "full_address": "1013 W UNIVERSITY AVE STE 600, GEORGETOWN, TX 78628",
    "lat": 30.631578,
    "lng": -97.695567,
    "used": false,
    "id": 276
  },
  {
    "city": "GEORGETOWN",
    "state": "TX",
    "store": "CVS STORE # 8323",
    "full_address": "4426 WILLIAMS DR, GEORGETOWN, TX 78628",
    "lat": 30.678587,
    "lng": -97.710102,
    "used": false,
    "id": 277
  },
  {
    "city": "GEORGETOWN",
    "state": "TX",
    "store": "CVS STORE # 6894",
    "full_address": "1102 S AUSTIN AVE, GEORGETOWN, TX 78626",
    "lat": 30.63375,
    "lng": -97.67831,
    "used": false,
    "id": 278
  },
  {
    "city": "GLADEWATER",
    "state": "TX",
    "store": "CVS STORE # 7444",
    "full_address": "1402 BROADWAY AVE, GLADEWATER, TX 75647",
    "lat": 32.53244,
    "lng": -94.92751,
    "used": false,
    "id": 279
  },
  {
    "city": "GRANBURY",
    "state": "TX",
    "store": "CVS STORE # 7292",
    "full_address": "1101 E US HIGHWAY 377, GRANBURY, TX 76048",
    "lat": 32.43517,
    "lng": -97.772986,
    "used": false,
    "id": 280
  },
  {
    "city": "GRANBURY",
    "state": "TX",
    "store": "STAPLES # 1708",
    "full_address": "301 E US HIGHWAY 377 112, GRANBURY, TX 76048",
    "lat": 32.432199,
    "lng": -97.785437,
    "used": false,
    "id": 281
  },
  {
    "city": "GRANBURY",
    "state": "TX",
    "store": "MICHAELS STORE # 1169",
    "full_address": "3906 E US HIGHWAY 377 114, GRANBURY, TX 76049",
    "lat": 32.458332,
    "lng": -97.727882,
    "used": false,
    "id": 282
  },
  {
    "city": "GRANDPRAIRIE",
    "state": "TX",
    "store": "COPY AND SHIP HQ GP",
    "full_address": "2580 W CAMP WISDOM RD, GRAND PRAIRIE, TX 75052",
    "lat": 32.6485,
    "lng": -97.046,
    "used": false,
    "id": 283
  },
  {
    "city": "GRANDPRAIRIE",
    "state": "TX",
    "store": "CVS STORE # 8345",
    "full_address": "5195 LAKE RIDGE PKWY, GRAND PRAIRIE, TX 75052",
    "lat": 32.589149,
    "lng": -97.031301,
    "used": false,
    "id": 284
  },
  {
    "city": "GRANDPRAIRIE",
    "state": "TX",
    "store": "MICHAELS STORE # 1351",
    "full_address": "3166 S HIGHWAY 161 140, GRAND PRAIRIE, TX 75052",
    "lat": 32.696067,
    "lng": -97.023963,
    "used": false,
    "id": 285
  },
  {
    "city": "GRANDPRAIRIE",
    "state": "TX",
    "store": "CVS STORE # 7421",
    "full_address": "810 W PIONEER PKWY, GRAND PRAIRIE, TX 75051",
    "lat": 32.709674,
    "lng": -97.015654,
    "used": false,
    "id": 286
  },
  {
    "city": "GRANDPRAIRIE",
    "state": "TX",
    "store": "CVS STORE # 6775",
    "full_address": "701 E MAIN ST, GRAND PRAIRIE, TX 75050",
    "lat": 32.745848,
    "lng": -96.996071,
    "used": false,
    "id": 287
  },
  {
    "city": "GRAPEVINE",
    "state": "TX",
    "store": "CVS STORE # 7806",
    "full_address": "2051 HALL JOHNSON RD, GRAPEVINE, TX 76051",
    "lat": 32.89343,
    "lng": -97.097595,
    "used": false,
    "id": 288
  },
  {
    "city": "GRAPEVINE",
    "state": "TX",
    "store": "CVS STORE # 7451",
    "full_address": "2105 W NORTHWEST HWY, GRAPEVINE, TX 76051",
    "lat": 32.941114,
    "lng": -97.099351,
    "used": false,
    "id": 289
  },
  {
    "city": "GREENVILLE",
    "state": "TX",
    "store": "CVS STORE # 6806",
    "full_address": "5010 WESLEY ST, GREENVILLE, TX 75402",
    "lat": 33.119964,
    "lng": -96.109314,
    "used": false,
    "id": 290
  },
  {
    "city": "GREENVILLE",
    "state": "TX",
    "store": "STAPLES # 1098",
    "full_address": "6834 WESLEY ST D, GREENVILLE, TX 75402",
    "lat": 33.0993,
    "lng": -96.11404,
    "used": false,
    "id": 291
  },
  {
    "city": "GUNBARRELCITY",
    "state": "TX",
    "store": "CVS STORE # 7419",
    "full_address": "1279 W MAIN ST, GUN BARREL CITY, TX 75156",
    "lat": 32.330867,
    "lng": -96.13525,
    "used": false,
    "id": 292
  },
  {
    "city": "HARLINGEN",
    "state": "TX",
    "store": "CVS STORE # 8962",
    "full_address": "2015 S 77 SUNSHINE STRIP, HARLINGEN, TX 78550",
    "lat": 26.173,
    "lng": -97.6734,
    "used": false,
    "id": 293
  },
  {
    "city": "HELOTES",
    "state": "TX",
    "store": "CVS STORE # 8990",
    "full_address": "12980 BANDERA RD, HELOTES, TX 78023",
    "lat": 29.563589,
    "lng": -98.686279,
    "used": false,
    "id": 294
  },
  {
    "city": "HENDERSON",
    "state": "TX",
    "store": "CVS STORE # 6959",
    "full_address": "725 E MAIN ST, HENDERSON, TX 75652",
    "lat": 32.152228,
    "lng": -94.787408,
    "used": false,
    "id": 295
  },
  {
    "city": "HEREFORD",
    "state": "TX",
    "store": "CVS STORE # 7818",
    "full_address": "101 W PARK AVE, HEREFORD, TX 79045",
    "lat": 34.822113,
    "lng": -102.405787,
    "used": false,
    "id": 296
  },
  {
    "city": "HOOKS",
    "state": "TX",
    "store": "PHILLIPS FOREST PRODUCTS",
    "full_address": "652 PALMER DR, HOOKS, TX 75561",
    "lat": 33.473675,
    "lng": -94.301147,
    "used": false,
    "id": 297
  },
  {
    "city": "HORIZONCITY",
    "state": "TX",
    "store": "POSTAL NETWORKS",
    "full_address": "125 N KENAZO AVE, HORIZON CITY, TX 79928",
    "lat": 31.6851,
    "lng": -106.1888,
    "used": false,
    "id": 298
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 7479",
    "full_address": "6011 KIRBY DR, HOUSTON, TX 77005",
    "lat": 29.71795,
    "lng": -95.41811,
    "used": false,
    "id": 299
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 6242",
    "full_address": "6161 TELEPHONE RD, HOUSTON, TX 77087",
    "lat": 29.67711,
    "lng": -95.28953,
    "used": false,
    "id": 300
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 3176",
    "full_address": "7102 BEECHNUT ST, HOUSTON, TX 77074",
    "lat": 29.69254,
    "lng": -95.51075,
    "used": false,
    "id": 301
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 7126",
    "full_address": "2910 WESTHEIMER RD, HOUSTON, TX 77098",
    "lat": 29.74253,
    "lng": -95.42195,
    "used": false,
    "id": 302
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "STAPLES # 1860",
    "full_address": "1919 TAYLOR ST SAWYER VILLAGE, HOUSTON, TX 77007",
    "lat": 29.775695,
    "lng": -95.383584,
    "used": false,
    "id": 303
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CELL TECH REPAIRS",
    "full_address": "5600 TELEPHONE RD STE A, HOUSTON, TX 77087",
    "lat": 29.683977,
    "lng": -95.298546,
    "used": false,
    "id": 304
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "THE GREEN HOUSE",
    "full_address": "611 HOUSTON AVE, HOUSTON, TX 77007",
    "lat": 29.765304,
    "lng": -95.375258,
    "used": false,
    "id": 305
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "ICE BOX",
    "full_address": "12968 WESTHEIMER RD, HOUSTON, TX 77077",
    "lat": 29.736384,
    "lng": -95.614654,
    "used": false,
    "id": 306
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 5320",
    "full_address": "8550 W AIRPORT BLVD, HOUSTON, TX 77071",
    "lat": 29.641965,
    "lng": -95.527705,
    "used": false,
    "id": 307
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 5969",
    "full_address": "5725 N ELDRIDGE PKWY, HOUSTON, TX 77041",
    "lat": 29.851243,
    "lng": -95.606371,
    "used": false,
    "id": 308
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 7162",
    "full_address": "1003 RICHMOND AVE, HOUSTON, TX 77006",
    "lat": 29.734431,
    "lng": -95.391601,
    "used": false,
    "id": 309
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 5968",
    "full_address": "402 GRAY ST, HOUSTON, TX 77002",
    "lat": 29.751838,
    "lng": -95.376558,
    "used": false,
    "id": 310
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 7092",
    "full_address": "110 W 20TH ST, HOUSTON, TX 77008",
    "lat": 29.803941,
    "lng": -95.398285,
    "used": false,
    "id": 311
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 5981",
    "full_address": "2828 SPEARS RD, HOUSTON, TX 77067",
    "lat": 29.96483,
    "lng": -95.462472,
    "used": false,
    "id": 312
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 7222",
    "full_address": "4131 ALDINE MAIL ROUTE RD, HOUSTON, TX 77039",
    "lat": 29.902911,
    "lng": -95.332733,
    "used": false,
    "id": 313
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 7038",
    "full_address": "6504 W LITTLE YORK RD, HOUSTON, TX 77040",
    "lat": 29.865799,
    "lng": -95.487098,
    "used": false,
    "id": 314
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 5910",
    "full_address": "4150 N SHEPHERD DR, HOUSTON, TX 77018",
    "lat": 29.825407,
    "lng": -95.410556,
    "used": false,
    "id": 315
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 5884",
    "full_address": "12260 BELLAIRE BLVD, HOUSTON, TX 77072",
    "lat": 29.703682,
    "lng": -95.595524,
    "used": false,
    "id": 316
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 7154",
    "full_address": "5603 FM 1960 RD W, HOUSTON, TX 77069",
    "lat": 31.892044,
    "lng": -97.328373,
    "used": false,
    "id": 317
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 3177",
    "full_address": "5204 RICHMOND AVE, HOUSTON, TX 77056",
    "lat": 29.731593,
    "lng": -95.466733,
    "used": false,
    "id": 318
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 3178",
    "full_address": "6079 HIGHWAY 6 N, HOUSTON, TX 77084",
    "lat": 30.458409,
    "lng": -96.514818,
    "used": false,
    "id": 319
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 6514",
    "full_address": "1325 CYPRESS CREEK PKWY, HOUSTON, TX 77090",
    "lat": 30.014814,
    "lng": -95.449521,
    "used": false,
    "id": 320
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 6665",
    "full_address": "10222 EAST FWY, HOUSTON, TX 77029",
    "lat": 29.77327,
    "lng": -95.249408,
    "used": false,
    "id": 321
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 6005",
    "full_address": "7710 GESSNER RD, HOUSTON, TX 77040",
    "lat": 29.886136,
    "lng": -95.540805,
    "used": false,
    "id": 322
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 6239",
    "full_address": "806 S 75TH ST, HOUSTON, TX 77023",
    "lat": 29.7172,
    "lng": -95.29491,
    "used": false,
    "id": 323
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 6241",
    "full_address": "4516 HARRISBURG BLVD, HOUSTON, TX 77011",
    "lat": 29.743897,
    "lng": -95.330703,
    "used": false,
    "id": 324
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 6650",
    "full_address": "1339 S DAIRY ASHFORD RD, HOUSTON, TX 77077",
    "lat": 29.754584,
    "lng": -95.606004,
    "used": false,
    "id": 325
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "MICHAELS STORE # 9180",
    "full_address": "2650 ELDRIDGE PKWY, HOUSTON, TX 77082",
    "lat": 29.7339,
    "lng": -95.6275,
    "used": false,
    "id": 326
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CELL REPAIR",
    "full_address": "12579 RICHMOND AVE STE 300, HOUSTON, TX 77082",
    "lat": 29.729671,
    "lng": -95.604686,
    "used": false,
    "id": 327
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "BAMMEL FOOD MART DELI",
    "full_address": "10131 OLD BAMMEL N HOUSTON RD, HOUSTON, TX 77086",
    "lat": 29.92527,
    "lng": -95.49812,
    "used": false,
    "id": 328
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "KWIK COPY/COPY CLUB",
    "full_address": "4001 SAN JACINTO ST, HOUSTON, TX 77004",
    "lat": 29.735138,
    "lng": -95.379228,
    "used": false,
    "id": 329
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "RICHMOND CORNER",
    "full_address": "9550 RICHMOND AVE, HOUSTON, TX 77063",
    "lat": 29.728994,
    "lng": -95.534309,
    "used": false,
    "id": 330
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "BFM FOOD MART",
    "full_address": "5825 BELLAIRE BLVD, HOUSTON, TX 77081",
    "lat": 29.705464,
    "lng": -95.483054,
    "used": false,
    "id": 331
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "DOLLAR RX PHARMACY",
    "full_address": "8721 JENSEN DR UNIT H, HOUSTON, TX 77093",
    "lat": 29.839142,
    "lng": -95.34284,
    "used": false,
    "id": 332
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "AMIGOS CENTER-AP291",
    "full_address": "7245 BISSONNET ST, HOUSTON, TX 77074",
    "lat": 29.68624,
    "lng": -95.509589,
    "used": false,
    "id": 333
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "MICHAELS STORE # 8845",
    "full_address": "7630 CYPRESS CREEK PKWY, HOUSTON, TX 77070",
    "lat": 29.9638,
    "lng": -95.5437,
    "used": false,
    "id": 334
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 5667",
    "full_address": "19715 STATE HIGHWAY 249, HOUSTON, TX 77070",
    "lat": 29.981418,
    "lng": -95.568253,
    "used": false,
    "id": 335
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "MICHAELS STORE # 1103",
    "full_address": "6823 HIGHWAY 6 N, HOUSTON, TX 77084",
    "lat": 29.876199,
    "lng": -95.645462,
    "used": false,
    "id": 336
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "MICHAELS STORE # 9444",
    "full_address": "3904 BISSONNET ST, HOUSTON, TX 77005",
    "lat": 29.723289,
    "lng": -95.439567,
    "used": false,
    "id": 337
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "MICHAELS STORE # 1310",
    "full_address": "14287 E SAM HOUSTON PKWY N, HOUSTON, TX 77044",
    "lat": 29.927252,
    "lng": -95.205119,
    "used": false,
    "id": 338
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "MICHAELS STORE # 1683",
    "full_address": "7560 WESTHEIMER RD UNIT A, HOUSTON, TX 77063",
    "lat": 29.7399,
    "lng": -95.503,
    "used": false,
    "id": 339
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "MICHAELS STORE # 2719",
    "full_address": "9666 KATY FWY, HOUSTON, TX 77055",
    "lat": 29.7861,
    "lng": -95.5306,
    "used": false,
    "id": 340
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 7364",
    "full_address": "8620 JONES RD, HOUSTON, TX 77065",
    "lat": 29.899089,
    "lng": -95.584446,
    "used": false,
    "id": 341
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 7486",
    "full_address": "6532 SAN FELIPE ST, HOUSTON, TX 77057",
    "lat": 29.750511,
    "lng": -95.499797,
    "used": false,
    "id": 342
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 7476",
    "full_address": "5401 WASHINGTON AVE, HOUSTON, TX 77007",
    "lat": 29.770615,
    "lng": -95.416449,
    "used": false,
    "id": 343
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 6001",
    "full_address": "13555 BEECHNUT ST, HOUSTON, TX 77083",
    "lat": 29.688484,
    "lng": -95.620945,
    "used": false,
    "id": 344
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 6726",
    "full_address": "8201 KATY FWY, HOUSTON, TX 77024",
    "lat": 29.783491,
    "lng": -95.484923,
    "used": false,
    "id": 345
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 6728",
    "full_address": "11540 WESTHEIMER RD, HOUSTON, TX 77077",
    "lat": 29.736669,
    "lng": -95.581989,
    "used": false,
    "id": 346
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 6294",
    "full_address": "5212 ANTOINE DR, HOUSTON, TX 77092",
    "lat": 29.840351,
    "lng": -95.473103,
    "used": false,
    "id": 347
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 6744",
    "full_address": "14606 RICHMOND AVE, HOUSTON, TX 77082",
    "lat": 29.729364,
    "lng": -95.644878,
    "used": false,
    "id": 348
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 5517",
    "full_address": "14115 E SAM HOUSTON PKWY N, HOUSTON, TX 77044",
    "lat": 29.885684,
    "lng": -95.200648,
    "used": false,
    "id": 349
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 5269",
    "full_address": "5510 W OREM DR, HOUSTON, TX 77085",
    "lat": 29.627296,
    "lng": -95.465643,
    "used": false,
    "id": 350
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 5840",
    "full_address": "1001 WAUGH DR, HOUSTON, TX 77019",
    "lat": 29.757246,
    "lng": -95.398095,
    "used": false,
    "id": 351
  },
  {
    "city": "HOUSTON",
    "state": "TX",
    "store": "CVS STORE # 3693",
    "full_address": "7950 S GESSNER RD, HOUSTON, TX 77036",
    "lat": 29.691787,
    "lng": -95.535867,
    "used": false,
    "id": 352
  },
  {
    "city": "HUMBLE",
    "state": "TX",
    "store": "CVS STORE # 10979",
    "full_address": "17900 W LAKE HOUSTON PKWY, HUMBLE, TX 77346",
    "lat": 29.977536,
    "lng": -95.169131,
    "used": false,
    "id": 353
  },
  {
    "city": "HUMBLE",
    "state": "TX",
    "store": "MICHAELS STORE # 5813",
    "full_address": "19653 HIGHWAY 59 N, HUMBLE, TX 77338",
    "lat": 30.001736,
    "lng": -95.27004,
    "used": false,
    "id": 354
  },
  {
    "city": "HUMBLE",
    "state": "TX",
    "store": "MICHAELS STORE # 1159",
    "full_address": "19123 W LAKE HOUSTON PKWY, HUMBLE, TX 77346",
    "lat": 29.996437,
    "lng": -95.163894,
    "used": false,
    "id": 355
  },
  {
    "city": "HUMBLE",
    "state": "TX",
    "store": "CVS STORE # 5328",
    "full_address": "5440 ATASCOCITA RD, HUMBLE, TX 77346",
    "lat": 29.988703,
    "lng": -95.192026,
    "used": false,
    "id": 356
  },
  {
    "city": "HUMBLE",
    "state": "TX",
    "store": "CVS STORE # 7151",
    "full_address": "8000 N SAM HOUSTON PKWY E, HUMBLE, TX 77396",
    "lat": 29.93773,
    "lng": -95.26955,
    "used": false,
    "id": 357
  },
  {
    "city": "HUNTSVILLE",
    "state": "TX",
    "store": "CVS STORE # 6655",
    "full_address": "1569 11TH ST, HUNTSVILLE, TX 77340",
    "lat": 30.72279,
    "lng": -95.557983,
    "used": false,
    "id": 358
  },
  {
    "city": "HUNTSVILLE",
    "state": "TX",
    "store": "PACK AND SHIP",
    "full_address": "3011 HIGHWAY 30 W 101, HUNTSVILLE, TX 77340",
    "lat": 30.717328,
    "lng": -95.573406,
    "used": false,
    "id": 359
  },
  {
    "city": "HURST",
    "state": "TX",
    "store": "MICHAELS STORE # 9964",
    "full_address": "846 NE MALL BLVD, HURST, TX 76053",
    "lat": 32.824771,
    "lng": -97.199516,
    "used": false,
    "id": 360
  },
  {
    "city": "HURST",
    "state": "TX",
    "store": "CVS STORE # 485",
    "full_address": "1233 PRECINCT LINE RD, HURST, TX 76053",
    "lat": 32.832571,
    "lng": -97.186319,
    "used": false,
    "id": 361
  },
  {
    "city": "HUTTO",
    "state": "TX",
    "store": "CVS STORE # 10486",
    "full_address": "301 CHRIS KELLEY BLVD, HUTTO, TX 78634",
    "lat": 30.534723,
    "lng": -97.563454,
    "used": false,
    "id": 362
  },
  {
    "city": "IRVING",
    "state": "TX",
    "store": "MICHAELS STORE # 1056",
    "full_address": "7635 N MACARTHUR BLVD, IRVING, TX 75063",
    "lat": 32.920848,
    "lng": -96.975845,
    "used": false,
    "id": 363
  },
  {
    "city": "IRVING",
    "state": "TX",
    "store": "CVS STORE # 7679",
    "full_address": "934 E IRVING BLVD, IRVING, TX 75060",
    "lat": 32.811839,
    "lng": -96.934983,
    "used": false,
    "id": 364
  },
  {
    "city": "IRVING",
    "state": "TX",
    "store": "CVS STORE # 7741",
    "full_address": "1333 S STORY RD, IRVING, TX 75060",
    "lat": 32.80077,
    "lng": -96.977861,
    "used": false,
    "id": 365
  },
  {
    "city": "IRVING",
    "state": "TX",
    "store": "CVS STORE # 7715",
    "full_address": "410 W ROCHELLE RD, IRVING, TX 75062",
    "lat": 32.84425,
    "lng": -96.95013,
    "used": false,
    "id": 366
  },
  {
    "city": "IRVING",
    "state": "TX",
    "store": "CVS STORE # 11389",
    "full_address": "8675 CYPRESS WATERS BLVD, IRVING, TX 75063",
    "lat": 32.9221,
    "lng": -96.9934,
    "used": false,
    "id": 367
  },
  {
    "city": "JACKSONVILLE",
    "state": "TX",
    "store": "CVS STORE # 7780",
    "full_address": "824 S JACKSON ST, JACKSONVILLE, TX 75766",
    "lat": 31.956757,
    "lng": -95.266951,
    "used": false,
    "id": 368
  },
  {
    "city": "JARRELL",
    "state": "TX",
    "store": "MASTER LEVEL BUSINESS SERVICES",
    "full_address": "2436 COUNTY ROAD 311, JARRELL, TX 76537",
    "lat": 30.777649,
    "lng": -97.594099,
    "used": false,
    "id": 369
  },
  {
    "city": "KATY",
    "state": "TX",
    "store": "CVS STORE # 10952",
    "full_address": "3950 W GRAND PKWY N, KATY, TX 77449",
    "lat": 29.801414,
    "lng": -95.775088,
    "used": false,
    "id": 370
  },
  {
    "city": "KATY",
    "state": "TX",
    "store": "CVS STORE # 10177",
    "full_address": "2720 FM 1463 RD, KATY, TX 77494",
    "lat": 29.751281,
    "lng": -95.851638,
    "used": false,
    "id": 371
  },
  {
    "city": "KATY",
    "state": "TX",
    "store": "MICHAELS STORE # 8761",
    "full_address": "23514 WESTHEIMER PKWY, KATY, TX 77494",
    "lat": 29.7355,
    "lng": -95.7743,
    "used": false,
    "id": 372
  },
  {
    "city": "KATY",
    "state": "TX",
    "store": "CVS STORE # 7291",
    "full_address": "1616 S MASON RD, KATY, TX 77450",
    "lat": 29.758269,
    "lng": -95.751636,
    "used": false,
    "id": 373
  },
  {
    "city": "KATY",
    "state": "TX",
    "store": "CVS STORE # 3702",
    "full_address": "3103 FRY RD, KATY, TX 77449",
    "lat": 29.814889,
    "lng": -95.720615,
    "used": false,
    "id": 374
  },
  {
    "city": "KATY",
    "state": "TX",
    "store": "MICHAELS STORE # 1363",
    "full_address": "2838 W GRAND PKWY N, KATY, TX 77449",
    "lat": 29.818233,
    "lng": -95.770049,
    "used": false,
    "id": 375
  },
  {
    "city": "KATY",
    "state": "TX",
    "store": "CVS STORE # 1996",
    "full_address": "24950 FRANZ RD, KATY, TX 77493",
    "lat": 29.80227,
    "lng": -95.8013,
    "used": false,
    "id": 376
  },
  {
    "city": "KATY",
    "state": "TX",
    "store": "CVS STORE # 11098",
    "full_address": "322 CANE ISLAND PKWY, KATY, TX 77494",
    "lat": 29.77168,
    "lng": -95.85038,
    "used": false,
    "id": 377
  },
  {
    "city": "KAUFMAN",
    "state": "TX",
    "store": "CVS STORE # 7404",
    "full_address": "102 E MULBERRY ST, KAUFMAN, TX 75142",
    "lat": 32.589039,
    "lng": -96.309077,
    "used": false,
    "id": 378
  },
  {
    "city": "KELLER",
    "state": "TX",
    "store": "CVS STORE # 7663",
    "full_address": "101 N RUFE SNOW DR, KELLER, TX 76248",
    "lat": 32.934447,
    "lng": -97.229196,
    "used": false,
    "id": 379
  },
  {
    "city": "KERRVILLE",
    "state": "TX",
    "store": "CVS STORE # 7728",
    "full_address": "112 MAIN ST, KERRVILLE, TX 78028",
    "lat": 30.052284,
    "lng": -99.146106,
    "used": false,
    "id": 380
  },
  {
    "city": "KILGORE",
    "state": "TX",
    "store": "CVS STORE # 6925",
    "full_address": "1000 STONE RD, KILGORE, TX 75662",
    "lat": 32.392015,
    "lng": -94.861351,
    "used": false,
    "id": 381
  },
  {
    "city": "KILLEEN",
    "state": "TX",
    "store": "CVS STORE # 10585",
    "full_address": "3300 W STAN SCHLUETER LOOP, KILLEEN, TX 76549",
    "lat": 31.085535,
    "lng": -97.784777,
    "used": false,
    "id": 382
  },
  {
    "city": "KILLEEN",
    "state": "TX",
    "store": "THE ATTIC SELF STORAGE",
    "full_address": "701 N 46TH ST, KILLEEN, TX 76543",
    "lat": 31.1155,
    "lng": -97.6934,
    "used": false,
    "id": 383
  },
  {
    "city": "KINGSVILLE",
    "state": "TX",
    "store": "CVS STORE # 656",
    "full_address": "1000 E KING AVE, KINGSVILLE, TX 78363",
    "lat": 27.515694,
    "lng": -97.856063,
    "used": false,
    "id": 384
  },
  {
    "city": "KINGWOOD",
    "state": "TX",
    "store": "CVS STORE # 7475",
    "full_address": "1350 KINGWOOD DR, KINGWOOD, TX 77339",
    "lat": 30.049404,
    "lng": -95.235581,
    "used": false,
    "id": 385
  },
  {
    "city": "KYLE",
    "state": "TX",
    "store": "CVS STORE # 3505",
    "full_address": "102 N OLD HIGHWAY 81, KYLE, TX 78640",
    "lat": 29.988713,
    "lng": -97.873611,
    "used": false,
    "id": 386
  },
  {
    "city": "LAFERIA",
    "state": "TX",
    "store": "CVS STORE # 10338",
    "full_address": "224 N MAIN ST, LA FERIA, TX 78559",
    "lat": 26.15945,
    "lng": -97.82398,
    "used": false,
    "id": 387
  },
  {
    "city": "LAMARQUE",
    "state": "TX",
    "store": "CVS STORE # 10598",
    "full_address": "204 NEWMAN RD, LA MARQUE, TX 77568",
    "lat": 29.377471,
    "lng": -95.000996,
    "used": false,
    "id": 388
  },
  {
    "city": "LAPORTE",
    "state": "TX",
    "store": "GARDEN OF EDEN FLORAL",
    "full_address": "10515 SPENCER HWY, LA PORTE, TX 77571",
    "lat": 29.6643,
    "lng": -95.0703,
    "used": false,
    "id": 389
  },
  {
    "city": "LAPORTE",
    "state": "TX",
    "store": "CVS STORE # 11209",
    "full_address": "3122 UNDERWOOD RD, LA PORTE, TX 77571",
    "lat": 29.66367,
    "lng": -95.08724,
    "used": false,
    "id": 390
  },
  {
    "city": "LAGOVISTA",
    "state": "TX",
    "store": "CVS STORE # 8357",
    "full_address": "20601 FM 1431, LAGO VISTA, TX 78645",
    "lat": 30.474207,
    "lng": -97.974431,
    "used": false,
    "id": 391
  },
  {
    "city": "LAKEJACKSON",
    "state": "TX",
    "store": "CVS STORE # 6704",
    "full_address": "117 OYSTER CREEK DR, LAKE JACKSON, TX 77566",
    "lat": 29.044738,
    "lng": -95.448148,
    "used": false,
    "id": 392
  },
  {
    "city": "LAMESA",
    "state": "TX",
    "store": "CVS STORE # 7707",
    "full_address": "2304 LUBBOCK HWY, LAMESA, TX 79331",
    "lat": 32.754195,
    "lng": -101.949164,
    "used": false,
    "id": 393
  },
  {
    "city": "LANCASTER",
    "state": "TX",
    "store": "CVS STORE # 7640",
    "full_address": "1225 N BLUEGROVE RD, LANCASTER, TX 75146",
    "lat": 32.603627,
    "lng": -96.788364,
    "used": false,
    "id": 394
  },
  {
    "city": "LAREDO",
    "state": "TX",
    "store": "SOUTH LAREDO MAIL CENTER",
    "full_address": "1719 GUADALUPE ST 6, LAREDO, TX 78043",
    "lat": 27.506329,
    "lng": -99.478531,
    "used": false,
    "id": 395
  },
  {
    "city": "LAREDO",
    "state": "TX",
    "store": "MICHAELS STORE # 1733",
    "full_address": "5510 SAN BERNARDO AVE, LAREDO, TX 78041",
    "lat": 27.550821,
    "lng": -99.506057,
    "used": false,
    "id": 396
  },
  {
    "city": "LAREDO",
    "state": "TX",
    "store": "CVS STORE # 10446",
    "full_address": "1019 E CALTON RD, LAREDO, TX 78041",
    "lat": 27.541036,
    "lng": -99.484482,
    "used": false,
    "id": 397
  },
  {
    "city": "LAREDO",
    "state": "TX",
    "store": "CVS STORE # 10821",
    "full_address": "709 GUADALUPE ST, LAREDO, TX 78040",
    "lat": 27.50652,
    "lng": -99.48927,
    "used": false,
    "id": 398
  },
  {
    "city": "LEAGUECITY",
    "state": "TX",
    "store": "CVS STORE # 7821",
    "full_address": "5002 W MAIN ST, LEAGUE CITY, TX 77573",
    "lat": 29.489999,
    "lng": -95.153298,
    "used": false,
    "id": 399
  },
  {
    "city": "LEAGUECITY",
    "state": "TX",
    "store": "CVS STORE # 7094",
    "full_address": "3013 MARINA BAY DR, LEAGUE CITY, TX 77573",
    "lat": 29.541346,
    "lng": -95.062471,
    "used": false,
    "id": 400
  },
  {
    "city": "LEANDER",
    "state": "TX",
    "store": "CVS STORE # 4599",
    "full_address": "500 N BAGDAD RD, LEANDER, TX 78641",
    "lat": 30.572497,
    "lng": -97.870213,
    "used": false,
    "id": 401
  },
  {
    "city": "LEVELLAND",
    "state": "TX",
    "store": "CVS STORE # 7704",
    "full_address": "402 COLLEGE AVE, LEVELLAND, TX 79336",
    "lat": 33.589385,
    "lng": -102.36758,
    "used": false,
    "id": 402
  },
  {
    "city": "LEWISVILLE",
    "state": "TX",
    "store": "CVS STORE # 7498",
    "full_address": "1496 JUSTIN RD, LEWISVILLE, TX 75077",
    "lat": 33.071342,
    "lng": -97.035597,
    "used": false,
    "id": 403
  },
  {
    "city": "LEWISVILLE",
    "state": "TX",
    "store": "MICHAELS STORE # 9835",
    "full_address": "2325 S STEMMONS FWY STE 402, LEWISVILLE, TX 75067",
    "lat": 33.00624,
    "lng": -96.97599,
    "used": false,
    "id": 404
  },
  {
    "city": "LIBERTY",
    "state": "TX",
    "store": "CVS STORE # 7441",
    "full_address": "2005 HIGHWAY 90, LIBERTY, TX 77575",
    "lat": 30.056533,
    "lng": -94.795793,
    "used": false,
    "id": 405
  },
  {
    "city": "LITTLEELM",
    "state": "TX",
    "store": "CVS STORE # 11133",
    "full_address": "129 SHAHAN PRAIRIE RD, LITTLE ELM, TX 75068",
    "lat": 33.1822,
    "lng": -96.9656,
    "used": false,
    "id": 406
  },
  {
    "city": "LIVINGSTON",
    "state": "TX",
    "store": "CVS STORE # 7229",
    "full_address": "1500 W CHURCH ST, LIVINGSTON, TX 77351",
    "lat": 30.711298,
    "lng": -94.951896,
    "used": false,
    "id": 407
  },
  {
    "city": "LONGVIEW",
    "state": "TX",
    "store": "MICHAELS STORE # 9985",
    "full_address": "422 W LOOP 281 STE 500, LONGVIEW, TX 75605",
    "lat": 32.539266,
    "lng": -94.758642,
    "used": false,
    "id": 408
  },
  {
    "city": "LUBBOCK",
    "state": "TX",
    "store": "MICHAELS STORE # 1010",
    "full_address": "6705 SLIDE RD, LUBBOCK, TX 79424",
    "lat": 33.532756,
    "lng": -101.922383,
    "used": false,
    "id": 409
  },
  {
    "city": "LUBBOCK",
    "state": "TX",
    "store": "CVS STORE # 8340",
    "full_address": "6420 19TH ST, LUBBOCK, TX 79407",
    "lat": 33.577804,
    "lng": -101.95498,
    "used": false,
    "id": 410
  },
  {
    "city": "LUBBOCK",
    "state": "TX",
    "store": "CVS STORE # 7811",
    "full_address": "5805 82ND ST, LUBBOCK, TX 79424",
    "lat": 33.519758,
    "lng": -101.939576,
    "used": false,
    "id": 411
  },
  {
    "city": "LUBBOCK",
    "state": "TX",
    "store": "CVS STORE # 7830",
    "full_address": "5208 98TH ST, LUBBOCK, TX 79424",
    "lat": 33.505231,
    "lng": -101.923538,
    "used": false,
    "id": 412
  },
  {
    "city": "LUBBOCK",
    "state": "TX",
    "store": "CVS STORE # 4783",
    "full_address": "608 N SLIDE RD, LUBBOCK, TX 79416",
    "lat": 33.608536,
    "lng": -101.922357,
    "used": false,
    "id": 413
  },
  {
    "city": "LUFKIN",
    "state": "TX",
    "store": "CVS STORE # 6846",
    "full_address": "1204 E LUFKIN AVE, LUFKIN, TX 75901",
    "lat": 31.336514,
    "lng": -94.716725,
    "used": false,
    "id": 414
  },
  {
    "city": "LUFKIN",
    "state": "TX",
    "store": "MICHAELS STORE # 5538",
    "full_address": "1901 TULANE DR, LUFKIN, TX 75901",
    "lat": 31.310099,
    "lng": -94.721767,
    "used": false,
    "id": 415
  },
  {
    "city": "LUMBERTON",
    "state": "TX",
    "store": "CVS STORE # 2996",
    "full_address": "100 S LHS DR, LUMBERTON, TX 77657",
    "lat": 30.25547,
    "lng": -94.216446,
    "used": false,
    "id": 416
  },
  {
    "city": "LYTLE",
    "state": "TX",
    "store": "MAIN STREET ANTIQUES, VINTAGE",
    "full_address": "15126 MAIN ST, LYTLE, TX 78052",
    "lat": 29.23253,
    "lng": -98.79707,
    "used": false,
    "id": 417
  },
  {
    "city": "MAGNOLIA",
    "state": "TX",
    "store": "HONEA EGYPT SELF STORAGE",
    "full_address": "718 HONEA EGYPT RD, MAGNOLIA, TX 77354",
    "lat": 30.230024,
    "lng": -95.567367,
    "used": false,
    "id": 418
  },
  {
    "city": "MANSFIELD",
    "state": "TX",
    "store": "MICHAELS STORE # 6729",
    "full_address": "2041 HIGHWAY 287 N 501, MANSFIELD, TX 76063",
    "lat": 32.596176,
    "lng": -97.150695,
    "used": false,
    "id": 419
  },
  {
    "city": "MANSFIELD",
    "state": "TX",
    "store": "CVS STORE # 7461",
    "full_address": "1100 N WALNUT CREEK DR, MANSFIELD, TX 76063",
    "lat": 32.58408,
    "lng": -97.131868,
    "used": false,
    "id": 420
  },
  {
    "city": "MARBLEFALLS",
    "state": "TX",
    "store": "CVS STORE # 10691",
    "full_address": "302 GATEWAY N, MARBLE FALLS, TX 78654",
    "lat": 30.562876,
    "lng": -98.27405,
    "used": false,
    "id": 421
  },
  {
    "city": "MARSHALL",
    "state": "TX",
    "store": "CVS STORE # 7293",
    "full_address": "400 E END BLVD N, MARSHALL, TX 75670",
    "lat": 32.549209,
    "lng": -94.35002,
    "used": false,
    "id": 422
  },
  {
    "city": "MATHIS",
    "state": "TX",
    "store": "LAKE CITY INSURANCE AGENCY",
    "full_address": "200 E SAN PATRICIO AVE, MATHIS, TX 78368",
    "lat": 28.093314,
    "lng": -97.827128,
    "used": false,
    "id": 423
  },
  {
    "city": "MCALLEN",
    "state": "TX",
    "store": "MICHAELS STORE # 2865",
    "full_address": "520 E EXPRESSWAY 83, MCALLEN, TX 78503",
    "lat": 26.187263,
    "lng": -98.220192,
    "used": false,
    "id": 424
  },
  {
    "city": "MCALLEN",
    "state": "TX",
    "store": "CVS STORE # 227",
    "full_address": "5600 N 23RD ST, MCALLEN, TX 78504",
    "lat": 26.255627,
    "lng": -98.237576,
    "used": false,
    "id": 425
  },
  {
    "city": "MCKINNEY",
    "state": "TX",
    "store": "MICHAELS STORE # 9925",
    "full_address": "1751 N CENTRAL EXPY BLDG G, MCKINNEY, TX 75070",
    "lat": 33.2147,
    "lng": -96.64001,
    "used": false,
    "id": 426
  },
  {
    "city": "MCKINNEY",
    "state": "TX",
    "store": "CVS STORE # 5952",
    "full_address": "2313 W UNIVERSITY DR, MCKINNEY, TX 75071",
    "lat": 33.216775,
    "lng": -96.644652,
    "used": false,
    "id": 427
  },
  {
    "city": "MCKINNEY",
    "state": "TX",
    "store": "CVS STORE # 5380",
    "full_address": "8953 VIRGINIA PKWY, MCKINNEY, TX 75071",
    "lat": 33.203501,
    "lng": -96.732249,
    "used": false,
    "id": 428
  },
  {
    "city": "MCKINNEY",
    "state": "TX",
    "store": "CVS STORE # 334",
    "full_address": "8995 STACY RD, MCKINNEY, TX 75070",
    "lat": 33.152037,
    "lng": -96.732902,
    "used": false,
    "id": 429
  },
  {
    "city": "MCKINNEY",
    "state": "TX",
    "store": "CVS STORE # 5799",
    "full_address": "6301 ELDORADO PKWY, MCKINNEY, TX 75070",
    "lat": 33.174015,
    "lng": -96.698467,
    "used": false,
    "id": 430
  },
  {
    "city": "MCKINNEY",
    "state": "TX",
    "store": "CVS STORE # 8321",
    "full_address": "2100 ELDORADO PKWY, MCKINNEY, TX 75070",
    "lat": 33.17274,
    "lng": -96.64463,
    "used": false,
    "id": 431
  },
  {
    "city": "MERCEDES",
    "state": "TX",
    "store": "MID VALLEY PHARMACY LLP",
    "full_address": "400 E EXPRESSWAY 83, MERCEDES, TX 78570",
    "lat": 26.159934,
    "lng": -97.890608,
    "used": false,
    "id": 432
  },
  {
    "city": "MESQUITE",
    "state": "TX",
    "store": "CVS STORE # 7645",
    "full_address": "500 N GALLOWAY AVE STE 2, MESQUITE, TX 75149",
    "lat": 32.770858,
    "lng": -96.599105,
    "used": false,
    "id": 433
  },
  {
    "city": "MESQUITE",
    "state": "TX",
    "store": "MICHAELS STORE # 5122",
    "full_address": "1655 N TOWN EAST BLVD 100, MESQUITE, TX 75150",
    "lat": 32.813442,
    "lng": -96.622894,
    "used": false,
    "id": 434
  },
  {
    "city": "MESQUITE",
    "state": "TX",
    "store": "CVS STORE # 5990",
    "full_address": "904 E CARTWRIGHT RD, MESQUITE, TX 75149",
    "lat": 32.745498,
    "lng": -96.583488,
    "used": false,
    "id": 435
  },
  {
    "city": "MEXIA",
    "state": "TX",
    "store": "CVS STORE # 4879",
    "full_address": "827 E MILAM ST, MEXIA, TX 76667",
    "lat": 31.684445,
    "lng": -96.47518,
    "used": false,
    "id": 436
  },
  {
    "city": "MIDLAND",
    "state": "TX",
    "store": "CVS STORE # 10984",
    "full_address": "3200 N BIG SPRING ST, MIDLAND, TX 79705",
    "lat": 32.028399,
    "lng": -102.083302,
    "used": false,
    "id": 437
  },
  {
    "city": "MIDLAND",
    "state": "TX",
    "store": "MICHAELS STORE # 2049",
    "full_address": "3001 W LOOP 250 N, MIDLAND, TX 79705",
    "lat": 32.034466,
    "lng": -102.124777,
    "used": false,
    "id": 438
  },
  {
    "city": "MIDLAND",
    "state": "TX",
    "store": "CVS STORE # 4715",
    "full_address": "5315 BRIARWOOD AVE, MIDLAND, TX 79707",
    "lat": 32.026592,
    "lng": -102.160339,
    "used": false,
    "id": 439
  },
  {
    "city": "MIDLAND",
    "state": "TX",
    "store": "CVS STORE # 4356",
    "full_address": "301 ANDREWS HWY, MIDLAND, TX 79701",
    "lat": 31.99561,
    "lng": -102.1009,
    "used": false,
    "id": 440
  },
  {
    "city": "MIDLAND",
    "state": "TX",
    "store": "CVS STORE # 10643",
    "full_address": "4401 ANDREWS HWY, MIDLAND, TX 79703",
    "lat": 32.00142,
    "lng": -102.1371,
    "used": false,
    "id": 441
  },
  {
    "city": "MIDLOTHIAN",
    "state": "TX",
    "store": "CVS STORE # 7487",
    "full_address": "100 E MAIN ST, MIDLOTHIAN, TX 76065",
    "lat": 32.482159,
    "lng": -96.993136,
    "used": false,
    "id": 442
  },
  {
    "city": "MINEOLA",
    "state": "TX",
    "store": "CVS STORE # 10340",
    "full_address": "210 E BROAD ST, MINEOLA, TX 75773",
    "lat": 32.66331,
    "lng": -95.488022,
    "used": false,
    "id": 443
  },
  {
    "city": "MINERALWELLS",
    "state": "TX",
    "store": "CVS STORE # 7488",
    "full_address": "102 FM 1821, MINERAL WELLS, TX 76067",
    "lat": 32.810833,
    "lng": -98.082931,
    "used": false,
    "id": 444
  },
  {
    "city": "MISSION",
    "state": "TX",
    "store": "CVS STORE # 10107",
    "full_address": "2300 N CONWAY AVE, MISSION, TX 78574",
    "lat": 26.229685,
    "lng": -98.323388,
    "used": false,
    "id": 445
  },
  {
    "city": "MISSION",
    "state": "TX",
    "store": "CVS STORE # 7193",
    "full_address": "2314 E EXPRESSWAY 83, MISSION, TX 78572",
    "lat": 25.897043,
    "lng": -97.46996,
    "used": false,
    "id": 446
  },
  {
    "city": "MISSOURICITY",
    "state": "TX",
    "store": "CVS STORE # 8445",
    "full_address": "6220 SIENNA PKWY, MISSOURI CITY, TX 77459",
    "lat": 29.537504,
    "lng": -95.534287,
    "used": false,
    "id": 447
  },
  {
    "city": "MISSOURICITY",
    "state": "TX",
    "store": "CVS STORE # 7390",
    "full_address": "1610 CARTWRIGHT RD, MISSOURI CITY, TX 77489",
    "lat": 29.583658,
    "lng": -95.526362,
    "used": false,
    "id": 448
  },
  {
    "city": "MISSOURICITY",
    "state": "TX",
    "store": "CVS STORE # 4474",
    "full_address": "2781 DULLES AVE, MISSOURI CITY, TX 77459",
    "lat": 29.58393,
    "lng": -95.57993,
    "used": false,
    "id": 449
  },
  {
    "city": "MISSOURICITY",
    "state": "TX",
    "store": "MICHAELS STORE # 5600",
    "full_address": "20170 FORT BEND PKWY, MISSOURI CITY, TX 77459",
    "lat": 29.532913,
    "lng": -95.50704,
    "used": false,
    "id": 450
  },
  {
    "city": "MONTGOMERY",
    "state": "TX",
    "store": "CVS STORE # 10664",
    "full_address": "2180 WOODFOREST PKWY N, MONTGOMERY, TX 77316",
    "lat": 30.279485,
    "lng": -95.558455,
    "used": false,
    "id": 451
  },
  {
    "city": "MONTGOMERY",
    "state": "TX",
    "store": "CVS STORE # 6800",
    "full_address": "15270 HIGHWAY 105 W, MONTGOMERY, TX 77356",
    "lat": 30.358468,
    "lng": -95.593255,
    "used": false,
    "id": 452
  },
  {
    "city": "MOUNTPLEASANT",
    "state": "TX",
    "store": "CVS STORE # 7436",
    "full_address": "601 S JEFFERSON AVE, MOUNT PLEASANT, TX 75455",
    "lat": 33.150435,
    "lng": -94.968439,
    "used": false,
    "id": 453
  },
  {
    "city": "MURPHY",
    "state": "TX",
    "store": "CVS STORE # 10027",
    "full_address": "750 E FM 544, MURPHY, TX 75094",
    "lat": 33.011065,
    "lng": -96.6297,
    "used": false,
    "id": 454
  },
  {
    "city": "MURPHY",
    "state": "TX",
    "store": "MICHAELS STORE # 1088",
    "full_address": "209 E FM 544, MURPHY, TX 75094",
    "lat": 33.013435,
    "lng": -96.607887,
    "used": false,
    "id": 455
  },
  {
    "city": "NACOGDOCHES",
    "state": "TX",
    "store": "CVS STORE # 6850",
    "full_address": "1424 NORTH ST, NACOGDOCHES, TX 75961",
    "lat": 31.615455,
    "lng": -94.652245,
    "used": false,
    "id": 456
  },
  {
    "city": "NACOGDOCHES",
    "state": "TX",
    "store": "FREEDOM FDF/POLAR PUFFS CREATI",
    "full_address": "1409 SOUTH ST, NACOGDOCHES, TX 75964",
    "lat": 31.59315,
    "lng": -94.667015,
    "used": false,
    "id": 457
  },
  {
    "city": "NEWBRAUNFELS",
    "state": "TX",
    "store": "CVS STORE # 10541",
    "full_address": "2020 S WALNUT AVE, NEW BRAUNFELS, TX 78130",
    "lat": 29.670723,
    "lng": -98.11938,
    "used": false,
    "id": 458
  },
  {
    "city": "NEWBRAUNFELS",
    "state": "TX",
    "store": "CVS STORE # 10947",
    "full_address": "1910 STATE HIGHWAY 46 W, NEW BRAUNFELS, TX 78132",
    "lat": 29.79343,
    "lng": -98.331504,
    "used": false,
    "id": 459
  },
  {
    "city": "NEWBRAUNFELS",
    "state": "TX",
    "store": "CVS STORE # 7207",
    "full_address": "210 INTERSTATE 35 N, NEW BRAUNFELS, TX 78130",
    "lat": 29.693813,
    "lng": -98.11082,
    "used": false,
    "id": 460
  },
  {
    "city": "NEWBRAUNFELS",
    "state": "TX",
    "store": "MICHAELS STORE # 5620",
    "full_address": "651 N BUSINESS IH 35 STE 1400, NEW BRAUNFELS, TX 78130",
    "lat": 29.696844,
    "lng": -98.100001,
    "used": false,
    "id": 461
  },
  {
    "city": "NORTHRICHLANDHILLS",
    "state": "TX",
    "store": "CVS STORE # 7628",
    "full_address": "7200 BOULEVARD 26, NORTH RICHLAND HILLS, TX 76180",
    "lat": 32.824369,
    "lng": -97.227105,
    "used": false,
    "id": 462
  },
  {
    "city": "ODESSA",
    "state": "TX",
    "store": "CVS STORE # 11099",
    "full_address": "3050 W UNIVERSITY BLVD, ODESSA, TX 79764",
    "lat": 31.861069,
    "lng": -102.413869,
    "used": false,
    "id": 463
  },
  {
    "city": "ODESSA",
    "state": "TX",
    "store": "MICHAELS STORE # 9772",
    "full_address": "3827 E 42ND ST, ODESSA, TX 79762",
    "lat": 31.891453,
    "lng": -102.349999,
    "used": false,
    "id": 464
  },
  {
    "city": "ODESSA",
    "state": "TX",
    "store": "CVS STORE # 5647",
    "full_address": "4101 E 42ND ST, ODESSA, TX 79762",
    "lat": 31.891846,
    "lng": -102.341752,
    "used": false,
    "id": 465
  },
  {
    "city": "ORANGE",
    "state": "TX",
    "store": "CVS STORE # 6374",
    "full_address": "290 STRICKLAND DR, ORANGE, TX 77630",
    "lat": 30.097426,
    "lng": -93.765857,
    "used": false,
    "id": 466
  },
  {
    "city": "ORANGE",
    "state": "TX",
    "store": "CVS STORE # 6381",
    "full_address": "2425 N 16TH ST, ORANGE, TX 77630",
    "lat": 30.115518,
    "lng": -93.747504,
    "used": false,
    "id": 467
  },
  {
    "city": "ORANGE",
    "state": "TX",
    "store": "TEXAS COUNTRY STORE #10",
    "full_address": "9508 HIGHWAY 12, ORANGE, TX 77632",
    "lat": 30.19818,
    "lng": -93.892331,
    "used": false,
    "id": 468
  },
  {
    "city": "PALESTINE",
    "state": "TX",
    "store": "CVS STORE # 6918",
    "full_address": "1919 S LOOP 256, PALESTINE, TX 75801",
    "lat": 31.736414,
    "lng": -95.60801,
    "used": false,
    "id": 469
  },
  {
    "city": "PAMPA",
    "state": "TX",
    "store": "CVS STORE # 3431",
    "full_address": "1300 N HOBART ST, PAMPA, TX 79065",
    "lat": 35.547817,
    "lng": -100.971982,
    "used": false,
    "id": 470
  },
  {
    "city": "PANTEGO",
    "state": "TX",
    "store": "CVS STORE # 7667",
    "full_address": "2500 W PARK ROW DR, PANTEGO, TX 76013",
    "lat": 32.721343,
    "lng": -97.150039,
    "used": false,
    "id": 471
  },
  {
    "city": "PARIS",
    "state": "TX",
    "store": "CVS STORE # 7490",
    "full_address": "507 CLARKSVILLE ST, PARIS, TX 75460",
    "lat": 33.66055,
    "lng": -95.551445,
    "used": false,
    "id": 472
  },
  {
    "city": "PARIS",
    "state": "TX",
    "store": "CVS STORE # 6944",
    "full_address": "3710 LAMAR AVE, PARIS, TX 75462",
    "lat": 33.661807,
    "lng": -95.507967,
    "used": false,
    "id": 473
  },
  {
    "city": "PASADENA",
    "state": "TX",
    "store": "MICHAELS STORE # 9912",
    "full_address": "5730 FAIRMONT PKWY, PASADENA, TX 77505",
    "lat": 29.647447,
    "lng": -95.153121,
    "used": false,
    "id": 474
  },
  {
    "city": "PASADENA",
    "state": "TX",
    "store": "CVS STORE # 5970",
    "full_address": "930 SOUTHMORE AVE, PASADENA, TX 77502",
    "lat": 29.690863,
    "lng": -95.200816,
    "used": false,
    "id": 475
  },
  {
    "city": "PASADENA",
    "state": "TX",
    "store": "CVS STORE # 6000",
    "full_address": "4101 FAIRMONT PKWY, PASADENA, TX 77504",
    "lat": 29.651022,
    "lng": -95.18309,
    "used": false,
    "id": 476
  },
  {
    "city": "PASADENA",
    "state": "TX",
    "store": "HTOWN WIRELESS",
    "full_address": "4002 FAIRMONT PKWY B, PASADENA, TX 77504",
    "lat": 29.650434,
    "lng": -95.184677,
    "used": false,
    "id": 477
  },
  {
    "city": "PEARLAND",
    "state": "TX",
    "store": "CELL POINT PHONE & COMP REPAIR",
    "full_address": "3419 BROADWAY ST, PEARLAND, TX 77581",
    "lat": 29.562308,
    "lng": -95.276988,
    "used": false,
    "id": 478
  },
  {
    "city": "PEARLAND",
    "state": "TX",
    "store": "CVS STORE # 10908",
    "full_address": "7110 MAGNOLIA RD, PEARLAND, TX 77584",
    "lat": 29.545936,
    "lng": -95.283172,
    "used": false,
    "id": 479
  },
  {
    "city": "PEARLAND",
    "state": "TX",
    "store": "MICHAELS STORE # 3763",
    "full_address": "3127 SILVERLAKE VILLAGE DR, PEARLAND, TX 77584",
    "lat": 29.55228,
    "lng": -95.384994,
    "used": false,
    "id": 480
  },
  {
    "city": "PEARLAND",
    "state": "TX",
    "store": "CVS STORE # 7120",
    "full_address": "11600 SHADOW CREEK PKWY, PEARLAND, TX 77584",
    "lat": 29.579408,
    "lng": -95.398738,
    "used": false,
    "id": 481
  },
  {
    "city": "PEARLAND",
    "state": "TX",
    "store": "CVS STORE # 5877",
    "full_address": "2900 BROADWAY ST, PEARLAND, TX 77581",
    "lat": 29.555937,
    "lng": -95.263527,
    "used": false,
    "id": 482
  },
  {
    "city": "PEARLAND",
    "state": "TX",
    "store": "CVS STORE # 10461",
    "full_address": "12806 BROADWAY ST, PEARLAND, TX 77584",
    "lat": 29.555231,
    "lng": -95.414344,
    "used": false,
    "id": 483
  },
  {
    "city": "PFLUGERVILLE",
    "state": "TX",
    "store": "GO XPRESS",
    "full_address": "19500 N HEATHERWILDE BLVD, PFLUGERVILLE, TX 78660",
    "lat": 30.4885,
    "lng": -97.61113,
    "used": false,
    "id": 484
  },
  {
    "city": "PFLUGERVILLE",
    "state": "TX",
    "store": "CVS STORE # 10106",
    "full_address": "2013 KELLY LN, PFLUGERVILLE, TX 78660",
    "lat": 30.46945,
    "lng": -97.588563,
    "used": false,
    "id": 485
  },
  {
    "city": "PFLUGERVILLE",
    "state": "TX",
    "store": "CVS STORE # 7735",
    "full_address": "1301 W PFLUGERVILLE PKWY, PFLUGERVILLE, TX 78660",
    "lat": 30.471769,
    "lng": -97.641935,
    "used": false,
    "id": 486
  },
  {
    "city": "PHARR",
    "state": "TX",
    "store": "CVS STORE # 10142",
    "full_address": "1301 S CAGE BLVD, PHARR, TX 78577",
    "lat": 26.180604,
    "lng": -98.18637,
    "used": false,
    "id": 487
  },
  {
    "city": "PHARR",
    "state": "TX",
    "store": "STAPLES # 1107",
    "full_address": "405 N JACKSON RD, PHARR, TX 78577",
    "lat": 26.201234,
    "lng": -98.207897,
    "used": false,
    "id": 488
  },
  {
    "city": "PITTSBURG",
    "state": "TX",
    "store": "CVS STORE # 7781",
    "full_address": "100 N GREER BLVD, PITTSBURG, TX 75686",
    "lat": 32.99739,
    "lng": -94.96013,
    "used": false,
    "id": 489
  },
  {
    "city": "PITTSBURG",
    "state": "TX",
    "store": "SHIPPITT",
    "full_address": "132 JEFFERSON ST, PITTSBURG, TX 75686",
    "lat": 32.99524,
    "lng": -94.96602,
    "used": false,
    "id": 490
  },
  {
    "city": "PLAINVIEW",
    "state": "TX",
    "store": "CVS STORE # 1533",
    "full_address": "1801 W 5TH ST, PLAINVIEW, TX 79072",
    "lat": 34.183522,
    "lng": -101.729868,
    "used": false,
    "id": 491
  },
  {
    "city": "PLANO",
    "state": "TX",
    "store": "MICHAELS STORE # 1572",
    "full_address": "6400 W PLANO PKWY STE 130, PLANO, TX 75093",
    "lat": 33.029104,
    "lng": -96.836477,
    "used": false,
    "id": 492
  },
  {
    "city": "PLANO",
    "state": "TX",
    "store": "CVS STORE # 11297",
    "full_address": "6125 LEGACY DR, PLANO, TX 75024",
    "lat": 33.07813,
    "lng": -96.82893,
    "used": false,
    "id": 493
  },
  {
    "city": "PLANO",
    "state": "TX",
    "store": "CVS STORE # 1792",
    "full_address": "4201 E PARK BLVD, PLANO, TX 75074",
    "lat": 33.031663,
    "lng": -96.647848,
    "used": false,
    "id": 494
  },
  {
    "city": "PLANO",
    "state": "TX",
    "store": "CVS STORE # 3200",
    "full_address": "2140 HEDGCOXE RD, PLANO, TX 75025",
    "lat": 33.086057,
    "lng": -96.735637,
    "used": false,
    "id": 495
  },
  {
    "city": "PLANO",
    "state": "TX",
    "store": "CVS STORE # 5965",
    "full_address": "6761 PRESTON RD, PLANO, TX 75024",
    "lat": 33.063912,
    "lng": -96.796331,
    "used": false,
    "id": 496
  },
  {
    "city": "PLANO",
    "state": "TX",
    "store": "CVS STORE # 7453",
    "full_address": "2200 COIT RD, PLANO, TX 75075",
    "lat": 33.028903,
    "lng": -96.769974,
    "used": false,
    "id": 497
  },
  {
    "city": "PLANO",
    "state": "TX",
    "store": "CVS STORE # 7804",
    "full_address": "6401 W PARKER RD, PLANO, TX 75093",
    "lat": 33.045333,
    "lng": -96.839549,
    "used": false,
    "id": 498
  },
  {
    "city": "PLANO",
    "state": "TX",
    "store": "MICHAELS STORE # 9833",
    "full_address": "801 W 15TH ST STE A, PLANO, TX 75075",
    "lat": 33.020458,
    "lng": -96.714698,
    "used": false,
    "id": 499
  },
  {
    "city": "PLANO",
    "state": "TX",
    "store": "MICHAELS STORE # 9901",
    "full_address": "8700 PRESTON RD STE 107, PLANO, TX 75024",
    "lat": 33.090148,
    "lng": -96.805488,
    "used": false,
    "id": 500
  },
  {
    "city": "PORTARANSAS",
    "state": "TX",
    "store": "CVS STORE # 10268",
    "full_address": "710 HIGHWAY 361, PORT ARANSAS, TX 78373",
    "lat": 27.829511,
    "lng": -97.06866,
    "used": false,
    "id": 501
  },
  {
    "city": "PORTLAVACA",
    "state": "TX",
    "store": "AUSTIN STREET MARKET",
    "full_address": "1107 W AUSTIN ST, PORT LAVACA, TX 77979",
    "lat": 28.607316,
    "lng": -96.631171,
    "used": false,
    "id": 502
  },
  {
    "city": "PORTLAND",
    "state": "TX",
    "store": "CVS STORE # 7220",
    "full_address": "1627 WILDCAT DR, PORTLAND, TX 78374",
    "lat": 27.887435,
    "lng": -97.319055,
    "used": false,
    "id": 503
  },
  {
    "city": "PORTLAND",
    "state": "TX",
    "store": "MY MOM HAD THAT",
    "full_address": "1012 US HIGHWAY 181, PORTLAND, TX 78374",
    "lat": 27.878887,
    "lng": -97.320233,
    "used": false,
    "id": 504
  },
  {
    "city": "PROSPER",
    "state": "TX",
    "store": "MICHAELS STORE # 1385",
    "full_address": "940 S PRESTON RD, PROSPER, TX 75078",
    "lat": 33.227211,
    "lng": -96.795631,
    "used": false,
    "id": 505
  },
  {
    "city": "REDOAK",
    "state": "TX",
    "store": "LORIKEET",
    "full_address": "600 METHODIST ST 1120, RED OAK, TX 75154",
    "lat": 32.530938,
    "lng": -96.805204,
    "used": false,
    "id": 506
  },
  {
    "city": "REDOAK",
    "state": "TX",
    "store": "IMS SCREENING SOLUTIONS",
    "full_address": "101 AUSTIN BLVD 600, RED OAK, TX 75154",
    "lat": 32.531372,
    "lng": -96.799263,
    "used": false,
    "id": 507
  },
  {
    "city": "RICHARDSON",
    "state": "TX",
    "store": "CVS STORE # 5259",
    "full_address": "2129 E BELT LINE RD, RICHARDSON, TX 75081",
    "lat": 32.945307,
    "lng": -96.684096,
    "used": false,
    "id": 508
  },
  {
    "city": "RICHMOND",
    "state": "TX",
    "store": "CVS STORE # 10752",
    "full_address": "25151 FULSHEAR GASTON RD, RICHMOND, TX 77406",
    "lat": 29.685703,
    "lng": -95.813992,
    "used": false,
    "id": 509
  },
  {
    "city": "RICHMOND",
    "state": "TX",
    "store": "CVS STORE # 6896",
    "full_address": "11950 MASON RD, RICHMOND, TX 77406",
    "lat": 29.654657,
    "lng": -95.738125,
    "used": false,
    "id": 510
  },
  {
    "city": "RICHMOND",
    "state": "TX",
    "store": "CVS STORE # 3701",
    "full_address": "1410 CRABB RIVER RD, RICHMOND, TX 77469",
    "lat": 29.553085,
    "lng": -95.69485,
    "used": false,
    "id": 511
  },
  {
    "city": "RICHMOND",
    "state": "TX",
    "store": "CVS STORE # 5484",
    "full_address": "6900 GRAND MISSION BLVD, RICHMOND, TX 77407",
    "lat": 29.70336,
    "lng": -95.72043,
    "used": false,
    "id": 512
  },
  {
    "city": "RICHMOND",
    "state": "TX",
    "store": "MICHAELS STORE # 1380",
    "full_address": "10343 W GRAND PKWY S, RICHMOND, TX 77407",
    "lat": 29.6549,
    "lng": -95.7086,
    "used": false,
    "id": 513
  },
  {
    "city": "ROANOKE",
    "state": "TX",
    "store": "CVS STORE # 10881",
    "full_address": "35 ARTA DR, ROANOKE, TX 76262",
    "lat": 32.986598,
    "lng": -97.182175,
    "used": false,
    "id": 514
  },
  {
    "city": "ROBSTOWN",
    "state": "TX",
    "store": "CVS STORE # 7080",
    "full_address": "1000 N 1ST ST, ROBSTOWN, TX 78380",
    "lat": 27.799417,
    "lng": -97.667449,
    "used": false,
    "id": 515
  },
  {
    "city": "ROCKWALL",
    "state": "TX",
    "store": "CVS STORE # 10562",
    "full_address": "4282 RIDGE RD, ROCKWALL, TX 75032",
    "lat": 32.860786,
    "lng": -96.47289,
    "used": false,
    "id": 516
  },
  {
    "city": "ROCKWALL",
    "state": "TX",
    "store": "MICHAELS STORE # 2020",
    "full_address": "2717 MARKET CENTER DR, ROCKWALL, TX 75032",
    "lat": 32.896759,
    "lng": -96.463745,
    "used": false,
    "id": 517
  },
  {
    "city": "ROCKWALL",
    "state": "TX",
    "store": "CVS STORE # 8337",
    "full_address": "2004 N GOLIAD ST, ROCKWALL, TX 75087",
    "lat": 32.950178,
    "lng": -96.462426,
    "used": false,
    "id": 518
  },
  {
    "city": "ROCKWALL",
    "state": "TX",
    "store": "CVS STORE # 7464",
    "full_address": "1220 HORIZON RD, ROCKWALL, TX 75032",
    "lat": 32.892972,
    "lng": -96.472702,
    "used": false,
    "id": 519
  },
  {
    "city": "ROSENBERG",
    "state": "TX",
    "store": "CVS STORE # 10637",
    "full_address": "6750 READING RD, ROSENBERG, TX 77471",
    "lat": 29.540442,
    "lng": -95.750812,
    "used": false,
    "id": 520
  },
  {
    "city": "ROSENBERG",
    "state": "TX",
    "store": "MICHAELS STORE # 1157",
    "full_address": "23701 BRAZOS TOWN XING, ROSENBERG, TX 77471",
    "lat": 29.5438,
    "lng": -95.7461,
    "used": false,
    "id": 521
  },
  {
    "city": "ROSENBERG",
    "state": "TX",
    "store": "CVS STORE # 5972",
    "full_address": "5305 AVENUE I, ROSENBERG, TX 77471",
    "lat": 29.558055,
    "lng": -95.773415,
    "used": false,
    "id": 522
  },
  {
    "city": "ROSHARON",
    "state": "TX",
    "store": "CVS STORE # 10603",
    "full_address": "15027 HIGHWAY 6, ROSHARON, TX 77583",
    "lat": 29.497118,
    "lng": -95.436907,
    "used": false,
    "id": 523
  },
  {
    "city": "ROUNDROCK",
    "state": "TX",
    "store": "MICHAELS STORE # 4718",
    "full_address": "3021 S INTERSTATE 35 190, ROUND ROCK, TX 78664",
    "lat": 30.478209,
    "lng": -97.669554,
    "used": false,
    "id": 524
  },
  {
    "city": "ROUNDROCK",
    "state": "TX",
    "store": "CVS STORE # 10875",
    "full_address": "3000 FM 1431, ROUND ROCK, TX 78681",
    "lat": 30.550309,
    "lng": -97.738155,
    "used": false,
    "id": 525
  },
  {
    "city": "ROUNDROCK",
    "state": "TX",
    "store": "CVS STORE # 928",
    "full_address": "800 W OLD SETTLERS BLVD, ROUND ROCK, TX 78681",
    "lat": 30.536023,
    "lng": -97.695089,
    "used": false,
    "id": 526
  },
  {
    "city": "ROUNDROCK",
    "state": "TX",
    "store": "CVS STORE # 116",
    "full_address": "2001 E PALM VALLEY BLVD, ROUND ROCK, TX 78665",
    "lat": 30.51803,
    "lng": -97.654117,
    "used": false,
    "id": 527
  },
  {
    "city": "ROWLETT",
    "state": "TX",
    "store": "CVS STORE # 10068",
    "full_address": "8626 LAKEVIEW PKWY, ROWLETT, TX 75088",
    "lat": 32.917255,
    "lng": -96.518223,
    "used": false,
    "id": 528
  },
  {
    "city": "ROWLETT",
    "state": "TX",
    "store": "CVS STORE # 7431",
    "full_address": "3430 LAKEVIEW PKWY, ROWLETT, TX 75088",
    "lat": 32.907524,
    "lng": -96.57003,
    "used": false,
    "id": 529
  },
  {
    "city": "ROYSECITY",
    "state": "TX",
    "store": "CVS STORE # 10635",
    "full_address": "476 W INTERSTATE 30, ROYSE CITY, TX 75189",
    "lat": 32.996666,
    "lng": -96.3413,
    "used": false,
    "id": 530
  },
  {
    "city": "RUSK",
    "state": "TX",
    "store": "CHAPMAN PHARMACY INC.",
    "full_address": "1396 N DICKINSON DR, RUSK, TX 75785",
    "lat": 31.8056,
    "lng": -95.1513,
    "used": false,
    "id": 531
  },
  {
    "city": "SANANGELO",
    "state": "TX",
    "store": "MICHAELS STORE # 8795",
    "full_address": "4451 SUNSET DR, SAN ANGELO, TX 76901",
    "lat": 31.436025,
    "lng": -100.502677,
    "used": false,
    "id": 532
  },
  {
    "city": "SANANGELO",
    "state": "TX",
    "store": "CVS STORE # 6971",
    "full_address": "4210 COLLEGE HILLS BLVD, SAN ANGELO, TX 76904",
    "lat": 31.421476,
    "lng": -100.484534,
    "used": false,
    "id": 533
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 10179",
    "full_address": "300 E COMMERCE ST, SAN ANTONIO, TX 78205",
    "lat": 29.423875,
    "lng": -98.489745,
    "used": false,
    "id": 534
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "STAPLES # 1879",
    "full_address": "18203 RIM DR 101, SAN ANTONIO, TX 78257",
    "lat": 29.614385,
    "lng": -98.601806,
    "used": false,
    "id": 535
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "MICHAELS STORE # 9861",
    "full_address": "17700 SAN PEDRO AVE 400, SAN ANTONIO, TX 78232",
    "lat": 29.601915,
    "lng": -98.468925,
    "used": false,
    "id": 536
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 7829",
    "full_address": "16580 HUEBNER RD, SAN ANTONIO, TX 78248",
    "lat": 29.592785,
    "lng": -98.528068,
    "used": false,
    "id": 537
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 7460",
    "full_address": "14900 JONES MALTSBERGER RD, SAN ANTONIO, TX 78247",
    "lat": 29.577919,
    "lng": -98.442194,
    "used": false,
    "id": 538
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 7309",
    "full_address": "6470 N NEW BRAUNFELS AVE, SAN ANTONIO, TX 78209",
    "lat": 29.489738,
    "lng": -98.45923,
    "used": false,
    "id": 539
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 7307",
    "full_address": "2018 CULEBRA RD, SAN ANTONIO, TX 78201",
    "lat": 29.446452,
    "lng": -98.539703,
    "used": false,
    "id": 540
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 7306",
    "full_address": "6915 WEST AVE, SAN ANTONIO, TX 78213",
    "lat": 27.669912,
    "lng": -97.751358,
    "used": false,
    "id": 541
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 8389",
    "full_address": "8602 HUEBNER RD, SAN ANTONIO, TX 78240",
    "lat": 29.519004,
    "lng": -98.604581,
    "used": false,
    "id": 542
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 8978",
    "full_address": "20203 STONE OAK PKWY, SAN ANTONIO, TX 78258",
    "lat": 29.643214,
    "lng": -98.480891,
    "used": false,
    "id": 543
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 2391",
    "full_address": "15607 CHASE HILL BLVD, SAN ANTONIO, TX 78256",
    "lat": 29.590378,
    "lng": -98.624486,
    "used": false,
    "id": 544
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "MICHAELS STORE # 7808",
    "full_address": "17802 LA CANTERA PKWY 104, SAN ANTONIO, TX 78257",
    "lat": 29.609483,
    "lng": -98.593986,
    "used": false,
    "id": 545
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 7187",
    "full_address": "17307 BULVERDE RD, SAN ANTONIO, TX 78247",
    "lat": 29.599126,
    "lng": -98.418914,
    "used": false,
    "id": 546
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "MICHAELS STORE # 9815",
    "full_address": "255 E BASSE RD 120, SAN ANTONIO, TX 78209",
    "lat": 29.495582,
    "lng": -98.481208,
    "used": false,
    "id": 547
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "MICHAELS STORE # 8794",
    "full_address": "5347 W LOOP 1604 N 103, SAN ANTONIO, TX 78253",
    "lat": 29.490961,
    "lng": -98.711029,
    "used": false,
    "id": 548
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "MICHAELS STORE # 1212",
    "full_address": "6065 NW LOOP 410, SAN ANTONIO, TX 78238",
    "lat": 29.47402,
    "lng": -98.61354,
    "used": false,
    "id": 549
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 10347",
    "full_address": "9686 MARBACH RD, SAN ANTONIO, TX 78245",
    "lat": 29.417849,
    "lng": -98.67763,
    "used": false,
    "id": 550
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 10141",
    "full_address": "5975 OLD PEARSALL RD, SAN ANTONIO, TX 78242",
    "lat": 29.346277,
    "lng": -98.614447,
    "used": false,
    "id": 551
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 10579",
    "full_address": "4600 BROADWAY, SAN ANTONIO, TX 78209",
    "lat": 29.494771,
    "lng": -98.466533,
    "used": false,
    "id": 552
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 10750",
    "full_address": "9050 FM 1560 N, SAN ANTONIO, TX 78254",
    "lat": 29.522435,
    "lng": -98.718263,
    "used": false,
    "id": 553
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 10597",
    "full_address": "8731 POTEET JOURDANTON FWY, SAN ANTONIO, TX 78224",
    "lat": 29.337263,
    "lng": -98.550574,
    "used": false,
    "id": 554
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 3894",
    "full_address": "120 E SONTERRA BLVD, SAN ANTONIO, TX 78258",
    "lat": 29.616129,
    "lng": -98.493319,
    "used": false,
    "id": 555
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 1057",
    "full_address": "9140 GUILBEAU RD, SAN ANTONIO, TX 78250",
    "lat": 29.519025,
    "lng": -98.663075,
    "used": false,
    "id": 556
  },
  {
    "city": "SANANTONIO",
    "state": "TX",
    "store": "CVS STORE # 7000",
    "full_address": "5301 ALAMO PKWY, SAN ANTONIO, TX 78253",
    "lat": 29.470544,
    "lng": -98.734437,
    "used": false,
    "id": 557
  },
  {
    "city": "SANMARCOS",
    "state": "TX",
    "store": "MICHAELS STORE # 1267",
    "full_address": "600 BARNES DR UNIT 104, SAN MARCOS, TX 78666",
    "lat": 29.847134,
    "lng": -97.969662,
    "used": false,
    "id": 558
  },
  {
    "city": "SANMARCOS",
    "state": "TX",
    "store": "CVS STORE # 7422",
    "full_address": "920 HIGHWAY 80, SAN MARCOS, TX 78666",
    "lat": 29.881209,
    "lng": -97.91959,
    "used": false,
    "id": 559
  },
  {
    "city": "SANMARCOS",
    "state": "TX",
    "store": "CVS STORE # 5776",
    "full_address": "105 WONDER WORLD DR, SAN MARCOS, TX 78666",
    "lat": 29.865573,
    "lng": -97.963178,
    "used": false,
    "id": 560
  },
  {
    "city": "SANTAFE",
    "state": "TX",
    "store": "CVS STORE # 3234",
    "full_address": "13802 HIGHWAY 6, SANTA FE, TX 77517",
    "lat": 29.381716,
    "lng": -95.115207,
    "used": false,
    "id": 561
  },
  {
    "city": "SCHERTZ",
    "state": "TX",
    "store": "CVS STORE # 7816",
    "full_address": "2693 FM 3009, SCHERTZ, TX 78154",
    "lat": 29.580163,
    "lng": -98.263663,
    "used": false,
    "id": 562
  },
  {
    "city": "SEABROOK",
    "state": "TX",
    "store": "CVS STORE # 7465",
    "full_address": "2242 REPSDORPH RD, SEABROOK, TX 77586",
    "lat": 29.566038,
    "lng": -95.041052,
    "used": false,
    "id": 563
  },
  {
    "city": "SEALY",
    "state": "TX",
    "store": "CVS STORE # 8388",
    "full_address": "802 MEYER ST, SEALY, TX 77474",
    "lat": 29.77579,
    "lng": -96.156195,
    "used": false,
    "id": 564
  },
  {
    "city": "SEGUIN",
    "state": "TX",
    "store": "CVS STORE # 7784",
    "full_address": "110 S KING ST, SEGUIN, TX 78155",
    "lat": 29.56862,
    "lng": -97.95055,
    "used": false,
    "id": 565
  },
  {
    "city": "SELMA",
    "state": "TX",
    "store": "MICHAELS STORE # 5033",
    "full_address": "8340 AGORA PKWY, SELMA, TX 78154",
    "lat": 29.572332,
    "lng": -98.322059,
    "used": false,
    "id": 566
  },
  {
    "city": "SHERMAN",
    "state": "TX",
    "store": "CVS STORE # 7682",
    "full_address": "1830 TEXOMA PKWY, SHERMAN, TX 75090",
    "lat": 33.656632,
    "lng": -96.604055,
    "used": false,
    "id": 567
  },
  {
    "city": "SHERMAN",
    "state": "TX",
    "store": "BLUE DOT STORAGE",
    "full_address": "2816 LINDLEY DR, SHERMAN, TX 75090",
    "lat": 33.6822,
    "lng": -96.5824,
    "used": false,
    "id": 568
  },
  {
    "city": "SILSBEE",
    "state": "TX",
    "store": "CVS STORE # 7499",
    "full_address": "685 HIGHWAY 96 S, SILSBEE, TX 77656",
    "lat": 30.310015,
    "lng": -94.186666,
    "used": false,
    "id": 569
  },
  {
    "city": "SOUTHPADREISLAND",
    "state": "TX",
    "store": "CVS STORE # 5641",
    "full_address": "1500 PADRE BLVD, SOUTH PADRE ISLAND, TX 78597",
    "lat": 26.075566,
    "lng": -97.163049,
    "used": false,
    "id": 570
  },
  {
    "city": "SOUTHLAKE",
    "state": "TX",
    "store": "MICHAELS STORE # 5062",
    "full_address": "1051 E SOUTHLAKE BLVD, SOUTHLAKE, TX 76092",
    "lat": 32.940911,
    "lng": -97.135849,
    "used": false,
    "id": 571
  },
  {
    "city": "SOUTHLAKE",
    "state": "TX",
    "store": "CVS STORE # 7507",
    "full_address": "100 E SOUTHLAKE BLVD, SOUTHLAKE, TX 76092",
    "lat": 32.941453,
    "lng": -97.150962,
    "used": false,
    "id": 572
  },
  {
    "city": "SPRING",
    "state": "TX",
    "store": "CVS STORE # 10980",
    "full_address": "10833 GLEANNLOCH FOREST DR, SPRING, TX 77379",
    "lat": 30.034509,
    "lng": -95.572636,
    "used": false,
    "id": 573
  },
  {
    "city": "SPRING",
    "state": "TX",
    "store": "CVS STORE # 7428",
    "full_address": "8317 LOUETTA RD, SPRING, TX 77379",
    "lat": 30.01269,
    "lng": -95.53883,
    "used": false,
    "id": 574
  },
  {
    "city": "SPRING",
    "state": "TX",
    "store": "CVS STORE # 7819",
    "full_address": "6700 WOODLANDS PKWY STE 500, SPRING, TX 77382",
    "lat": 30.18092,
    "lng": -95.536892,
    "used": false,
    "id": 575
  },
  {
    "city": "SPRING",
    "state": "TX",
    "store": "CVS STORE # 5977",
    "full_address": "24802 ALDINE WESTFIELD RD, SPRING, TX 77373",
    "lat": 30.064898,
    "lng": -95.404223,
    "used": false,
    "id": 576
  },
  {
    "city": "SPRING",
    "state": "TX",
    "store": "CVS STORE # 8335",
    "full_address": "8754 SPRING CYPRESS RD, SPRING, TX 77379",
    "lat": 30.033027,
    "lng": -95.555437,
    "used": false,
    "id": 577
  },
  {
    "city": "SPRING",
    "state": "TX",
    "store": "MICHAELS STORE # 1309",
    "full_address": "6545 N GRAND PKWY W 100, SPRING, TX 77389",
    "lat": 30.082664,
    "lng": -95.520529,
    "used": false,
    "id": 578
  },
  {
    "city": "SPRING",
    "state": "TX",
    "store": "MICHAELS STORE # 2760",
    "full_address": "20626 INTERSTATE 45, SPRING, TX 77373",
    "lat": 30.067602,
    "lng": -95.429756,
    "used": false,
    "id": 579
  },
  {
    "city": "SPRINGBRANCH",
    "state": "TX",
    "store": "CVS STORE # 10428",
    "full_address": "19995 STATE HIGHWAY 46 W, SPRING BRANCH, TX 78070",
    "lat": 27.843888,
    "lng": -97.821704,
    "used": false,
    "id": 580
  },
  {
    "city": "STAFFORD",
    "state": "TX",
    "store": "CVS STORE # 8385",
    "full_address": "12381 W BELLFORT ST, STAFFORD, TX 77477",
    "lat": 29.660452,
    "lng": -95.597364,
    "used": false,
    "id": 581
  },
  {
    "city": "STEPHENVILLE",
    "state": "TX",
    "store": "STAPLES # 1129",
    "full_address": "200 WOLFE NURSERY RD, STEPHENVILLE, TX 76401",
    "lat": 32.206049,
    "lng": -98.242326,
    "used": false,
    "id": 582
  },
  {
    "city": "SUGARLAND",
    "state": "TX",
    "store": "MICHAELS STORE # 5129",
    "full_address": "13525 UNIVERSITY BLVD, SUGAR LAND, TX 77479",
    "lat": 29.5845,
    "lng": -95.6481,
    "used": false,
    "id": 583
  },
  {
    "city": "SUGARLAND",
    "state": "TX",
    "store": "CVS STORE # 7805",
    "full_address": "5757 NEW TERRITORY BLVD, SUGAR LAND, TX 77479",
    "lat": 29.590604,
    "lng": -95.676358,
    "used": false,
    "id": 584
  },
  {
    "city": "SUGARLAND",
    "state": "TX",
    "store": "CVS STORE # 7285",
    "full_address": "13829 SOUTHWEST FWY, SUGAR LAND, TX 77478",
    "lat": 29.621586,
    "lng": -95.600761,
    "used": false,
    "id": 585
  },
  {
    "city": "SUGARLAND",
    "state": "TX",
    "store": "CVS STORE # 7459",
    "full_address": "2102 ELDRIDGE RD, SUGAR LAND, TX 77478",
    "lat": 29.651156,
    "lng": -95.6189,
    "used": false,
    "id": 586
  },
  {
    "city": "SUGARLAND",
    "state": "TX",
    "store": "CVS STORE # 10350",
    "full_address": "4523 LJ PKWY, SUGAR LAND, TX 77479",
    "lat": 29.547921,
    "lng": -95.5858,
    "used": false,
    "id": 587
  },
  {
    "city": "SULPHURSPRINGS",
    "state": "TX",
    "store": "CVS STORE # 7439",
    "full_address": "1101 GILMER ST, SULPHUR SPRINGS, TX 75482",
    "lat": 33.122446,
    "lng": -95.596623,
    "used": false,
    "id": 588
  },
  {
    "city": "SUNNYVALE",
    "state": "TX",
    "store": "CVS STORE # 7458",
    "full_address": "3601 N BELT LINE RD, SUNNYVALE, TX 75182",
    "lat": 32.814066,
    "lng": -96.595938,
    "used": false,
    "id": 589
  },
  {
    "city": "SUNSETVALLEY",
    "state": "TX",
    "store": "MICHAELS STORE # 5114",
    "full_address": "5400 BRODIE LN STE 350, SUNSET VALLEY, TX 78745",
    "lat": 30.227799,
    "lng": -97.82266,
    "used": false,
    "id": 590
  },
  {
    "city": "TAYLOR",
    "state": "TX",
    "store": "CVS STORE # 7474",
    "full_address": "1609 N MAIN ST, TAYLOR, TX 76574",
    "lat": 30.58173,
    "lng": -97.410884,
    "used": false,
    "id": 591
  },
  {
    "city": "TEMPLE",
    "state": "TX",
    "store": "MICHAELS STORE # 7785",
    "full_address": "3550 S GENERAL BRUCE DR A120, TEMPLE, TX 76504",
    "lat": 31.092536,
    "lng": -97.385848,
    "used": false,
    "id": 592
  },
  {
    "city": "TEMPLE",
    "state": "TX",
    "store": "STAPLES # 1179",
    "full_address": "2112 SW H K DODGEN LOOP 183, TEMPLE, TX 76504",
    "lat": 31.079315,
    "lng": -97.382789,
    "used": false,
    "id": 593
  },
  {
    "city": "TERRELL",
    "state": "TX",
    "store": "CVS STORE # 7680",
    "full_address": "1870 W MOORE AVE, TERRELL, TX 75160",
    "lat": 32.737729,
    "lng": -96.304168,
    "used": false,
    "id": 594
  },
  {
    "city": "TEXARKANA",
    "state": "TX",
    "store": "MICHAELS STORE # 1533",
    "full_address": "3401 MALL DR, TEXARKANA, TX 75503",
    "lat": 33.457977,
    "lng": -94.081062,
    "used": false,
    "id": 595
  },
  {
    "city": "TEXARKANA",
    "state": "TX",
    "store": "CVS STORE # 10055",
    "full_address": "1901 RICHMOND RD, TEXARKANA, TX 75503",
    "lat": 33.451981,
    "lng": -94.080038,
    "used": false,
    "id": 596
  },
  {
    "city": "TEXASCITY",
    "state": "TX",
    "store": "CVS STORE # 6319",
    "full_address": "2902 PALMER HWY, TEXAS CITY, TX 77590",
    "lat": 29.395316,
    "lng": -94.937298,
    "used": false,
    "id": 597
  },
  {
    "city": "THECOLONY",
    "state": "TX",
    "store": "CVS STORE # 6920",
    "full_address": "5300 S COLONY BLVD, THE COLONY, TX 75056",
    "lat": 33.084239,
    "lng": -96.876637,
    "used": false,
    "id": 598
  },
  {
    "city": "TYLER",
    "state": "TX",
    "store": "MICHAELS STORE # 5088",
    "full_address": "5839 S BROADWAY AVE, TYLER, TX 75703",
    "lat": 32.28585,
    "lng": -95.306083,
    "used": false,
    "id": 599
  },
  {
    "city": "TYLER",
    "state": "TX",
    "store": "CVS STORE # 6904",
    "full_address": "4922 S BROADWAY AVE, TYLER, TX 75703",
    "lat": 32.29546,
    "lng": -95.29991,
    "used": false,
    "id": 600
  },
  {
    "city": "UNIVERSALCITY",
    "state": "TX",
    "store": "CVS STORE # 7716",
    "full_address": "1836 PAT BOOKER RD, UNIVERSAL CITY, TX 78148",
    "lat": 29.553283,
    "lng": -98.308476,
    "used": false,
    "id": 601
  },
  {
    "city": "VICTORIA",
    "state": "TX",
    "store": "CVS STORE # 8923",
    "full_address": "2702 N NAVARRO ST, VICTORIA, TX 77901",
    "lat": 28.819902,
    "lng": -97.000496,
    "used": false,
    "id": 602
  },
  {
    "city": "VIDOR",
    "state": "TX",
    "store": "CVS STORE # 6491",
    "full_address": "1295 N MAIN ST, VIDOR, TX 77662",
    "lat": 30.14247,
    "lng": -94.015895,
    "used": false,
    "id": 603
  },
  {
    "city": "WACO",
    "state": "TX",
    "store": "MICHAELS STORE # 2047",
    "full_address": "521 WESTVIEW VLG, WACO, TX 76710",
    "lat": 31.529781,
    "lng": -97.1716,
    "used": false,
    "id": 604
  },
  {
    "city": "WATAUGA",
    "state": "TX",
    "store": "STAPLES # 1164",
    "full_address": "8004 DENTON HWY 108, WATAUGA, TX 76148",
    "lat": 32.88877,
    "lng": -97.260426,
    "used": false,
    "id": 605
  },
  {
    "city": "WEATHERFORD",
    "state": "TX",
    "store": "MICHAELS STORE # 8760",
    "full_address": "225 ADAMS DR 225, WEATHERFORD, TX 76086",
    "lat": 32.73347,
    "lng": -97.787689,
    "used": false,
    "id": 606
  },
  {
    "city": "WEATHERFORD",
    "state": "TX",
    "store": "CVS STORE # 6961",
    "full_address": "407 S MAIN ST, WEATHERFORD, TX 76086",
    "lat": 32.754615,
    "lng": -97.79743,
    "used": false,
    "id": 607
  },
  {
    "city": "WEBSTER",
    "state": "TX",
    "store": "MICHAELS STORE # 1118",
    "full_address": "1019 W BAY AREA BLVD, WEBSTER, TX 77598",
    "lat": 29.539152,
    "lng": -95.137321,
    "used": false,
    "id": 608
  },
  {
    "city": "WEBSTER",
    "state": "TX",
    "store": "STAPLES # 1903",
    "full_address": "19335 GULF FWY, WEBSTER, TX 77598",
    "lat": 29.543154,
    "lng": -95.141665,
    "used": false,
    "id": 609
  },
  {
    "city": "WESLACO",
    "state": "TX",
    "store": "CVS STORE # 5651",
    "full_address": "1602 E BUSINESS 83, WESLACO, TX 78596",
    "lat": 26.169733,
    "lng": -97.974801,
    "used": false,
    "id": 610
  },
  {
    "city": "WESTCOLUMBIA",
    "state": "TX",
    "store": "CVS STORE # 7470",
    "full_address": "701 S 17TH ST, WEST COLUMBIA, TX 77486",
    "lat": 29.138418,
    "lng": -95.652718,
    "used": false,
    "id": 611
  },
  {
    "city": "WHITEHOUSE",
    "state": "TX",
    "store": "CVS STORE # 7708",
    "full_address": "100 E MAIN ST, WHITEHOUSE, TX 75791",
    "lat": 32.226208,
    "lng": -95.25533,
    "used": false,
    "id": 612
  },
  {
    "city": "WICHITAFALLS",
    "state": "TX",
    "store": "MICHAELS STORE # 8782",
    "full_address": "3201 LAWRENCE RD 150, WICHITA FALLS, TX 76308",
    "lat": 33.874706,
    "lng": -98.53849,
    "used": false,
    "id": 613
  },
  {
    "city": "WICHITAFALLS",
    "state": "TX",
    "store": "CVS STORE # 6978",
    "full_address": "4600 SOUTHWEST PKWY, WICHITA FALLS, TX 76310",
    "lat": 33.858079,
    "lng": -98.561602,
    "used": false,
    "id": 614
  },
  {
    "city": "WICHITAFALLS",
    "state": "TX",
    "store": "CVS STORE # 6841",
    "full_address": "3601 OLD JACKSBORO HWY, WICHITA FALLS, TX 76302",
    "lat": 33.871614,
    "lng": -98.494372,
    "used": false,
    "id": 615
  },
  {
    "city": "WICHITAFALLS",
    "state": "TX",
    "store": "HIGH CALIBER GUN RANGE",
    "full_address": "7475 CENTRAL FWY N, WICHITA FALLS, TX 76305",
    "lat": 34.002115,
    "lng": -98.547171,
    "used": false,
    "id": 616
  },
  {
    "city": "WILLIS",
    "state": "TX",
    "store": "CVS STORE # 10996",
    "full_address": "9663 FM 1097 RD W, WILLIS, TX 77318",
    "lat": 30.419613,
    "lng": -95.498459,
    "used": false,
    "id": 617
  },
  {
    "city": "WINNIE",
    "state": "TX",
    "store": "MERLE NORMAN STUDIO & CHIC",
    "full_address": "111 W PINE, WINNIE, TX 77665",
    "lat": 29.823325,
    "lng": -94.384668,
    "used": false,
    "id": 618
  },
  {
    "city": "WINNSBORO",
    "state": "TX",
    "store": "CVS STORE # 10343",
    "full_address": "604 S MAIN ST, WINNSBORO, TX 75494",
    "lat": 32.951801,
    "lng": -95.292298,
    "used": false,
    "id": 619
  },
  {
    "city": "WOODWAY",
    "state": "TX",
    "store": "CVS STORE # 6962",
    "full_address": "9001 WOODWAY DR, WOODWAY, TX 76712",
    "lat": 31.498038,
    "lng": -97.219321,
    "used": false,
    "id": 620
  }
];

// Load saved locations from localStorage
const savedUsed = JSON.parse(localStorage.getItem('ups_used_locations') || '[]');
locations.forEach(loc => {
    if (savedUsed.includes(loc.id)) {
        loc.used = true;
    }
});

let lastSelectedId = null;
let currentSuggestedId = null;
let selectedState = localStorage.getItem('ups_saved_state') || 'MT';

const lastStr = localStorage.getItem('ups_last_selected_id');
if (lastStr) lastSelectedId = parseInt(lastStr, 10);

// Haversine Distance Formula
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function updateUI() {
    const grid = document.getElementById('location-grid');
    const totalSpan = document.getElementById('total-count');
    const availableSpan = document.getElementById('available-count');
    
    // Filter by selected state
    const stateLocations = locations.filter(l => l.state === selectedState || (!l.state && selectedState === 'MT'));
    const available = stateLocations.filter(l => !l.used);
    
    totalSpan.textContent = stateLocations.length;
    availableSpan.textContent = available.length;

    grid.innerHTML = '';
    
    stateLocations.forEach(loc => {
        const card = document.createElement('div');
        card.className = `location-card ${loc.used ? 'used' : ''}`;
        card.id = `loc-${loc.id}`;
        
        card.innerHTML = `
            <div class="city-tag">${loc.city}</div>
            <h3>${loc.store}</h3>
            <p class="address">${loc.full_address}</p>
            <button class="select-btn ${loc.used ? 'used' : ''}" onclick="selectLocation(${loc.id})">
                ${loc.used ? 'Ya Seleccionado' : 'Seleccionar para Envío'}
            </button>
        `;
        grid.appendChild(card);
    });

    updateSuggestion();
}

function selectLocation(id) {
    const loc = locations.find(l => l.id === id);
    if (!loc || loc.used) return;

    loc.used = true;
    lastSelectedId = id;
    localStorage.setItem('ups_last_selected_id', id);
    
    const usedList = JSON.parse(localStorage.getItem('ups_used_locations') || '[]');
    if (!usedList.includes(id)) {
        usedList.push(id);
        localStorage.setItem('ups_used_locations', JSON.stringify(usedList));
    }
    
    updateUI();
}

function selectSuggested() {
    if (currentSuggestedId) {
        selectLocation(currentSuggestedId);
    }
}

function changeState(e) {
    selectedState = e.target.value;
    localStorage.setItem('ups_saved_state', selectedState);
    lastSelectedId = null; 
    localStorage.removeItem('ups_last_selected_id');
    updateUI();
}

function updateSuggestion() {
    const alertBox = document.getElementById('suggestion-alert');
    if (!lastSelectedId) {
        alertBox.classList.add('hidden');
        currentSuggestedId = null;
        return;
    }

    const lastLoc = locations.find(l => l.id === lastSelectedId);
    
    // Suggest only from the current state
    const available = locations.filter(l => !l.used && (l.state === selectedState || (!l.state && selectedState === 'MT')));

    if (available.length === 0) {
        alertBox.classList.add('hidden');
        currentSuggestedId = null;
        return;
    }

    available.sort((a, b) => {
        const d1 = calculateDistance(lastLoc.lat, lastLoc.lng, a.lat, a.lng);
        const d2 = calculateDistance(lastLoc.lat, lastLoc.lng, b.lat, b.lng);
        return d1 - d2;
    });

    const suggestion = available[0];
    currentSuggestedId = suggestion.id;
    
    document.getElementById('next-suggestion-name').textContent = suggestion.store;
    document.getElementById('next-suggestion-addr').textContent = suggestion.full_address;
    alertBox.classList.remove('hidden');
}

function resetSearch() {
    if(confirm('¿Estás seguro de reiniciar la búsqueda y borrar el historial de selecciones?')) {
        localStorage.removeItem('ups_used_locations');
        localStorage.removeItem('ups_saved_state');
        localStorage.removeItem('ups_last_selected_id');
        locations.forEach(l => l.used = false);
        lastSelectedId = null;
        updateUI();
    }
}

// Iniciar directamente
window.onload = () => {
    document.getElementById('select-suggested-btn').onclick = selectSuggested;
    const stateSelect = document.getElementById('state-select');
    stateSelect.onchange = changeState;
    if (Array.from(stateSelect.options).some(o => o.value === selectedState)) {
        stateSelect.value = selectedState;
    }
    document.getElementById('reset-btn').onclick = resetSearch;
    updateUI();
};
