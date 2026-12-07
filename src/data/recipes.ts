export type Board = {
  slug: string;
  name: string;
  description: string;
  keywords: string[];
};

export type Recipe = {
  slug: string;
  image: string; // /recipes/<slug>.jpg — real Pexels food photo, see pins-build-note.md
  title: string;
  day: string;
  board: string; // board slug
  description: string;
  prepMinutes: number;
  cookMinutes: number;
  totalMinutes: number;
  restNote?: string;
  servings: string;
  servingsCount: number;
  ingredients: string[];
  steps: string[];
  affiliateProduct: string;
  metaDescription: string;
};

export const BOARDS: Board[] = [
  {
    slug: "15-minute-dinners",
    name: "15-Minute Dinners",
    description:
      "Dinner on the table in 15 minutes flat — fast pasta, shrimp, stir-fries and skillet meals for the busiest nights.",
    keywords: [
      "15 minute dinner recipes",
      "quick weeknight dinners",
      "15 minute meals",
      "fast dinner ideas",
      "easy 15 minute chicken dinner",
    ],
  },
  {
    slug: "5-ingredient-dinners",
    name: "5-Ingredient Dinners",
    description:
      "Just five ingredients, zero fuss — simple dinners that taste like far more work than they are.",
    keywords: [
      "5 ingredient dinners",
      "5 ingredient recipes",
      "easy 5 ingredient meals",
      "simple dinner recipes with few ingredients",
      "5 ingredient chicken recipes",
    ],
  },
  {
    slug: "air-fryer-recipes",
    name: "Air Fryer Recipes",
    description:
      "Crispy, juicy air fryer dinners, snacks and sides — maximum crunch, minimum oil and cleanup.",
    keywords: [
      "air fryer recipes",
      "air fryer chicken recipes",
      "air fryer salmon bites",
      "easy air fryer dinners",
      "air fryer recipes for beginners",
    ],
  },
  {
    slug: "meal-prep-lunches",
    name: "Meal Prep Lunches",
    description:
      "Make-ahead lunches that survive the week — high-protein bowls, wraps and salads you can grab and go.",
    keywords: [
      "meal prep lunch ideas",
      "healthy meal prep lunches",
      "high protein meal prep bowls",
      "lunch meal prep for work",
      "make ahead lunch recipes",
    ],
  },
  {
    slug: "one-pot-dinners-casseroles",
    name: "One-Pot Dinners & Casseroles",
    description:
      "One pot, one pan, one dish to wash — cosy one-pot pastas, skillets and baked casseroles the whole family eats.",
    keywords: [
      "one pot dinners",
      "one pot meals",
      "easy casserole recipes",
      "one pan dinners",
      "one pot pasta recipes",
    ],
  },
  {
    slug: "easy-desserts-in-30-minutes",
    name: "Easy Desserts in 30 Minutes",
    description:
      "Dreamy desserts without the wait — no-bake treats, mug cakes, cookies and quick bakes ready in 30 minutes or less.",
    keywords: [
      "easy desserts in 30 minutes",
      "quick dessert recipes",
      "no bake desserts",
      "easy dessert recipes for beginners",
      "30 minute desserts",
    ],
  },
  {
    slug: "sheet-pan-dinners",
    name: "Sheet Pan Dinners",
    description:
      "Everything on one tray, oven does the work — sheet pan chicken, salmon, sausage and veggie dinners with almost no cleanup. New recipes land every Monday.",
    keywords: [
      "sheet pan dinners",
      "sheet pan chicken recipes",
      "easy sheet pan meals",
      "sheet pan salmon and vegetables",
      "one pan sheet pan dinner ideas",
    ],
  },
  {
    slug: "high-protein-dinners",
    name: "High-Protein Dinners",
    description:
      "Filling, flavour-first dinners packed with protein — chicken rice bowls, salmon and hearty salads. New recipes land every Monday.",
    keywords: [
      "high protein dinner recipes",
      "high protein meals",
      "high protein chicken recipes",
      "healthy high protein dinners",
      "protein packed dinner ideas",
    ],
  },
];

export const RECIPES: Recipe[] = [
  {
    slug: "15-minute-garlic-butter-chicken",
    image: "/recipes/15-minute-garlic-butter-chicken.jpg",
    title: "15-Minute Garlic Butter Chicken",
    day: "Monday, Day 1",
    board: "15-minute-dinners",
    description:
      "Golden, juicy chicken breasts bathed in a garlicky butter sauce — on the table faster than takeout arrives. Serve with rice, mashed potatoes, or crusty bread to soak up every drop.",
    prepMinutes: 5,
    cookMinutes: 10,
    totalMinutes: 15,
    servings: "4",
    servingsCount: 4,
    ingredients: [
      "4 boneless, skinless chicken breasts (about 150 g / 5 oz each), pounded to even thickness",
      "1 tsp paprika",
      "1 tsp garlic powder",
      "½ tsp salt",
      "½ tsp black pepper",
      "2 tbsp olive oil",
      "3 tbsp unsalted butter",
      "4 garlic cloves, minced",
      "1 tbsp lemon juice",
      "1 tbsp chopped fresh parsley",
    ],
    steps: [
      "Season the chicken on both sides with paprika, garlic powder, salt, and pepper.",
      "Heat the olive oil in a large skillet over medium-high heat. Add the chicken and cook for 4–5 minutes per side, until golden and the internal temperature reaches 74°C (165°F). Transfer to a plate.",
      "Reduce the heat to medium. Add the butter to the same pan and let it melt, scraping up the browned bits.",
      "Add the garlic and cook for 30 seconds until fragrant — do not let it brown.",
      "Stir in the lemon juice, return the chicken to the pan, and spoon the sauce over each piece for 1 minute.",
      "Sprinkle with parsley and serve immediately.",
    ],
    affiliateProduct: "cast iron skillet",
    metaDescription:
      "15-minute garlic butter chicken: golden, juicy chicken breasts in a garlicky butter sauce, ready faster than takeout. Serves 4.",
  },
  {
    slug: "5-ingredient-creamy-tomato-pasta",
    image: "/recipes/5-ingredient-creamy-tomato-pasta.jpg",
    title: "5-Ingredient Creamy Tomato Pasta",
    day: "Monday, Day 1",
    board: "5-ingredient-dinners",
    description:
      "Silky, restaurant-style tomato pasta made from five pantry ingredients in one pot. The pasta cooks right in the sauce, so there's barely any washing up.",
    prepMinutes: 5,
    cookMinutes: 15,
    totalMinutes: 20,
    servings: "4",
    servingsCount: 4,
    ingredients: [
      "340 g (12 oz) penne pasta",
      "1 jar (680 g / 24 oz) passata or tomato purée",
      "120 ml (½ cup) double cream (heavy cream)",
      "3 garlic cloves, minced",
      "50 g (½ cup) grated Parmesan, plus extra to serve",
      "480 ml (2 cups) water",
    ],
    steps: [
      "Put the penne, passata, and garlic in a large deep pan or pot with 480 ml (2 cups) of water. Season with a pinch of salt.",
      "Bring to a boil over medium-high heat, then reduce to a simmer. Cook for 11–12 minutes, stirring often so the pasta doesn't stick, until the pasta is tender and the sauce has thickened.",
      "Stir in the cream and Parmesan until the sauce turns glossy and creamy, about 1 minute.",
      "Taste and adjust the salt. Serve in bowls with extra Parmesan on top.",
    ],
    affiliateProduct: "large deep sauté pan with lid",
    metaDescription:
      "5-ingredient creamy tomato pasta: silky one-pot penne in a tomato cream sauce, ready in 20 minutes with barely any washing up. Serves 4.",
  },
  {
    slug: "air-fryer-honey-garlic-salmon",
    image: "/recipes/air-fryer-honey-garlic-salmon.jpg",
    title: "Air Fryer Honey Garlic Salmon",
    day: "Tuesday, Day 2",
    board: "air-fryer-recipes",
    description:
      "Sticky-sweet, garlicky salmon fillets with caramelised edges and a tender, flaky centre — cooked in the air fryer in under 10 minutes with almost no cleanup.",
    prepMinutes: 5,
    cookMinutes: 8,
    totalMinutes: 13,
    servings: "4",
    servingsCount: 4,
    ingredients: [
      "4 salmon fillets (about 170 g / 6 oz each), skin on or off",
      "3 tbsp honey",
      "2 tbsp soy sauce",
      "2 garlic cloves, minced",
      "1 tsp grated fresh ginger (or ½ tsp ground ginger)",
      "1 tbsp olive oil",
      "½ tsp salt",
      "¼ tsp black pepper",
      "1 spring onion (green onion), sliced, to serve",
      "1 tsp sesame seeds, to serve",
    ],
    steps: [
      "Whisk the honey, soy sauce, garlic, ginger, and olive oil in a small bowl.",
      "Pat the salmon dry and season with salt and pepper. Brush half the sauce over the fillets.",
      "Preheat the air fryer to 200°C (400°F) for 2 minutes. Lightly oil the basket.",
      "Place the salmon in the basket in a single layer, skin-side down if it has skin. Air fry for 7–8 minutes, until the salmon flakes easily and the edges are caramelised.",
      "Brush with the remaining sauce, sprinkle with spring onion and sesame seeds, and serve with rice or steamed vegetables.",
    ],
    affiliateProduct: "basket air fryer",
    metaDescription:
      "Air fryer honey garlic salmon: sticky-sweet salmon with caramelised edges and a flaky centre, cooked in 13 minutes. Serves 4.",
  },
  {
    slug: "one-pot-lemon-herb-chicken-rice",
    image: "/recipes/one-pot-lemon-herb-chicken-rice.jpg",
    title: "One-Pot Lemon Herb Chicken & Rice",
    day: "Tuesday, Day 2",
    board: "one-pot-dinners-casseroles",
    description:
      "Tender chicken thighs simmered with fluffy lemon-herb rice in a single pot — bright, comforting, and only one pan to wash.",
    prepMinutes: 5,
    cookMinutes: 20,
    totalMinutes: 25,
    restNote: "plus 5 min rest",
    servings: "4",
    servingsCount: 4,
    ingredients: [
      "4 boneless, skinless chicken thighs",
      "1 tsp dried oregano",
      "½ tsp paprika",
      "½ tsp salt",
      "½ tsp black pepper",
      "1 tbsp olive oil",
      "1 small onion, finely diced",
      "2 garlic cloves, minced",
      "200 g (1 cup) parboiled long-grain white rice, rinsed",
      "480 ml (2 cups) chicken stock",
      "Zest and juice of 1 lemon",
      "2 tbsp chopped fresh parsley",
    ],
    steps: [
      "Season the chicken thighs with oregano, paprika, salt, and pepper.",
      "Heat the olive oil in a large pot or Dutch oven over medium-high heat. Sear the chicken for 3–4 minutes per side until golden. Remove to a plate.",
      "In the same pot, cook the onion for 2 minutes until softened, then add the garlic and cook for 30 seconds.",
      "Stir in the rice, chicken stock, lemon zest, and lemon juice, scraping up any browned bits from the bottom.",
      "Nestle the chicken back into the rice, bring to a gentle boil, then cover, reduce the heat to low, and cook for 12 minutes. Do not lift the lid.",
      "Remove from the heat and rest, covered, for 5 minutes. Fluff the rice with a fork, sprinkle with parsley, and serve.",
    ],
    affiliateProduct: "Dutch oven",
    metaDescription:
      "One-pot lemon herb chicken and rice: tender thighs simmered with fluffy lemon rice in a single pot, 25 minutes plus a short rest. Serves 4.",
  },
  {
    slug: "15-minute-beef-broccoli-stir-fry",
    image: "/recipes/15-minute-beef-broccoli-stir-fry.jpg",
    title: "15-Minute Beef & Broccoli Stir-Fry",
    day: "Wednesday, Day 3",
    board: "15-minute-dinners",
    description:
      "Better-than-takeout beef and broccoli in a glossy soy-garlic sauce, ready in 15 minutes flat. The secret is slicing the beef thin and keeping the pan screaming hot.",
    prepMinutes: 10,
    cookMinutes: 5,
    totalMinutes: 15,
    servings: "4",
    servingsCount: 4,
    ingredients: [
      "450 g (1 lb) flank steak, sliced very thinly against the grain",
      "3 tbsp soy sauce, divided",
      "1 tbsp cornstarch",
      "2 tbsp vegetable oil",
      "4 cups broccoli florets (about 300 g)",
      "3 garlic cloves, minced",
      "1 tbsp grated fresh ginger",
      "2 tbsp oyster sauce",
      "1 tbsp honey",
      "1 tsp sesame oil",
      "Cooked rice, to serve",
    ],
    steps: [
      "Toss the sliced beef with 1 tablespoon of the soy sauce and the cornstarch. Set aside.",
      "Whisk the remaining 2 tablespoons of soy sauce with the oyster sauce, honey, and sesame oil. Set aside.",
      "Heat the vegetable oil in a large wok or skillet over high heat until shimmering. Add the beef in a single layer and sear for 1–2 minutes without moving it, then toss and cook 1 minute more. Remove to a plate.",
      "Add the broccoli to the same pan with 2 tablespoons of water. Cover and steam for 2 minutes until bright green and just tender.",
      "Add the garlic and ginger, cook for 30 seconds, then return the beef to the pan and pour in the sauce. Toss everything for 1 minute until glossy and coated.",
      "Serve immediately over rice.",
    ],
    affiliateProduct: "wok",
    metaDescription:
      "15-minute beef and broccoli stir-fry: better-than-takeout beef in a glossy soy-garlic sauce, ready in 15 minutes flat. Serves 4.",
  },  {
    slug: "mediterranean-chickpea-meal-prep-bowls",
    image: "/recipes/mediterranean-chickpea-meal-prep-bowls.jpg",
    title: "Mediterranean Chickpea Meal Prep Bowls",
    day: "Wednesday, Day 3",
    board: "meal-prep-lunches",
    description:
      "Bright, crunchy, protein-packed lunch bowls that actually get better after a day in the fridge. Make four on Sunday and lunch is sorted until Thursday.",
    prepMinutes: 15,
    cookMinutes: 10,
    totalMinutes: 25,
    servings: "4 (meal prep portions)",
    servingsCount: 4,
    ingredients: [
      "1 tin (400 g / 14 oz) chickpeas, drained and rinsed",
      "200 g (1 cup) couscous",
      "240 ml (1 cup) boiling water or chicken stock",
      "1 cucumber, diced",
      "200 g cherry tomatoes, halved",
      "½ red onion, finely diced",
      "100 g (3.5 oz) feta cheese, crumbled",
      "60 g (2 oz) pitted Kalamata olives, halved",
      "3 tbsp olive oil",
      "Juice of 1 lemon",
      "1 tsp dried oregano",
      "Salt and black pepper, to taste",
    ],
    steps: [
      "Put the couscous in a bowl, pour over the boiling water or stock, cover, and leave for 5 minutes. Fluff with a fork and let it cool slightly.",
      "While the couscous steams, whisk the olive oil, lemon juice, oregano, salt, and pepper in a small bowl to make the dressing.",
      "In a large bowl, combine the chickpeas, cucumber, tomatoes, red onion, olives, and cooled couscous.",
      "Pour over the dressing and toss well. Top with crumbled feta.",
      "Divide into 4 airtight containers. Keeps in the fridge for up to 4 days — add the feta on the day you eat it if you prefer it firmer.",
    ],
    affiliateProduct: "glass meal prep containers with lids",
    metaDescription:
      "Mediterranean chickpea meal prep bowls: bright, crunchy, protein-packed lunches that keep for 4 days in the fridge. Ready in 25 minutes.",
  },
  {
    slug: "one-pot-creamy-garlic-parmesan-orzo",
    image: "/recipes/one-pot-creamy-garlic-parmesan-orzo.jpg",
    title: "One-Pot Creamy Garlic Parmesan Orzo",
    day: "Thursday, Day 4",
    board: "one-pot-dinners-casseroles",
    description:
      "Tiny orzo pasta cooked in garlic, stock, and cream until it's basically risotto's easier cousin — rich, cheesy, and done in one pot in 20 minutes.",
    prepMinutes: 5,
    cookMinutes: 15,
    totalMinutes: 20,
    servings: "4",
    servingsCount: 4,
    ingredients: [
      "2 tbsp unsalted butter",
      "4 garlic cloves, minced",
      "300 g (1½ cups) orzo pasta",
      "720 ml (3 cups) chicken or vegetable stock",
      "120 ml (½ cup) double cream (heavy cream)",
      "60 g (¾ cup) grated Parmesan",
      "2 big handfuls baby spinach (about 60 g)",
      "½ tsp salt",
      "¼ tsp black pepper",
      "¼ tsp chilli flakes (optional)",
    ],
    steps: [
      "Melt the butter in a large deep pan over medium heat. Add the garlic and cook for 30 seconds until fragrant.",
      "Add the orzo and stir for 1 minute to toast it lightly in the butter.",
      "Pour in the stock, bring to a boil, then reduce to a simmer. Cook for 10–11 minutes, stirring often, until the orzo is tender and most of the liquid is absorbed.",
      "Stir in the cream, Parmesan, and spinach. Cook for 1–2 minutes until the spinach wilts and the sauce is creamy.",
      "Season with salt, pepper, and chilli flakes if using. Serve immediately — it thickens as it sits, so add a splash of stock if needed.",
    ],
    affiliateProduct: "large deep sauté pan with lid",
    metaDescription:
      "One-pot creamy garlic Parmesan orzo: risotto's easier cousin — rich, cheesy, and done in one pot in 20 minutes. Serves 4.",
  },
  {
    slug: "air-fryer-crispy-parmesan-chicken-tenders",
    image: "/recipes/air-fryer-crispy-parmesan-chicken-tenders.jpg",
    title: "Air Fryer Crispy Parmesan Chicken Tenders",
    day: "Thursday, Day 4",
    board: "air-fryer-recipes",
    description:
      "Shatteringly crispy chicken tenders with a golden Parmesan-panko crust — no deep frying, no mess, and kids (and adults) will fight over the last one.",
    prepMinutes: 10,
    cookMinutes: 12,
    totalMinutes: 22,
    servings: "4",
    servingsCount: 4,
    ingredients: [
      "600 g (1¼ lb) chicken tenders (or chicken breast cut into strips)",
      "60 g (½ cup) plain flour",
      "2 large eggs, beaten",
      "100 g (1 cup) panko breadcrumbs",
      "50 g (½ cup) grated Parmesan",
      "1 tsp paprika",
      "1 tsp garlic powder",
      "½ tsp salt",
      "½ tsp black pepper",
      "Olive oil spray",
      "Ranch or honey mustard, to serve",
    ],
    steps: [
      "Set up three shallow bowls: flour in the first, beaten eggs in the second, and panko mixed with Parmesan, paprika, garlic powder, salt, and pepper in the third.",
      "Pat the chicken dry. Dredge each tender in flour (shake off the excess), dip in egg, then press firmly into the panko mixture to coat.",
      "Preheat the air fryer to 200°C (400°F) for 2 minutes. Lightly spray the basket with olive oil spray.",
      "Place the tenders in a single layer without crowding (cook in two batches if needed). Spray the tops lightly with oil.",
      "Air fry for 10–12 minutes, flipping halfway, until golden, crispy, and cooked through (74°C / 165°F inside).",
      "Serve hot with ranch or honey mustard for dipping.",
    ],
    affiliateProduct: "basket air fryer",
    metaDescription:
      "Air fryer crispy Parmesan chicken tenders: golden panko crust, no deep frying, ready in 22 minutes. Serves 4.",
  },
  {
    slug: "5-ingredient-sausage-peppers-skillet",
    image: "/recipes/5-ingredient-sausage-peppers-skillet.jpg",
    title: "5-Ingredient Sausage & Peppers Skillet",
    day: "Friday, Day 5",
    board: "5-ingredient-dinners",
    description:
      "Smoky sausage, sweet peppers, and caramelised onions — five ingredients, one skillet, zero fuss. Pile it into rolls, over rice, or straight from the pan.",
    prepMinutes: 5,
    cookMinutes: 20,
    totalMinutes: 25,
    servings: "4",
    servingsCount: 4,
    ingredients: [
      "450 g (1 lb) Italian sausage links (sweet or hot), sliced into 2 cm (¾-inch) pieces",
      "3 bell peppers (mixed colours), sliced",
      "1 large onion, sliced",
      "2 tbsp olive oil",
      "1 tsp Italian seasoning",
    ],
    steps: [
      "Heat the olive oil in a large skillet over medium-high heat. Add the sausage pieces and cook for 5–6 minutes, turning occasionally, until browned on all sides.",
      "Add the peppers and onion to the pan. Sprinkle over the Italian seasoning and a pinch of salt.",
      "Cook for 10–12 minutes, stirring occasionally, until the peppers are soft and slightly charred at the edges and the sausage is cooked through.",
      "Taste and adjust the seasoning. Serve in crusty rolls, over rice, or with mashed potatoes.",
    ],
    affiliateProduct: "cast iron skillet",
    metaDescription:
      "5-ingredient sausage and peppers skillet: smoky sausage, sweet peppers and caramelised onions in one pan, ready in 25 minutes. Serves 4.",
  },
  {
    slug: "30-minute-skillet-chocolate-chip-cookie",
    image: "/recipes/30-minute-skillet-chocolate-chip-cookie.jpg",
    title: "30-Minute Skillet Chocolate Chip Cookie",
    day: "Friday, Day 5",
    board: "easy-desserts-in-30-minutes",
    description:
      "A giant, gooey chocolate chip cookie baked in a skillet — crisp edges, molten middle, and best eaten warm with a scoop of vanilla ice cream. One bowl, one pan, instant hero status.",
    prepMinutes: 10,
    cookMinutes: 18,
    totalMinutes: 28,
    servings: "8",
    servingsCount: 8,
    ingredients: [
      "115 g (½ cup / 1 stick) unsalted butter, melted",
      "100 g (½ cup) light brown sugar",
      "50 g (¼ cup) granulated sugar",
      "1 large egg",
      "1 tsp vanilla extract",
      "190 g (1½ cups) plain flour",
      "½ tsp baking soda",
      "½ tsp salt",
      "150 g (1 cup) chocolate chips",
      "Vanilla ice cream, to serve",
    ],
    steps: [
      "Preheat the oven to 175°C (350°F). Lightly grease a 25 cm (10-inch) oven-safe skillet.",
      "In a large bowl, whisk the melted butter with both sugars until smooth. Whisk in the egg and vanilla.",
      "Stir in the flour, baking soda, and salt until just combined — do not overmix. Fold in the chocolate chips.",
      "Press the dough evenly into the skillet.",
      "Bake for 16–18 minutes, until the edges are golden and set but the centre still looks slightly soft — it will finish setting as it cools.",
      "Rest for 5 minutes, then serve warm straight from the skillet with scoops of vanilla ice cream.",
    ],
    affiliateProduct: "10-inch cast iron skillet",
    metaDescription:
      "30-minute skillet chocolate chip cookie: a giant gooey cookie with crisp edges and a molten middle, baked in one skillet. Serves 8.",
  },
  {
    slug: "one-pot-beef-taco-casserole",
    image: "/recipes/one-pot-beef-taco-casserole.jpg",
    title: "One-Pot Beef Taco Casserole",
    day: "Saturday, Day 6",
    board: "one-pot-dinners-casseroles",
    description:
      "All the flavours of taco night baked into one bubbling, cheesy casserole — seasoned beef, beans, rice, and melted cheese, with your favourite toppings piled on top.",
    prepMinutes: 5,
    cookMinutes: 20,
    totalMinutes: 25,
    restNote: "plus 5 min rest",
    servings: "6",
    servingsCount: 6,
    ingredients: [
      "500 g (1 lb) ground beef",
      "1 packet (about 30 g) taco seasoning, or 2 tbsp homemade taco seasoning",
      "1 tin (400 g / 14 oz) black beans, drained and rinsed",
      "1 tin (400 g / 14 oz) diced tomatoes with green chillies, undrained",
      "200 g (1 cup) parboiled long-grain white rice, rinsed",
      "360 ml (1½ cups) chicken or beef stock",
      "150 g (1½ cups) shredded cheddar cheese",
      "Toppings: sour cream, diced avocado, chopped tomatoes, sliced spring onions, fresh coriander (cilantro)",
    ],
    steps: [
      "Preheat the oven to 190°C (375°F).",
      "Brown the ground beef in a large oven-safe pot or deep skillet over medium-high heat, breaking it up as it cooks, about 5 minutes. Drain any excess fat.",
      "Stir in the taco seasoning, black beans, diced tomatoes, rice, and stock. Bring to a boil.",
      "Cover, reduce the heat to low, and simmer for 12 minutes until the rice is tender.",
      "Remove the lid, sprinkle the cheese evenly over the top, and transfer the pot to the oven. Bake uncovered for 4 minutes until the cheese is melted and bubbling.",
      "Rest for 5 minutes, then serve with sour cream, avocado, tomatoes, spring onions, and coriander.",
    ],
    affiliateProduct: "Dutch oven",
    metaDescription:
      "One-pot beef taco casserole: taco night baked into one bubbling, cheesy casserole with seasoned beef, beans and rice. 25 minutes, serves 6.",
  },
  {
    slug: "honey-lime-chicken-meal-prep-rice-bowls",
    image: "/recipes/honey-lime-chicken-meal-prep-rice-bowls.jpg",
    title: "Honey Lime Chicken Meal Prep Rice Bowls",
    day: "Saturday, Day 6",
    board: "meal-prep-lunches",
    description:
      "Sweet-tangy honey lime chicken over cilantro rice with black beans and corn — a lunch you'll actually look forward to, and it reheats beautifully all week.",
    prepMinutes: 10,
    cookMinutes: 15,
    totalMinutes: 25,
    servings: "4 (meal prep portions)",
    servingsCount: 4,
    ingredients: [
      "500 g (1 lb) boneless, skinless chicken breasts, cut into bite-size pieces",
      "3 tbsp honey",
      "Juice and zest of 2 limes",
      "2 tbsp soy sauce",
      "2 garlic cloves, minced",
      "1 tbsp olive oil",
      "600 g (about 3½ cups) cooked rice (about 200 g / 1 cup dry rice, cooked ahead)",
      "1 tin (400 g / 14 oz) black beans, drained and rinsed",
      "200 g (1¼ cups) sweetcorn, drained (or frozen, thawed)",
      "2 tbsp chopped fresh coriander (cilantro)",
      "Salt and black pepper, to taste",
    ],
    steps: [
      "Whisk the honey, lime juice and zest, soy sauce, and garlic in a bowl. Toss the chicken in half the marinade and season with salt and pepper; reserve the rest.",
      "Heat the olive oil in a large skillet over medium-high heat. Cook the chicken in a single layer for 3–4 minutes per side until golden and cooked through.",
      "Pour in the reserved marinade and cook for 1–2 minutes until it thickens into a sticky glaze coating the chicken.",
      "Divide the rice into 4 airtight containers. Top each with the chicken, black beans, and sweetcorn. Sprinkle with coriander.",
      "Keeps in the fridge for up to 4 days. Reheat in the microwave for 2 minutes, stirring halfway through.",
    ],
    affiliateProduct: "glass meal prep containers with lids",
    metaDescription:
      "Honey lime chicken meal prep rice bowls: sweet-tangy chicken over cilantro rice with beans and corn, reheats beautifully all week. Serves 4.",
  },
  {
    slug: "15-minute-shrimp-scampi-pasta",
    image: "/recipes/15-minute-shrimp-scampi-pasta.jpg",
    title: "15-Minute Shrimp Scampi Pasta",
    day: "Sunday, Day 7",
    board: "15-minute-dinners",
    description:
      "Buttery, garlicky shrimp tossed with linguine and a squeeze of lemon — the kind of dinner that tastes like a restaurant but takes less time than deciding what to order.",
    prepMinutes: 5,
    cookMinutes: 10,
    totalMinutes: 15,
    servings: "4",
    servingsCount: 4,
    ingredients: [
      "340 g (12 oz) linguine",
      "450 g (1 lb) large shrimp (prawns), peeled and deveined",
      "4 tbsp unsalted butter",
      "1 tbsp olive oil",
      "5 garlic cloves, thinly sliced",
      "¼ tsp chilli flakes",
      "120 ml (½ cup) dry white wine (or chicken stock)",
      "Juice of 1 lemon",
      "2 tbsp chopped fresh parsley",
      "Salt and black pepper, to taste",
    ],
    steps: [
      "Cook the linguine in a large pot of salted boiling water according to the packet directions until al dente. Reserve 240 ml (1 cup) of the pasta water, then drain.",
      "While the pasta cooks, melt 2 tablespoons of the butter with the olive oil in a large skillet over medium-high heat.",
      "Add the shrimp in a single layer, season with salt and pepper, and cook for 1–2 minutes per side until pink and opaque. Remove to a plate.",
      "Reduce the heat to medium. Add the garlic and chilli flakes and cook for 30 seconds. Pour in the wine (or stock) and simmer for 1 minute, scraping up the browned bits.",
      "Add the drained pasta, the remaining 2 tablespoons of butter, the lemon juice, and a splash of the reserved pasta water. Toss until the sauce coats the pasta and turns silky, adding more pasta water as needed.",
      "Return the shrimp to the pan, toss with the parsley, and serve immediately.",
    ],
    affiliateProduct: "large deep sauté pan with lid",
    metaDescription:
      "15-minute shrimp scampi pasta: buttery, garlicky shrimp with linguine and lemon — restaurant taste in 15 minutes. Serves 4.",
  },
  {
    slug: "30-minute-mixed-berry-crumble",
    image: "/recipes/30-minute-mixed-berry-crumble.jpg",
    title: "30-Minute Mixed Berry Crumble",
    day: "Sunday, Day 7",
    board: "easy-desserts-in-30-minutes",
    description:
      "Jammy, bubbling berries under a golden, buttery oat crumble — the easiest impressive dessert there is. Use fresh or frozen berries; either way it comes out of the oven looking like a dream.",
    prepMinutes: 10,
    cookMinutes: 20,
    totalMinutes: 30,
    servings: "6",
    servingsCount: 6,
    ingredients: [
      "500 g (about 4 cups) mixed berries — strawberries (halved), blueberries, raspberries (fresh or frozen, no need to thaw)",
      "2 tbsp granulated sugar",
      "1 tbsp cornstarch",
      "1 tsp lemon juice",
      "100 g (¾ cup + 2 tbsp) plain flour",
      "80 g (⅓ cup + 1 tbsp) rolled oats",
      "100 g (½ cup) light brown sugar",
      "115 g (½ cup / 1 stick) cold unsalted butter, cubed",
      "½ tsp cinnamon",
      "Pinch of salt",
      "Vanilla ice cream or whipped cream, to serve",
    ],
    steps: [
      "Preheat the oven to 190°C (375°F). Lightly grease a 23 cm (9-inch) baking dish or pie dish.",
      "Toss the berries with the granulated sugar, cornstarch, and lemon juice. Tip into the baking dish and spread evenly.",
      "In a bowl, mix the flour, oats, brown sugar, cinnamon, and salt. Rub in the cold butter with your fingertips (or pulse in a food processor) until the mixture looks like coarse crumbs with some pea-size lumps.",
      "Scatter the crumble evenly over the berries.",
      "Bake for 18–20 minutes until the topping is golden and the berry filling is bubbling at the edges.",
      "Rest for 5 minutes, then serve warm with vanilla ice cream or whipped cream.",
    ],
    affiliateProduct: "ceramic baking dish",
    metaDescription:
      "30-minute mixed berry crumble: jammy bubbling berries under a golden buttery oat crumble, fresh or frozen. Serves 6.",
  },
];

export const SITE_URL = "https://the-weeknight-table-dave-da3c.vercel.app";

export function getBoard(slug: string): Board | undefined {
  return BOARDS.find((b) => b.slug === slug);
}

export function getRecipe(slug: string): Recipe | undefined {
  return RECIPES.find((r) => r.slug === slug);
}

export function recipesForBoard(boardSlug: string): Recipe[] {
  return RECIPES.filter((r) => r.board === boardSlug);
}

export function boardRecipeCount(boardSlug: string): number {
  return recipesForBoard(boardSlug).length;
}

export function isoDuration(minutes: number): string {
  return `PT${minutes}M`;
}
