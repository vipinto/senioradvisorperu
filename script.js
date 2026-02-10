const servicios = [
  { id: 1, placeId: "ChIJ7WEjcr7OBZERF6NOmlnVVpM", nombre: "Centro Geriatrico La Casita Del Abuelo", lat: -12.0226289, lng: -77.0845988, telefono: "+51 952807810", tipo: "Residencia" },
  { id: 2, placeId: "ChIJ-yV8QabOBZERfKQFmOvAYqw", nombre: "Casa De Retiros Betania", lat: -12.0315457, lng: -77.0982533, telefono: "+51 15720407", tipo: "Residencia" },
  { id: 3, placeId: "ChIJkRWdKrXJBZERthLS4w2y8SM", nombre: "Casa Hogar Virgen Del Carmen", lat: -12.0141132, lng: -77.0932211, telefono: "+51 944902122", tipo: "Residencia" },
  { id: 4, placeId: "ChIJe3umyTHJBZERj_PVYfmLJqc", nombre: "Casa De Reposo Dulce Compañia", lat: -12.0579632, lng: -77.0779891, telefono: "+51 958548668", tipo: "Residencia" },
  { id: 5, placeId: "ChIJK4DrHR3JBZERjxd3xlr1u8s", nombre: "Casa De Reposo Señor De Luren", lat: -12.0550866, lng: -77.0935876, telefono: "+51 997979198", tipo: "Residencia" },
  { id: 6, placeId: "ChIJL3w9GFvLBZERAlSGBwUgOtg", nombre: "Casa Hogar Santa Maria De La Caridad", lat: -12.0583109, lng: -77.1413517, telefono: "+51 14540749", tipo: "Residencia" },
  { id: 7, placeId: "ChIJvRmDCILLBZERlMsJKgsDdIw", nombre: "Casa De Reposo Brazos De Amor - La Perla", lat: -12.0657962, lng: -77.1152289, telefono: "+51 903234486", tipo: "Residencia" },
  { id: 8, placeId: "ChIJoYqyQlrJBZERVCl7bvlRV0s", nombre: "Casa Reposo Divino Niño Jesús", lat: -12.0560902, lng: -77.0942927, telefono: "nan", tipo: "Residencia" },
  { id: 9, placeId: "ChIJPcU0awDLBZERAkp6Si1ISpo", nombre: "Casa De Reposo San Jose", lat: -12.0535406, lng: -77.1105118, telefono: "+51 972921823", tipo: "Residencia" },
  { id: 10, placeId: "ChIJbYovCJPLBZERX2kLy4pJ7ww", nombre: "Centro Adulto Mayor Essalud - Callao", lat: -12.0601427, lng: -77.1283815, telefono: "+51 998803159", tipo: "Residencia" },
  { id: 11, placeId: "ChIJy6pII9XPBZERK4CajkWfW4A", nombre: "Casa Del Adulto Mayor Bocanegra Callaov", lat: -1.2025722, lng: -77.0981743, telefono: "nan", tipo: "Residencia" },
  { id: 12, placeId: "ChIJl1CL9_XFBZER8YaRB4yTFyA", nombre: "Casa De Reposo Virgen De La Merced 2023", lat: -12.0132167, lng: -77.0062036, telefono: "+51 923627309", tipo: "Residencia" },
  { id: 13, placeId: "ChIJ6yunHMXPBZERtVNmbChnIUw", nombre: "Casa Del Adulto Mayor", lat: -12.0027479, lng: -77.0145114, telefono: "nan", tipo: "Residencia" },
  { id: 14, placeId: "ChIJ49RfMADFBZERy172LN-jh5c", nombre: "Casa De Reposo San Jose", lat: -12.0332561, lng: -77.0034453, telefono: "+51 972921823", tipo: "Residencia" },
  { id: 15, placeId: "ChIJVzVb_kbPBZERK8BmPRjPcvw", nombre: "Casa Reposo Bendición Divina", lat: -12.0095294, lng: -77.0136166, telefono: "+51 17445884", tipo: "Residencia" },
  { id: 16, placeId: "ChIJAeD4UnvRBZERKRFvYNBNzfM", nombre: "Residencia Geriatrica Madre Caterina", lat: -11.9179979, lng: -7.7067749, telefono: "+51 15495398", tipo: "Residencia" },
  { id: 17, placeId: "ChIJscdXqYnPBZERIW99cXn6XY0", nombre: "Geriatría / Consultorio De Geriatría Dr. Pizarro El Pacifico", lat: -11.9990732, lng: -77.0847537, telefono: "+51 962295799", tipo: "Residencia" },
  { id: 18, placeId: "ChIJYX-qhd3OBZERjvl5vEBs_yk", nombre: "Centro Residencial Geriátrico Las Mercedes", lat: -1.2020453, lng: -77.0645432, telefono: "+51 15340393", tipo: "Residencia" },
  { id: 19, placeId: "ChIJ3UXjcx7PBZERYPyZs1-M6Qc", nombre: "Casa De Reposo Servicios Y Cuidados Cande&Laria", lat: -12.0097582, lng: -77.0759296, telefono: "+51 971104222", tipo: "Residencia" },
  { id: 20, placeId: "ChIJ0YFPLCHPBZER3BgRh5CkSZA", nombre: "Casa De Reposo Virgen Del Rosario", lat: -1.2005503, lng: -77.0761844, telefono: "+51 964881044", tipo: "Residencia" },
  { id: 21, placeId: "ChIJYRgkvgfXBZERG0V2gCQH0ps", nombre: "Casa De Reposo Corazón Puro Sede El Alamo", lat: -11.9372921, lng: -77.0670272, telefono: "+51 920865477", tipo: "Residencia" },
  { id: 22, placeId: "ChIJm-uIJHnPBZERukYK3DYnhEQ", nombre: "Casa De Reposo Geriavida", lat: -11.9884487, lng: -77.0748052, telefono: "+51 975347030", tipo: "Residencia" },
  { id: 23, placeId: "ChIJq_4LfcfPBZERk53CVibUBuk", nombre: "Casa De Reposo Dedicados Con Amor", lat: -0.1197324, lng: -0.7704983, telefono: "+51 979939633", tipo: "Residencia" },
  { id: 24, placeId: "ChIJI0Cd-0jPBZER3A-dIrVTlrI", nombre: "Casa De Reposo Los Olivos", lat: -12.0075879, lng: -77.0747422, telefono: "+51 944416979", tipo: "Residencia" },
  { id: 25, placeId: "ChIJ64l0O8jRBZERXt3uApY9Gv0", nombre: "Casa De Reposo Corazón Puro", lat: -1.1930651, lng: -77.0582095, telefono: "+51 920865477", tipo: "Residencia" },
  { id: 26, placeId: "ChIJ1aqN8ebPBZERt9hFNgIVnhU", nombre: "Casa De Reposo Divino Amanecer", lat: -1.2010095, lng: -77.0848789, telefono: "+51 987975138", tipo: "Residencia" },
  { id: 27, placeId: "ChIJsYG8nmDOBZERRfeVkTrvPnU", nombre: "Centro Integral Del Adulto Mayor (Ciam)", lat: -11.9944165, lng: -77.0797598, telefono: "nan", tipo: "Residencia" },
  { id: 28, placeId: "ChIJgSWXMvLPBZEReZlU_JWPrr0", nombre: "Casa De Reposo Emperatriz", lat: -0.1197601, lng: -77.0669938, telefono: "+51 16814226", tipo: "Residencia" },
  { id: 29, placeId: "ChIJZdqsR8e5BZER3G_b93-rD1w", nombre: "Centro Geriátrico Matellini", lat: -12.1745472, lng: -77.0044057, telefono: "+51 991768428", tipo: "Residencia" },
  { id: 30, placeId: "ChIJ42arcTK4BZERQy-GNc3GF78", nombre: "Casa Abuelo", lat: -12.1699277, lng: -76.9983413, telefono: "nan", tipo: "Residencia" },
  { id: 31, placeId: "ChIJ8wBjI2C3BZERvyeHgevViYE", nombre: "Casa Geriatrica María Auxiliadora", lat: -12.1952893, lng: -77.0114934, telefono: "+51 12542532", tipo: "Residencia" },
  { id: 32, placeId: "ChIJGz4PHFe3BZERSMkETj9mJGA", nombre: "Casa Geriátrica La Hermana Olinda", lat: -12.2104693, lng: -7.7014484, telefono: "+51 976089735", tipo: "Residencia" },
  { id: 33, placeId: "ChIJPzXM_ne5BZERE11VFGBf9Kw", nombre: "El Hogar De Los Abuelos", lat: -12.1711912, lng: -77.0007472, telefono: "+51 994878520", tipo: "Residencia" },
  { id: 34, placeId: "ChIJYfgS1rS5BZERkqU_KA92THY", nombre: "Centro Del Adulto Mayor - Essalud", lat: -12.1752204, lng: -77.0064485, telefono: "nan", tipo: "Residencia" },
  { id: 35, placeId: "ChIJke4DMkm5BZER1jYojjnxyic", nombre: "Casa De Reposo - Niño Belen", lat: -12.1914127, lng: -76.9847469, telefono: "+51 946977022", tipo: "Residencia" },
  { id: 36, placeId: "ChIJR_cHsti5BZERMct7ji4wjpc", nombre: "Casa Del Adulto Mayor", lat: -12.1906347, lng: -77.0095729, telefono: "+51 992316215", tipo: "Residencia" },
  { id: 37, placeId: "ChIJT44yeqO3BZEREPfN2OFWhMA", nombre: "Casa Osma Barranco", lat: -12.1505583, lng: -77.0229002, telefono: "+51 990801005", tipo: "Residencia" },
  { id: 38, placeId: "ChIJAQBQU-23BZERYlW_742I91c", nombre: "Centro Residencial Gerontológico Gio Batta Isola", lat: -12.1522376, lng: -77.0223068, telefono: "nan", tipo: "Residencia" },
  { id: 39, placeId: "ChIJL9KTCpS3BZERG1MIoiEyV-U", nombre: "Centro Integral Del Adulto Mayor (Ciam) - Barranco", lat: -12.1392962, lng: -77.0235862, telefono: "+51 7192041", tipo: "Residencia" },
  { id: 40, placeId: "ChIJrSdJXUzPBZERF-928VpkbMU", nombre: "Hogar Canevaro", lat: -1.2038395, lng: -0.0770253, telefono: "+51 017418934", tipo: "Residencia" },
  { id: 41, placeId: "ChIJcQn2GnTJBZERENBfL3vS3AY", nombre: "Carpam El Dorado", lat: -1.2095447, lng: -7.7066549, telefono: "+51 12629341", tipo: "Residencia" },
  { id: 42, placeId: "ChIJc0g2Jn_JBZERyOPRVZLUlrc", nombre: "Centro Integral Del Adulto Mayor (Ciam) - Magdalena Del Mar", lat: -12.0942213, lng: -77.0759885, telefono: "+51 992964706", tipo: "Residencia" },
  { id: 43, placeId: "ChIJsZusdK_JBZER32SSkIZomxQ", nombre: "Casa De Reposo Virgen Del Perpetuo Socrro", lat: -12.0953509, lng: -77.0664682, telefono: "+51 2629341", tipo: "Residencia" },
  { id: 44, placeId: "ChIJ_R8LFQDJBZERcg79lJlPtjI", nombre: "Casa Del Adulto Mayor De Magdalena", lat: -1.2093751, lng: -77.0761119, telefono: "nan", tipo: "Residencia" },
  { id: 45, placeId: "ChIJ00tMPP7IBZERmPhwXwjYJtM", nombre: "Casa Del Adulto Mayor - Jesús María", lat: -12.0821627, lng: -77.0553803, telefono: "+51 16141212", tipo: "Residencia" },
  { id: 46, placeId: "ChIJYXY-ZMTJBZERqUK8m5maKT0", nombre: "Residencia Geriatrico Niño Jesus Eirl - Casa De Reposo", lat: -12.0737313, lng: -77.0448177, telefono: "+51 992781103", tipo: "Residencia" },
  { id: 47, placeId: "ChIJlRJkdADJBZER09xulkdQiBY", nombre: "Ceapam Mixto Mis Años Dorados", lat: -0.1208467, lng: -77.0423981, telefono: "+51 14038564", tipo: "Residencia" },
  { id: 48, placeId: "ChIJocEu6f3IBZER1j0SJqcuCuo", nombre: "Casa Del Vecino - Ee.Uu", lat: -12.0802109, lng: -77.0553133, telefono: "+51 12618285", tipo: "Residencia" },
  { id: 49, placeId: "ChIJuSahVi7JBZERM6L-OThCu6A", nombre: "Homenaje A Mi Vejez", lat: -12.0708252, lng: -77.0577531, telefono: "+51 953980346", tipo: "Residencia" },
  { id: 50, placeId: "ChIJY7tcmx-5BZERdGZMfnnhs6o", nombre: "Casa De Reposo Santa Amelia", lat: -12.0751261, lng: -77.0675914, telefono: "+51 14622698", tipo: "Residencia" },
  { id: 51, placeId: "ChIJH1xV-VLJBZERh8SI6XqH2kI", nombre: "Residencia Geriátrica Santa Luzmila", lat: -12.0708045, lng: -77.0554611, telefono: "+51 956782782", tipo: "Residencia" },
  { id: 52, placeId: "ChIJKU4BTwHJBZERQ3aCaktQB6o", nombre: "Casa De Reposo Y Salud Mental Ángel De Jesús", lat: -12.0823302, lng: -77.0617783, telefono: "+51 14635598", tipo: "Residencia" },
  { id: 53, placeId: "ChIJeYyJXA7JBZERh4pB19gX6Co", nombre: "Casa De Reposo Emmanuel", lat: -12.0698682, lng: -77.0686292, telefono: "+51 976224580", tipo: "Residencia" },
  { id: 54, placeId: "ChIJAbygmDjJBZERGenn5WGLyDo", nombre: "Casa De Reposo Días De Esperanza", lat: -12.0672245, lng: -77.0569631, telefono: "+51 970807153", tipo: "Residencia" },
  { id: 55, placeId: "ChIJueI0Vg_JBZERWdtNO7ia5aM", nombre: "Casa De Reposo Yoviro Magdalena", lat: -12.0629004, lng: -7.7060432, telefono: "+51 984720606", tipo: "Residencia" },
  { id: 56, placeId: "ChIJE3WltQXJBZERVrHAm5IVHn8", nombre: "Hogar Betania", lat: -12.0800488, lng: -77.0652597, telefono: "+51 14633365", tipo: "Residencia" },
  { id: 57, placeId: "ChIJ2Xu6IOfJBZERA2vT3WuXvjo", nombre: "Casa De Reposo Más Vida Asilo De Ancianos", lat: -0.1205686, lng: -7.7089994, telefono: "+51 949744630", tipo: "Residencia" },
  { id: 58, placeId: "ChIJ3TMjmzfJBZERzyM5pO-AUHc", nombre: "Casa De Reposo Manantial De Vida", lat: -12.0778711, lng: -77.0585449, telefono: "+51 995407131", tipo: "Residencia" },
  { id: 59, placeId: "ChIJX_Zxq13JBZERcn3XmcFXDqs", nombre: "Residencia Mis Dias Felices", lat: -12.0635406, lng: -77.0941914, telefono: "+51 14640615", tipo: "Residencia" },
  { id: 60, placeId: "ChIJ_cfZO1XJBZERKa38G2vVqJs", nombre: "Casa De Reposo Mi Nueva Familia Feliz", lat: -12.0756572, lng: -77.0651407, telefono: "+51 920458101", tipo: "Residencia" },
  { id: 61, placeId: "ChIJOx1ejkO3BZERTfX54LTmFiI", nombre: "Casa Geriatrica San Miguel Arcangel", lat: -12.2023372, lng: -77.0258016, telefono: "+51 920280882", tipo: "Residencia" },
  { id: 62, placeId: "ChIJUWLGORDJBZERPkIgRhWtD-M", nombre: "Casa De Reposo Hogar Dulce Hogar", lat: -12.0750476, lng: -77.0700589, telefono: "+51 12624631", tipo: "Residencia" },
  { id: 63, placeId: "ChIJeV-UiHvJBZER7xNpPxdUjC8", nombre: "Casa De Reposo Virgen De Chapi", lat: -1.2080957, lng: -77.0962262, telefono: "+51 948957019", tipo: "Residencia" },
  { id: 64, placeId: "ChIJcWnxmffJBZERnx6win703Ec", nombre: "Casa De Reposo El Arca De Mis Abuelitos", lat: -12.0662844, lng: -77.0699766, telefono: "+51 987235969", tipo: "Residencia" },
  { id: 65, placeId: "ChIJR-BymhXJBZERTzWTHT5OjnE", nombre: "La Casita De Maria", lat: -12.0788695, lng: -77.0954133, telefono: "+51 959218691", tipo: "Residencia" },
  { id: 66, placeId: "ChIJdezKLbnJBZERZJec179kiow", nombre: "Ceapam Unidos Por Una Sonrisa", lat: -12.0678542, lng: -7.7100397, telefono: "+51 919036353", tipo: "Residencia" },
  { id: 67, placeId: "ChIJD7EEqDnJBZER-MGrTugYZYs", nombre: "Casa De Reposo Santisimo Niño Jesus", lat: -12.0568709, lng: -77.0759151, telefono: "+51 952530922", tipo: "Residencia" },
  { id: 68, placeId: "ChIJ3ajAa3DJBZERLIcJEY2DsOA", nombre: "Casa De Reposo Jazmin", lat: -1.2078717, lng: -77.0897869, telefono: "+51 999102993", tipo: "Residencia" },
  { id: 69, placeId: "ChIJX4gxCgDJBZERgrIlljUVcYE", nombre: "Centro Geriátrico De Día Del Adulto Mayor", lat: -1.2080915, lng: -77.0929164, telefono: "+51 919467095", tipo: "Residencia" },
  { id: 70, placeId: "ChIJme-NKKDJBZER784DuWy4tUg", nombre: "Casa Del Adulto Mayor", lat: -12.0899818, lng: -77.0792053, telefono: "+51 12634082", tipo: "Residencia" },
  { id: 71, placeId: "ChIJabcHRXvJBZERR_XiFGbijV0", nombre: "Casa De Reposo Vivo Feliz", lat: -12.0783175, lng: -77.0959489, telefono: "+51 920232412", tipo: "Residencia" },
  { id: 72, placeId: "ChIJvQNmEanHBZERN-9xqyA-1LM", nombre: "Casa De Reposo Nikkei Adorada Estancia", lat: -12.0813167, lng: -77.0777556, telefono: "+51 992441809", tipo: "Residencia" },
  { id: 73, placeId: "ChIJFbFHa9raYpYRZByRUa-gQ4M", nombre: "Casa De Reposo El Balcón De La Experiencia", lat: -33.5024235, lng: -70.6618241, telefono: "+51 981329246", tipo: "Residencia" },
  { id: 74, placeId: "ChIJgbtiI2PHBZERbrV1NrlCG14", nombre: "Centuria", lat: -12.0897638, lng: -76.9888052, telefono: "+51 985092727", tipo: "Residencia" },
  { id: 75, placeId: "ChIJ72dwE-THBZER9VMQ05wDetY", nombre: "Casa De Reposo San Juan Masias", lat: -1.2088385, lng: -76.9880674, telefono: "+51 995815315", tipo: "Residencia" },
  { id: 76, placeId: "ChIJY-IMTiPHBZERTOjj_yXTCdk", nombre: "Casa De Reposo", lat: -12.1016449, lng: -76.9899831, telefono: "+51 997772450", tipo: "Residencia" },
  { id: 77, placeId: "ChIJdezNduXHBZERJHZDec2hQQw", nombre: "Casa De Reposó Santa Ángela", lat: -12.0925135, lng: -76.9988917, telefono: "nan", tipo: "Residencia" },
  { id: 78, placeId: "ChIJaY2ojuzHBZERrM0cNnpkJUg", nombre: "Casa De Reposo Marbella", lat: -12.0925725, lng: -77.0004731, telefono: "+51 13999983", tipo: "Residencia" },
  { id: 79, placeId: "ChIJy_roPnTHBZERJeFAROkq8jw", nombre: "Casa De Reposo Nueva Edad", lat: -1.2095544, lng: -76.9945575, telefono: "+51 14751485", tipo: "Residencia" },
  { id: 80, placeId: "ChIJTZNVEQDHBZERIfoYeCf-dNM", nombre: "Casa De Reposo Residencia Francesco", lat: -12.0980971, lng: -77.0055608, telefono: "+51 922718611", tipo: "Residencia" },
  { id: 81, placeId: "ChIJhSj7_sjHBZERwpuFswyEhY0", nombre: "Senior Residence", lat: -12.0922282, lng: -76.9903976, telefono: "+51 908889693", tipo: "Residencia" },
  { id: 82, placeId: "ChIJqcS_OKLHBZERmJOpfObeMcw", nombre: "Casa De Reposo Da Vinci / Hogar Del Abuelo", lat: -12.0893264, lng: -77.0019291, telefono: "+51 975454928", tipo: "Residencia" },
  { id: 83, placeId: "ChIJc-QU4hTBBZERetOWbFw-pyQ", nombre: "Residencia Geriátrica Las Bahamas", lat: -12.0840368, lng: -76.8971733, telefono: "+51 981500537", tipo: "Residencia" },
  { id: 84, placeId: "ChIJs6sddMqZm64RRqd0dsduLwo", nombre: "Casa De Reposo Manantial De Vida - Sede La Molina", lat: -12.0668953, lng: -76.9501128, telefono: "+51 995407131", tipo: "Residencia" },
  { id: 85, placeId: "ChIJSZZ8Tt7ABZERBuHCjAjF11E", nombre: "Casa De Reposo El Roble", lat: -12.0823817, lng: -76.8970348, telefono: "+51 989177049", tipo: "Residencia" },
  { id: 86, placeId: "ChIJSSH47RHHBZERtYbDzcmtU5Q", nombre: "Casa De Reposo Los Anturios", lat: -12.0875741, lng: -76.9528213, telefono: "+51 962092388", tipo: "Residencia" },
  { id: 87, placeId: "ChIJTUVlaRrHBZERs69B7bjEfwY", nombre: "Residencia Geriátrica Divina Compañía", lat: -12.0860955, lng: -76.9550804, telefono: "+51 956736938", tipo: "Residencia" },
  { id: 88, placeId: "ChIJ98AmNqvHBZERPDXupXQjTS8", nombre: "Casa De Reposo Doña Juana Sede La Molina", lat: -12.0674674, lng: -76.9426685, telefono: "+51 900160494", tipo: "Residencia" },
  { id: 89, placeId: "ChIJt9NCRFbHBZERFmF_uHh_u88", nombre: "Casa De Reposo Javier Prado", lat: -12.0701024, lng: -76.9538689, telefono: "+51 989544311", tipo: "Residencia" },
  { id: 90, placeId: "ChIJCViOELrHBZER3TpG3XjhJ7E", nombre: "Residencia De Mayores Mensajeros De La Paz", lat: -12.1013791, lng: -76.9373513, telefono: "nan", tipo: "Residencia" },
  { id: 91, placeId: "ChIJNySv0PTHBZER-oAhO8Ge51A", nombre: "Casa De Reposo Señor De Los Milagros", lat: -0.1208214, lng: -76.9826699, telefono: "+51 945122357", tipo: "Residencia" },
  { id: 92, placeId: "ChIJ8ytzoTzHBZERHr2n62WfTaY", nombre: "Domingo Casa De Reposo", lat: -12.0869847, lng: -76.9583651, telefono: "+51 949164012", tipo: "Residencia" },
  { id: 93, placeId: "ChIJm4nYRRHHBZERKFETCwB-97A", nombre: "Casa De Reposo Salamanca", lat: -12.0808824, lng: -76.9811309, telefono: "+51 9079798", tipo: "Residencia" },
  { id: 94, placeId: "ChIJ98AmNqvHBZERPDXupXQjTS8", nombre: "Casa De Reposo", lat: -12.0674674, lng: -76.9426685, telefono: "+51 900160494", tipo: "Residencia" },
  { id: 95, placeId: "ChIJPWJzTMrBBZERMGizI6R-QC0", nombre: "Centro De Reposo Y Rehabilitacion La Molina", lat: -12.0829918, lng: -76.9122096, telefono: "+51 980493211", tipo: "Residencia" },
  { id: 96, placeId: "ChIJHSjkMWjHBZERGgxt7sQyKXY", nombre: "La Ensenada Casa De Reposo", lat: -12.0738383, lng: -76.9681482, telefono: "+51 938410752", tipo: "Residencia" },
  { id: 97, placeId: "ChIJMSI6MQLHBZERy94yzJFtCvE", nombre: "Parque Del Adulto Mayor", lat: -12.0844507, lng: -76.9574475, telefono: "nan", tipo: "Residencia" },
  { id: 98, placeId: "ChIJB86LX6XHBZERLlQ4D9z202E", nombre: "Residencia Las Dalias", lat: -12.0912856, lng: -76.9588635, telefono: "+51 981776156", tipo: "Residencia" },
  { id: 99, placeId: "ChIJGU5z1vnGBZERde8y1QB9e0E", nombre: "Hogar Santa Maria", lat: -12.0712108, lng: -76.9610033, telefono: "+51 997911979", tipo: "Residencia" },
  { id: 100, placeId: "ChIJe3nItLfHBZER4djajgYSjIg", nombre: "Centro Geriatrico Retama Srl", lat: -12.0918112, lng: -76.9856505, telefono: "+51 17442629", tipo: "Residencia" },
  { id: 101, placeId: "ChIJ6ygnfKbHBZERK8E8j4wxH5k", nombre: "Casa De Reposo Camelias", lat: -12.0804162, lng: -76.9681592, telefono: "+51 949399116", tipo: "Residencia" },
  { id: 102, placeId: "ChIJERGwSaLHBZERun94EMXrss4", nombre: "Casa De Reposo", lat: -12.1028228, lng: -76.9716551, telefono: "+51 14364271", tipo: "Residencia" },
  { id: 103, placeId: "ChIJbZzlaBLHBZERRgaxPMvKzl0", nombre: "La Casa Del Abuelo", lat: -12.1221832, lng: -76.9987273, telefono: "+51 955597080", tipo: "Residencia" },
  { id: 104, placeId: "ChIJl6-t143HBZERLI36YNmyM-o", nombre: "Casa De Reposo L&M", lat: -12.0916611, lng: -76.9672696, telefono: "+51 955866151", tipo: "Residencia" },
  { id: 105, placeId: "ChIJJ0LjOpfHBZERDn1MGBZ2MdE", nombre: "Kinegeriatrics S.A.C", lat: -0.1210815, lng: -76.9681458, telefono: "+51 17697181", tipo: "Residencia" },
  { id: 106, placeId: "ChIJzewIuQO4BZERk0tjbuq9QRo", nombre: "Bello Amanecer", lat: -12.1363629, lng: -77.0065906, telefono: "nan", tipo: "Residencia" },
  { id: 107, placeId: "ChIJQ8iXwInHBZERHAxG-TngXG8", nombre: "Gerovitalis", lat: -12.1264823, lng: -76.9798389, telefono: "+51 986052737", tipo: "Residencia" },
  { id: 108, placeId: "ChIJ38JKLprHBZER4iSzqoFimN0", nombre: "Hogar Geriátrico Ámame Hoy", lat: -12.0995819, lng: -77.0057688, telefono: "+51 14761981", tipo: "Residencia" },
  { id: 109, placeId: "ChIJe2YIlGTHBZERk3gz25M2NVg", nombre: "Centro Geriátrico Tu Nuevo Hogar", lat: -12.0924178, lng: -76.9949601, telefono: "+51 907323179", tipo: "Residencia" },
  { id: 110, placeId: "ChIJyZKgksrHBZERwmJtiNiBERI", nombre: "Centro Residencial Gerontológico Mixto Virgen De Fátima Sac", lat: -12.0986827, lng: -77.0035175, telefono: "+51 964854123", tipo: "Residencia" },
  { id: 111, placeId: "ChIJY-IMTiPHBZERTOjj_yXTCdk", nombre: "Casa De Reposo Villa De San Borja S.A.C.", lat: -12.1016449, lng: -76.9899831, telefono: "+51 997772450", tipo: "Residencia" },
  { id: 112, placeId: "ChIJUU5LqpLHBZERQnqtExjtj8k", nombre: "Casa De Reposo Señor Nazareno", lat: -12.0924345, lng: -76.9951536, telefono: "+51 230062", tipo: "Residencia" },
  { id: 113, placeId: "ChIJJU1mVt3IBZERaKnX6yXzubI", nombre: "Residencia De Las Hermanitas De Los Ancianos Desamparados", lat: -12.0637876, lng: -77.0448023, telefono: "+51 973868662", tipo: "Residencia" },
  { id: 114, placeId: "ChIJAyOucQLHBZERJ_VtXPTdIsQ", nombre: "Casa De Reposo San Francisco De Borja", lat: -12.0947672, lng: -76.9986644, telefono: "+51 936419741", tipo: "Residencia" },
  { id: 115, placeId: "ChIJbxVsgebJBZER0ZPrE4vVGsY", nombre: "Casa De Reposo Los Ángeles Del Abuelo", lat: -12.0699263, lng: -77.0544529, telefono: "+51 999612512", tipo: "Residencia" },
  { id: 116, placeId: "ChIJxWxT_cvHBZERAzeeej-NbvU", nombre: "Casa De Reposo Señor De Nazareno", lat: -12.0892295, lng: -76.9923988, telefono: "+51 17445711", tipo: "Residencia" },
  { id: 117, placeId: "ChIJtcCakrnHBZERfwjZPRBgxtc", nombre: "Casa De Reposo Luz De Guadalupe", lat: -12.0960132, lng: -76.9827897, telefono: "+51 957410596", tipo: "Residencia" },
  { id: 118, placeId: "ChIJY9zoN8LHBZERL3RoTuBDqmw", nombre: "Casa Geriátrica Hogar De Dios", lat: -12.1039992, lng: -76.9944792, telefono: "+51 17917613", tipo: "Residencia" },
  { id: 119, placeId: "ChIJK38Qp9_HBZERJDDG0gh0kn4", nombre: "Casa De Reposo Luz De Paz Y Alegría", lat: -12.0988774, lng: -77.0037262, telefono: "+51 954110866", tipo: "Residencia" },
  { id: 120, placeId: "ChIJUZxOuAHHBZERf3eb08yaLsg", nombre: "Casa De Reposo Las Palmas", lat: -12.0905046, lng: -77.0014636, telefono: "+51 15437422", tipo: "Residencia" },
  { id: 121, placeId: "ChIJwUetMkzHBZERl1InXti7ZZ0", nombre: "Casa De Reposo Hogar De María", lat: -12.0926093, lng: -76.9937041, telefono: "+51 982547584", tipo: "Residencia" },
  { id: 122, placeId: "ChIJsXO4YcnHBZERM8LE7al-LC4", nombre: "Casa De Reposo San Ignacio", lat: -12.0892199, lng: -76.9912927, telefono: "+51 14692189", tipo: "Residencia" },
  { id: 123, placeId: "ChIJf_yyAwTHBZERK_tzzd-s0mc", nombre: "Casa De Reposo Del Adulto Mayor Nuestra Señora De Guafalupe", lat: -12.0843045, lng: -77.0100348, telefono: "+51 947532264", tipo: "Residencia" },
  { id: 124, placeId: "ChIJHx6BYcnHBZERFngDV8ivBC4", nombre: "Casa De Reposo Señor De Los Milagros (Centro Geriátrico)", lat: -12.0888077, lng: -76.9913313, telefono: "+51 14375985", tipo: "Residencia" },
  { id: 125, placeId: "ChIJW7fTdajHBZERGKSppHEfVCk", nombre: "Casa De Reposo Abuelitos Felices", lat: -12.0982119, lng: -7.7004763, telefono: "+51 12243639", tipo: "Residencia" },
  { id: 126, placeId: "ChIJN5IMX8PJBZERJUUa8ykLRv8", nombre: "Casas De Reposo San Carlos", lat: -0.1207447, lng: -0.7705598, telefono: "+51 920679534", tipo: "Residencia" },
  { id: 127, placeId: "ChIJO_MjTcHHBZERcjUMxacqd8U", nombre: "Casa De Reposo Un Brillo De Esperanza", lat: -12.0890249, lng: -76.9900251, telefono: "+51 966917418", tipo: "Residencia" },
  { id: 128, placeId: "ChIJ54GK1aPHBZERpxUw8LKroqQ", nombre: "Casa De Reposo El Buen Pastor", lat: -12.0885926, lng: -76.9855318, telefono: "+51 17460666", tipo: "Residencia" },
  { id: 129, placeId: "ChIJIZv1l_vIBZERpsC9U5QbAVE", nombre: "Centro Residencial Geriatrico Jesus De Nazareth", lat: -12.0788468, lng: -77.0492785, telefono: "+51 990994677", tipo: "Residencia" },
  { id: 130, placeId: "ChIJOwnqU_TJBZERYZlwCE5KZhM", nombre: "Casa De Reposo El Hogar De Las Canitas Felices", lat: -1.2084321, lng: -77.0472678, telefono: "+51 920306164", tipo: "Residencia" },
  { id: 131, placeId: "ChIJ5X1YSB_JBZERszmImj1vy68", nombre: "Casa De Reposo La Posada Del Señor", lat: -12.0866276, lng: -77.0401593, telefono: "+51 980461816", tipo: "Residencia" },
  { id: 132, placeId: "ChIJs3840MPHBZERn4VBlBryUc4", nombre: "Casa De Reposo Geriasistencia", lat: -12.1027939, lng: -76.9936886, telefono: "+51 987823037", tipo: "Residencia" },
  { id: 133, placeId: "ChIJN15vslHJBZER9GG-0cm6WV0", nombre: "Essalud Casa Del Adulto Mayor San Isidro", lat: -12.0953965, lng: -77.0339134, telefono: "+51 14228055", tipo: "Residencia" },
  { id: 134, placeId: "ChIJ6xWRTnC5BZERaMNenpDG-rY", nombre: "Centro Geriatrico D'Casanova", lat: -12.1471934, lng: -76.9750259, telefono: "+51 989939847", tipo: "Residencia" },
  { id: 135, placeId: "ChIJ39QJE3LIBZERrrSn3qhpkTc", nombre: "Centro Geriátrico Fap Isofap - Instituto De Salud Oral Fap", lat: -12.1030871, lng: -77.0206333, telefono: "nan", tipo: "Residencia" },
  { id: 136, placeId: "ChIJn1m9yw64BZERY1prpMOp3qw", nombre: "Residencia Geriátrica Días Felices", lat: -12.1343803, lng: -76.9948701, telefono: "+51 931047131", tipo: "Residencia" },
  { id: 137, placeId: "ChIJCxNc2HbHBZERBaUDDIUGR18", nombre: "Casa De Reposo El Angelus-Residencia Geriatrica", lat: -12.0943473, lng: -76.9926862, telefono: "+51 999689214", tipo: "Residencia" },
  { id: 138, placeId: "ChIJ6eZok-DJBZERfiO6GVYhMKc", nombre: "Centro De Atención Residencial Mixto - Hogar Geriatrico Virgen Del Carmen Sac", lat: -12.0818976, lng: -77.0400075, telefono: "+51 944899120", tipo: "Residencia" },
  { id: 139, placeId: "ChIJ1fvr30u5BZERIvZawjAASrw", nombre: "Casa De Reposo El Hogar De Kat", lat: -12.1423481, lng: -76.9874766, telefono: "+51 13296289", tipo: "Residencia" },
  { id: 140, placeId: "ChIJlw0rqnHHBZERsXOUT4FQgoQ", nombre: "Residencia Geriátrica La Sagrada Familia", lat: -12.1207104, lng: -76.9958497, telefono: "+51 17740650", tipo: "Residencia" },
  { id: 141, placeId: "ChIJJa552BHIBZER6s_88do-EDg", nombre: "Casa Del Adulto Mayor De Surquillo", lat: -12.1149935, lng: -77.0221914, telefono: "+51 12433405", tipo: "Residencia" },
  { id: 142, placeId: "ChIJd2tR-9_JBZERE9s6QO1zoCk", nombre: "Casa De Reposo Más Vida", lat: -0.1206776, lng: -77.1009774, telefono: "+51 939864391", tipo: "Residencia" },
  { id: 143, placeId: "ChIJBU7SIXnHBZERsanvhVkSuvw", nombre: "Casa De Reposo San Diego", lat: -12.1128601, lng: -77.0064843, telefono: "nan", tipo: "Residencia" },
  { id: 144, placeId: "ChIJyXaFcJy5BZERIhuNyY2KZ6Y", nombre: "Casa De Reposo Vivencias", lat: -12.1328775, lng: -76.9889573, telefono: "+51 12753302", tipo: "Residencia" },
  { id: 145, placeId: "ChIJpY6Kbw64BZER0VYpNU_54-w", nombre: "Casa De Reposo Illari", lat: -12.1310549, lng: -76.9896238, telefono: "+51 993049793", tipo: "Residencia" },
  { id: 146, placeId: "ChIJoUUeYBfHBZERYVESja1eeQQ", nombre: "Саsа Dе Reposo Chabelita", lat: -12.1242819, lng: -76.9984312, telefono: "+51 950055694", tipo: "Residencia" },
  { id: 147, placeId: "ChIJ99jPGeS3BZERAG9l4v9I6_U", nombre: "Casa Del Adulto Mayor Armendáriz", lat: -12.1368961, lng: -77.0270094, telefono: "+51 16177551", tipo: "Residencia" },
  { id: 148, placeId: "ChIJFc43FwfIBZERslJbeKSK2K8", nombre: "Casa Aurora", lat: -12.1221055, lng: -77.0124514, telefono: "+51 983422549", tipo: "Residencia" },
  { id: 149, placeId: "ChIJXWXeffPHBZERKLuySVIiA-8", nombre: "Geriatrics Perú", lat: -12.1225731, lng: -0.7698989, telefono: "+51 966582890", tipo: "Residencia" },
  { id: 150, placeId: "ChIJC8YMmXfHBZERgga-Q85asoE", nombre: "Red Geriátrica / La Casa De Los Abuelos - Sede Surco 1", lat: -12.1223634, lng: -76.9953061, telefono: "+51 943962045", tipo: "Residencia" },
  { id: 151, placeId: "ChIJH8f2eTrIBZEREXg9UB5OzqY", nombre: "Casa Del Adulto Mayor Tovar", lat: -12.1162779, lng: -77.0446291, telefono: "+51 14387030", tipo: "Residencia" },
  { id: 152, placeId: "ChIJoSc0-2PeiZYRo7f65ouQbu8", nombre: "Hogar De Adulto Mayor San Expedito", lat: -33.0361404, lng: -71.5298333, telefono: "+51 979978371", tipo: "Residencia" },
  { id: 153, placeId: "ChIJQ-Pnlr7JBZERmfSuJVje5h4", nombre: "El Hogar De Los Nonos", lat: -12.1287108, lng: -77.0168985, telefono: "+51 14451872", tipo: "Residencia" },
  { id: 154, placeId: "ChIJFV9U6Qi4BZERwkis6gCECy8", nombre: "Casa De Reposo Paz Y Amor", lat: -12.1325332, lng: -76.9970916, telefono: "+51 16487616", tipo: "Residencia" },
  { id: 155, placeId: "ChIJBydvbIe3BZERejiv6sN4-lM", nombre: "Residencia Geriátrica El Rosedal - Casa De Reposo Eirl", lat: -12.1335292, lng: -77.0166565, telefono: "+51 934116882", tipo: "Residencia" },
  { id: 156, placeId: "ChIJ0X5stV7HBZERgjaJP20xQKI", nombre: "Casa De Reposo Residencia G. Refugio Del Alba", lat: -12.1063152, lng: -76.9968801, telefono: "+51 999919887", tipo: "Residencia" },
  { id: 157, placeId: "ChIJwYLu26PHBZERMmqB7BSwjFg", nombre: "Hogar Del Adulto Mayor En San Borja", lat: -12.0986753, lng: -77.0036133, telefono: "+51 964854123", tipo: "Residencia" },
  { id: 158, placeId: "ChIJw11GFjrHBZERsSfAs92HUFg", nombre: "Casa De Reposo Los Geranios", lat: -12.1045269, lng: -77.0028075, telefono: "+51 14172054", tipo: "Residencia" },
  { id: 159, placeId: "ChIJUbTQI_y3BZERBn47kmx32NY", nombre: "Casa De Reposo Residencia Las Magnolias", lat: -1.2133529, lng: -77.0165292, telefono: "+51 13293672", tipo: "Residencia" },
  { id: 160, placeId: "ChIJnRAweI3FBZERadL86n2e-iw", nombre: "Casa De Reposo Vitality", lat: -12.1124381, lng: -77.0283671, telefono: "+51 12415797", tipo: "Residencia" },
  { id: 161, placeId: "ChIJIe2qsLrHBZER_Y2WpxWKgmk", nombre: "Senior Suites", lat: -12.1185854, lng: -76.9922938, telefono: "+51 12713613", tipo: "Residencia" },
  { id: 162, placeId: "ChIJcWg2GOS3BZERyYRVJPqqhDo", nombre: "Casa Armendáriz", lat: -12.1369046, lng: -7.7027007, telefono: "+51 14107259", tipo: "Residencia" },
  { id: 163, placeId: "ChIJMTljcre5BZERvnuFYbZrnYs", nombre: "Centros Residenciales Geriatricos Y Gerontologicos Brazos De Amor", lat: -12.1503012, lng: -76.9903981, telefono: "+51 903234486", tipo: "Residencia" },
];

// -------------------------
// INICIALIZAR MAPA
// -------------------------

// -------------------------
// FUNCIÓN PARA NORMALIZAR TELÉFONO
// -------------------------
function normalizarTelefono(fono) {
  if (!fono) return ""; // evita errores

  // eliminar todo lo que no sea número
  let limpio = fono.replace(/\D+/g, "");

  // si NO parte con 56 → agregarlo
  if (!limpio.startsWith("56")) {
    limpio = "56" + limpio;
  }

  // devolver formato universal de llamada
  return `tel:+${limpio}`;
}

// -------------------------
// CONFIGURAR MAPA
// -------------------------
const centroLat = servicios.length ? servicios[0].lat : -33.45;
const centroLng = servicios.length ? servicios[0].lng : -70.66;

const map = L.map("map").setView([centroLat, centroLng], 13);

// Fondo de mapa (OpenStreetMap)
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

// -------------------------
// UBICACIÓN DEL USUARIO (AUTO-CENTRAR)
// -------------------------
map.locate({
  setView: true,
  maxZoom: 16
});

map.on("locationfound", (e) => {
  L.circleMarker(e.latlng, {
    radius: 8,
    color: "#007bff",
    fillColor: "#3f8cff",
    fillOpacity: 0.9
  }).addTo(map).bindPopup("📍 Estás aquí");
});

map.on("locationerror", (e) => {
  console.log("No se pudo obtener ubicación:", e.message);
});

// -------------------------
// ESCALAR POPUP SEGÚN ZOOM (SOLO MÓVIL)
// -------------------------
const isMobile = window.innerWidth <= 768;
const baseZoom = map.getZoom();   // ej: 13
const baseFont = 16;              // tamaño base en px

function actualizarTamañoPopups() {
  if (!isMobile) return; // en desktop no hace nada

  const z = map.getZoom();

  // si subes de 13 a 17 → factor ~ 2
  const factor = Math.pow(1.25, (z - baseZoom)); 

  const popupContents = document.querySelectorAll(".leaflet-popup-content");

  popupContents.forEach((el) => {
    el.style.fontSize = (baseFont * factor) + "px";
    el.style.lineHeight = "1.3";
  });
}

if (isMobile) {
  map.on("zoomend", actualizarTamañoPopups);
  actualizarTamañoPopups(); // aplica una vez al inicio
}

// -------------------------
// PINTAR MARCADORES
// -------------------------
servicios.forEach((servicio) => {
  if (typeof servicio.lat !== "number" || typeof servicio.lng !== "number") {
    return; // si falta lat/lng, saltamos este servicio
  }

  const marker = L.marker([servicio.lat, servicio.lng]).addTo(map);

  // Teléfono limpio para llamar
  const fonoLink = normalizarTelefono(servicio.telefono);

  // URL de "Cómo llegar" en Google Maps
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${servicio.lat},${servicio.lng}`;

  // Contenido del popup
  const popupHtml = `
    <div style="font-size:15px;">
      <strong style="font-size:16px;">${servicio.nombre}</strong><br/>

      <b>Teléfono:</b>
      ${servicio.telefono 
        ? `<a href="${fonoLink}" style="color:#1a73e8; font-size:15px;">${servicio.telefono}</a>` 
        : "No registrado"}
      <br/>

      <b>Tipo:</b> ${servicio.tipo || "Sin tipo"}<br/>

      <a href="${mapsUrl}" target="_blank" style="color:#1a73e8; font-size:15px;">
        📍 Cómo llegar
      </a>
      <br/>

      <span style="font-size:11px; color:#666;">
        PlaceID: ${servicio.placeId || "N/A"}
      </span>
    </div>
  `;

  marker.bindPopup(popupHtml);
});
