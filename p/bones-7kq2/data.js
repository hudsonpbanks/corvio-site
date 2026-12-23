// k: key, n: name, p: price, t: types, i: photo, i2: hover photo, d: details, big: large tile
const ITEMS = [
 {k:'opal',n:'Black opal triplet pendant',p:75,t:['Pendants'],i:'opal-pendant',i2:'opal-pendant-2',big:1,a:'Banded opal pendant with a gold fan-shaped base on a braided cord',d:'Black opal triplet set in an artisan 10K gold-plated bezel with a tribal-inspired shape.'},
 {k:'cowrie',n:'Opal and cowrie shell earrings',p:125,t:['Earrings'],i:'cowrie-earrings',i2:'cowrie-earrings-2',a:'Long earrings with a green banded stone and a gold cowrie shell',d:'Opal triplets paired with gold-plated cowrie shells.'},
 {k:'ginkgo',n:'Jade ginkgo leaf earrings',p:125,t:['Earrings'],i:'ginkgo-earrings',a:'Two gold ginkgo leaf earrings with round jade and faceted pink stones',d:'Gold-plated brass ginkgo leaves with jade and gemstone accents, on smooth posts.'},
 {k:'amber',n:'Baltic amber necklace',p:100,t:['Necklaces'],i:'amber',a:'Teardrop amber pendant glowing against a stone',d:'Genuine Baltic amber with gold-plated metalwork.'},
 {k:'garnetring',n:'Square garnet cocktail ring',p:75,t:['Rings'],i:'garnet-ring',a:'Man in a black suit wearing a square red garnet ring',d:'Deep crimson square-cut garnet set in gold. Size 8.5.'},
 {k:'aqua',n:'Aqua opal flower necklace',p:250,t:['Necklaces'],i:'aqua-opal',big:1,a:'Gold flower necklace with an aqua opal in the middle of each flower',d:'Aqua opals and faceted moissanite accents in a gold floral setting.'},
 {k:'starburst',n:'Radiant-cut starburst pendant',p:100,t:['Pendants'],i:'starburst',a:'Gold sunburst pendant with a white stone, held up by a hand',d:'10 carat radiant-cut moissanite, graded VVS1, in a brushed rose gold bezel.'},
 {k:'coral',n:'Moroccan coral bead necklace',p:100,t:['Necklaces','Vintage'],i:'coral-necklace',a:'Woman in red wearing a coral bead necklace with a square turquoise amulet',d:'Vintage turquoise and coral beads with a handmade Moroccan amulet. One loop is loose and can be fixed.'},
 {k:'lapis',n:'Lapis perfume bottle necklace',p:50,t:['Necklaces'],i:'lapis',a:'Woman wearing a blue lapis heart necklace',d:'A 2-inch heart carved from lapis lazuli that opens to hold perfume, on a 20-inch copper chain. Comes in its original box.'},
 {k:'conch',n:'Conch shell and pearl necklace',p:300,t:['Necklaces'],i:'conch-necklace',a:'Woman wearing a gold necklace with an amber-colored center stone and a gold drop',d:'Conch shell, cultured pearl and faceted moissanite, made by hand.'},
 {k:'bib',n:'Ginkgo leaf bib necklace',p:350,t:['Necklaces'],i:'ginkgo-bib',a:'Gold ginkgo leaf bib necklace with green, blue and magenta stones',d:'Custom gold-plated ginkgo leaves with a column of gemstones.'},
 {k:'ethiopian',n:'Ethiopian opal necklace',p:100,t:['Necklaces'],i:'ethiopian-opal',a:'Woman holding a strand of glowing Ethiopian opals',d:'Fiery Ethiopian opals that change color as you turn them. A 14-inch choker with sterling silver chain added to reach 18 inches.'},
 {k:'lotus',n:'Repurposed African lotus pendant',p:50,t:['Pendants','Vintage'],i:'lotus-pendant',a:'Gold lotus pendant hanging against patterned tile',d:'A vintage lotus pendant handcrafted from reclaimed materials, on a 38-inch length.'},
 {k:'benamun',n:'Ben-Amun seashell necklace',p:150,t:['Necklaces','Vintage'],i:'ben-amun',a:'Woman wearing layered black beads with a large silver shell pendant',d:'A vintage necklace from the Ben-Amun design house, with a seashell pendant.'},
 {k:'garnet',n:'Graduated garnet necklace',p:100,t:['Necklaces'],i:'garnet-necklace',hide:1,a:'Woman wearing a red garnet bead necklace with a blue accent stone',d:'16 inches of hand-selected garnet beads with a blue accent stone.'},
 {k:'tahitian',n:'Tahitian pearl pendant',p:75,t:['Pendants'],i:'tahitian-pearl',hide:1,a:'Black and grey pearl pendant on a silver chain',d:'An 8mm black and grey Tahitian pearl pendant.'},
 {k:'pearl',n:'Black pearl nest pendant',p:50,t:['Pendants'],i:'black-pearl',hide:1,a:'Woman wearing a black pearl necklace with a gold nest pendant',d:'A 6mm black cultured pearl in a gold-plated nest.'},
];
// c: section colour behind each stone
const STONES = [
 {n:'Opal',k:'opal',i:'opal-pendant-2',c:'#1d2a4d',s:'It shows a different color each time it moves.'},
 {n:'Lapis',k:'lapis',c:'#14235e',s:'Deep blue with flecks of golden pyrite.'},
 {n:'Garnet',k:'garnet',c:'#4d0b1c',s:'Crimson that gets richer toward the center.'},
 {n:'Jade',k:'ginkgo',c:'#0c3a2d',s:'Set here in ginkgo leaves, a symbol of resilience.'},
 {n:'Amber',k:'amber',c:'#5b2606',s:'Tree resin, hardened over millions of years.'},
 {n:'Pearl',k:'tahitian',c:'#2f3136',s:'Tahitian pearl, in natural black and grey.'},
 {n:'Moissanite',k:'starburst',c:'#34304a',s:'Cut to throw light back at every angle.'},
];
