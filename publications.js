/* =====================================================================
   publications.js  --  THE ONLY PLACE WHERE PUBLICATIONS ARE EDITED
   =====================================================================
   All language versions of the website (index.html, index_PL.html,
   index_ES.html, index_CN.html) read their publication lists from this
   file, so a new paper only has to be added once.

   HOW TO ADD A PAPER
   Copy one <li ...>...</li> entry, paste it at the top of the right list
   and edit it. Keep the newest papers first.

     <li data-doi="10.xxxx/xxxxx">Authors, <b>Konowalik, K.</b>, 2026.
     <big>Title.</big> Journal 1, 1-10.
     <a href="https://doi.org/10.xxxx/xxxxx" target="_blank">https://doi.org/10.xxxx/xxxxx</a></li>

   - data-doi="..." (the DOI without https://doi.org/) automatically adds
     the Altmetric, PlumX and scite badges. Leave it out if there is no DOI.
   - Preprint status (translated automatically on every page):
       <span class="pub-status" data-status="published">Journal name</span>
       <span class="pub-status" data-status="not-yet"></span>
   - Everything between the ` back-ticks is normal HTML. Do not use the
     ` character inside an entry.
   ===================================================================== */

var PUBLICATIONS = {};

/* ---- Journal articles --------------------------------------------- */
PUBLICATIONS.articles = `
<li data-doi="10.1002/tax.70236">Oyebanji, O. O., Andriamanohera, M. A., Loeuille, B., Mandel, J. R., Bonifacino, J. M., Heiden, G., Diazgranados, M., Ackerfield, J., Lichter-Marck, I. H., Moore, A. J., Oberprieler, C., Siniscalchi, C. M., Hoag, C., Szubryt, M. B., Ávila, F. A., Phelan, N., Manzano, S., Woudstra, Y., Schmidt-Lebuhn, A. N., Terrazas, T., Martínez-Quezada, D. M., Rojas-Leal, A., Sharma, J., Schilling, E., Koekomoer, M., Bergh, N., Anzuinelli, M., Ferreira, P. L., Moore-Pollard, E., Amorim, V. O., <b>Konowalik, K.</b>, Baldwin, B., Remor, D., Hinojosa-Espinosa, O., Bueno, V. R., Fernandes, F., Gostel, M. R., 2026. <big>Report from Digital Frontiers 2026: Transforming Research and Training in Synantherology.</big> TAXON, 75(5), e70236. <a href="https://doi.org/10.1002/tax.70236" target="_blank">https://doi.org/10.1002/tax.70236</a></li>

<li data-doi="10.1525/elementa.2025.00043">Olesik, B., Łuczak, O., Pacek, P., Godlewski, W., Ryczek, J., Skorus, A., Nawrot, J., Pawelec, Ł., <b>Konowalik, K.</b>, Wierzcholska, S., 2026. <big>Changes in chlorophyll content and genome size in synanthropic and natural populations of <i>Achillea millefolium</i> agg. (Asteraceae) along an elevational gradient in the Karkonosze Mts (Central Europe) </big> Elementa: Science of the Anthropocene 14 (1): 00043. <a href="https://doi.org/10.1525/elementa.2025.00043" target="_blank">https://doi.org/10.1525/elementa.2025.00043</a></li>

<li data-doi="10.1093/aob/mcag164">Villhauer, H., Hellwig, T., Labarosa, S. J., Metzger, S., Moore, J., Wysocki, A., Straube, H., Blume, D. V. M., Straube, J., Durka, W., Brankov, M., <b>Konowalik, K.</b>, Lexa, M., Kheloufi, A., Mansouri, L. M., Blanco Moreno, J. M., Neira, P., Torra, J., Royo-Esnal, A., da Silva, L. P., Santi, F., Zarantonello, A. E., Rodríguez-García, E., Romeralo, C., Hampe, A., Manzanares-Vázquez, V., Myśliwy, M., Bomanowska, A., Kaczmarek, K., Kolanowska, M., Rewicz, A., Nikolić, N., Mudrák, O., Nobis, M., Nobis, A., Radak, B., Ilić, M., Baranow, P., Nowak, S., Nosalewicz, A., Krzemińska, I., Backhaus, A. E., Szitár, K., Einspanier, S., Pincebourde, S., Leclerc, M., Wagner, M., Mitschunas, N., Bignon, A., Sahri, A., Saatkamp, A., Drouzas, A. D., Kopriva, S., von Korff, M., Bucharova, A., 2026. <big>Climate-driven in-situ trait variation in an annual ruderal grass across Europe</big>. Annals of Botany mcag164. <a href="https://doi.org/10.1093/aob/mcag164" target="_blank">https://doi.org/10.1093/aob/mcag164</a></li>

<li data-doi="10.1016/j.fecs.2025.100373">Wysocki, A., Wierzcholska, S., Proćków, J., <b>Konowalik, K.</b>, 2025. <big>Effects of forest management and habitat continuity on the genetic structure and ecological corridors of target epiphytic moss species: A landscape genetic study of <i>Dicranum viride</i></big>. Forest Ecosystems 100373. <a href="https://doi.org/10.1016/j.fecs.2025.100373" target="_blank">https://doi.org/10.1016/j.fecs.2025.100373</a></li>

<li data-doi="10.1111/jbi.15158"><b>Konowalik K.</b>, Łuczak, O., 2025. <big>From Genes to Shapes: Exploring Local Adaptation in Carpathian Ox-Eye Daisies.</big> Journal of Biogeography, e15158 <a href="https://doi.org/10.1111/jbi.15158" target="_blank">https://doi.org/10.1111/jbi.15158</a></li>

<li data-doi="10.1111/mec.17581"><b>Konowalik K.</b>, Tomasello, S., Urbaniak, J., 2025. <big>Genetic Diversity and Ecogeographical Niche Overlap Among Hybridising Ox-Eye Daisies (<i>Leucanthemum</i>, Asteraceae) in the Carpathian Mountains: The Impact of Anthropogenic Disturbances.</big> Molecular Ecology 34, e17581 <a href="https://doi.org/10.1111/mec.17581" target="_blank">https://doi.org/10.1111/mec.17581</a></li>

<li data-doi="10.12657/denbio.092.002">Wysocki, A., Olesik B., Proćków J., <b>Konowalik K.</b>, Wierzcholska S., 2024. <big>The role of phorophyte species and interspecific interactions in co-occurrence patterns of the primeval forest relict <i>Dicranum viride</i>.</big> Dendrobiology 92, 32-44 <a href="https://www.idpan.poznan.pl/en-us/vol-92/92-32-44" target="_blank">https://doi.org/10.12657/denbio.092.002</a></li>

<li data-doi="10.1038/s41598-024-69041-y">Wysocki, A., Wierzcholska, S., Proćków, J., <b>Konowalik, K.</b>, 2024. <big>Host tree availability shapes potential distribution of a target epiphytic moss species more than direct climate effects.</big> Scientific Reports 14, 18388. <a href="https://doi.org/10.1038/s41598-024-69041-y" target="_blank">https://doi.org/10.1038/s41598-024-69041-y</a></li>

<li data-doi="10.1016/j.foreco.2023.121303">Wysocki, A., Czortek, P., <b>Konowalik, K.</b>, Proćków, J., Wierzcholska, S., 2023. <big>Opposite effects of host tree species on the realised niche of <i>Dicranum viride</i> – A model species belonging to the group of endangered epiphytes.</big> Forest Ecology and Management 545, 121303. <a href="https://doi.org/10.1016/j.foreco.2023.121303" target="_blank">https://doi.org/10.1016/j.foreco.2023.121303</a></li>

<li data-doi="10.1038/s41598-022-19619-1"><b>Konowalik, K.</b>, 2022. <big>Phylogeography and colonization pattern of subendemic round-leaved oxeye daisy from the Dinarides to the Carpathians.</big> Scientific Reports 12, 16443. <a href="https://doi.org/10.1038/s41598-022-19619-1" target="_blank">https://doi.org/10.1038/s41598-022-19619-1</a></li>

<li data-doi="10.1038/s41598-022-18218-4">Kolanowska, M., Tsiftsis, S., Dudek, M., <b>Konowalik, K.</b>, Baranow, P., 2022. <big> Niche conservatism and evolution of climatic tolerance in the Neotropical orchid genera <i>Sobralia</i> and <i>Brasolia</i> (Orchidaceae).</big> Scientific Reports 12, 13936. <a href="https://doi.org/10.1038/s41598-022-18218-4" target="_blank">https://doi.org/10.1038/s41598-022-18218-4</a></li>

<li data-doi="10.5735/085.059.0131">Oreizi E., Negaresh K., Rahiminejad M.R., <b>Konowalik K.</b>, 2022. <big> <i>Centaurea daneshvarii</i> (Asteraceae, Cardueae), a new species from Kermanshah Province, W Iran. </big> Annales Botanici Fennici 59 (1): 201–205. <a href="https://doi.org/10.5735/085.059.0131" target="_blank">https://doi.org/10.5735/085.059.0131</a> ; <a href="https://www.annbot.net/shared/PDF/anb59/anb59-201.epub" target="_blank">epub here</a></li>

<li data-doi="10.3897/phytokeys.202.80554">Fu, Z., Liu, X., Zhen, A., Zhu, X., <b>Konowalik, K.</b>, Ma, Y., Li, P., 2022. <big> <i>Chrysanthemum dabieshanense</i>, a new name for <i>Chrysanthemum vestitum</i> var. <i>latifolium</i> (Asteraceae, Anthemideae). </big> PhytoKeys 202, 45–52. <a href="https://doi.org/10.3897/phytokeys.202.80554" target="_blank">https://doi.org/10.3897/phytokeys.202.80554</a></li>

<li data-doi="10.1093/aob/mcac059">Xia, M., Cai, M., Comes, H.P., Zheng, L., Ohi-Toma, T., Lee, J., Qi, Z., <b>Konowalik, K.</b>, Li, P., Cameron, K.M., Fu, C., 2022. <big> An overlooked dispersal route of Cardueae (Asteraceae) from the Mediterranean to East Asia revealed by phylogenomic and biogeographic analyses of Atractylodes. </big> Annals of Botany 130(1), 53-64. <a href="https://doi.org/10.1093/aob/mcac059" target="_blank">https://doi.org/10.1093/aob/mcac059</a></li>

<li data-doi="10.1007/s11033-021-06590-9">Liu, L., Low, S.L., Sakaguchi, S., Feng, Y., Ge, B., <b>Konowalik, K.</b>, Li, P., 2021. <big> Development of nuclear and chloroplast polymorphic microsatellites for <i>Crossostephium chinense</i> (Asteraceae).</big> Molecular Biology Reports 48, 6259–6267. <a href="https://doi.org/10.1007/s11033-021-06590-9" target="_blank">https://doi.org/10.1007/s11033-021-06590-9</a></li>

<li data-doi="10.5735/085.058.0416">Liu Z.H., Low S.L., Cai M.Q., Ru Y.L., <b>Konowalik K.</b> & Li P., 2021. <big> Complete plastome of <i>Carlina acaulis</i> and implications on systematics of the tribe Cardueae (Asteraceae).</big> Annales Botanici Fennici 58 (4-6), 313–322. <a href="https://doi.org/10.5735/085.058.0416" target="_blank">https://doi.org/10.5735/085.058.0416</a></li>

<li data-doi="10.1016/j.scitotenv.2021.148850">Kolanowska M., Michalska E., <b>Konowalik K.</b>, 2021. <big>The impact of global warming on the niches and pollinator availability of sexually deceptive orchid with a single pollen vector.</big> Science of The Total Environment 795, 148850. <a href="https://doi.org/10.1016/j.scitotenv.2021.148850" target="_blank">https://doi.org/10.1016/j.scitotenv.2021.148850</a></li>

<li data-doi="10.1038/s41598-020-80062-1"><b>Konowalik, K.</b>, Nosol, A., 2021. <big>Evaluation metrics and validation of presence-only species distribution models based on distributional maps with varying coverage.</big> Scientific Reports 11, 1482. <a href="https://doi.org/10.1038/s41598-020-80062-1" target="_blank">https://doi.org/10.1038/s41598-020-80062-1</a><br><small data-i18n="preenm"></small></li>

<li data-doi="10.3897/phytokeys.161.53384">Tomasello, S., <b>Konowalik, K.</b>, 2020. <big>On the <i>Leucanthemopsis alpina</i> (L.) Heywood growing in the Illyrian region.</big> PhytoKeys 161, 27–40. <a href="https://doi.org/10.3897/phytokeys.161.53384" target="_blank">https://doi.org/10.3897/phytokeys.161.53384</a></li>

<li data-doi="10.1007/s11252-019-00912-3">Konowalik, A., Najbar, A., <b>Konowalik, K.</b>, Dylewski, Ł., Frydlewicz, M., Kisiel, P., Starzecka, A., Zaleśna, A., Kolenda, K., 2020. <big>Amphibians in an urban environment: a case study from a central European city (Wrocław, Poland).</big> Urban Ecosyst 23, 235–243. <a href="https://doi.org/10.1007/s11252-019-00912-3" target="_blank">https://doi.org/10.1007/s11252-019-00912-3</a></li>

<li data-doi="10.1007/s10113-019-01573-w">Proćków, M., <b>Konowalik, K.</b>, Proćków, J., 2019. <big>Contrasting effects of climate change on the European and global potential distributions of two Mediterranean helicoid terrestrial gastropods.</big> Reg Environ Change 19, 2637–2650. <a href="https://doi.org/10.1007/s10113-019-01573-w" target="_blank">https://doi.org/10.1007/s10113-019-01573-w</a></li>

<li data-doi="10.7717/peerj.6107"><b>Konowalik, K.</b>, Kolanowska, M., 2018. <big>Climatic niche shift and possible future spread of the invasive South African Orchid <i>Disa bracteata</i> in Australia and adjacent areas.</big> PeerJ 6, e6107. <a href="https://doi.org/10.7717/peerj.6107" target="_blank">https://doi.org/10.7717/peerj.6107</a></li>

<li data-doi="10.1007/s00606-018-1537-9">Oberprieler, C., <b>Konowalik, K.</b>, Fackelmann, A., Vogt, R., 2018. <big>Polyploid speciation across a suture zone: phylogeography and species delimitation in S French <i>Leucanthemum</i> Mill. representatives (Compositae–Anthemideae).</big> Plant Syst Evol 304, 1141–1155. <a href="https://doi.org/10.1007/s00606-018-1537-9" target="_blank">https://doi.org/10.1007/s00606-018-1537-9</a></li>

<li data-doi="10.3372/wi.48.48204">Vogt, R., <b>Konowalik, K.</b>, Oberprieler, C., 2018. <big>Karyological analysis reveals two new polyploid marguerite taxa (<i>Leucanthemum</i>, Compositae–Anthemideae) in S France and NW Italy.</big> Willdenowia 48, 221–226. <a href="https://doi.org/10.3372/wi.48.48204" target="_blank">https://doi.org/10.3372/wi.48.48204</a></li>

<li data-doi="10.1371/journal.pone.0182793"><b>Konowalik, K.</b>, Proćków, M., Proćków, J., Aug. 2017. <big>Climatic niche of <i>Selinum alatum</i> (Apiaceae, Selineae), a new invasive plant species in Central Europe and its alterations according to the climate change scenarios: Are the European mountains threatened by invasion?</big> PLOS ONE 12 (8), e0182793+. <a href="https://doi.org/10.1371/journal.pone.0182793" target="_blank">https://doi.org/10.1371/journal.pone.0182793</a></li>

<li data-doi="10.1111/2041-210X.12694">Oberprieler, C., Wagner, F., Tomasello, S., <b>Konowalik, K.</b>, Jul. 2017. <big>A permutation approach for inferring species networks from gene trees in polyploid complexes by minimising deep coalescences.</big> Methods Ecol Evol 8 (7), 835-849. <a href="https://doi.org/10.1111/2041-210X.12694" target="_blank">https://doi.org/10.1111/2041-210X.12694</a></li>

<li data-doi="10.7717/peerj.3328">Kolanowska, M., Grochocka, E., <b>Konowalik, K.</b>, May 2017. <big>Phylogenetic climatic niche conservatism and evolution of climatic suitability in Neotropical Angraecinae (Vandeae, Orchidaceae) and their closest African relatives.</big> PeerJ 5:e3328. <a href="https://doi.org/10.7717/peerj.3328" target="_blank">https://doi.org/10.7717/peerj.3328</a></li>

<li data-doi="10.1002/ecs2.1460">Stutz, S., Hinz, H. L., <b>Konowalik, K.</b>, Müller-Schärer, H., Oberprieler, C., Schaffner, U., Sep. 2016. <big>Ploidy level in the genus <i>Leucanthemum</i> correlates with resistance to a specialist herbivore.</big> Ecosphere 7 (9):e01460. <a href="https://doi.org/10.1002/ecs2.1460" target="_blank">https://doi.org/10.1002/ecs2.1460</a></li>

<li data-doi="10.7717/peerj.2384">Kolanowska, M., Mystkowska, K., Kras, M., Dudek, M., <b>Konowalik, K.</b>, Aug. 2016. <big>Evolution of the climatic tolerance and postglacial range changes of the most primitive orchids (Apostasioideae) within Sundaland, Wallacea and Sahul.</big> PeerJ 4, e2384+. <a href="https://doi.org/10.7717/peerj.2384" target="_blank">https://doi.org/10.7717/peerj.2384</a></li>

<li data-doi="10.1016/j.ympev.2015.06.003"><b>Konowalik, K.</b>, Wagner, F., Tomasello, S., Vogt, R., Oberprieler, C., 2015. <big>Detecting reticulate relationships among diploid <i>Leucanthemum</i> Mill. (Compositae, Anthemideae) taxa using multilocus species tree reconstruction methods and AFLP fingerprinting.</big> Molecular Phylogenetics and Evolution 92, 308-328. <a href="https://doi.org/10.1016/j.ympev.2015.06.003" target="_blank">https://doi.org/10.1016/j.ympev.2015.06.003</a></li>

<li data-doi="10.1111/btp.12089">Kolanowska, M., <b>Konowalik, K.</b>, 2014. <big>Niche Conservatism and Future Changes in the Potential Area Coverage of <i>Arundina graminifolia</i>, an Invasive Orchid Species from Southeast Asia.</big> Biotropica 46 (2), 157-165. <a href="https://doi.org/10.1111/btp.12089" target="_blank">https://doi.org/10.1111/btp.12089</a></li>

<li data-doi="10.1016/j.ympev.2013.10.013">Oberprieler, C., Greiner, R., <b>Konowalik, K.</b>, Vogt, R., 2014. <big>The reticulate evolutionary history of the polyploid NW iberian <i>Leucanthemum pluriflorum</i> clan (Compositae, Anthemideae) as inferred from nrDNA ETS sequence diversity and eco-climatological niche-modelling.</big> Molecular Phylogenetics and Evolution 70, 478-491. <a href="https://doi.org/10.1016/j.ympev.2013.10.013" target="_blank">https://doi.org/10.1016/j.ympev.2013.10.013</a></li>

<li data-doi="10.1016/j.flora.2012.09.012">Oberprieler, C., <b>Konowalik, K.</b>, Altpeter, S., Siegert, E., Lo Presti, R. M., Greiner, R., Vogt, R., 2012. <big>Filling of eco-climatological niches in a polyploid complex ? a case study in the plant genus <i>Leucanthemum</i> Mill. (Compositae, Anthemideae) from the Iberian Peninsula.</big> Flora - Morphology, Distribution, Functional Ecology of Plants 207 (12), 862-867. <a href="https://doi.org/10.1016/j.flora.2012.09.012" target="_blank">https://doi.org/10.1016/j.flora.2012.09.012</a></li>

<li data-doi="10.1007/s00606-012-0639-z"><b>Konowalik, K.</b>, Kreitschitz, A., 2012. <big>Morphological and anatomical characteristics of <i>Artemisia absinthium</i> var. <i>absinthium</i> and its polish endemic variety <i>A. absinthium</i> var. <i>calcigena</i>.</big> Plant Systematics and Evolution 298 (7), 1325-1336. <a href="https://doi.org/10.1007/s00606-012-0639-z" target="_blank">https://doi.org/10.1007/s00606-012-0639-z</a></li>

<li data-doi="10.5735/085.047.0607"><b>Konowalik, K.</b>, Garcia, S., Pellicer, J., Kreitschitz, A., Vallés, J., 2010. <big>Cytogenetic characterisation of <i>Artemisia absinthium</i> (Asteraceae, Anthemideae) and its polish endemic var. calcigena.</big> Annales Botanici Fennici 47 (6), 477-488. <a href="https://doi.org/10.5735/085.047.0607" target="_blank">https://doi.org/10.5735/085.047.0607</a></li>
`;

/* ---- Other publications ----------------------------------------- */
PUBLICATIONS.other = `
<li>Kolenda, K., Kisiel, P., Konieczny, K., Kuśmierek, N., Starzecka, A., <b>Konowalik, K.</b>, 2020. <big>Nowe dane o występowaniu traszki górskiej <i>Ichthyosaura alpestris</i> w północno-wschodniej części Dolnego Śląska / New data on the occurrence of the Alpine newt <i>Ichthyosaura alpestris</i> in the north-eastern part of Lower Silesia.</big> Chrońmy Przyrodę Ojczystą, vol. 75, no. 6, 2019, pp. 459-469. <span data-i18n="in-polish"></span> <a href="https://www.researchgate.net/publication/340137267_Nowe_dane_o_wystepowaniu_traszki_gorskiej_Ichthyosaura_alpestris_w_polnocno-wschodniej_czesci_Dolnego_Slaska_New_data_on_the_occurrence_of_the_Alpine_newt_Ichthyosaura_alpestris_in_the_north-eastern_p" target="_blank"><span data-i18n="researchgate"></span></a></li>

<li>Najbar, A., Konowalik, A., Frydlewicz, M., Kisiel, P., Kolenda, K., <b>Konowalik, K.</b>, Starzecka, A., Zaleśna, A., 2019. <big>Płazy miasta Wrocławia–zagrożenia i zalecenia ochronne. / Amphibians of the city of Wrocław - threats and recommendations for conservation.</big> Chrońmy Przyrodę Ojczystą, vol. 75, no. 2, pp. 98-112. <span data-i18n="in-polish"></span> <a href="https://www.researchgate.net/publication/334282704_Plazy_miasta_Wroclawia_-_zagrozenia_i_zalecenia_ochronne_Amphibians_of_the_city_of_Wroclaw_-_threats_and_recommendations_for_conservation" target="_blank"><span data-i18n="researchgate"></span></a></li>
`;

/* ---- Preprints -------------------------------------------------- */
PUBLICATIONS.preprints = `
<li data-doi="10.64898/2026.01.19.700245">Villhauer, H., Hellwig, T., Labarosa, S. J., Moore, J., Wysocki, A., Straube, H., Durka, W., Brankov, M., <b>Konowalik, K.</b>, Blume, D. V. M., Kheloufi, A., Mansouri, L. M., Blanco Moreno, J. M., Neira, P., Torra, J., da Silva, L. P., Santi, F., Royo-Esnal, A., Rodríguez-García, E., Romeralo, C., Hampe, A., Manzanares-Vázquez, V., Myśliwy, M., Bomanowska, A., Straube, J., Nikolić, N., Kolanowska, M., Mudrák, O., Nobis, M., Rewicz, A., Metzger, S., Radak, B., Nowak, S., Nosalewicz, A., Backhaus, A. E., Szitár, K., Ilić, M., Einspanier, S., Krzemińska, I., Pincebourde, S., Kaczmarek, K., Baranow, P., Wagner, M., Mitschunas, N., Bignon, A., Sahri, A., Leclerc, M., Nobis, A., Saatkamp, A., Drouzas, A. D., Zarantonello, A. E., Lexa, M., Kopriva, S., von Korff, M., Bucharova, A., 2026. <big>Climate-driven in-situ trait variation in an annual ruderal grass across Europe</big> bioRxiv. <a href="https://doi.org/10.64898/2026.01.19.700245" target="_blank">https://doi.org/10.64898/2026.01.19.700245</a> <span class="pub-status" data-status="published"><a href="https://doi.org/10.1093/aob/mcag164" target="_blank">Annals of Botany</a></span></li>

<li data-doi="10.32942/X27931">Skorus, A., & <b>Konowalik, K.</b>, 2025. <big>Genetic Structure and Population Differentiation of <i>Chrysanthemum zawadzkii</i> in Its Isolated European Range.</big> EcoEvoRxiv, <a href="https://doi.org/10.32942/X27931" target="_blank">https://doi.org/10.32942/X27931</a> <span class="pub-status" data-status="not-yet"></span></li>

<li data-doi="10.21203/rs.3.rs-1184231/v1"><b>Konowalik, K.</b>, 2021/2022. <big>Phylogeography and colonization pattern of subendemic round-leaved oxeye daisy from the Dinarides to the Carpathians.</big> Research Square, <a href="https://doi.org/10.21203/rs.3.rs-1184231/v1" target="_blank">https://doi.org/10.21203/rs.3.rs-1184231/v1</a> <span class="pub-status" data-status="published">Scientific Reports</span></li>

<li data-doi="10.21203/rs.3.rs-280353/v1">Liu, L., Low, S.L., Feng, Y., Ge, B., <b>Konowalik, K.</b>, Li, P., 2021. <big>Development of Genomic Resources From <i>Crossostephium Chinense</i> (Asteraceae) Based on Genome Skimming Data.</big> Research Square, <a href="https://doi.org/10.21203/rs.3.rs-280353/v1" target="_blank">https://doi.org/10.21203/rs.3.rs-280353/v1</a> <span class="pub-status" data-status="published"><a href="https://doi.org/10.1007/s11033-021-06590-9" target="_blank">Molecular Biology Reports</a></span></li>
`;
