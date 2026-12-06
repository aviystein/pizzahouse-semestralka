# PizzaHouse – online pizzerie

Semestrální práce z předmětu zaměřeného na frontend webových aplikací.
Jde o responzivní frontend online pizzerie, který slouží k prezentaci nabídky pizzy a k online objednávání.

## Obsah

1. [Zadání](#zadání)
2. [Jak projekt spustit](#jak-projekt-spustit)
3. [Struktura projektu](#struktura-projektu)
4. [Popis layoutů](#popis-layoutů)
5. [JavaScript](#javascript)
6. [Responzivita a breakpointy](#responzivita-a-breakpointy)
7. [Sémantika HTML a přístupnost](#sémantika-html-a-přístupnost)
8. [Grafický návrh](#grafický-návrh)
9. [Organizace CSS](#organizace-css)
10. [Validace](#validace)
11. [Použité technologie](#použité-technologie)
12. [Autor](#autor)

## Zadání

**Online pizzerie (PizzaHouse)**

Aplikace slouží k prezentaci nabídky pizzerie a online objednávání pizzy. Uživatel si může prohlédnout nabídku pizzy, vybrat konkrétní produkt, upravit jeho ingredience a přidat jej do nákupního košíku. Součástí aplikace je také stránka s informacemi o pizzerii, kontaktními údaji a možnostmi doručení.

### Splnění požadavků

| Požadavek | Řešení |
|---|---|
| Minimálně 4 samostatné layouty | nabídka, detail pizzy, košík, o nás / kontakt / doručení |
| Vysoký grafický standard | vlastní ilustrace pizz (SVG), jednotný vizuální styl, hover efekty |
| Sémantika HTML | `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`, `address`, `table`, `form`, `fieldset` … |
| Validní HTML a CSS | HTML5 a CSS3, ověřitelné validátory W3C (viz [Validace](#validace)) |
| Responzivita, min. 3 breakpointy | přístup *mobile-first*, 4 breakpointy (576, 768, 1024, 1280 px) |
| Bez CSS frameworků | veškeré CSS je napsané ručně, bez Bootstrapu, Tailwindu apod. |
| Repozitář na GitHubu | zdrojové kódy jsou v tomto repozitáři |

## Jak projekt spustit

Projekt nepotřebuje instalaci ani build.

**Varianta 1:** otevřete `index.html` v libovolném moderním prohlížeči.

**Varianta 2:** spusťte lokální server v adresáři projektu

```bash
python -m http.server 5500
```

a otevřete <http://localhost:5500>. Stejně dobře funguje rozšíření *Live Server* ve Visual Studio Code.

## Struktura projektu

```
pizzahouse/
├── index.html          # Layout 1 – úvodní stránka s nabídkou pizzy
├── detail.html         # Layout 2 – detail pizzy a úprava ingrediencí
├── kosik.html          # Layout 3 – nákupní košík a objednávka
├── o-nas.html          # Layout 4 – o pizzerii, kontakt, doručení
├── css/
│   ├── base.css        # proměnné, reset, typografie, tlačítka, štítky
│   ├── header.css      # hlavička a navigace
│   ├── footer.css      # patička
│   ├── forms.css       # formulářová pole, výběrové dlaždice, chyby
│   ├── menu.css        # stránka Nabídka
│   ├── detail.css      # stránka Detail pizzy
│   ├── cart.css        # stránka Košík
│   └── about.css       # stránka O nás
├── js/
│   └── main.js         # filtr, detail pizzy, košík, validace objednávky
├── img/
│   ├── logo.svg        # logo a favicon
│   ├── mapa.svg        # schematická mapa s polohou pizzerie
│   └── pizza-*.svg     # ilustrace jednotlivých pizz (8 ks)
└── README.md
```

Všechny obrázky jsou vektorové (SVG), takže jsou ostré na každém displeji.

## Popis layoutů

Všechny stránky mají stejnou **hlavičku** (logo, hlavní navigace, odkaz do košíku s počtem kusů) a **patičku** (navigace, otevírací doba, kontakt). Aktuální stránka je v navigaci zvýrazněna atributem `aria-current="page"`.

### 1. Nabídka – `index.html`

- **Úvodní sekce**: nadpis, krátký text, tlačítka a velká ilustrace pizzy se slevovým kódem.
- **Výhody pizzerie**: 4 karty s čísly (doba pečení, doba doručení, zrání těsta, počet přísad).
- **Filtr kategorií**: Vše / Klasické / Masové / Vegetariánské / Pálivé. Filtrování funguje bez načítání stránky.
- **Mřížka produktů**: 8 karet pizz (`article`) s obrázkem, gramáží, složením a cenou. Kliknutím na kartu se otevře detail dané pizzy (`detail.html?pizza=…`).

### 2. Detail pizzy – `detail.html`

Jedna stránka slouží pro všechny pizzy. Podle parametru v adrese se doplní název, obrázek, popis, parametry a základní ingredience.

- **Drobečková navigace** (`nav` + `ol`).
- **Obrázek pizzy** (`figure`). Na větších obrazovkách zůstává při scrollování vedle formuláře (`position: sticky`).
- **Parametry** (hmotnost, energie, doba přípravy) jako seznam definic `dl`.
- **Formulář**:
  - výběr velikosti 26 / 32 / 40 cm (`radio`),
  - základní ingredience, které lze odškrtnutím odebrat (`checkbox`),
  - přísady navíc za příplatek (`checkbox`),
  - poznámka pro pizzaiola, počet kusů,
  - **cena celkem se přepočítává** při každé změně velikosti, přísad nebo počtu (`output`),
  - tlačítko *Přidat do košíku* uloží pizzu do košíku a zobrazí potvrzení.
- **Alergeny** v bloku `aside`.

### 3. Nákupní košík – `kosik.html`

- **Kroky objednávky**: Košík a doručení → Potvrzení.
- **Tabulka položek**: obrázek, název, zvolené úpravy, cena za kus, počet, cena celkem, odebrání. Změna počtu nebo odebrání položky hned přepočítá ceny. Na mobilu se tabulka zobrazí jako karty.
- **Souhrn objednávky** (`aside`): mezisoučet, sleva, doprava a celková cena. Doprava je zdarma od 300 Kč, jinak 49 Kč, při osobním odběru zdarma. Slevový kód **PIZZA20** dává slevu 20 %.
- **Formulář doručení a platby**: způsob převzetí, kontaktní údaje, adresa (při osobním odběru se skryje), čas doručení, platba a souhlas s podmínkami.
- **Potvrzení objednávky**: po úspěšném odeslání se zobrazí číslo objednávky a shrnutí (jméno, převzetí, platba, cena) a košík se vyprázdní.
- Je-li košík prázdný, zobrazí se informace s odkazem na nabídku.

### 4. O nás, kontakt a doručení – `o-nas.html`

- **Úvodní pruh** s gradientem.
- **Příběh pizzerie** s citací (`blockquote` + `cite`) a čísly (`dl`).
- **Kontakt** (`#kontakt`): adresa v elementu `address` a tabulka otevírací doby.
- **Doručení** (`#doruceni`): rozvoz kurýrem, osobní odběr, catering a mapa s polohou pizzerie (`figure`).

## JavaScript

Web je postaven tak, aby obsah a vzhled zajišťovalo HTML a CSS. JavaScript (`js/main.js`, bez knihoven) přidává jen chování:

| Funkce | Popis |
|---|---|
| Filtr nabídky | tlačítka s `aria-pressed` skrývají pizzy, které nepatří do zvolené kategorie |
| Detail pizzy | data všech pizz jsou v objektu `PIZZAS`, stránka se vyplní podle `?pizza=` v adrese |
| Výpočet ceny | cena = základ + rozdíl za velikost + přísady navíc, krát počet kusů |
| Košík | položky se ukládají do `localStorage`, takže vydrží i po zavření prohlížeče; počet kusů v hlavičce se aktualizuje na všech stránkách |
| Slevový kód | kód `PIZZA20` odečte 20 % z mezisoučtu |
| Validace formuláře | viz níže |
| Odeslání objednávky | protože web nemá server, objednávka se „odešle“ zobrazením potvrzení s číslem objednávky a vyprázdněním košíku |

### Validace objednávkového formuláře

Formulář používá HTML5 atributy (`required`, `type="email"`, `type="tel"`, `pattern`, `minlength`) a vlastní zobrazení chyb v JavaScriptu (`novalidate` vypíná výchozí bubliny prohlížeče):

| Pole | Pravidlo |
|---|---|
| Jméno a příjmení | povinné, alespoň 3 znaky |
| Telefon | povinný, formát `+420 777 123 456` (předvolba a mezery jsou nepovinné) |
| E-mail | povinný, platná e-mailová adresa |
| Ulice a číslo popisné | povinné při rozvozu, musí obsahovat číslo |
| Město | povinné při rozvozu |
| PSČ | povinné při rozvozu, 5 číslic (`530 02` nebo `53002`) |
| Souhlas s podmínkami | povinný |

Chyba se zobrazí pod polem po jeho opuštění nebo při pokusu o odeslání. Pole se zvýrazní červeně (`aria-invalid="true"`), text chyby je s polem propojen přes `aria-describedby` a kurzor se přesune na první chybné pole.

## Responzivita a breakpointy

Styly jsou psané přístupem **mobile-first**: základní CSS platí pro telefony a pro větší obrazovky se přidávají pravidla v `@media (min-width: …)`.

| Breakpoint | Zařízení | Hlavní změny |
|---|---|---|
| základ (< 576 px) | malé telefony | vše v jednom sloupci, navigace jako vodorovně posuvný pruh, košík jako karty |
| 576 px | velké telefony | 2 sloupce produktů a výhod, formulář ve 2 sloupcích, patička ve 2 sloupcích |
| 768 px | tablety | navigace v řádku s logem, úvod a detail pizzy ve 2 sloupcích, košík jako tabulka |
| 1024 px | notebooky | 3 sloupce produktů, souhrn košíku v postranním sloupci, patička ve 4 sloupcích |
| 1280 px | velké monitory | 4 sloupce produktů, větší písmo |

Další techniky: plynulá velikost nadpisů přes `clamp()`, mřížky v CSS Grid (`repeat()`, `minmax()`, `auto-fill`) a Flexboxu, obrázky s `max-width: 100%` a s atributy `width` a `height`, `loading="lazy"`, respektování `prefers-reduced-motion` a tiskový styl `@media print`.

## Sémantika HTML a přístupnost

- Každá stránka má `lang="cs"`, `meta viewport`, výstižný `title` a `meta description`.
- Struktura: `header` → `nav` → `main` → `footer`, obsah je rozdělen do `section` a `article` s nadpisy.
- Na každé stránce je jeden `h1`, pod ním `h2` a `h3`.
- Odkaz *Přeskočit na obsah* pro ovládání klávesnicí.
- Formuláře: `label` propojený s polem přes `for`/`id`, skupiny polí ve `fieldset` + `legend`.
- Tabulky mají `caption`, `thead`, `tbody` a `th` se `scope`.
- Ceny jsou ve značce `data` nebo `output`.
- Navigace mají popisky `aria-label`, hlášky o přidání do košíku a o chybách jsou v oblastech `role="status"` / `role="alert"`.
- Dekorativní obrázky mají prázdný `alt=""`, obsahové obrázky popisný `alt`.
- Viditelný `:focus-visible` pro ovládání klávesnicí.

## Grafický návrh

Vizuální styl vychází z italské kuchyně: teplé krémové pozadí, rajčatově červená a bazalkově zelená.

| Barva | Hodnota | Použití |
|---|---|---|
| Rajčatová červená | `#c8361d` | hlavní akcent, tlačítka, ceny |
| Bazalková zelená | `#2f6b3a` | vybrané volby, štítky |
| Krémová | `#fbf5ec` | pozadí stránky |
| Písková | `#f3e7d3` | střídání sekcí |
| Sýrová žlutá | `#f6d77e` | štítky, počet v košíku |
| Tmavě hnědá | `#2a1a12` | text, patička |

**Písma:** *Playfair Display* na nadpisy a *Inter* na text (Google Fonts, se systémovými záložními písmy).

**Ilustrace:** pizzy, logo i mapa jsou vlastní vektorové ilustrace ve formátu SVG.

## Organizace CSS

Styly jsou rozdělené do menších souborů podle toho, kde se používají. Každá stránka načítá jen to, co potřebuje:

| Soubor | Obsah | Používá |
|---|---|---|
| `base.css` | proměnné (`:root`), reset, typografie, tlačítka, štítky, sekce, drobečková navigace | všechny stránky |
| `header.css` | hlavička, logo, navigace, odkaz do košíku | všechny stránky |
| `footer.css` | patička | všechny stránky |
| `forms.css` | formulářová pole, výběrové dlaždice, chybové hlášky | detail, košík |
| `menu.css` | úvod, výhody, filtr, karty pizz | `index.html` |
| `detail.css` | obrázek, parametry, pruh s cenou, alergeny | `detail.html` |
| `cart.css` | kroky, tabulka, souhrn, objednávka, potvrzení | `kosik.html` |
| `about.css` | příběh, kontakt, doručení, mapa | `o-nas.html` |

Každý soubor má své media queries (breakpointy) přímo u sebe, takže responzivní úpravy komponenty jsou na jednom místě. Barvy, písma, zaoblení a stíny jsou v proměnných v `base.css`.

Názvy tříd vycházejí z metodiky BEM (`blok__prvek--modifikátor`), např. `.pizza-card__img`, `.btn--primary`.

## Validace

Validitu kódu lze ověřit nástroji W3C:

- HTML: <https://validator.w3.org/> – nahrát jednotlivé stránky přes *Validate by File Upload*,
- CSS: <https://jigsaw.w3.org/css-validator/> – nahrát jednotlivé soubory ze složky `css/`.

## Použité technologie

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox, media queries)
- JavaScript (ES6, bez knihoven)
- SVG
- Google Fonts
- Git a GitHub

## Autor

**Jméno Příjmení**
Univerzita Pardubice, Fakulta elektrotechniky a informatiky
Akademický rok 2026/2027

Obsah webu (ceny, adresa, kontakty) je smyšlený a slouží pouze pro účely semestrální práce.
