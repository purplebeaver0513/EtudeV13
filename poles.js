// V16 field photography. The licence and source travel with each image.
const poleQuiz=(()=>{
  const images={
  "ro": {
    "id": 1,
    "name": "Romania",
    "title": "RO AB Cistei (2).JPG",
    "author": "Țetcu Mircea Rareș",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:RO_AB_Cistei_(2).JPG",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/RO.2c1a302e13.webp",
    "w": 880,
    "h": 623
  },
  "fr": {
    "id": 2,
    "name": "France",
    "title": "Panonceau Poteau Téléphonique Route Platière - Saint-Cyr-sur-Menthon (FR01) - 2025-11-11 - 1.jpg",
    "author": "Chabe01",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Panonceau_Poteau_T%C3%A9l%C3%A9phonique_Route_Plati%C3%A8re_-_Saint-Cyr-sur-Menthon_(FR01)_-_2025-11-11_-_1.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/FR.4afcfde864.webp",
    "w": 880,
    "h": 660
  },
  "it": {
    "id": 3,
    "name": "Italy",
    "title": "Media tensione Italia.jpg",
    "author": "Gianfranco at Italian Wikipedia",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Media_tensione_Italia.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/IT.4b00e54fd5.webp",
    "w": 880,
    "h": 733
  },
  "cl": {
    "id": 4,
    "name": "Chile",
    "title": "Railroad crossing Santiago.png",
    "author": "ariellopez",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Railroad_crossing_Santiago.png",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/CL.adcf7f59ba.webp",
    "w": 880,
    "h": 641
  },
  "ru": {
    "id": 5,
    "name": "Russia",
    "title": "Tuva, Russia 5.jpg",
    "author": "stepa",
    "lic": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Tuva,_Russia_5.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/RU.664e374cbc.webp",
    "w": 880,
    "h": 584
  },
  "se": {
    "id": 6,
    "name": "Sweden",
    "title": "Telephone pole.jpg",
    "author": "Jakez",
    "lic": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Telephone_pole.jpg",
    "via": "",
    "w": 1150,
    "h": 767
  },
  "si": {
    "id": 7,
    "name": "Slovenia",
    "title": "Telephone line.jpg",
    "author": "Miha Peče",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Telephone_line.jpg",
    "via": "",
    "w": 734,
    "h": 1150
  },
  "tw": {
    "id": 8,
    "name": "Taiwan",
    "title": "Utility poles in Hsinchu near the cemetery of military personnel.jpg",
    "author": "Dquai",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Utility_poles_in_Hsinchu_near_the_cemetery_of_military_personnel.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/TW.dbe8d6e70e.webp",
    "w": 720,
    "h": 534
  },
  "in": {
    "id": 9,
    "name": "India",
    "title": "Beautiful landscape with current poles.jpg",
    "author": "JithendraJithz",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Beautiful_landscape_with_current_poles.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/IN.d7dee53e91.webp",
    "w": 880,
    "h": 588
  },
  "mx": {
    "id": 10,
    "name": "Mexico",
    "title": "Ave Pedro Henríquez Ureña Coyoacán CDMX- electric lines.jpg",
    "author": "Thayne Tuason",
    "lic": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Ave_Pedro_Henr%C3%ADquez_Ure%C3%B1a_Coyoac%C3%A1n_CDMX-_electric_lines.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/MX.595108dad1.webp",
    "w": 720,
    "h": 540
  },
  "ua": {
    "id": 11,
    "name": "Ukraine",
    "title": "Street pole and garage; Mena, Ukraine; 12.08.19.jpg",
    "author": "VKras",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Street_pole_and_garage;_Mena,_Ukraine;_12.08.19.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/UA.7e29f4e09e.webp",
    "w": 615,
    "h": 880
  },
  "my": {
    "id": 12,
    "name": "Malaysia",
    "title": "Utility pole BKB A 17 1 along Terengganu State Highway T115 (Jalan Sekayu) in Kampung Batu 24, Terengganu 20240226 113322.jpg",
    "author": "Wiki Farazi",
    "lic": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Utility_pole_BKB_A_17_1_along_Terengganu_State_Highway_T115_(Jalan_Sekayu)_in_Kampung_Batu_24,_Terengganu_20240226_113322.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/MY.15be91656b.webp",
    "w": 660,
    "h": 880
  },
  "gb": {
    "id": 13,
    "name": "United Kingdom",
    "title": "Telegraph pole along the road to Howdiemont Sands - geograph.org.uk - 8149899.jpg",
    "author": "DS Pugh",
    "lic": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Telegraph_pole_along_the_road_to_Howdiemont_Sands_-_geograph.org.uk_-_8149899.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/GB.a935fe6e1a.webp",
    "w": 880,
    "h": 587
  },
  "th": {
    "id": 14,
    "name": "Thailand",
    "title": "Phuket 2015 april - panoramio.jpg",
    "author": "Roma Neus",
    "lic": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Phuket_2015_april_-_panoramio.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/TH.f635e82fed.webp",
    "w": 880,
    "h": 495
  },
  "jp": {
    "id": 15,
    "name": "Japan",
    "title": "Saga Nabeshima Substation.jpg",
    "author": "Peka",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Saga_Nabeshima_Substation.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/JP.ce6efaa847.webp",
    "w": 720,
    "h": 540
  },
  "rail": {
    "id": 16,
    "name": "France",
    "title": "Poteau téléphonique SNCF..jpg",
    "author": "Tirand",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Poteau_t%C3%A9l%C3%A9phonique_SNCF..jpg",
    "via": "",
    "w": 1150,
    "h": 863
  },
  "ie": {
    "id": 17,
    "name": "Ireland",
    "title": "Power Lines-1000229, Dingle Peninsula, Co. Kerry, Ireland.jpg",
    "author": "Mucklagh",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Power_Lines-1000229,_Dingle_Peninsula,_Co._Kerry,_Ireland.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/IE.7b0b1a0d54.webp",
    "w": 880,
    "h": 660
  },
  "uy": {
    "id": 18,
    "name": "Uruguay",
    "title": "Power lines Rosario1.jpg",
    "author": "HighVoltage 5576",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Power_lines_Rosario1.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/UY.65570cca00.webp",
    "w": 880,
    "h": 651
  },
  "kr": {
    "id": 19,
    "name": "South Korea",
    "title": "Electricity in Seoul.jpg",
    "author": "Smiley.toerist",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Electricity_in_Seoul.jpg",
    "via": "",
    "w": 863,
    "h": 1150
  },
  "shared": {
    "id": 20,
    "name": "",
    "title": "Phone pole1.jpg",
    "author": "mboverload",
    "lic": "Public domain",
    "licenseUrl": null,
    "source": "https://commons.wikimedia.org/wiki/File:Phone_pole1.jpg",
    "via": "",
    "w": 863,
    "h": 1150
  },
  "ph": {
    "id": 21,
    "name": "Philippines",
    "title": "01139jfEDSA Taft Avenue MRT Station Tramo Flyover Aurora Boulevard Pasay Cityfvf 16.jpg",
    "author": "Judgefloro",
    "lic": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://commons.wikimedia.org/wiki/File:01139jfEDSA_Taft_Avenue_MRT_Station_Tramo_Flyover_Aurora_Boulevard_Pasay_Cityfvf_16.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/PH.ee55ed7064.webp",
    "w": 880,
    "h": 660
  },
  "de": {
    "id": 22,
    "name": "Germany",
    "title": "Frankfurt Oder Dachsberge 03903.JPG",
    "author": "Sebastian Wallroth",
    "lic": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Frankfurt_Oder_Dachsberge_03903.JPG",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/DE.b974aa2395.webp",
    "w": 880,
    "h": 585
  },
  "py": {
    "id": 23,
    "name": "Paraguay",
    "title": "Main street in Loma Plata filtered.jpg",
    "author": "Cmasi",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Main_street_in_Loma_Plata_filtered.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/PY.c807524a45.webp",
    "w": 880,
    "h": 468
  },
  "es": {
    "id": 24,
    "name": "Spain",
    "title": "Concrete pylon in Spain.jpg",
    "author": "Nineleven ( talk )",
    "lic": "Public domain",
    "licenseUrl": null,
    "source": "https://commons.wikimedia.org/wiki/File:Concrete_pylon_in_Spain.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/ES.30c27c8277.webp",
    "w": 660,
    "h": 880
  },
  "nz": {
    "id": 25,
    "name": "New Zealand",
    "title": "Old polemount transformer Redwood.jpg",
    "author": "David Palmer",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Old_polemount_transformer_Redwood.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/NZ.bb75db55b4.webp",
    "w": 640,
    "h": 640
  },
  "au": {
    "id": 26,
    "name": "Australia",
    "title": "Power au4.jpg",
    "author": "HighVoltage 5576",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Power_au4.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/AU.fd664c5362.webp",
    "w": 660,
    "h": 880
  },
  "pt": {
    "id": 27,
    "name": "Portugal",
    "title": "Concrete utility pole with power line insulators and bird protection, Ponte de sor, Portugal julesvernex2.jpg",
    "author": "Jules Verne Times Two",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Concrete_utility_pole_with_power_line_insulators_and_bird_protection,_Ponte_de_sor,_Portugal_julesvernex2.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/PT.f93ffdf054.webp",
    "w": 880,
    "h": 646
  },
  "pl": {
    "id": 28,
    "name": "Poland",
    "title": "Blizne, 003.jpg",
    "author": "Honza Groh ( Jagro )",
    "lic": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Blizne,_003.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/PL.b24d6d9a10.webp",
    "w": 880,
    "h": 660
  },
  "br": {
    "id": 29,
    "name": "Brazil",
    "title": "Utility pole in Curitiba.JPG",
    "author": "Leonardo.stabile",
    "lic": "Public domain",
    "licenseUrl": null,
    "source": "https://commons.wikimedia.org/wiki/File:Utility_pole_in_Curitiba.JPG",
    "via": "",
    "w": 1150,
    "h": 863
  },
  "lt": {
    "id": 30,
    "name": "Lithuania",
    "title": "09staviskiu piliakalnis2011.jpg",
    "author": "Anaiptol",
    "lic": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:09staviskiu_piliakalnis2011.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/LT.33591e5fce.webp",
    "w": 880,
    "h": 450
  },
  "hu": {
    "id": 31,
    "name": "Hungary",
    "title": "120405 A pesthidegkúti Kálvária-hegy nyugatról nézve.jpg",
    "author": "Solymári",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:120405_A_pesthidegk%C3%BAti_K%C3%A1lv%C3%A1ria-hegy_nyugatr%C3%B3l_n%C3%A9zve.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/HU.03ab5e6a1e.webp",
    "w": 720,
    "h": 540
  },
  "tr": {
    "id": 32,
    "name": "Turkey",
    "title": "Yeniköy, Bayat (3).jpg",
    "author": "Güherçile",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Yenik%C3%B6y,_Bayat_(3).jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/TR.2e6aa2638d.webp",
    "w": 880,
    "h": 660
  },
  "ch": {
    "id": 33,
    "name": "Switzerland",
    "title": "Palo SES Tegna 260513.jpg",
    "author": "NAC",
    "lic": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Palo_SES_Tegna_260513.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/CH.aaf2ca776e.webp",
    "w": 586,
    "h": 880
  },
  "bus": {
    "id": 34,
    "name": "Australia",
    "title": "Adelaide, South Australia - Stobie pole as a bus stop.jpg",
    "author": "Roo72",
    "lic": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Adelaide%2C_South_Australia_-_Stobie_pole_as_a_bus_stop.jpg",
    "via": "",
    "w": 767,
    "h": 1150
  },
  "street": {
    "id": 35,
    "name": "United Kingdom",
    "title": "Regent Close and telephone pole, New North Road, Rastrick - geograph.org.uk - 462258.jpg",
    "author": "Humphrey Bolton / Geograph",
    "lic": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Regent_Close_and_telephone_pole%2C_New_North_Road%2C_Rastrick_-_geograph.org.uk_-_462258.jpg",
    "via": "",
    "w": 640,
    "h": 477
  },
  "cottage": {
    "id": 36,
    "name": "United Kingdom",
    "title": "Telephone pole - geograph.org.uk - 6812170.jpg",
    "author": "Bob Harvey / Geograph",
    "lic": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Telephone_pole_-_geograph.org.uk_-_6812170.jpg",
    "via": "",
    "w": 766,
    "h": 1150
  },
  "ca": {
    "id": 37,
    "name": "Canada",
    "title": "Pole with fish (20173023869).jpg",
    "author": "Lars Plougmann from United States",
    "lic": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Pole_with_fish_(20173023869).jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/CA.ffc90a8066.webp",
    "w": 663,
    "h": 880
  },
  "gr": {
    "id": 38,
    "name": "Greece",
    "title": "20140411 ithaki245.JPG",
    "author": "Jean Housen",
    "lic": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:20140411_ithaki245.JPG",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/GR.dca36985f3.webp",
    "w": 880,
    "h": 589
  },
  "stobie": {
    "id": 39,
    "name": "Australia",
    "title": "Stobie pole 2.jpg",
    "author": "Riana",
    "lic": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
    "source": "https://commons.wikimedia.org/wiki/File:Stobie_pole_2.jpg",
    "via": "",
    "w": 457,
    "h": 548
  },
  "bg": {
    "id": 40,
    "name": "Bulgaria",
    "title": "BG OB Chavdartsi.jpg",
    "author": "Andrei Stroe",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:BG_OB_Chavdartsi.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/BG.91be1133b9.webp",
    "w": 880,
    "h": 457
  },
  "id": {
    "id": 41,
    "name": "Indonesia",
    "title": "A utility pole in a street in Klaten.jpg",
    "author": "NawanP",
    "lic": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:A_utility_pole_in_a_street_in_Klaten.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/ID.3fbcd319ec.webp",
    "w": 880,
    "h": 660
  },
  "vn": {
    "id": 42,
    "name": "Vietnam",
    "title": "Đường tỉnh 301, Hà Nội - Đường Võ Nguyên Giáp, Hà Nội 26.jpg",
    "author": "Ltn12345",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:%C4%90%C6%B0%E1%BB%9Dng_t%E1%BB%89nh_301,_H%C3%A0_N%E1%BB%99i_-_%C4%90%C6%B0%E1%BB%9Dng_V%C3%B5_Nguy%C3%AAn_Gi%C3%A1p,_H%C3%A0_N%E1%BB%99i_26.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/VN.17c087d9dd.webp",
    "w": 880,
    "h": 660
  },
  "lv": {
    "id": 43,
    "name": "Latvia",
    "title": "Lāde (4).jpg",
    "author": "Voll",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:L%C4%81de_(4).jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/LV.5e73937ab4.webp",
    "w": 720,
    "h": 540
  },
  "za": {
    "id": 44,
    "name": "South Africa",
    "title": "Drakenstein (ZA), Val Du Charron Wine and Leisure Estate, Stromleitung -- 2024 -- 2733.jpg",
    "author": "Dietmar Rabich",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Drakenstein_(ZA),_Val_Du_Charron_Wine_and_Leisure_Estate,_Stromleitung_--_2024_--_2733.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/ZA.cb58094f6f.webp",
    "w": 880,
    "h": 660
  },
  "old": {
    "id": 45,
    "name": "Brazil",
    "title": "Poles-brazil.jpg",
    "author": "HighVoltage 5576",
    "lic": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Poles-brazil.jpg",
    "via": "",
    "w": 1150,
    "h": 863
  },
  "be": {
    "id": 46,
    "name": "Belgium",
    "title": "Bon-Secours pole I.jpg",
    "author": "Smiley.toerist",
    "lic": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Bon-Secours_pole_I.jpg",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/BE.e2a588d365.webp",
    "w": 880,
    "h": 660
  },
  "ee": {
    "id": 47,
    "name": "Estonia",
    "title": "Medium-voltage powerlines.JPG",
    "author": "Dmitry G",
    "lic": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Medium-voltage_powerlines.JPG",
    "via": "https://tiles.metatlas.cc/metas/v1/photos/poteaux/EE.5845f90462.webp",
    "w": 660,
    "h": 880
  }
};
  const topics=['Country clues','Telephone poles & lines','Spot the detail','Side by side','Find the pole'];
  const cards=[];
  const src=code=>'./pole-v16-'+String(images[code].id).padStart(2,'0')+'.webp';
  const refs={
    geo:['GeoHints · Utility poles','https://geohints.com/meta/utilityPoles'],
    atlas:['Metatlas · Utility poles','https://metatlas.cc/guides/infrastructure/utility-poles'],
    tel:['UK government · Telephone networks','https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/61335/telecommunications_sector_intro.pdf#page=8'],
    lines:['Kauaʻi Island Utility Cooperative · Shared poles','https://kiuc.coop/sites/default/files/2025-03/2017-06-currents.pdf#page=8'],
    hardware:['Dominion Energy · Pole components','https://www.dominionenergy.com/-/media/content/report-outage-or-emergency/outage-restoration-and-faqs/pdfs/global/how-powerpoles-work.pdf#page=1']
  };
  for(const [code,slug] of Object.entries({fr:'france',au:'australia',tw:'taiwan',kr:'south-korea',ro:'romania',pl:'poland',hu:'hungary',ca:'canada',my:'malaysia',es:'spain',th:'thailand',ee:'estonia',lt:'lithuania',cl:'chile',br:'brazil',id:'indonesia',nz:'new-zealand',be:'belgium'})){
    refs[code]=['Plonk It · '+images[code].name,'https://www.plonkit.net/'+slug];
  }
  function add(group,key,rank,ids,prompt,options,explanation,hint,ref){
    cards.push({id:'poles-'+group+'-'+key,topic:topics[group],prompt,answer:options[0],options,explanation,
      road:{pole:true,ids,hint,rank,ref,block:group===4?2:group===2?4:group}});
  }
  // The country is the location of the example. The second clue helps with
  // designs seen across borders, including everyday wood and concrete poles.
  const locations=[
    ['fr',1,'Where would this little blue metal plate on a telephone pole be a strong clue?','Belgium|Spain|Sweden','Look for an oblong blue plate strapped to the shaft. In France these are particularly common on wooden and metal poles.','Look at the colour of the plate, rather than trying to read the serial number.','fr'],
    ['tw',1,'Which island is a good match for these long yellow and black bands and the writing above them?','Japan|Sri Lanka|New Zealand','On this Taiwanese design, diagonal stripes extend towards the ground. Check the script on the plates as a second clue.','Compare the length of the stripes with the shorter bands often seen in South Korea.','tw'],
    ['stobie',2,'In which country would you look for this Stobie pole, built from steel and concrete?','Canada|Italy|Argentina','Steel sides frame a concrete core. This example is from Adelaide, where the design is particularly common.','Think of a country with states named Victoria and Queensland.','au'],
    ['hu',5,'Where is this row of concrete poles with narrow openings extending down towards the grass? The nearby capital is Budapest.','Poland|Romania|Belgium','These poles are on the outskirts of Budapest. In Hungary the openings tend to stay narrow and continue down the shaft.','Compare the lowest visible openings with those of a typical Polish pole.','hu'],
    ['pl',4,'Which country fits the narrow openings, solid lower section and the village of Blizne?','Hungary|Romania|Slovenia','In Poland a row of openings often ends well above ground. Check the base, since a close-up of the top alone can resemble Hungary.','Inspect the shaft below the last visible opening.','pl'],
    ['ro',6,'This village pole has large openings low on the shaft. The village is Cistei in Transylvania. Where is it?','Bulgaria|Poland|Slovakia','Romanian concrete poles often have generous rectangular openings near the base. Hungary also uses perforated posts, often with thinner openings.','The region lies inside the arc of the Carpathian Mountains.','ro'],
    ['ca',3,'Which country fits this timber pole with a fish sign, overhead cables and a location north of the contiguous US?','Mexico|Australia|Ireland','This is a Canadian example. Timber poles and raised insulators also occur in the United States, so the location clue matters.','Think about the long land border north of the US.','ca'],
    ['jp',3,'Where is this cluster of overhead lines beside the Nabeshima substation in Saga, on Kyushu?','Taiwan|South Korea|Vietnam','This picture comes from Saga in Japan. The circular cable loop and concrete poles are worth noticing, but neither is unique to Japan.','Kyushu is south of Honshu.'],
    ['kr',3,'Which country is suggested by the script on the shops below these wires in Seoul?','Thailand|Taiwan|Malaysia','The letters in the signs form Hangul syllable blocks. The dense wiring alone would be a poor way to distinguish Seoul from other Asian cities.','Inspect the illuminated lettering near the bottom of the image.','kr'],
    ['my',4,'Which country uses black or white identification stickers on many poles and has a state called Terengganu?','Indonesia|Philippines|Thailand','This pole stands in Terengganu, Malaysia. Look for a small sticker and check the road or shop signs for the language.','Terengganu is on the east coast of the Malay Peninsula.','my'],
    ['th',3,'A busy roadside, a square pole and a location on Phuket. Which country is this?','Malaysia|Cambodia|Taiwan','In Thailand, square poles with a vertical row of tiny holes are common. Close views are useful because the holes can disappear at this distance.','The island is on the Andaman Sea.','th'],
    ['id',5,'Which archipelago contains this equipment-laden pole in Klaten, on the island of Java?','Philippines|Japan|Maldives','Klaten is in Indonesia. The overhead box sits on a projecting frame. Indonesian poles can be round concrete or steel.','The same island contains Jakarta.','id'],
    ['ph',4,'Where is this group of transformers near the EDSA and Taft Avenue intersection in Metro Manila?','Indonesia|Vietnam|Thailand','This image is from Pasay in the Philippines. Grouped cylinders and many overhead lines occur in other places too.','The capital region is on the island of Luzon.'],
    ['vn',5,'These poles flank a bend on provincial road 301 near Hà Nội. Which country is shown?','Cambodia|Laos|China','Hà Nội is the capital of Vietnam. The paired poles, streetlamp and painted kerb all belong to this scene.','Read the accents in the city name.'],
    ['in',4,'In which South Asian country did the photographer record these pale poles crossing an open field? Think of the country whose capital is New Delhi.','Bangladesh|Pakistan|Sri Lanka','The example is from India. Follow the repeating poles into the distance. A plain concrete shaft alone cannot establish the country.','This country occupies much of a subcontinent.'],
    ['za',4,'Where is this wooden pole with green glass fittings in the Cape Winelands?','Kenya|Brazil|Australia','The photograph was taken in Drakenstein in South Africa. The green fittings near the top are insulators.','The region is near Cape Town.'],
    ['nz',5,'Which island country features this older pole-mounted transformer at Redwood, near Christchurch?','Ireland|Japan|United Kingdom','The location is in New Zealand. This large rectangular box differs from the cylindrical units in many North American street scenes.','Christchurch lies on the South Island.'],
    ['mx',3,'In which country would you find this crowded avenue and its utility poles in Coyoacán, home to Frida Kahlo’s Blue House?','Chile|Peru|Spain','The photograph shows Coyoacán in Mexico City. Urban bundles of wires can appear throughout Latin America, so use district names when available.','The district is in the capital of a country bordering the United States.'],
    ['cl',4,'This photo shows a railway crossing in Santiago, between the Andes and the Pacific. In which country is it?','Argentina|Uruguay|Paraguay','This is Santiago, Chile. Notice the lattice structure as well as the straight poles. Many Chilean streets also use concrete poles with long recessed faces.','This country follows South America’s western edge.','cl'],
    ['py',7,'Which landlocked country has the town of Loma Plata, where these rows of poles follow a wide street in the Chaco?','Bolivia|Argentina|Uruguay','The scene is in Loma Plata, Paraguay. The long straight street and successive pole tops are useful for studying silhouettes.','The country shares its name with a river that passes its capital, Asunción.'],
    ['br',3,'Which country contains Curitiba, the city with this rounded pole, cable loops and lamp?','Portugal|Argentina|Colombia','Curitiba is in southern Brazil. Round concrete poles occur in the south alongside the better-known recessed ladder designs.','The country’s main language is Portuguese.','br'],
    ['uy',7,'These steel poles stand at an old railway crossing in Rosario, Colonia Department. Which country is the location?','Argentina|Paraguay|Chile','This is the Uruguayan example in the Metatlas collection. Rosario also names a much larger city across the water in Argentina.','Colonia Department is across the Río de la Plata from Argentina.'],
    ['pt',6,'In which country is this concrete pole with suspended glass fittings near Ponte de Sor in the Alentejo?','Spain|France|Italy','The photo comes from Portugal. Look for the contrast between the triangular top and the lower rectangular frame.','Alentejo is south of the Tagus.'],
    ['es',3,'Which Iberian country lies east of Portugal and is the source of this recessed concrete pole?','France|Italy|Portugal','This is a Spanish ladder pole. Its rectangular recesses resemble rungs, while the sky is visible through the openings in a perforated pole.','Look for shadows in the recesses rather than blue sky.','es'],
    ['it',5,'This three-way arrangement of greenish fittings is photographed in the country whose long peninsula ends near Sicily. Which country?','Greece|Portugal|Croatia','The photograph shows an Italian line. The three fittings spread out like a fan. That arrangement alone does not settle the location.','Think of a peninsula shaped like a boot.'],
    ['gr',5,'This pair of wooden poles is beside a church on Ithaca, one of the Ionian Islands. Where are we?','Italy|Türkiye|Cyprus','Ithaca lies off western Greece. The church tower is a separate structure from the two timber poles carrying the platform.','Ithaca is the legendary home of Odysseus.'],
    ['tr',6,'Which country contains this roadside lattice structure in Yeniköy, in the Anatolian district of Bayat?','Greece|Romania|Georgia','The scene is in Türkiye. Look for the narrow metal framework and compare it with the wider Belgian example.','Most of this country lies on the Anatolian peninsula.'],
    ['ch',6,'Where was this dark pole with curved side brackets photographed in Tegna, in the Italian-speaking canton of Ticino?','Italy|Austria|Slovenia','Ticino is in Switzerland. The language is Italian, but a canton is an important geographical clue.','Think of a European country with four national languages.'],
    ['de',6,'This close-up shows a white number plate on a timber pole in Frankfurt an der Oder. Which country is it in?','Poland|Austria|Netherlands','This is the German city of Frankfurt on the Oder, across the river from Słubice. A number on a pole need not be a road number.','This Frankfurt is west of the Polish border.'],
    ['be',6,'Which country has this open metal structure in Bon-Secours near Péruwelz, in Wallonia?','Netherlands|France|Germany','The photo is Belgian. It is a useful exception to the tendency to associate Belgium only with concrete poles.','The country also has a region called Flanders.','be'],
    ['gb',3,'Where does this lone telegraph pole stand on the road to Howdiemont Sands in Northumberland?','Ireland|Sweden|Canada','Northumberland is in England, in the United Kingdom. Look for the light wire above the hedges, rather than a bank of heavy equipment.','The county is immediately south of the Scottish border.'],
    ['ie',4,'The transformers stand on the Dingle Peninsula in County Kerry. Which country is shown?','United Kingdom|Iceland|Portugal','The Dingle Peninsula is in Ireland. This photograph shows the transformer housings clearly against a blue sky.','County Kerry is in the southwest of the Emerald Isle.'],
    ['se',4,'In which Scandinavian country was this close-up of a wooden telephone pole taken in Skåne?','Norway|Denmark|Finland','Skåne is in southern Sweden. The dark fittings and the line into the side of the pole are easier to see than in a landscape view.','The city of Malmö is in this region.'],
    ['si',5,'A telephone line crosses farmland near Ljubljana. Which country is shown?','Slovakia|Croatia|Czechia','Ljubljana is the capital of Slovenia. The small crossarms support a sparse set of lines against the sky.','Do not confuse Ljubljana with Bratislava.'],
    ['ee',6,'This pair of different pole tops comes from the northernmost Baltic state. Which one is it?','Latvia|Lithuania|Poland','Estonia uses a mixture of timber and concrete designs. The diagonal support is useful to spot, but does not rule out the other Baltic states.','The Gulf of Finland lies to its north.','ee'],
    ['lv',7,'In which Baltic state was this photograph taken in Lāde, between Estonia and Lithuania?','Estonia|Lithuania|Finland','Lāde is in Latvia. Study the diagonal support on the right. Similar braces occur elsewhere in the Baltic region.','The long vowel in Lāde carries a horizontal mark.'],
    ['lt',6,'This concrete pole is near Staviškės in the southernmost Baltic state. Which country?','Estonia|Latvia|Belarus','The snow and forest are weak clues by themselves. Lithuania commonly has square concrete poles and several pole-top arrangements.','Its capital is Vilnius.','lt'],
    ['ua',6,'Which country includes the city of Mena in Chernihiv Oblast, where this pole has a second leaning leg?','Romania|Poland|Lithuania','Mena is in northern Ukraine. Trace the brace to the ground to see the triangular shape.','The city lies northeast of Kyiv.'],
    ['bg',7,'This streetlamp stands in Chavdartsi, Lovech Province. Which Balkan country is shown?','Serbia|Greece|Romania','The photograph is from Bulgaria. The concrete pole supports both overhead wires and a curved lamp arm.','The country lies south of the Danube and has Sofia as its capital.'],
    ['ru',7,'Which country includes Tuva, where these T-shaped poles stretch across open grassland just north of Mongolia?','Kazakhstan|China|Kyrgyzstan','The photograph is from the Republic of Tuva in Russia. The repeating crossarms are visible far beyond the nearest post.','Think of the country spanning most of northern Asia.']
  ];
  // In ordinary practice, read the photo first. Save geographical context
  // for the hint. Closed-book and timed tests include the full location clue.
  const photoLeads={
    fr:'Where would this blue telephone plate be a strong clue?',
    tw:'Which island fits this long striped wrap and the lettering above it?',
    stobie:'Which country is famous for this steel-and-concrete pole?',
    hu:'Where was this line of narrow, low-slotted poles photographed?',
    pl:'Which country fits the holes that stop above this pole’s base?',
    ro:'Where is this village pole with its wide openings near the ground?',
    ca:'Which country is home to this timber pole and fish sign?',
    jp:'Where was this cluster of round poles and cable loops photographed?',
    kr:'Which country fits the shop lettering below these wires?',
    my:'Where was this slim grey pole by the shopfronts photographed?',
    th:'Where is this busy street with a square pole and bundles of cables?',
    id:'Where was this projecting metal frame and lamp photographed?',
    ph:'Which country is home to this bank of cylindrical transformers?',
    vn:'Where do these paired supports stand beside a red-and-white kerb?',
    in:'Which South Asian country is pictured beyond these light-coloured shafts?',
    za:'Where was this wooden pole with green glass fittings photographed?',
    nz:'Which island country is home to this box-shaped pole transformer?',
    mx:'Which country is shown in this busy urban avenue lined with wires?',
    cl:'Where is this railway crossing with its mix of open and solid supports?',
    py:'Which country is shown along this wide, flat street with stacked crossarms?',
    br:'Where is this rounded pole with its lamp and cable loops?',
    uy:'Where were these dark steel poles by an old railway crossing photographed?',
    pt:'Which country is shown by this triangular top over a rectangular frame?',
    es:'Where was this ladder-like concrete shaft photographed?',
    it:'Which country is pictured in this close-up of fan-shaped fittings?',
    gr:'Where were these two timber poles beside a church photographed?',
    tr:'In which country does this lattice support stand beside a rural road?',
    ch:'Where was this timber pole with alternating side hooks photographed?',
    de:'Which country is home to this number plate on a wooden pole?',
    be:'Where does this metal lattice stand among brick and stucco homes?',
    gb:'Where does this lone telegraph pole follow the coastal hedgerow?',
    ie:'Where are these suspended transformer housings above a green hillside?',
    se:'Which country is shown in this close-up of a simple wooden phone pole?',
    si:'Where is this telephone line with short upper arms over farmland?',
    ee:'Where were these two different pole tops photographed together?',
    lv:'Which country is shown by this braced pole beside an unpaved village road?',
    lt:'Which country is shown by this pole at the edge of a snowy forest?',
    ua:'Where do these angled supports stand beside the garage?',
    bg:'Where was this village streetlamp on a concrete shaft photographed?',
    ru:'Which country is pictured with this line of T-shaped poles on grassland?'
  };
  locations.forEach(([code,rank,prompt,distractors,note,hint,ref])=>{
    add(0,code,rank,[code],prompt,[images[code].name,...distractors.split('|')],note,hint,ref||'atlas');
    const card=cards.at(-1);
    card.road.lead=photoLeads[code];
    card.road.extra=prompt+' '+hint;
  });
  // The prompts below refer to visible features or named variants. A photo
  // without a verified location is used only for shared-line recognition.
  const telephone=[
    ['street',0,'What pattern do the wires make above this row of homes in Rastrick?','A fan radiating from the pole|A single line between two towers|Loops under the pavement|A spiral around the shaft','The lines fan out in different directions towards separate properties. Trace one away from the central attachment point.','Start at the centre of the sky and follow several lines towards the houses.'],
    ['street',4,'In a traditional telephone network, what is the last overhead wire from a pole to a home called?','A drop wire|A crossarm|A trunk route|A guy wire','A drop wire connects an individual property with the local distribution point. You can see why several wires might leave one pole.','Think of the final individual connection, after the shared network branches.','tel'],
    ['street',7,'What name does a traditional UK telephone network give the place where separate wires branch out to nearby homes?','Distribution point|Streetlight bracket|Transformer bank|Roadside reflector','A distribution point can be at the pole top. The individual lines then lead towards homes or businesses.','Look for the common point from which the lines radiate.','tel'],
    ['se',1,'Which material forms the main shaft in this Swedish telephone-pole close-up?','Wood|Tubular steel|Brick|Perforated concrete','The surface has vertical grain. The dark covers and fittings are separate from the wooden shaft.','Look for grain under the dark fittings.'],
    ['se',3,'What happens to the thick cable on the right near the Swedish pole?','It meets a longer dark sleeve|It passes through a streetlight|It ends on a glass crossarm|It divides into four metal legs','The broad dark section follows the cable horizontally. The two upright dark fittings have a different outline.','Trace the cable in from the right-hand edge.'],
    ['si',2,'What supports the telephone wires above this field near Ljubljana?','A single slender timber pole|A broad lattice tower|A twin concrete frame|A railway gantry','A narrow timber shaft rises from the field. Short arms near its top hold the lines apart.','Follow the shaft down through the open field.'],
    ['si',4,'Which nickname best describes the layout of the short upper arms in this Slovenian photograph?','Two staggered levels|A symmetrical metal arch|A full circular wheel|Three identical stacked ladders','The two small levels sit at different heights. Compare their reach on each side of the central post.','Magnify the top against the sky.'],
    ['rail',1,'What colour are the glass fittings on the old French railway telephone pole?','Blue-green|Bright orange|Solid red|White and black stripes','The rows of glass insulators take on green and blue tones in the sunlight. The metal supports are a different colour.','Look at the transparent caps against the sky.'],
    ['rail',5,'This pole served the SNCF network. What did it carry according to the photograph’s description?','Railway telephone and signalling lines|Only street lighting|An irrigation pipe|A ski-lift cable','The photographer identifies the pole as part of the French railway telephone and signalling system. The array of insulators supported multiple lines.','SNCF operates a rail network.'],
    ['rail',6,'On this historic telephone pole, what is the horizontal member holding several insulators called?','Crossarm|Drop wire|Delineator|Stay cable','A crossarm lies across a pole and supports fittings at spaced positions. Several levels are visible in this image.','The name describes a rigid support across the shaft.','hardware'],
    ['rail',4,'What is the role of the glass pieces attached to these crossarms?','Support a wire while isolating it electrically|Identify a postal district|Count passing trains|Illuminate the road','Insulators support the lines while limiting electrical contact with the support. Their distinctive shape also makes them a useful visual clue.','The material matters as much as its colour.','hardware'],
    ['fr',2,'What fixes this French telephone identification plate to the shaft?','A metal strap|A length of rope|A timber bracket|Paint alone','A narrow metallic strap enters the plate from each side. This is a physical plate, despite its common nickname of a sticker.','Look along both side edges of the plate.','fr'],
    ['fr',6,'A player calls this a French blue sticker. What is the more accurate description?','A small identification plate|A reflective road stripe|An electrical transformer|A porcelain insulator','The blue plate carries stamped characters. Compare its hard edges and side fasteners with an adhesive paper label.','Enlarge the picture and inspect the edges.','fr'],
    ['gb',2,'Which part of this coastal scene carries the thin overhead line?','A slender pole beside the hedge|A steel bridge|A concrete wall|A bank of streetlamps','The line enters from the upper right and meets the pole by the verge. This is a British telegraph pole near Howdiemont Sands.','Follow the thin diagonal against the sky.'],
    ['cottage',3,'From the top of this British telephone pole, in which directions can you trace the longest visible wires?','Towards both the left and right|Only straight down the pole|Around the roof in a circle|Along the road surface','One thin line reaches towards the upper right and another stretches out to the left. Both become easier to see in the enlarged view.','Trace the edges of the sky on either side.'],
    ['cottage',6,'What is the safest conclusion from the plain telephone pole beside the brick houses?','Its appearance alone cannot establish the country|It must be in Canada|All plain telephone poles are British|Only a mobile network can use it','The photo is from the UK. Many countries use similar timber poles, so look for another clue such as road markings or text.','Consider where else simple timber poles are used.'],
    ['shared',3,'The photographer calls this a joint-use pole. Which combination is recorded here?','Phone, cable and electricity|Only street lighting|Two railway tracks|A water main and a gas pipe','The photographer describes three services on one structure. A telephone pole can carry more than phone lines.','Compare the different levels of wires.'],
    ['shared',5,'On a typical shared North American pole, where are the phone and cable lines in relation to the power lines?','Lower down the pole|Above every power line|Inside the streetlight|At the very tip only','Communications cables generally occupy a lower tier. This is a broad visual convention, and arrangements vary.','Compare the upper crossarm with the thicker bundle lower down.','lines'],
    ['shared',7,'The pole stands at the end of a line. What do the long diagonal supports on its left help counter?','The sideways pull of the wires|The brightness of the sky|The width of a road|The number of phone calls','The photographer identifies the angled lines as supports at the end of the run. They help balance the pull on the pole.','Imagine the line pulling in only one direction.'],
    ['shared',8,'Can you identify copper telephone service or fibre solely by counting the cable bundles in this image?','No, the count does not identify the medium|Yes, every loop means fibre|Yes, two bundles always mean copper|Yes, the pole material proves it','The photograph documents shared use. A bundle count gives no dependable identification of the technology inside a cable.','Multiple services can share one structure.']
  ];
  const details=[
    ['tw',2,'How do the visible bands cross these Taiwanese poles?','Diagonally|In level rings|Vertically|As isolated round dots','Alternating black and yellow stripes slope across the concrete. In Taiwan the markings often extend to ground level.','Follow a single black stripe from one edge to the other.','tw'],
    ['tw',6,'A similar striped pole has a short marked section that ends above the ground. Which alternative to Taiwan should you consider first?','South Korea|Poland|New Zealand|Paraguay','Shorter striped wraps with a gap above the ground often point to South Korea. Look for Hangul as a second clue.','Check the gap below the stripes and the writing nearby.','kr'],
    ['hu',2,'What can you see through the openings in these Hungarian concrete poles?','The landscape behind them|A painted black stripe|Only solid concrete|A row of mirror panels','These are through-holes. The background shows through the slots, while recesses on a ladder pole have solid backs.','Compare the background inside and outside the holes.','hu'],
    ['pl',6,'What is the best area to inspect to distinguish this Polish pole from many similar Hungarian poles?','The lowest section of the shaft|Only the lamp bulbs|Only the topmost wire|The colour of the distant clouds','Openings that stop well above the base often support a Poland guess. Hungarian holes commonly continue much lower.','Follow the final opening downward.','pl'],
    ['ro',7,'Compared with a typical narrow-slotted Hungarian pole, which variation is common in Romania?','Wider or taller openings|A blue French plate on every pole|No concrete poles|A solid yellow shaft','Larger openings near the ground are common in Romania. Inspect several posts before deciding between neighbouring countries.','Compare the proportions of the low openings.','ro'],
    ['es',4,'What gives this Spanish concrete pole its ladder-like appearance?','A row of rectangular recesses|Painted white numbers|A chain of round lamps|A stack of tyres','The recessed rectangles form a rung-like sequence. There is a concrete surface at the back of each recess.','Look for shade in each rectangular panel.','es'],
    ['ca',1,'Which unusual decoration hangs below the Canadian pole’s main equipment?','A fish|A maple-leaf flag|A ship’s wheel|A red diamond','The hanging sign looks like a large fish. It is a detail of this scene, rather than a national pole standard.','Look above the hanging flower basket.'],
    ['de',1,'What number is printed on the large white plate in this German close-up?','4|6|7|9','The white plate reads 4. A much smaller dark marker sits below it.','Read the upper of the two plates.'],
    ['bus',2,'What additional street function does this pole serve in Adelaide?','A bus stop|A parking meter|A railway barrier|A drinking fountain','A stop identifier and passenger information are attached to this Stobie pole. The same structure can serve more than one purpose.','Inspect the orange sign and the timetable below it.'],
    ['stobie',5,'Which materials give the Stobie pole its distinctive sandwich-like cross-section?','Steel and concrete|Wood and bamboo|Glass and brick|Copper and ceramic','Two steel sections flank a concrete centre. South Australia is a strong lead, though a few occur in other states.','Look for two contrasting textures running vertically.','au'],
    ['stobie',8,'A Stobie pole strongly suggests South Australia. Which other Australian state does the guide specifically mention as an exception?','Tasmania|Queensland|Victoria|New South Wales','Plonk It notes examples in Tasmania as well. Treat a Stobie pole as a strong regional clue and check the surroundings.','Think of the island state south of Victoria.','au'],
    ['pt',4,'What shape do the upper support wires and the crossarm form against the Portuguese sky?','A triangle|A complete circle|A spiral|A five-pointed star','Two sloping lines descend from the top to the ends of the crossarm, forming a triangle.','Trace the outline immediately above the horizontal support.'],
    ['it',3,'How many greenish groups of glass fittings form the upper fan on this Italian pole?','Three|One|Two|Five','One group is high in the middle and two sit lower at the ends. The three dark ribbed pieces below are a separate row.','Count the upper groups only.'],
    ['ua',2,'What creates the tall narrow triangle beside the building in Mena?','A sloping brace against a vertical pole|Two parallel lamp arms|A road sign hanging from a cable|A painted shadow','The two concrete members meet high above the ground. One leans towards the other.','Trace the two bases up to their meeting point.'],
    ['ee',6,'What does the left-hand Estonian pole have that the right-hand one lacks in this view?','A long diagonal brace|An illuminated traffic signal|Two red rings|A hanging street number','A long timber brace meets the left support below its top. This arrangement is common in several Baltic countries.','Compare the lower halves.','ee'],
    ['tr',3,'What is the main visual difference between this Turkish support and a solid timber pole?','An open lattice of narrow members|A single smooth trunk|A full-length yellow sleeve|A row of round wooden caps','You can see sky through the metal framework. This differs from holes cast in a single concrete shaft.','Look between the thin diagonal elements.'],
    ['jp',4,'What shape does a dark cable form in front of the pale Japanese building?','A hanging loop|A rigid ladder|A painted triangle|A zigzag road marking','The dark loop is easiest to see against the pale wall below the crossarm. A loop alone does not identify the country.','Look immediately below the striped overhead line.'],
    ['ch',5,'How are the curved side brackets arranged on the pole in Ticino?','Alternating between the two sides|All on a single flat platform|In a circle at ground level|Only on the left side','The brackets alternate side to side up the shaft. Compare the profile with poles using a single wide crossarm.','Follow the white insulators from bottom to top.'],
    ['my',7,'When checking a Malaysian pole more closely, which sticker colours would support the guess?','Black or white|Purple or pink|Gold or silver only|Turquoise and orange only','Look for black or white stickers. A red-and-white or red-and-blue marking can also appear below the black sticker.','Think of a high-contrast neutral label.','my'],
    ['th',7,'If you could inspect more poles on this Thai street, what pattern would be especially useful to seek?','Tiny holes in a vertical line on a square shaft|A large fish on every pole|A steel and concrete sandwich|A continuous yellow body','A row of small holes on square poles is common in Thailand. That feature can be difficult to resolve in a distant image.','The holes are far smaller than on many central European examples.','th']
  ];
  [telephone,details].forEach((group,i)=>group.forEach(([code,rank,prompt,answers,note,hint,ref],n)=>
    add(i+1,n+1,rank,[code],prompt,answers.split('|'),note,hint,ref)));
  // Pair the photographs with a single checkable distinction. Each option
  // describes both images or the relation between them.
  const pairs=[
    ['fr','de',1,'Which pair of markers is shown in order?','Blue plate then white number|White number then blue plate|Two yellow bands|Two blue plates','The French plate has stamped text on blue. The German example has a white 4 above a small dark plate.'],
    ['es','hu',4,'Which distinction separates the two light-coloured shafts?','Recesses then through-holes|Through-holes then recesses|Both are metal lattices|Both are solid wood','Spain’s recessed panels cast shadows. In Hungary, scenery shows through the holes.','hu'],
    ['tw','kr',5,'Which two locations fit the long striped wraps in the first view and Hangul signs in the second?','Taiwan then South Korea|South Korea then Taiwan|Japan then Thailand|Taiwan then Malaysia','Long diagonal markings are a useful lead in Taiwan. In the second image, the signs use Korean writing.','tw'],
    ['stobie','se',3,'Which comparison fits the materials of these two poles?','Steel and concrete then wood|Wood then steel and concrete|Two identical timber shafts|Two metal lattices','The Australian Stobie design has vertical steel edges. The Swedish shaft shows natural grain.','au'],
    ['street','gb',1,'What changes between the first British telephone scene and the second?','A fan of lines gives way to a sparse line|A hedge becomes a row of shops|A steel tower becomes a bus shelter|Both have the same fan of wires','The first pole serves a residential street. In the second, the thin overhead line crosses an open coastal landscape.'],
    ['rail','it',4,'How are the glass pieces grouped in these views?','Several horizontal tiers then a three-way fan|A fan then a single disk|Only one fitting in each view|Two identical horizontal rows','The French railway example has repeated crossarms. Italy’s upper group has one high centre and two lower sides.'],
    ['ie','nz',3,'What is the contrast between the prominent transformer housings?','Cylinders then a box|A box then cylinders|Two empty towers|Two open circular frames','The Irish photo shows tall cylinders near the top. The New Zealand photograph shows a single large box under the arms.'],
    ['ca','bus',2,'Which extra objects appear on these two poles in order?','Fish sign then bus information|Bus information then a fish sign|Two clocks|Two street name signs','The Canadian pole has a decorative fish. The Adelaide Stobie pole carries a sign and passenger information.'],
    ['pl','hu',7,'Which pairing best fits a solid lower shaft in view 1 and narrow low openings in view 2?','Poland then Hungary|Hungary then Poland|France then Spain|Portugal then Italy','These particular images show Blizne in Poland and a hillside near Budapest in Hungary. The height of the lowest opening helps separate the two.','pl'],
    ['pt','ch',6,'Which outline describes the supports in these views?','A broad frame then alternating side hooks|Side hooks then a broad frame|Two matching rows of discs|Two bare shafts without fittings','The Portuguese pole has a triangular top over a box-like frame. The Swiss pole has small curved supports alternating on the shaft.'],
    ['au','bus',6,'What geographical connection do these different-looking poles share?','Both photographs are Australian|Both photographs are French|Both photographs are from Sweden|Both photographs are Canadian','The dark crossarms and the bus-stop Stobie are very different examples from Australia. A country can have many pole designs.','au'],
    ['gr','vn',5,'Which feature appears in both the church scene and the bend in the road?','Two supports carrying equipment between them|A sign with a large number 4|A blue plate in close-up|A single bare telephone wire','Two uprights hold equipment in the Greek scene. The Vietnamese installation also spans two supports.'],
    ['ua','lv',4,'Which shared shape is visible by each building?','A triangular brace|An illuminated circular sign|A steel lattice arch|A giant yellow disk','The Ukrainian and Latvian scenes both have a shaft with an angled member meeting it near the top. This feature crosses borders.'],
    ['th','ru',2,'Which description fits the change in wiring density?','Many bundled street cables then sparse rural lines|The same cable density in both|No lines then a street with dense cables|Both lines are entirely underground','Phuket has a busy roadside with bundled cables. In Tuva, individual poles are easy to follow into the grassland.'],
    ['si','rail',5,'Which telephone-line photograph has more closely spaced rows of fittings?','The second, a railway example|The first, a field line|Neither has fittings|The rows are identical','Count levels at the top. The railway example has several tightly spaced rows compared with the small rural pole.'],
    ['br','jp',5,'Which detail recurs in these two urban photos despite the different countries?','A visible cable loop|A fish-shaped sign|A yellow post in the ground|A row of wide holes','Loose loops can be seen in both Curitiba and Saga. They are weak country clues on their own.'],
    ['tr','be',7,'What do the structures in the Turkish and Belgian views have in common?','Open metal framework|Smooth timber sides|A bright yellow and black sleeve|A blue identification plate in close-up','Both are built from metal members with gaps between them. Belgium also has many concrete pole types.','be'],
    ['my','bg',5,'How do the surroundings of these street poles change?','A commercial strip then a walled village street|A snowy forest then desert|A railway platform then an airport|Both are open fields','The first scene is in Terengganu, Malaysia. The second shows a street in Chavdartsi, Bulgaria. Check the surrounding buildings as well as the poles.'],
    ['old','br',8,'Both examples are Brazilian. What changes from the older line to the city pole?','Vertical rows of fittings give way to cable bundles|A bus stop becomes a road sign|Two smooth shafts become a windmill|Nothing changes in the hardware','The older poles have insulators spaced down the sides. Curitiba’s pole carries a streetlamp and several cable bundles.','br'],
    ['lt','ee',8,'Which pair of Baltic countries matches the snowy Staviškės scene and the two contrasting pole tops?','Lithuania then Estonia|Estonia then Lithuania|Latvia then Poland|Poland then Latvia','The winter picture comes from Lithuania. The two different pole tops are in Estonia. Weather and a diagonal brace are insufficient on their own.','ee']
  ];
  pairs.forEach(([a,b,rank,prompt,options,note,ref],n)=>add(3,n+1,rank,[a,b],prompt,options.split('|'),note,
    'Read view 1 before view 2. Enlarge each view and compare the same feature in both.',ref));
  const picks=[
    ['tw se fr hu',1,'Which pole has a long black-and-yellow wrap below several labels?','Follow the diagonal stripes down the Taiwanese poles.','Inspect the lower half of each photo.','tw'],
    ['fr de tw bus',2,'Find the pale blue, strapped-on French identification plate.','The stamped characters and narrow metal strap are both visible in this French close-up.','Look for a plate that spans most of the photograph.','fr'],
    ['rail se ch ca',2,'Which image shows several tiers of green glass on an old railway telephone pole?','The pale shaft and stacked rows of glass belong to the French railway example.','Count the closely spaced horizontal arms.'],
    ['street si cottage gb',1,'Which telephone pole sends lines out like the spokes of a wheel above a residential street?','The wires spread from one high point in Rastrick towards the surrounding homes.','Look for the centre of a fan.'],
    ['stobie de se fr',4,'Find the close-up showing the concrete core between two long steel sides.','This is the Australian Stobie pole. The two steel flanges run parallel up the entire visible shaft.','The contrasting edges run in a straight vertical line.','au'],
    ['hu es pt it',4,'Which view has a row of pale posts with open slots that show the hill behind?','The narrow openings continue low on this Hungarian example. The Spanish example has recessed panels instead.','Look through the lower part of the shaft.','hu'],
    ['es hu ro pl',5,'Which example has ladder-like recesses against a blue sky in Spain?','The rectangular shadows on the Spanish pole are recesses. Compare them with the through-holes in the Hungarian example.','Look for a back surface inside each step.','es'],
    ['ca id br ch',2,'Find the wooden pole carrying a large fish-shaped decoration.','The Canadian example has a hanging sign beneath a cylindrical transformer.','Ignore the equipment at the very top.'],
    ['de fr bus tw',2,'Which close-up has a white plate with a single black digit and a smaller dark label below?','Look for the number 4 on the German timber pole.','Check which plate is white.'],
    ['vn gr ie nz',5,'Find the pair of poles with a raised equipment platform beside a bend with a red-and-white kerb.','The elevated platform is in the Vietnamese roadside scene near Hà Nội.','Trace the outside of the bend.'],
    ['si street se rail',3,'Find the telephone line crossing an open field near Ljubljana.','A slender timber pole stands almost alone above the Slovenian farmland.','Look for an unobstructed view of the field.'],
    ['pt it es ch',6,'Which photograph has a triangle of supports directly over a rectangular frame?','The Portuguese example has sloping elements at the top with a second frame beneath them.','Follow the outline of the upper structure.'],
    ['ch ca gr za',6,'Which pole has curved supports alternating between its left and right sides?','This is the Ticino example. The pale insulators stand out from the dark shaft.','Start at the top and move from side to side.'],
    ['bus ca de bg',3,'Which photograph shows an Australian utility pole that doubles as a public transport stop?','This Adelaide pole has passenger information attached to the outer surface.','Look for an orange sign and timetable.','au'],
    ['br id jp mx',7,'Find the Curitiba close-up with a streetlight next to multiple loops of cable.','Look for the curved lamp arm jutting out from the Brazilian pole beside a tangle of loops.','Compare the size of the streetlight in each frame.','br'],
    ['ie nz gr id',6,'Which landscape has two prominent cylindrical units high against a vivid blue Irish sky?','The blue sky behind the County Kerry pole makes its two large housings easy to distinguish.','Compare the outlines at the very top.'],
    ['nz ie ph jp',6,'Which photo has a large rectangular transformer under timber arms in front of bare trees?','The box-shaped transformer in the New Zealand example is directly below a series of crossarms.','Look for leafless branches.'],
    ['ua lv ee lt',7,'Which image shows two pale supports forming a tall narrow triangle beside a red garage door?','This is Mena in Ukraine. Both bases of the brace are visible beside the building.','Check for a blue sky and the colour of the garage.'],
    ['ee lv lt ru',7,'Find the Estonian comparison with two different pole tops side by side against a grey-blue sky.','The left pole has a long angled brace, while its neighbour has lower horizontal side arms.','Check both silhouettes in the same frame.','ee'],
    ['za ch it rail',8,'Which image shows green glass fittings on a warm brown timber pole against blue sky in the Cape Winelands?','The South African example has a timber shaft and side-mounted glass fittings against a clear sky.','Distinguish the wood grain from the pale railway pole.']
  ];
  const labels=['Pole 1','Pole 2','Pole 3','Pole 4'];
  picks.forEach(([set,rank,prompt,note,hint,ref],i)=>{
    const ids=set.split(' '),answer=ids.shift(),slot=(i+Math.floor(i/4))%4;
    ids.splice(slot,0,answer);
    add(4,i+1,rank,ids,prompt,[labels[slot],...labels.filter((_,n)=>n!==slot)],note,hint,ref);
    cards.at(-1).options=[...labels];
  });
  function draw(q){
    const key=q.road.ids[labels.indexOf(q.answer)],ids=shuffle([...q.road.ids]);
    return {...q,options:[...labels],answer:labels[ids.indexOf(key)],road:{...q.road,ids}};
  }
  const sources=Object.values(refs);
  window.STUDY_COLLECTIONS.poles=['Poles','Geography','poles pole telephone phone telegraph communication power utility electricity electrical lines wires cables telecom hydro street light lighting geohints geoguessr geo guessr plonk roadside infrastructure photo quiz','books',topics];
  window.STUDY_READING.poles=sources;
  function show(q,compact){
    const ids=q.road.ids;
    const pieces=ids.map((code,i)=>{
      const p=images[code],num=ids.length===1?'':(i+1);
      const description=num?'Pole '+num:'Utility pole';
      const content='<img src="'+src(code)+'" width="'+p.w+'" height="'+p.h+'" alt="'+description+' photograph"'+(compact?' loading="lazy"':'')+'>'+
        (num?'<span class="road-num">'+num+'</span>':'');
      return compact?'<span class="road-shot">'+content+'</span>':
        button('polezoom:'+code,content+'<span class="road-zoom">'+icon('search',15)+'</span>','road-shot','aria-label="Enlarge '+description.toLowerCase()+'"');
    });
    return '<div class="road-grid pole-grid road-n'+ids.length+(compact?' road-mini':'')+'">'+pieces.join('')+'</div>';
  }
  function zoom(code){
    if(!Object.hasOwn(images,code))return;
    openDialog('Pole detail','<div class="road-large pole-large"><img src="'+src(code)+'" alt="Enlarged view of the pole"></div>');
  }
  function credit(q){
    const {ids,ref}=q.road;
    const link=(label,url)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(label)+'</a>';
    const guide=refs[ref];
    const places=ids.map((id,i)=>{
      const p=images[id];
      return link((ids.length>1?(i+1)+' · ':'')+(p.name||'Shared pole'),p.source);
    }).join('');
    const credits=ids.map((id,i)=>{
      const p=images[id];
      return '<li>'+link(p.title,p.source)+' · '+esc(p.author)+' · '+(p.licenseUrl?link(p.lic,p.licenseUrl):esc(p.lic))+
        (p.via?' · '+link('WebP via Metatlas',p.via):' · WebP copy for Étude')+'</li>';
    }).join('');
    return '<div class="road-sources">'+places+(guide?link(...guide):'')+'</div>'+
      '<details class="pole-credits"><summary>Photo credits &amp; licences</summary><ol>'+credits+'</ol></details>';
  }
  return {images,cards,topics,show,zoom,credit,draw,src};
})();
