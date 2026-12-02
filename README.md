# kkonowalik.github.io

Personal website of **Kamil Konowalik**, botanist and evolutionary biologist at the
Wrocław University of Environmental and Life Sciences (Poland):
<https://kkonowalik.github.io>

## Structure

| File | What it is |
|------|------------|
| `index.html` | Main page (English – the reference version) |
| `index_PL.html`, `index_ES.html`, `index_CN.html` | Polish, Spanish and Chinese versions |
| `publications.js` | **The publication list – edit papers here only**; all language versions read it |
| `daisy.html` | Project page: round-leaved oxeye daisy (*Leucanthemum rotundifolium*) |
| `achillea.html` | Student project page: yarrow (*Achillea millefolium*) in the Karkonosze |
| `css/scrolling-nav.css` | Shared styles |
| `js/` | Menu scrolling, publication rendering and the cookie notice |
| `img/` | Figures for the project pages |

## Adding a publication

Open `publications.js`, copy one `<li data-doi="...">...</li>` entry to the top of the
right list and edit it. The Altmetric, PlumX and scite badges are added automatically
from the `data-doi` value.

## Credits

Built on the [Start Bootstrap – Scrolling Nav](https://startbootstrap.com/templates/scrolling-nav/)
template (MIT licence). Figures on the project pages come from the cited open-access
articles and are used under their Creative Commons licences.
