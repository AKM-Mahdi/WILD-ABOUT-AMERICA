# WILD-ABOUT-AMERICA


Open `index.html` in a browser. No build step, no libraries.

```
index.html      page markup (classes are camelCase)
css/style.css   all animations, hovers and mobile rules (commented)
js/main.js      sticky header, mobile menu, scroll reveal, count-up, Day Tour slider, photo strip loop, hero parallax
assets/         images
```

## What moves
- Hero: background slider (4 images) — cross-fade with slow zoom, auto-plays every 6s, arrows + progress bars; light parallax; title fades up on load; clouds drift.
- Header: turns into a dark glass bar after scrolling; nav links get a sliding underline.
- Sections: fade-up on scroll (staggered).
- Day Tour card: working slider — arrows, dots, autoplay every 5s, pauses on hover, swipe on mobile.
- Stats: numbers count up when they come into view.
- Photo strip: endless slow glide in 3D perspective, pauses on hover.
- Featured destinations: photos gently float.
- Hovers: lime buttons turn dark green, outline buttons fill, round arrow buttons rotate and turn lime, tour cards lift, footer links slide, social icons pop.
- Mobile: hamburger menu, smaller type, no horizontal scroll at 390px.
- Respects "reduce motion" settings.

## Using it in WordPress (Elementor)
1. **CSS** — paste `css/style.css` into **Appearance › Customize › Additional CSS**.
2. **JS** — add `js/main.js` in a footer code snippet (Elementor › Custom Code, location `</body> – End`, wrapped in `<script>…</script>`), or enqueue it in your child theme:
   ```php
   add_action('wp_enqueue_scripts', function () {
     wp_enqueue_script('wild-main', get_stylesheet_directory_uri() . '/js/main.js', [], '1.0', true);
   });
   ```
3. **Classes** — in each widget/container go to **Advanced › CSS Classes** and add the same class names used in `index.html`:
   - Header container: `siteHeader` · nav: `mainNav` · right side: `headerRight` · hamburger: `menuToggle`
   - Hero section: `heroSection` · background slider: `heroBg heroSlides` with one `heroSlide` per image (first one also `isActive`) + the `heroControls` block · hero text container: `heroIntro` · H1: `heroTitle`
   - Any container whose children should fade in on scroll: add the attribute `data-reveal` (Advanced › Attributes: `data-reveal|`)
   - Buttons: `btnPill` + `btnAccent` / `btnOutline` / `btnOutlineDark`
   - Link with round arrow: `arrowLink`, the circle inside: `arrowCircle`
   - Tour cards: `tourCard`, card image: `tourCardImg`
   - Stats numbers: `countUp` + attributes `data-to|60` and `data-suffix|+`
   - Floating photos: `floatCard` · cloud images: `cloudPuff`
4. **Day Tour slider** — keep the markup from `index.html` (`dayTourSlider` with `data-slides`, `slideStage`, `sliderPrev`, `sliderNext`, `slideText`, `slideTitle`, `slideSub`, `slidePrice`, `sliderDots`) in an HTML widget, and change the image URLs/text in `data-slides`.

Copy, prices, names and contact details are placeholders.
