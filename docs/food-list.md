# Food list

Source file: `Foods-2.xlsx`, supplied by the client (received December 5, 2026): 242 rows with a color, a Filipino name, an English name and a type. The cleaned result is [scripts/foods.csv](../scripts/foods.csv): 241 foods (117 vegetables, 82 fruits, 29 grains, 13 nuts). Row numbers below are the spreadsheet's.

## What was changed

- Extra spaces removed (rows 89, 92, 93, 119, 135, 163, 203, 211, 219).
- Typos fixed: "Macademia nut" to "Macadamia nut" (237), "Brwon" to "Brown" (240), "Gusantes" to "Gisantes" (241).
- First letter capitalized: "Buto ng kalabasa" (213), "Buto ng lino" (214), "Pulang munggo" (215).
- Row 84 (Singkamas, Yam bean) removed: it repeats row 70 (Singkamas, Jicama), the same plant with the same color and type.
- "Brown", "Black", "White" and "Brown/White/Black" are all the app's "Brown / white / black".
- Foods listing several colors use the first one:

| Row | Food | Listed | Used |
| --- | --- | --- | --- |
| 202 | Red rice | Red/Brown | Red |
| 210 | Sesame seeds | Yellow/Brown/Black | Yellow |
| 217 | Snap beans | Green/White | Green |
| 220 | Chickpeas | Black/Brown/Green | Brown / white / black |
| 221 | Cowpea | White/Red/Black/Brown | Brown / white / black |
| 222 | Lablab | Brown/Green | Brown / white / black |
| 223 | Lentil | Brown/Green/Red/Black | Brown / white / black |
| 225 | Couscous | Yellow/Brown | Yellow |
| 229 | Quinoa | White/Red/Black | Brown / white / black |
| 232 | Cashews | Brown/Green | Brown / white / black |
| 233 | Walnuts | Green/Brown | Green |
| 240 | Peanut | Brown/Red | Brown / white / black |

## Questions for the client

These were left exactly as supplied.

1. Row 180: the orange's Filipino name is "Dalandán", but Dalandan has its own row (147). Is "Kahel" meant?
2. Rows 146 and 201: both Sapodilla and Sapote are "Chico" in Filipino. Is that right for Sapote?
3. Rows 134 and 138: Anonas and Atis are both "Sugar apple" in English. Should Anonas be "Custard apple"?
4. Row 217: the English name is "Snap beans" (also row 23), but the first column says "French beans/White beans". Which is right?
5. Rows 241 and 242: green peas and pigeon peas are typed as nuts. Should they be vegetables or grains?
6. Where does the list come from? A reference is needed to cite it.
7. Is nutrition data (energy, protein, fiber) available? The file has none.
