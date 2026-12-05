/**
 * Freely licensed dish photos from Wikimedia Commons, kept in public/recipe-photos.
 * A recipe with one of these names shows it until an admin uploads their own.
 * See docs/recipe-photos.md.
 */
export type StockPhoto = {
  recipe: string;
  file: string;
  author: string;
  license: keyof typeof licenseLinks;
  source: string;
  note?: string;
};
export const licenseLinks = {
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;
export const stockPhotos: StockPhoto[] = [
  {
    recipe: "Adobong Kangkong",
    file: "adobong-kangkong.jpg",
    author: "Arnold Gatilao",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Adobong_Kangkong_(water_spinach_adobo,_Philippines).jpg",
  },
  {
    recipe: "Adobong Sitaw",
    file: "adobong-sitaw.jpg",
    author: "FBenjr123",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Adobong_sitaw_with_sili_01.jpg",
  },
  {
    recipe: "Arroz Caldo",
    file: "arroz-caldo.jpg",
    author: "Wide Awake!",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Arroz_Caldo_Matana_Cafe_at_the_IL_Corso_Food_Yard_(2026-03-15).jpg",
  },
  {
    recipe: "Beef Bulalo",
    file: "beef-bulalo.jpg",
    author: "Obsidian Soul",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Bulalo_(Philippines).jpg",
  },
  {
    recipe: "Bistek with Ensaladang Mangga",
    file: "bistek-with-ensaladang-mangga.jpg",
    author: "Arnold Gatilao",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Bistek_Tagalog-02.jpg",
  },
  {
    recipe: "Bulanglang na Bangus at Hipon",
    file: "bulanglang-na-bangus-at-hipon.jpg",
    author: "Judgefloro",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:9724Sinabawang_gulay_at_Hipon_Dagat_03.jpg",
    note: "Shows a similar vegetable and shrimp soup.",
  },
  {
    recipe: "Chicken Afritada",
    file: "chicken-afritada.jpg",
    author: "Ralff Nestor Nacor",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Chicken_Afritada,_Mar_2024.jpg",
  },
  {
    recipe: "Chicken Tinola",
    file: "chicken-tinola.jpg",
    author: "Obsidian Soul",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Chicken_tinola_with_green_papaya_and_lemongrass.jpg",
  },
  {
    recipe: "Chop Suey",
    file: "chop-suey.jpg",
    author: "Ralff Nestor Nacor",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Chopsuey_from_the_Philippines.jpg",
  },
  {
    recipe: "Dinengdeng",
    file: "dinengdeng.jpg",
    author: "Imbo.Namnama",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Dinengdeng_Inabraw_1.jpg",
  },
  {
    recipe: "Fish Escabeche",
    file: "fish-escabeche.jpg",
    author: "LadyPinayForever",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Escabeche_Filipino_Food_at_Night.jpg",
  },
  {
    recipe: "Ginataang Kalabasa at Sitaw",
    file: "ginataang-kalabasa-at-sitaw.jpg",
    author: "Obsidian Soul",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Ginataang_kalabasa_(Philippines).jpg",
  },
  {
    recipe: "Ginataang Mais at Monggo",
    file: "ginataang-mais-at-monggo.jpg",
    author: "whologwhy",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Ginataang_mais_(Cebu).jpg",
    note: "Shown here without monggo.",
  },
  {
    recipe: "Ginataang Saging at Sago",
    file: "ginataang-saging-at-sago.jpg",
    author: "Obsidian Soul",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Binignit_(Philippines).jpg",
    note: "Shows binignit, a close relative.",
  },
  {
    recipe: "Ginisang Ampalaya",
    file: "ginisang-ampalaya.jpg",
    author: "FBenjr123",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Ang_Ginisang_Ampalaya_01.jpg",
  },
  {
    recipe: "Ginisang Munggo",
    file: "ginisang-munggo.jpg",
    author: "Pandakekok9",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Ginisang_munggo_with_fried_bangus.jpg",
  },
  {
    recipe: "Ginisang Pechay",
    file: "ginisang-pechay.jpg",
    author: "Zarate123",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Ginisang_petsay_with_tuna_and_egg.jpg",
  },
  {
    recipe: "Ginisang Repolyo",
    file: "ginisang-repolyo.jpg",
    author: "Ralff Nestor Nacor",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Ginisang_Repolyo_(Sauteed_Cabbage).jpg",
  },
  {
    recipe: "Ginisang Sayote",
    file: "ginisang-sayote.jpg",
    author: "FBenjr123",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Ginisang_sayote_at_carrots.jpg",
  },
  {
    recipe: "Kalabasang Ukoy",
    file: "kalabasang-ukoy.jpg",
    author: "jojo nicdao",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Ukoy_(shrimp_fritters)_from_Vigan,_Philippines.jpg",
    note: "Shows shrimp ukoy.",
  },
  {
    recipe: "Kare-Kare",
    file: "kare-kare.jpg",
    author: "Obsidian Soul",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Kare-kare_(Philippines)_03.jpg",
  },
  {
    recipe: "Lumpiang Sariwa",
    file: "lumpiang-sariwa.jpg",
    author: "Ralff Nestor Nacor",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Lumpiang_Sariwa,_Jul_2024.jpg",
  },
  {
    recipe: "Nilagang Baka",
    file: "nilagang-baka.jpg",
    author: "Obsidian Soul",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Nilagang_baka_(Philippines).jpg",
  },
  {
    recipe: "Papaya Atchara",
    file: "papaya-atchara.jpg",
    author: "Obsidian Soul",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Atchara_-_pickled_papaya_(Philippines)_02.jpg",
  },
  {
    recipe: "Pinakbet Tagalog",
    file: "pinakbet-tagalog.jpg",
    author: "Shubert Ciencia from Nueva Ecija, Philippines",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Pinakbet.jpg",
  },
  {
    recipe: "Pork Adobo with Pineapple",
    file: "pork-adobo-with-pineapple.jpg",
    author: "RightCowLeftCoast",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Jochi_Resto_Grill_Pork_Adobo.jpg",
    note: "Shown here without pineapple.",
  },
  {
    recipe: "Pork Caldereta",
    file: "pork-caldereta.jpg",
    author: "Obsidian Soul",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Beef_caldereta_from_the_Philippines.jpg",
    note: "Shown here with beef.",
  },
  {
    recipe: "Pork Menudo",
    file: "pork-menudo.jpg",
    author: "ShmilyDigital",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Pork_Menudo_(Filipino_Pork_Stew).jpg",
  },
  {
    recipe: "Sinangag",
    file: "sinangag.jpg",
    author: "Obsidian Soul",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Sinangag_(garlic_rice)_from_the_Philippines,_with_egg_01.jpg",
  },
  {
    recipe: "Sinigang na Baboy with Gabi",
    file: "sinigang-na-baboy-with-gabi.jpg",
    author: "MarvinBikolano",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Sinigang_na_Baboy_with_Taro.jpg",
  },
  {
    recipe: "Sinigang na Bangus",
    file: "sinigang-na-bangus.jpg",
    author: "Zarate123",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Sinigang_na_Bangus_01.jpg",
  },
  {
    recipe: "Suam na Mais",
    file: "suam-na-mais.jpg",
    author: "Judgefloro",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:3182Corn_and_malunggay_soup_with_shrimps_Suam_na_Mais_02.jpg",
  },
];
const byName = new Map(stockPhotos.map((p) => [p.recipe.toLowerCase(), p]));
export const stockPhoto = (recipeName: string) =>
  byName.get(recipeName.trim().toLowerCase());
