// DEMO MENU — dishes and prices are examples. Replace with the real menu.
// To show a photo, put the file in public/photos/ and set  img: "/photos/hummus.jpg".

export type Tag = "veg" | "spicy" | "nuts" | "popular";

export interface Dish {
  id: string;
  name: { en: string; ar: string };
  desc: { en: string; ar: string };
  price: number;
  tags?: Tag[];
  img?: string;
}

export interface Category {
  id: string;
  name: { en: string; ar: string };
  note: { en: string; ar: string };
  /** Drinks render as a compact list instead of cards. */
  compact?: boolean;
  dishes: Dish[];
}

const d = (
  id: string,
  en: string,
  ar: string,
  denEn: string,
  denAr: string,
  price: number,
  tags: Tag[] = [],
): Dish => ({ id, name: { en, ar }, desc: { en: denEn, ar: denAr }, price, tags });

export const MENU: Category[] = [
  {
    id: "cold",
    name: { en: "Cold mezze", ar: "مازة باردة" },
    note: { en: "To share at the start of the meal", ar: "للمشاركة ببداية القعدة" },
    dishes: [
      d("hummus", "Hummus", "حمص", "Chickpeas, tahini, lemon, olive oil", "حمص، طحينة، حامض، زيت زيتون", 5, ["veg", "popular"]),
      d("moutabal", "Moutabal", "متبل", "Smoked aubergine with tahini", "باذنجان مشوي مع طحينة", 5.5, ["veg"]),
      d("tabbouleh", "Tabbouleh", "تبولة", "Parsley, tomato, bulgur, lemon", "بقدونس، بندورة، برغل، حامض", 6, ["veg", "popular"]),
      d("fattoush", "Fattoush", "فتوش", "Garden salad, sumac, crisp bread", "سلطة خضرا، سماق، خبز محمص", 6, ["veg"]),
      d("muhammara", "Muhammara", "محمرة", "Red pepper, walnut, pomegranate molasses", "فليفلة حمرا، جوز، دبس رمان", 6, ["veg", "nuts", "spicy"]),
      d("warak", "Warak enab", "ورق عنب", "Vine leaves rolled with rice", "ورق عنب ملفوف بالرز", 6.5, ["veg"]),
    ],
  },
  {
    id: "hot",
    name: { en: "Hot mezze", ar: "مازة سخنة" },
    note: { en: "Straight from the fryer and the oven", ar: "من القلاية والفرن" },
    dishes: [
      d("kibbeh", "Fried kibbeh", "كبة مقلية", "Bulgur shells filled with spiced meat and pine nuts", "كبة محشية لحمة وصنوبر", 7, ["nuts", "popular"]),
      d("sambousek", "Sambousek", "سمبوسك", "Pastries with cheese or meat", "معجنات بالجبنة أو اللحمة", 6),
      d("batata", "Batata harra", "بطاطا حرة", "Potatoes, coriander, garlic, chilli", "بطاطا، كزبرة، توم، حر", 5, ["veg", "spicy"]),
      d("falafel", "Falafel", "فلافل", "With tahini sauce and pickles", "مع طرطور ومخلل", 5, ["veg"]),
    ],
  },
  {
    id: "grill",
    name: { en: "Charcoal grills", ar: "مشاوي على الفحم" },
    note: { en: "Served with fries, toum and bread", ar: "مع بطاطا وتوم وخبز" },
    dishes: [
      d("taouk", "Shish taouk", "شيش طاووق", "Marinated chicken skewers", "أسياخ دجاج متبلة", 12, ["popular"]),
      d("kafta", "Kafta", "كفتة", "Minced lamb with parsley and onion", "لحمة مفرومة مع بقدونس وبصل", 13),
      d("lahm", "Lamb skewers", "لحم مشوي", "Cubes of lamb, charcoal grilled", "قطع لحمة غنم على الفحم", 16),
      d("mixed", "Mixed grill", "مشاوي مشكلة", "Taouk, kafta and lamb for two", "طاووق وكفتة ولحمة لشخصين", 28, ["popular"]),
    ],
  },
  {
    id: "oven",
    name: { en: "Manakish & mains", ar: "مناقيش وأطباق رئيسية" },
    note: { en: "From the oven and the stove", ar: "من الفرن والطباخ" },
    dishes: [
      d("zaatar", "Zaatar manoushe", "منقوشة زعتر", "Thyme, sesame and olive oil", "زعتر وسمسم وزيت زيتون", 3, ["veg"]),
      d("jibneh", "Cheese manoushe", "منقوشة جبنة", "Akkawi cheese", "جبنة عكاوي", 4, ["veg"]),
      d("shawarma", "Chicken shawarma plate", "صحن شاورما دجاج", "With garlic sauce and pickles", "مع توم ومخلل", 11, ["popular"]),
      d("mloukhieh", "Mloukhieh with chicken", "ملوخية بالدجاج", "Jute leaf stew, served with rice", "ملوخية مع رز", 12),
    ],
  },
  {
    id: "sweets",
    name: { en: "Arabic sweets", ar: "حلويات عربية" },
    note: { en: "Made in-house every morning", ar: "مصنوعة عنا كل صبح" },
    dishes: [
      d("knafeh", "Knafeh nabulsieh", "كنافة نابلسية", "Warm akkawi cheese, semolina, syrup", "جبنة عكاوي سخنة، سميد، قطر", 6, ["veg", "popular"]),
      d("baklava", "Baklava (250 g)", "بقلاوة (٢٥٠ غ)", "Filo with pistachio and walnut", "رقائق مع فستق وجوز", 8, ["veg", "nuts"]),
      d("maamoul", "Maamoul (6 pcs)", "معمول (٦ قطع)", "Semolina cookies with dates or walnut", "معمول بالتمر أو الجوز", 5, ["veg", "nuts"]),
      d("atayef", "Atayef with ashta", "قطايف بالقشطة", "Folded pancakes, cream, rose syrup", "قطايف محشية قشطة وقطر", 6, ["veg"]),
      d("halawet", "Halawet el jibn", "حلاوة الجبن", "Sweet cheese rolls with ashta", "لفائف جبنة محلاية بالقشطة", 7, ["veg", "nuts"]),
      d("mafroukeh", "Mafroukeh", "مفروكة", "Semolina, ashta and pistachio", "سميد وقشطة وفستق", 6.5, ["veg", "nuts"]),
    ],
  },
  {
    id: "drinks",
    name: { en: "Drinks", ar: "مشروبات" },
    note: { en: "Cold and hot", ar: "بارد وسخن" },
    compact: true,
    dishes: [
      d("jallab", "Jallab", "جلاب", "Grape molasses, rose water, pine nuts", "دبس عنب، ماء ورد، صنوبر", 4, ["nuts", "popular"]),
      d("limonada", "Lemonade with mint", "ليموناضة بالنعنع", "Fresh lemons and mint", "حامض طازة ونعنع", 3.5),
      d("ayran", "Ayran", "عيران", "Salted yoghurt drink", "لبن مملح", 2.5),
      d("juice", "Fresh orange juice", "عصير برتقال طازة", "Pressed to order", "معصور عالطلب", 4),
      d("coffee", "Arabic coffee", "قهوة عربية", "With cardamom", "مع هال", 2),
      d("tea", "Tea with mint", "شاي بالنعنع", "Black tea and fresh mint", "شاي أسود ونعنع طازة", 2),
      d("soda", "Soft drinks", "مشروبات غازية", "Cola, orange, lemon", "كولا، برتقال، ليمون", 2),
      d("water", "Water (small)", "مياه (صغيرة)", "Still", "عادية", 1),
    ],
  },
];

export const DISHES: Record<string, Dish> = Object.fromEntries(
  MENU.flatMap((c) => c.dishes.map((dish) => [dish.id, dish])),
);

export const CATEGORY_OF: Record<string, string> = Object.fromEntries(
  MENU.flatMap((c) => c.dishes.map((dish) => [dish.id, c.id])),
);
