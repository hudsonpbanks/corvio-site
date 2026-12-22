/* Corvio home. A small rule-based demo: no AI, no network, no storage. */
const TRADES = [
['plumber|plumbing|drain cleaner','We build your plumbing site. You own every pipe.','Drain clogged at 9 pm? They ask for a quote and it lands in your inbox.','plumbing'],
['electrician|electrical|electric company|sparky','We build your electrical site. You hold the switch.','Quote requests, photos of your jobs and your number, easy to find.','an electrician'],
['hvac|heating|heating and cooling|furnace|ac repair|air conditioning|heat pump','We build your HVAC site. You control the thermostat.','Furnace out, AC out, tune-up due. Each one gets a clear button.','HVAC'],
['roofer|roofing|roof','We build your roofing site. You own every shingle.','Photos of your roofs and a quote form that lands in your inbox.','roofing'],
['clean windows|wash windows|window cleaner|window cleaning|window washer|window washing','We build your window site. You own every pane.','A quote form for inside, outside, screens and tracks.','window cleaning'],
['cleaner|cleaning|house cleaner|house cleaning|maid|janitorial|pressure washing|power washing','We build your cleaning site. You keep the keys.','People pick a service, ask for a quote and you get the message.','cleaning'],
['landscaper|landscaping|lawn care|lawn mowing|gardener|gardening|lawn','We build your landscaping site. You own the whole yard.','Mowing, planting, cleanups. One page for each, one form for quotes.','landscaping'],
['painter|painting|house painter','We build your painting site. You pick every color.','Your best rooms up front and a quote form right under them.','painting'],
['contractor|construction|builder|remodeler|remodeling|home builder|general contractor|carpenter|carpentry|woodworker','We build your site. You build the rest.','Finished projects, big photos and one simple way to ask for a bid.','construction'],
['handyman|handywoman|home repair','We build your handyman site. You own every nut and bolt.','A plain list of what you fix and a fast way to ask.','a handyman'],
['mover|moving|moving company|junk removal','We build your moving site. You own the whole load.','From, to, date, how much stuff. The details land in your inbox.','moving'],
['pest control|exterminator|bug guy','We build your pest control site. Nobody bugs you for access.','Ants, mice, wasps. A page for each and a button to get help.','pest control'],
['mechanic|auto repair|car repair|auto shop|body shop|garage','We build your shop\'s site. You hold the keys.','What you fix, when you\'re open and how to drop the car off.','an auto shop'],
['detailer|detailing|car detailing|auto detailing|car wash','We build your detailing site. You own it, bumper to bumper.','Packages, photos and booking on one clean page.','detailing'],
['barber|barbershop|barber shop','We build your barbershop site. You own every chair.','Pick a barber, pick a time, booked in your own account.','a barbershop'],
['hairdresser|hair stylist|stylist|hair salon|salon|beauty salon|nail salon|nail tech|nails|esthetician|lash tech','We build your salon\'s site. You own every booking.','Your services, your hours and online booking in your own account.','a salon'],
['restaurant|diner|pizzeria|pizza place|pizza shop|food truck|caterer|catering|chef|bar|pub','We build your restaurant\'s site. You own the whole menu.','Out of the special? Type it and the menu changes.','a restaurant'],
['coffee shop|cafe|coffee|coffee roaster|tea shop','We build your coffee shop site. You own it to the last drop.','Hours, menu and directions, up before the first pour.','a coffee shop'],
['bakery|baker|bake shop|bagel shop|donut shop|cake decorator','We build your bakery\'s site. You keep the whole cake.','Today\'s menu, custom orders and your hours, all easy to change.','a bakery'],
['photographer|photography|videographer','We build your photo site. You own every frame.','Big pictures, little text and one clear way to book you.','photography'],
['personal trainer|trainer|gym|gym owner|fitness|fitness coach|yoga|yoga teacher|yoga studio|pilates|crossfit','We build your gym\'s site. You own every rep.','Class times, booking and payments in your own account.','fitness'],
['dentist|dental|dental office|orthodontist','We build your dental site. You own it, roots and all.','Hours, services, directions and a simple way to ask for a visit.','a dental office'],
['chiropractor|massage|massage therapist|spa|med spa|wellness','We build your studio\'s site. You own every booking.','Your services, your hours and online booking in your own account.','a wellness studio'],
['dog groomer|pet groomer|groomer|grooming|dog walker|dog walking|dog trainer|pet sitter|vet|veterinarian','We build your pet business a site. You hold the leash.','Services, photos of good dogs and a form for new clients.','a pet business'],
['realtor|real estate|real estate agent|estate agent|property manager','We build your real estate site. You hold the deed.','Your listings, your areas and your number on every page.','real estate'],
['florist|flower shop|flowers','We build your flower shop\'s site. You own every stem.','Bouquets, delivery days and orders for weddings.','a flower shop'],
['tattoo artist|tattoo shop|tattoo studio|tattoo|tattooist|piercer','We build your tattoo site. You own it for life.','Your art up front, then a clear way to ask about a piece.','a tattoo shop'],
['lawyer|attorney|law firm|accountant|bookkeeper|cpa|consultant|tax preparer','We build your firm\'s site. You own every word.','What you do, who you do it for and how to reach you.','your firm'],
['shop owner|store owner|shop|store|retail|boutique|clothing brand|clothing store|online store|gift shop|jeweler|jewelry|hat company','We build your store. You own every shelf.','Products, checkout and shipping, set up in your own account.','a store'],
['drywall|drywaller|plasterer|sheetrock','We build your drywall site. You own it, seams and all.','Before and after photos, and a quote form that lands in your inbox.','drywall'],
['concrete|mason|masonry|paving|asphalt','We build your concrete site. You own it, rock solid.','Driveways, patios, walkways. Photos of each and one form for bids.','concrete'],
['flooring|floor installer|tile|tiler|tile setter|carpet','We build your flooring site. You own it, wall to wall.','Photos by room, the floors you install and a fast way to ask for a quote.','flooring'],
['tree service|arborist|tree trimming|tree removal|tree trimmer','We build your tree service site. You own every branch.','Trimming, removals, stumps. A page for each and one quote form.','tree service'],
['fence company|fencing|fence installer|fence builder','We build your fence site. You own every post.','Photos by style and a quote form that asks for the length.','fencing'],
['pool cleaner|pool service|pool cleaning|pool company','We build your pool site. You own it, deep end and all.','Weekly service, openings and repairs, each with a clear button.','pool service'],
['garage door|garage doors|garage door repair','We build your garage door site. You hold the remote.','Broken spring, new door, new opener. People tap one and ask.','garage doors'],
['locksmith','We build your locksmith site. You hold every key.','Locked out? Your number is the first thing they see.','a locksmith'],
];
/* [what the button says, what the text says, 1 = home service] in the order above */
const LEAD = [['plumbing',"I'm a plumber",1],['electrical work',"I'm an electrician",1],['HVAC','I do HVAC',1],['roofing','I do roofing',1],['window cleaning','I clean windows',1],['cleaning','I run a cleaning business',1],['landscaping','I do landscaping',1],['painting',"I'm a painter",1],['construction','I work in construction',1],['handyman work','I do handyman work',1],['moving','I run a moving company',1],['pest control','I do pest control',1],['your auto shop','I run an auto shop'],['detailing','I do car detailing',1],['your barbershop','I run a barbershop'],['your salon','I run a salon'],['your restaurant','I run a restaurant'],['your coffee shop','I run a coffee shop'],['your bakery','I run a bakery'],['photography',"I'm a photographer"],['fitness','I work in fitness'],['your office','I run a dental office'],['your studio','I run a wellness studio'],['your pet business','I run a pet business'],['real estate','I work in real estate'],['your flower shop','I run a flower shop'],['your tattoo shop','I run a tattoo shop'],['your firm','I run a small firm'],['your store','I run a store'],['drywall','I do drywall',1],['concrete','I do concrete',1],['flooring','I do flooring',1],['tree service','I run a tree service',1],['fencing','I do fencing',1],['pool service','I run a pool service',1],['garage doors','I do garage doors',1],['locksmith work',"I'm a locksmith",1]];
const NAMES = 'aliceblue:f0f8ff,antiquewhite:faebd7,aqua:00ffff,aquamarine:7fffd4,azure:f0ffff,beige:f5f5dc,bisque:ffe4c4,black:0f1115,blanchedalmond:ffebcd,blue:2b55f5,blueviolet:8a2be2,brown:7a4a2b,burlywood:deb887,cadetblue:5f9ea0,chartreuse:7fff00,chocolate:d2691e,coral:ff7f50,cornflowerblue:6495ed,cornsilk:fff8dc,crimson:dc143c,cyan:00ffff,darkblue:00008b,darkcyan:008b8b,darkgoldenrod:b8860b,darkgray:a9a9a9,darkgreen:006400,darkkhaki:bdb76b,darkmagenta:8b008b,darkolivegreen:556b2f,darkorange:ff8c00,darkorchid:9932cc,darkred:8b0000,darksalmon:e9967a,darkseagreen:8fbc8f,darkslateblue:483d8b,darkslategray:2f4f4f,darkturquoise:00ced1,darkviolet:9400d3,deeppink:ff1493,deepskyblue:00bfff,dimgray:696969,dodgerblue:1e90ff,firebrick:b22222,floralwhite:fffaf0,forestgreen:228b22,fuchsia:ff00ff,gainsboro:dcdcdc,ghostwhite:f8f8ff,gold:ffd700,goldenrod:daa520,gray:6b7280,green:0b7a43,greenyellow:adff2f,honeydew:f0fff0,hotpink:ff69b4,indianred:cd5c5c,indigo:4b0082,ivory:fffff0,khaki:f0e68c,lavender:e6e6fa,lavenderblush:fff0f5,lawngreen:7cfc00,lemonchiffon:fffacd,lightblue:add8e6,lightcoral:f08080,lightcyan:e0ffff,lightgoldenrodyellow:fafad2,lightgray:d3d3d3,lightgreen:90ee90,lightpink:ffb6c1,lightsalmon:ffa07a,lightseagreen:20b2aa,lightskyblue:87cefa,lightslategray:778899,lightsteelblue:b0c4de,lightyellow:ffffe0,lime:00ff00,limegreen:32cd32,linen:faf0e6,magenta:ff00ff,maroon:800000,mediumaquamarine:66cdaa,mediumblue:0000cd,mediumorchid:ba55d3,mediumpurple:9370db,mediumseagreen:3cb371,mediumslateblue:7b68ee,mediumspringgreen:00fa9a,mediumturquoise:48d1cc,mediumvioletred:c71585,midnightblue:191970,mintcream:f5fffa,mistyrose:ffe4e1,moccasin:ffe4b5,navajowhite:ffdead,navy:12235c,oldlace:fdf5e6,olive:808000,olivedrab:6b8e23,orange:ff8a1f,orangered:ff4500,orchid:da70d6,palegoldenrod:eee8aa,palegreen:98fb98,paleturquoise:afeeee,palevioletred:db7093,papayawhip:ffefd5,peachpuff:ffdab9,peru:cd853f,pink:ffa3c7,plum:dda0dd,powderblue:b0e0e6,purple:6a2fc4,rebeccapurple:663399,red:d1232f,rosybrown:bc8f8f,royalblue:4169e1,saddlebrown:8b4513,salmon:fa8072,sandybrown:f4a460,seagreen:2e8b57,seashell:fff5ee,sienna:a0522d,silver:c0c0c0,skyblue:87ceeb,slateblue:6a5acd,slategray:708090,snow:fffafa,springgreen:00ff7f,steelblue:4682b4,tan:d2b48c,teal:0b7a78,thistle:d8bfd8,tomato:ff6347,turquoise:40e0d0,violet:ee82ee,wheat:f5deb3,white:ffffff,whitesmoke:f5f5f5,yellow:ffd51f,yellowgreen:9acd32,burgundy:6d1129,mustard:e0a526,peach:ffcba4,mint:a8ecc9,lilac:c8a2e0,cream:fff6dc,charcoal:2b2f38,emerald:0b8457,sage:9caf88,rust:a8431c,sand:e2cfa8';
const COLORS = Object.fromEntries(NAMES.split(',').map(x => x.split(':')));
const COMMON = 'orange,yellow,green,purple,black,white,brown,violet,maroon,turquoise,magenta,lavender,burgundy,charcoal,silver,crimson,salmon,indigo,pink,blue,navy,teal,emerald'.split(',');
const NOTFUZZY = new Set('pick,think,great,read,clue,glue,like,site,write,while,while,wine,bring,brow,down,town,break,block,blank,back,ping,link,sink,when,seen,been,have,tell,team,pine,play,them,then,trade,home,page,line,time,quite,bluff,flue,true,screen,queen,groan,blame,place,live,late,gravy,wavy,large'.split(','));
const HEAD = 60, BAR = 90;

function lev(a, b) {
  const p = [], n = b.length; let i, j; let last = Array.from({length: n + 1}, (_, k) => k);
  for (i = 1; i <= a.length; i++) { const c = [i]; for (j = 1; j <= n; j++) { c[j] = Math.min(last[j] + 1, c[j-1] + 1, last[j-1] + (a[i-1] !== b[j-1])); if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) c[j] = Math.min(c[j], p[j-2] + 1); } p.splice(0, p.length, ...last); last = c; }
  return last[n];
}
const near = (w, t) => w === t || (t.length > 3 && w.length > 3 && lev(w, t) <= (t.length > 6 ? 2 : 1));
const clean = s => String(s).replace(/[\u0000-\u001f\u007f\u200b\u200c\u200e\u200f\u2028-\u202e\u2060-\u2069\ufeff]/g, ' ').replace(/\s+/g, ' ').trim();
const trim = (s, n) => { s = clean(s); const q = s.match(/^(["'])(.*)\1$/); if (q) s = q[2].trim(); else if (/^["']/.test(s) && !/["']/.test(s.slice(1))) s = s.slice(1).trim(); const a = Array.from(s); return a.length > n ? a.slice(0, n).join('').trim() : s; };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const DAY = /\b(mon|tues|wednes|thurs|fri|satur|sun)day\b/gi;

function findColor(t) {
  let m = t.match(/#([0-9a-f]{6}|[0-9a-f]{3})\b/);
  if (m) { const h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1]; return {hex: '#' + h, name: '#' + h}; }
  const w = t.replace(/grey/g, 'gray').replace(/colou?red\b/g, '').replace(/[^a-z ]/g, ' ').split(/\s+/).filter(Boolean);
  for (let n = 3; n; n--) for (let i = 0; i + n <= w.length; i++) {
    const k = w.slice(i, i + n).join('');
    if (Object.hasOwn(COLORS, k)) return {hex: '#' + COLORS[k], name: w.slice(i, i + n).join(' ')};
  }
  if (/\b(dark ?mode|dark|night|midnight)\b/.test(t)) return {hex: '#0f1115', name: 'dark'};
  if (/\b(light ?mode|light|plain)\b/.test(t)) return {hex: '#ffffff', name: 'white'};
  if (w.length < 3 || /\b(make|mke|maek|turn|change|chnage|paint|go|color|colour|background|page|try|want)\b/.test(t))
    for (const x of w) if (!NOTFUZZY.has(x)) for (const c of COMMON) if (near(x, c)) return {hex: '#' + COLORS[c], name: c};
  return null;
}
function findTrade(t) {
  let best = null; const words = t.replace(/&/g, ' and ').replace(/\bh\.?v\.?a\.?c\b\.?/g, 'hvac').replace(/[^a-z ]/g, ' ').split(/\s+/).filter(Boolean);
  TRADES.forEach((r, i) => r[0].split('|').forEach(a => {
    const p = a.split(' ');
    for (let k = 0; k + p.length <= words.length; k++) {
      const ok = p.every((q, z) => { const w = words[k+z]; return w === q || w === q + 's' || (q.length > 5 && !NOTFUZZY.has(w) && near(w, q)); });
      const exact = p.every((q, z) => words[k+z] === q);
      if (ok) { const s = p.length * 10 + a.length / 10 + (exact ? 5 : 0); if (!best || s > best.s) best = {s, i}; }
    }
  }));
  return best && best.i;
}
function noticeText(raw) {
  let s = clean(raw).replace(/^(we|i) (are|will|is)\b/i, (_, a, b) => ({are: "we're", will: "we'll"}[b.toLowerCase()] || a + ' ' + b)).replace(/\bwere\b(?= (closed|open|away|off|booked|out|on))/i, "we're").replace(DAY, d => cap(d.toLowerCase()));
  if (/^(closed|open|away|booked|out)\b/i.test(s)) s = "we're " + s.charAt(0).toLowerCase() + s.slice(1);
  s = cap(trim(s, BAR)); return /[.!?]$/.test(s) ? s : s + '.';
}
/* "change friday hours to 9 to 3" -> "Friday hours: 9 to 3." */
const FULL = {mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday'};
const D1 = "(?:(?:mon|tues?|wed(?:nes)?|thu(?:rs?)?|fri|sat(?:ur)?|sun)(?:day)?s?\\b|week ?ends?|week ?days?|week ?nights?|today|tomorrow|tonight|holidays?|christmas(?: eve)?|thanksgiving|new year'?s?(?: eve)?|summer|winter)";
const DD = `${D1}(?:\\s*(?:-|to|through|thru|and|&)\\s*${D1})?`;
const HOURS = new RegExp(`^(?:(?:change|chnage|chang|set|update|make|put|edit|switch|add|fix|post|show|new)\\s+)?(?:up\\s+)?(?:(?:my|our|the|your|new|store|shop|business|opening|office)\\s+)*(?:(${DD})(?:'s)?\\s+)?(?:(?:opening|business|store|shop|office)\\s+)?(?:hours?|hrs|horus|huors|hous)\\b\\s*(?:(?:on|for|this|next)?\\s*(${DD}))?\\s*(?:to be|to|should be|are|is|as|:|=|from)?\\s*(.*)$`, 'i');
const day = x => cap(x.toLowerCase().replace(/-/g, ' to ').replace(/\s+/g, ' ').trim()).replace(/\b(mon|tue|wed|thu|fri|sat|sun)[a-z]*/gi, w => FULL[w.slice(0, 3).toLowerCase()]).replace(/\b(christmas|thanksgiving|new year|eve)/gi, cap);
function hours(raw) {
  const m = raw.replace(/[ ,]*(please|pls|thanks|thank you)?[.!?]*$/i, '').match(HOURS); if (!m) return null;
  let d = m[1] || m[2] || '', v = m[3].trim(); const e = v.match(new RegExp(`^(.*?)\\s*(?:\\b(?:on|for|this|next)\\s+)?\\b(${DD})$`, 'i'));
  if (!d && e) { d = e[2]; v = e[1]; }
  v = v.replace(/^from\s+/i, '').replace(/(\d|m)\s*(?:-|til|till|until|through)\s*(?=\d|noon|midnight|close)/gi, '$1 to ').replace(/\b([ap])\.?m\b\.?/gi, (x, a) => a.toLowerCase() + 'm').replace(/(\d)\s+([ap]m)/g, '$1$2').trim();
  if (/^closed$/i.test(v)) return {do: 'set', kind: 'notice', patch: {notice: `We're closed${d ? ' ' + day(d) : ' for now'}.`}, hours: 1};
  if (!/\d|noon|midnight/i.test(v) || !/^[\w :.,&'-]+$/.test(v)) return {do: 'help', why: 'hours'};
  const D = day(d); return {do: 'set', kind: 'notice', patch: {notice: trim(`${D ? (/^(Today|Tomorrow|Tonight)$/.test(D) ? D + "'s" : D) + ' hours' : 'New hours'}: ${v}`, BAR) + '.'}, hours: 1};
}
/* a trade we have no line for: use their own words, in a sentence that can't come out wrong */
const NOPE = new Set("i me my mine we us our you your it its this that these them they he she not no none nothing everything all any some stuff things thing one lot bit little big fan huge great good fine ok okay cool nice bad sad happy tired hungry bored sick lost late early old new young better older over under another other sister brother father mother mom dad sir person human people man woman guy girl boy kid genius idiot joke robot bot ai god king queen winner loser customer beginner liar poor sure ready done here there back out off away open closed love like hate want need think know wonder wish question problem mistake mistakes money sense nothing drugs dog cat crime homework what why how when where who yes well too very really so just only never maybe care mind mess same favor time fun sorry confused looking trying testing waiting going thinking kidding lazy single married".split(' '));
const RUDE = /fuck|shit|bitch|cunt|nazi|nigg|fag|rape|porn|whore|slut|dick|cock|pussy|penis|asshole|kill|murder|bomb|terror|prostitut|escort|hooker|stripper|cocaine|heroin|meth\b|marijuana|^(?:weed|drugs?)$/i;
function maker(raw) {
  const s = raw.replace(/[ ,]*(please|pls)?[.!?]*$/i, ''); let m, pre = '', verb = '', x;
  if (m = s.match(/^(i|we)\s*(?:'?m|'?re| am| are)\s+((?:(?:a|an|the|your|local|small|professional|licensed|just|also)\s+)*)(.+)$/i)) [, , pre, x] = m;
  else if (m = s.match(/^(i|we)\s+(?:also |mostly |just )?(do|sell|fix|repair|install|make|build|clean|teach|design|run|own|grow|train|restore|rent|service|bake|cater|wash|raise|breed|tune|move|haul|print|sew)\s+(.+)$/i)) [, , verb, x] = m;
  else return null;
  x = x.replace(/\s+(?:in|for|from|based|near|at|with|who|that|but|by trade|and (?:i|we))\b.*$/i, '').replace(/^my\s+(?:own\s+)?/i, 'your ').replace(/^our\s+/i, 'your ').trim();
  const w = x.split(' '), own = /^(run|own)$/i.test(verb);
  if (!/^[a-z][a-z '&-]{2,23}$/i.test(x) || w.length > 4 || RUDE.test(x) || w.some(q => NOPE.has(q.toLowerCase()) && !(own && /^(small|your)$/i.test(q)) && q.toLowerCase() !== 'your')) return null;
  if (own && !/^(a|an|the|your|several|two|three)\s/i.test(x)) return null;
  if (pre === undefined) pre = '';
  if (!verb) {
    if (!/\b(a|an)\b/i.test(pre) && !(/(er|or|ist|ian|smith|wright|man|woman)$/i.test(x) && w.length < 3)) return null;
    const an = /^[aeiou]/i.test(x) ? 'an' : 'a', we = /^we$/i.test(m[1]);
    return {headline: `You're the ${x}. We build your website.`, lead: ['your site', `${we ? "we're" : "I'm"} ${an} ${x}`]};
  }
  verb = verb.toLowerCase(); const topic = own ? 'your business' : x.length < 17 ? x : 'your site';
  return {headline: `You ${verb} ${x}. We build your website.`, lead: [topic, `${/^we/i.test(s) ? 'we' : 'I'} ${verb} ${x.replace(/^your /, /^we/i.test(s) ? 'our ' : 'my ')}`]};
}
/* text in, {do, ...} out. Never touches the page. */
function parse(input, nested) {
  const raw = clean(String(input ?? '').slice(0, 300)).replace(/[\u2018\u2019\u02bc`]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/^(hey|hi|hello|ok|okay|please|pls|can you|could you|would you|will you|corvio)\b[ ,]*/i, '').replace(/^(please|pls|can you|could you)\b[ ,]*/i, '');
  const t = raw.toLowerCase().replace(/[.!?]+$/, '');
  let m;
  if (!t) return {do: 'help', why: 'empty'};
  if (/^(undo|undo (that|it|this)|go back|back|revert|undoo|undu|oops|take (that|it) back|nevermind|never mind|put it back)$/.test(t)) return {do: 'undo'};
  if (/^(reset|start over|start again|clear|clear (it|all|everything)|reset (it|all|everything|the page|page|this)|restart|back to normal|original|put everything back|undo (all|everything)|make it normal)$/.test(t)) return {do: 'reset'};

  // text the visitor writes: headline, line under it
  const H = '(?:head ?line?|hed ?line|headlne|headine|heading|header|title|h1|big text|main text|big words)', S = '(?:sub ?-?(?:line|title|head|heading|headline)|tagline|small text|line under(?:neath)?(?: it| the headline)?|second line)';
  for (const [k, W] of [['sub', S], ['headline', H]]) {
    m = raw.match(new RegExp('\\b' + W + '\\b\\s*(?:text\\s*)?(?:to say|to read|so it says|should say|should be|that says|saying|says?|reads?|into|to|as|is|:|=)\\s*:?\\s*(.+)$', 'i'))
      || raw.match(new RegExp('^' + W + '\\s*[,-]?\\s*(["\'].+)$', 'i'))
      || raw.match(new RegExp('^(?:put|write|use|set|make) (["\'].+["\']) (?:as|in|for|on) (?:the |my |a )?' + W, 'i'));
    if (m) { const x = trim(m[1], k === 'sub' ? 110 : HEAD);
      if (/^(be )?(bigger|larger|smaller|tiny|huge)$/i.test(x)) break;
      if (x) return {do: 'set', kind: k, patch: {[k]: x}, cut: clean(m[1]).length > x.length + 2}; }
    if (k === 'headline' && new RegExp('^(?:(?:change|edit|update|rewrite|fix|set|new|write|type)\\s+(?:on |in )?)?(?:the |my |a |this |your )?(?:new )?' + W + '(?: to)?$', 'i').test(t)) return {do: 'edit'};
  }
  if ((m = raw.match(/^(?:make (?:it|the page|this)|have it) say:? (.+)$/i)) || (m = raw.match(/^say:? (.+)$/i))) { const x = trim(m[1], HEAD); if (x) return {do: 'set', kind: 'headline', patch: {headline: x}, cut: clean(m[1]).length > x.length + 2}; }

  const hr = !/\b(and|then|plus)\b.*\b(make|change|turn|put|go|i'?m|bigger|smaller|dark)\b/.test(t) && hours(raw); if (hr) return hr;
  // two plain changes in one go
  if (!nested && !/\b(say|says|saying)\b|:/.test(t) && /\band\b|,|\bthen\b|\bplus\b/.test(t)) {
    const ps = t.split(/\s*(?:,\s*and|,|\band then\b|\band\b|\bthen\b|\bplus\b)\s*/).filter(Boolean).map(x => parse(x, 1));
    if (ps.length > 1 && ps.every(p => p.do === 'set') && new Set(ps.map(p => p.kind)).size === ps.length) return {do: 'set', kind: 'multi', patch: Object.assign({}, ...ps.map(p => p.patch)), list: ps};
  }
  // notice bar
  const N = /\b(notice|notce|notise|banner|announcement|anouncement|notice bar|alert bar|sign)\b/;
  if (N.test(t) && /\b(remove|take (it |the |that |down )?(\w+ )?down|take down|take off|delete|hide|get rid of|no more|clear|drop|kill)\b/.test(t)) return {do: 'set', kind: 'nonotice', patch: {notice: ''}};
  if (N.test(t) && (m = raw.match(/\b(?:that says|which says|saying|to say|says|reading|say|telling people|that)\b:? (.+)$/i) || raw.match(/\b(?:notice|banner|announcement|alert|sign)(?: bar)?\s*:\s*(.+)$/i))) return {do: 'set', kind: 'notice', patch: {notice: noticeText(m[1])}};
  const hol = /\b(holi?days?|hoilday|holliday|christmas|xmas|thanksgiving|new year'?s?|easter|labor day|memorial day|july 4th|4th of july|fourth of july|vacation|halloween)\b/;
  if ((m = t.match(hol)) && (N.test(t) || t.split(' ').length < 5 || /\b(clos|open|off|hours|away)/.test(t)) && !/^(we|i|closed|open|the (shop|store|office))\b/.test(t)) {
    const h = m[1], n = /vacation/.test(h) ? "We're on vacation. Back soon." : /^hol|^hoi/.test(h) ? "We're closed for the holidays. Back soon." : `We're closed for ${/christmas|xmas/.test(h) ? 'Christmas' : /new year/.test(h) ? "New Year's" : /july/.test(h) ? 'July 4th' : h.replace(/\b[a-z]/g, c => c.toUpperCase())}. Back soon.`;
    return {do: 'set', kind: 'notice', patch: {notice: n}};
  }
  if (/^((we|i)('?re|'?m| are| am|'?ll be| will be)?|(the |our |my )?(shop|store|office|business|salon|restaurant)( is|'s| will be)?)\s+(also |now )?(closed|closing|close|open|opening|away|off|on vacation|out of (the )?office|out|booked|fully booked|taking|not open|running|moving)\b/.test(t) && !/^i('?m| am) (off|out|open|away)$/.test(t) || /^(closed|open|away|booked)\b.*\b(today|tomorrow|weekend|\w+day|til|till|until|early|late|week|month|for|\d)/.test(t)) return {do: 'set', kind: 'notice', patch: {notice: noticeText(raw)}};
  if (/^(?:we |be |we'll |the shop |the store )?(?:open|close|closing|opening)s? (?:at|until|till|til|early|late)\b.*(?:\d|day|noon|midnight|tonight|tomorrow|weekend)/.test(t)) return {do: 'set', kind: 'notice', patch: {notice: noticeText(raw.replace(/^(be|we'll|the shop|the store) /i, '').replace(/^(we )?(close|closing)/i, 'we close').replace(/^(we )?opens? /i, 'we open '))}};
  if ((m = t.match(/^(?:we'?re |we are |we'll be |be )?(closed|closing|open|off)(?: on| for)? (christmas eve|christmas day|christmas|new year'?s eve|new year'?s day|new year'?s|thanksgiving|easter|labor day|memorial day|july 4th|the 4th of july|halloween|the holidays)$/))) return {do: 'set', kind: 'notice', patch: {notice: `We're ${/^clos|off/.test(m[1]) ? 'closed' : 'open'} ${m[2].replace(/\b(christmas|eve|day|new|year|thanksgiving|easter|labor|memorial|july|halloween)/g, x => x[0].toUpperCase() + x.slice(1))}.`}};
  if (N.test(t) && !/\bdesign\b/.test(t)) return {do: 'set', kind: 'notice', patch: {notice: 'Now taking new customers. Send us a message.'}};

  // questions and "don't" are not edits
  if (/^(how|what|who|why|when|where|is|are|do|does|did|should)\b/.test(t) || /\b(price|pricing|cost|how much|quote|phone number|call me|email me|hire)\b/.test(t)) return {do: 'ask'};
  if (/\b(don'?t|do not|never|without)\b/.test(t)) return {do: 'help', why: 'no'};

  // trade, when they say so or say nothing else
  const intro = /^(?:(?:i|we)(?:'?m| am|'?re| are)?(?: (?:a|an|the|in|run|own|do|have|work in|work as|started|operate|sell|just|local))+|my (?:business|company|job|trade|shop) (?:is|does)|(?:make|turn|do|try) (?:it|this|the page|this page)?(?: (?:for|into|like|as|a|an|my|the))+|for (?:a|an|my)|(?:change|switch) (?:it )?to (?:a|an)|as an?|trade:?|business:?)\b/;
  const i = findTrade(t), n = t.split(' ').length;
  if (i != null && (intro.test(t) || n < 4 || /\b(business|company|website|site|trade)\b/.test(t))) return {do: 'set', kind: 'trade', patch: {headline: TRADES[i][1], sub: TRADES[i][2], lead: LEAD[i]}, trade: TRADES[i][3]};
  const u = maker(raw); if (u) return {do: 'set', kind: 'trade', patch: {...u, sub: 'Your domain, your site and every account go in your name.'}, own: 1};

  // size
  if (/\b(big+er|biger|larger|bigg?est|huge|enlarge|increase|grow|embiggen|big|large)\b/.test(t) && !/\bdeal\b|^(i|we)('| a)/.test(t)) return {do: 'set', kind: 'size', patch: {step: 1}};
  if (/\b(smaller|smaler|small|smallest|tiny|tinier|shrink|decrease|reduce|littler)\b/.test(t) && !/\bbusiness\b/.test(t)) return {do: 'set', kind: 'size', patch: {step: -1}};

  // color
  if (/\bdark\b/.test(t) && /\b(off|out of|remove|disable|stop|exit|leave|get rid|no more|no|undo|end|cancel|without|not)\b/.test(t) || /^(go |make it |turn on |use )?(the )?light( ?mode)?$/.test(t)) return {do: 'set', kind: 'color', patch: {color: '#f5f7fe'}, name: 'light again'};
  if (/\b(darker|dimmer)\b/.test(t)) return {do: 'set', kind: 'color', patch: {shade: -1}, name: 'darker'};
  if (/\b(lighter|brighter)\b/.test(t)) return {do: 'set', kind: 'color', patch: {shade: 1}, name: 'lighter'};
  const c = findColor(t);
  if (c && (n < 4 || /\b(make|mke|maek|turn|change|chnage|paint|go|colou?r|background|page|site|website|try|want|use|set|switch|give|more|all)\b/.test(t))) return {do: 'set', kind: 'color', patch: {color: c.hex}, name: c.name};
  if (intro.test(t) && /^(i|we|my)\b/.test(t) && n < 7) return {do: 'help', why: 'trade'};
  return {do: 'help'};
}

/* color math: always AA */
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const lum = h => { const [r, g, b] = rgb(h).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const mix = (a, b, k) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * k)); };
function theme(c) {
  const W = '#ffffff', K = '#0f1115'; let bg = c.toLowerCase();
  const fg = ratio(bg, W) >= 4.5 || ratio(bg, W) > ratio(bg, K) ? W : K;
  for (let i = 0; i < 40 && ratio(bg, fg) < 4.6; i++) bg = mix(bg, fg === W ? K : W, .04);
  let ac = bg; for (let i = 0; i < 60 && ratio(ac, W) < 4.8; i++) ac = mix(ac, K, .04);
  const [r, g, b] = rgb(bg); if (fg === K && Math.max(r, g, b) - Math.min(r, g, b) < 26) ac = K;
  const arc = fg === W ? mix(bg, bg === K ? W : '#000000', bg === K ? .13 : .2) : mix(bg, lum(bg) > .8 ? K : W, lum(bg) > .8 ? .09 : .42);
  return {bg, fg, on: fg === W ? K : W, ac, deep: mix(ac, ac === K ? W : K, ac === K ? .16 : .24), wash: mix(W, ac, .08), arc};
}
if (typeof module !== 'undefined') module.exports = {parse, theme, ratio, LEAD, TRADES, COLORS, HEAD, BAR};

if (typeof document !== 'undefined') (() => {
const d = document, $ = (q, e = d) => e.querySelector(q), root = d.documentElement;
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const hero = $('.hero'), hl = $('#hl'), h1 = $('h1'), sub = $('#sub'), form = $('.cmd'), box = $('#ask'), say = $('#say'), acts = $('.acts'), tip = $('.tip');
const EASE = 'cubic-bezier(.22,1,.36,1)', wait = ms => new Promise(r => setTimeout(r, ms));
const START = {color: '#f5f7fe', headline: hl.textContent, sub: sub.textContent, size: 0, notice: '', lead: null};
const MULT = {'-2': .72, '-1': .86, 0: 1, 1: 1.1, 2: 1.2};
let now = {...START}, past = [], tok = 0, vt = null, bar = null, editing = false;

/* ---------- drawing a state ---------- */
const el = (t, c, x) => { const e = d.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
const VARS = {'--hero': 'bg', '--fg': 'fg', '--on': 'on', '--blue': 'ac', '--blue-deep': 'deep', '--wash': 'wash', '--arc': 'arc', '--dot': 'fg', '--cta': 'fg', '--edge': 'fg'};
const NIGHT = {bg: '#0f1115', fg: '#ffffff', on: '#0f1115', ac: '#8ba1ff', deep: '#b4c2ff', wash: '#171b24', arc: '#2c3038'};
function drawColor(c) {
  const n = c === '#0f1115', t = n ? NIGHT : theme(c), meta = $('meta[name=theme-color]');
  root.classList.add('swap'); root.classList.toggle('night', n); root.classList.toggle('low', !n && c !== START.color && ratio(t.ac, '#0f1115') < 3);
  for (const k in VARS) c === START.color ? root.style.removeProperty(k) : root.style.setProperty(k, t[VARS[k]]);
  if (meta) meta.content = t.bg;
  d.body.offsetHeight; root.classList.remove('swap');
}
const cta = $('.cta .btn'), act1 = $('#act'), hs = $('.hs'), SMS = cta.href;
function drawLead(l) {
  act1.textContent = l ? 'Text us about ' + l[0] : 'Text us'; hs.hidden = !(l && l[2]);
  cta.href = l ? `${SMS}?&body=${encodeURIComponent(`Hi, ${l[1]}. ${/^we/.test(l[1]) ? 'We' : 'I'} need a website.`)}` : SMS;
}
/* biggest size that fits the space the original headline had, so nothing below it moves */
function measure(text, fs) {
  const c = h1.cloneNode(true), s = $('#hl', c); s.removeAttribute('id'); s.removeAttribute('contenteditable'); s.className = 'hl'; s.textContent = text;
  c.style.cssText = `position:absolute;visibility:hidden;left:0;top:0;min-height:0;width:${h1.clientWidth}px;font-size:${fs}px`;
  h1.after(c); const out = {h: c.offsetHeight, w: c.scrollWidth <= c.clientWidth + 1}; c.remove(); return out;
}
function fit(text, size) {
  h1.style.fontSize = h1.style.minHeight = '';
  const top = parseFloat(getComputedStyle(h1).fontSize) * MULT[size], room = measure(START.headline, top).h;
  let fs = top; for (let i = 0; i < 30 && fs > 24; i++) { const m = measure(text, fs); if (m.h <= room + 2 && m.w) break; fs *= .95; }
  return {fs, room, plain: size === 0 && text === START.headline};
}
function drawHead(s) { const f = fit(s.headline, s.size); if (!f.plain) { h1.style.fontSize = f.fs + 'px'; h1.style.minHeight = f.room + 'px'; } }
function drawBar(text) {
  if (!text) { bar?.remove(); bar = null; return; }
  if (!bar) {
    bar = el('aside', 'bar'); bar.setAttribute('aria-label', 'Demo notice');
    const x = el('button', '', 'Take down'); x.type = 'button'; x.onclick = () => { box.focus({preventScroll: true}); commit({notice: ''}, 'Done. The notice is down.'); };
    bar.append(el('p'), x); $('.hd').before(bar);
  }
  bar.firstChild.textContent = text;
}
const keep = sub.style, holdSub = () => { keep.minHeight = ''; const t = sub.textContent; sub.textContent = START.sub; const h = sub.offsetHeight; sub.textContent = t; if (t !== START.sub) keep.minHeight = h + 'px'; };
function draw(s) { drawColor(s.color); hl.textContent = s.headline; sub.textContent = s.sub; holdSub(); drawHead(s); drawBar(s.notice); drawLead(s.lead); hl.classList.remove('sel'); }

/* ---------- the dot ---------- */
const fly = el('div', 'fly'); fly.setAttribute('aria-hidden', 'true');
const P = {x: 0, y: 0, a: 1, b: 1}, V = {x: 0, y: 0, a: 0, b: 0}; let quick = 0, aim = null, raf = 0, last = 0, land = null, away = null;
const big = $('.big circle'), small = $('.hd .dot');
const homeEl = () => { const r = big.getBoundingClientRect(); return r.width && r.top > -40 && r.top + r.height / 2 < innerHeight ? big : small; };
const at = e => { const r = e.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2, a: r.width / 64, b: r.height / 64}; };
function tick(t) {
  const dt = Math.min((t - last) / 1000 || .016, .032), g = aim(); last = t;
  for (let n = 0; n < 2; n++) for (const [k, s, c] of [['x', quick ? 1500 : 260, quick ? 70 : 27], ['y', quick ? 900 : 190, quick ? 54 : 23], ['a', 420, 36], ['b', 420, 36]]) { V[k] += (s * (g[k] - P[k]) - c * V[k]) * dt / 2; P[k] += V[k] * dt / 2; }
  fly.style.transform = `translate(${P.x - 32}px,${P.y - 32}px) scale(${Math.max(.02, P.a)},${Math.max(.02, P.b)})`;
  if (land && Math.hypot(g.x - P.x, g.y - P.y) < 7) { const f = land; land = null; f(); }
  raf = requestAnimationFrame(tick);
}
function go(f) {
  quick = 0;
  aim = f; land?.();
  if (!raf) { away = homeEl(); Object.assign(P, at(away)); V.x = V.y = V.a = V.b = 0; away.style.opacity = 0; d.body.append(fly); last = performance.now(); tick(last); }
  return Promise.race([new Promise(r => land = r), wait(900)]);
}
function park() { cancelAnimationFrame(raf); raf = 0; land?.(); land = null; fly.remove(); if (away) away.style.opacity = ''; away = null; }
const headPx = () => parseFloat(getComputedStyle(h1).fontSize);

/* ---------- edits: one at a time, always interruptible ---------- */
/* the dot becomes the typing cursor */
async function type(text, k) {
  const c = Array.from(text), a = el('span'), b = el('span', 'ghost', text), dur = Math.min(760, 26 * c.length), t0 = performance.now();
  hl.replaceChildren(a, b); quick = 1;
  aim = () => { const q = a.textContent ? [...a.getClientRects()].pop() : b.getClientRects()[0]; if (!q) return P; return {x: (a.textContent ? q.right : q.left) + 5, y: q.top + q.height / 2, a: .11, b: headPx() * .86 / 64}; };
  for (let n = 0; n < c.length;) { await new Promise(requestAnimationFrame); if (k !== tok) return; n = Math.min(c.length, Math.max(1, Math.ceil((performance.now() - t0) / dur * c.length))); a.textContent = c.slice(0, n).join(''); b.textContent = c.slice(n).join(''); }
  await wait(130); if (k === tok) hl.textContent = text;
}
/* a color grows out of the dot until it fills the screen */
async function flood(c, k, all) {
  const paint = () => all ? draw(all) : drawColor(c);
  if (!d.startViewTransition) { paint(); $('main').animate({opacity: [.35, 1]}, {duration: 300, easing: EASE}); await wait(300); return; }
  const seen = raf ? fly : homeEl(), prop = seen === fly ? 'background' : 'fill';
  seen.style.transition = `${prop} .14s,transform .2s ${EASE}`; seen.style[prop] = theme(c).bg; if (seen === big) seen.style.transform = 'scale(1.14)';
  const clear = () => { seen.style.transition = seen.style[prop] = ''; if (seen === big) seen.style.transform = ''; };
  await wait(all ? 40 : 170); if (k !== tok) return clear();
  const from = at(seen), v = vt = d.startViewTransition(() => { clear(); paint(); });
  v.finished.catch(() => {}); v.updateCallbackDone.catch(() => {});
  try {
    await v.ready; const R = Math.hypot(Math.max(from.x, innerWidth - from.x), Math.max(from.y, innerHeight - from.y));
    root.animate({clipPath: [`circle(${from.a * 32}px at ${from.x}px ${from.y}px)`, `circle(${R}px at ${from.x}px ${from.y}px)`]}, {duration: all ? 520 : 620, easing: 'cubic-bezier(.45,.05,.25,1)', pseudoElement: '::view-transition-new(root)'});
    await v.finished;
  } catch {}
  if (vt === v) vt = null;
}
const shift = (h, ms) => { for (const e of [$('.hd'), $('main')]) e.animate({transform: [`translateY(${h}px)`, 'none']}, {duration: ms, easing: EASE}); };
async function run(was, to, k) {
  const off = () => k !== tok;
  if (h1.getBoundingClientRect().top < 0) { scrollTo({top: 0}); await wait(360); if (off()) return; }
  if (was.color !== to.color) { await flood(to.color, k); if (off()) return; }
  if (was.notice !== to.notice) {
    await go(() => { const r = bar?.getBoundingClientRect(); return {x: innerWidth / 2, y: r ? r.top + r.height / 2 : 26, a: .5, b: .5}; }); if (off()) return;
    if (to.notice) {
      const had = !!bar; drawBar(to.notice);
      bar.animate({clipPath: ['circle(16px at 50% 50%)', 'circle(75% at 50% 50%)']}, {duration: 480, easing: EASE});
      if (!had) shift(-bar.offsetHeight, 420); await wait(260);
    } else if (bar) {
      bar.animate({clipPath: ['circle(75% at 50% 50%)', 'circle(16px at 50% 50%)']}, {duration: 220, easing: EASE, fill: 'forwards'}); await wait(200); if (off()) return;
      const h = bar.offsetHeight; drawBar(''); shift(h, 320);
    }
    if (off()) return;
  }
  if (was.headline !== to.headline) {
    await go(() => { const r = hl.getClientRects()[0] || h1.getBoundingClientRect(), f = headPx(); return {x: r.left - 2, y: r.top + r.height / 2, a: .11, b: f * .86 / 64}; }); if (off()) return;
    hl.classList.add('sel'); await wait(190); if (off()) return;
    hl.classList.remove('sel'); drawHead(to); await type(to.headline, k); if (off()) return;
  } else if (was.size !== to.size) {
    await go(() => { const r = [...hl.getClientRects()].pop(); return {x: Math.min(r.right + 16, innerWidth - 20), y: r.bottom - r.height * .3, a: .44, b: .44}; }); if (off()) return;
    const a = headPx(); drawHead(to);
    h1.animate({transform: [`scale(${a / headPx()})`, 'none']}, {duration: 420, easing: EASE}); await wait(380); if (off()) return;
  }
  if (was.sub !== to.sub) {
    quick = 0; if (raf) aim = () => { const r = sub.getBoundingClientRect(); return {x: r.left - 14, y: r.top + 14, a: .22, b: .22}; };
    drawLead(to.lead); sub.textContent = to.sub; holdSub(); sub.animate({opacity: [0, 1]}, {duration: 300}); await wait(240);
  }
}
async function commit(patch, msg, back) {
  const was = now, k = ++tok; if (back !== 1) past.push(was); now = {...was, ...patch}; if (past.length > 40) past.shift();
  vt?.skipTransition(); vt = null; h1.getAnimations().forEach(a => a.cancel()); draw(was);
  acts.hidden = !past.length; tip.hidden = false;
  if (calm.matches) { park(); draw(now); reply(msg); return; }
  say.textContent = 'On it.';
  if (back === 2) { park(); if (h1.getBoundingClientRect().top < 0) scrollTo({top: 0, behavior: 'instant'}); await flood(now.color, k, now); } else await run(was, now, k);
  if (k !== tok) return;
  draw(now); reply(msg);
  if (raf) { await go(() => at(homeEl())); await wait(90); if (k === tok) park(); }
}
const reply = m => { say.textContent = m; };

/* ---------- words back to the visitor ---------- */
const CAN = 'This small demo can change the color, the headline, the text size, your trade, your hours or a notice bar.';
const TELL = {color: p => `Done. The page is ${p.name}.`, headline: p => p.cut ? `Done. We cut the headline to ${HEAD} characters.` : 'Done. New headline.', sub: () => 'Done. New line under the headline.', trade: p => p.own ? 'Done. We used your words.' : `Done. The page is about ${p.trade} now.`, notice: p => p.hours ? 'Done. The new hours are up top.' : 'Done. Your notice is up top.', nonotice: () => 'Done. The notice is down.', multi: p => `Done. That was ${p.list.length} changes at once.`};
function act(text) {
  const p = parse(text);
  if (p.do === 'undo') { if (!past.length) return reply('Nothing to undo yet.'); return commit(past.pop(), 'Undone.', 1); }
  if (p.do === 'reset') { if (JSON.stringify(now) === JSON.stringify(START)) return reply("It's already back to the start."); return commit({...START}, 'Back to how it started.', 2); }
  if (p.do === 'edit') return startEdit();
  if (p.do === 'ask') return reply("The demo can't answer that, but we can. Text (385) 484-2546.");
  if (p.do === 'help') return reply(p.why === 'empty' ? 'Type a change first, like "make it orange".' : p.why === 'trade' ? 'We didn\'t write a line for that one. Try "change the headline to" and your own words.' : p.why === 'hours' ? 'Tell it the times too, like "change friday hours to 9 to 3".' : p.why === 'no' ? 'OK, nothing changed.' : `We didn't get that one. ${CAN}`);
  const q = {...p.patch};
  if (q.step) { const s = Math.max(-2, Math.min(2, now.size + q.step)); if (s === now.size && Object.keys(q).length === 1) return reply(q.step > 0 ? "That's as big as it goes here." : "That's as small as it goes here."); if (Object.keys(q).length === 1) { const a = fit(now.headline, now.size).fs, b = fit(now.headline, s).fs; if (q.step > 0 ? b < a + 1 : b > a - 1) return reply(`That headline is as ${q.step > 0 ? 'big' : 'small'} as it goes here.`); } q.size = s; delete q.step; }
  if (q.shade) { q.color = mix(q.color || (now.color === START.color ? '#2b55f5' : now.color), q.shade > 0 ? '#ffffff' : '#0f1115', .3); delete q.shade; }
  if (Object.keys(q).every(k => q[k] === now[k])) return reply(p.kind === 'nonotice' ? "There's no notice up right now." : "It's already like that.");
  return commit(q, p.kind === 'size' ? (p.patch.step > 0 ? 'Done. Bigger.' : 'Done. Smaller.') : TELL[p.kind](p));
}

/* ---------- typing straight on the headline ---------- */
const ATTR = {role: 'textbox', 'aria-label': 'Headline', 'aria-describedby': 'say', enterkeyhint: 'done', spellcheck: 'false'};
function startEdit(e) {
  if (editing) return; ++tok; vt?.skipTransition(); park(); draw(now); editing = true;
  try { hl.contentEditable = 'plaintext-only'; } catch { hl.contentEditable = 'true'; }
  for (const k in ATTR) hl.setAttribute(k, ATTR[k]);
  hero.classList.add('editing'); hl.focus({preventScroll: !!e}); const s = getSelection();
  if (!e) s.selectAllChildren(hl); else { const r = d.caretPositionFromPoint?.(e.clientX, e.clientY) || d.caretRangeFromPoint?.(e.clientX, e.clientY), n = r?.offsetNode || r?.startContainer; if (n && hl.contains(n)) s.collapse(n, r.offset ?? r.startOffset); else { s.selectAllChildren(hl); s.collapseToEnd(); } }
  reply('Type your headline. Enter keeps it, Escape puts the old one back.');
}
function endEdit(keep) {
  if (!editing) return; const x = trim(hl.textContent, HEAD); editing = false;
  hl.removeAttribute('contenteditable'); for (const k in ATTR) hl.removeAttribute(k); hero.classList.remove('editing'); hl.blur(); getSelection().removeAllRanges();
  if (keep && x && x !== now.headline) { past.push(now); now = {...now, headline: x}; acts.hidden = tip.hidden = false; draw(now); reply('Done. New headline.'); }
  else { draw(now); reply(keep && !x ? 'A headline needs a word or two, so we kept the old one.' : 'Headline kept as it was.'); }
}
const left = () => HEAD - Array.from(hl.textContent).length + Array.from(String(getSelection())).length;
function paste(x) {
  x = Array.from(clean(x)).slice(0, Math.max(0, left())).join(''); const s = getSelection(); if (!x || !s.rangeCount) return;
  const r = s.getRangeAt(0); if (!hl.contains(r.startContainer)) return;
  r.deleteContents(); const n = d.createTextNode(x); r.insertNode(n); s.collapse(n, x.length); refit();
}
const refit = () => { const f = fit(hl.textContent || ' ', now.size); h1.style.fontSize = f.fs + 'px'; h1.style.minHeight = f.room + 'px'; };
const done = keep => { endEdit(keep); if (!coarse.matches) box.focus({preventScroll: true}); };
hl.addEventListener('click', e => startEdit(e));
hl.addEventListener('keydown', e => { if (!editing || e.isComposing) return; if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); done(e.key === 'Enter'); } });
hl.addEventListener('beforeinput', e => {
  if (!editing) return; const t = e.inputType;
  if (t === 'insertParagraph' || t === 'insertLineBreak') { e.preventDefault(); return done(true); }
  if (/^format/.test(t)) return e.preventDefault();
  if (/^insertFrom/.test(t)) { e.preventDefault(); return paste(e.dataTransfer?.getData('text/plain') || e.data || ''); }
  if (/^insert/.test(t) && e.data && Array.from(e.data).length > left() && e.cancelable) { e.preventDefault(); reply(`${HEAD} characters is the limit here.`); }
});
hl.addEventListener('paste', e => { if (editing) { e.preventDefault(); paste(e.clipboardData?.getData('text/plain') || ''); } });
hl.addEventListener('drop', e => e.preventDefault());
hl.addEventListener('input', () => editing && refit());
hl.addEventListener('blur', () => { if (editing && d.hasFocus()) endEdit(true); });

/* ---------- wiring ---------- */
const coarse = matchMedia('(pointer:coarse)');
form.addEventListener('submit', e => { e.preventDefault(); const x = box.value, k = parse(x).do; if (coarse.matches) box.blur(); act(x); if (k !== 'help') box.value = ''; });
d.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => { const l = b.dataset.say; act(l); if (acts.hidden && acts.contains(b)) box.focus({preventScroll: true}); }));
d.querySelectorAll('.needjs').forEach(e => e.hidden = false);
let wide = innerWidth; addEventListener('resize', () => { if (innerWidth === wide) return; wide = innerWidth; if (!editing) { tok++; vt?.skipTransition(); park(); draw(now); } });

/* ---------- Fire us ---------- */
const own = $('.own'), stage = $('.stage'), ring = $('.ring'), btn = $('.fire'), note = $('#fired'), bye = $('.bye'), row = [...d.querySelectorAll('.acct')], tags = row.map(r => $('.tag', r)), lines = row.map(r => [$('.ln', r), $('.on', r)]);
const A = {y: 0, r: 0, vy: 0, vr: 0}, END = "That's the whole breakup."; let fired = false, turn = 0, spin = 0, mode = '', lt = 0;
function step(t) {
  const dt = Math.min((t - lt) / 1000 || .016, .032); lt = t;
  if (mode === 'tip') { A.vr += (420 * (-12 - A.r) - 13 * A.vr) * dt; A.r += A.vr * dt; }
  if (mode === 'fall') { A.vy += 4600 * dt; A.vr -= 46 * dt; A.y += A.vy * dt; A.r += A.vr * dt; if (stage.getBoundingClientRect().top + A.y > innerHeight + 60) { mode = ''; ring.style.visibility = 'hidden'; } }
  if (mode === 'back') { A.vy += (170 * -A.y - 21 * A.vy) * dt; A.vr += (170 * -A.r - 18 * A.vr) * dt; A.y += A.vy * dt; A.r += A.vr * dt; if (Math.abs(A.y) + Math.abs(A.vy) / 20 + Math.abs(A.r) < .5) { A.y = A.r = A.vy = A.vr = 0; mode = ''; } }
  ring.style.transform = A.y || A.r ? `translateY(${A.y}px) rotate(${A.r}deg)` : ''; spin = mode ? requestAnimationFrame(step) : 0;
}
const start = m => { mode = m; if (!spin) { lt = performance.now(); spin = requestAnimationFrame(step); } };
let ghosts = [], moves = [];
const box4 = l => { const s = $('strong', l[0]).getBoundingClientRect(), o = l[1].getBoundingClientRect(); return [s.left, s.top, s.height, o.left, o.top]; };
/* the list flips between "inside the C" and "the ending"; each line travels from wherever it is right now */
function morph(free, gap) {
  const a = lines.map(box4), tb = free ? tags.map(t => t.getBoundingClientRect()) : null, sb = stage.getBoundingClientRect();
  moves.forEach(m => m.cancel()); moves = []; ghosts.forEach(g => g.remove()); ghosts = [];
  own.classList.toggle('free', free); bye.textContent = free ? END : ''; bye.style.opacity = free ? 0 : '';
  const b = lines.map(box4);
  lines.forEach((l, i) => {
    const o = {duration: free ? 480 : 420, delay: i * gap, easing: EASE, fill: 'backwards'}, [x, y, h, u, v] = a[i], n = b[i];
    moves.push(l[0].animate({transform: [`translate(${x - n[0]}px,${y - n[1]}px) scale(${h / n[2]})`, 'none']}, o), l[1].animate({transform: [`translate(${u - n[3]}px,${v - n[4]}px)`, 'none']}, o));
    if (!free) { moves.push(tags[i].animate({opacity: [0, 1], transform: ['scale(.9)', 'none']}, {duration: 240, delay: 160 + i * gap, easing: EASE, fill: 'backwards'}), $('.who', row[i]).animate({opacity: [0, 1]}, {duration: 240, delay: 160 + i * gap, fill: 'backwards'})); return; }
    moves.push($('.yours', l[0]).animate({opacity: [0, 1]}, {duration: 260, delay: i * gap + 170, fill: 'backwards'}));
    const g = el('span', 'tag ghost-tag', tags[i].textContent); g.setAttribute('aria-hidden', 'true'); g.style.left = tb[i].left - sb.left + 'px'; g.style.top = tb[i].top - sb.top + 'px'; stage.append(g); ghosts.push(g);
    const f = g.animate([{transform: 'none', opacity: 1}, {opacity: 1, offset: .55}, {transform: `translateY(150px) rotate(${i % 2 ? -13 : 16}deg)`, opacity: 0}], {duration: 430, delay: i * gap, easing: 'cubic-bezier(.4,0,.9,.55)', fill: 'both'}); f.onfinish = () => g.remove(); moves.push(f);
  });
}
function finish() { note.textContent = 'All five accounts are still on.'; bye.textContent = END; bye.style.opacity = ''; }
async function fire() {
  const k = ++turn; fired = !fired; own.classList.toggle('fired', fired);
  const ok = async ms => { await wait(ms); return k === turn; }, flip = () => { btn.textContent = fired ? 'Hire us back' : 'Fire us'; };
  if (calm.matches) { mode = ''; A.y = A.r = A.vy = A.vr = 0; ring.style.transform = ''; ring.style.visibility = fired ? 'hidden' : ''; own.classList.toggle('free', fired); flip(); if (fired) finish(); else { bye.textContent = ''; note.textContent = "Thanks. You can still fire us."; } return; }
  if (fired) {
    note.textContent = 'Oh. OK.'; ring.style.visibility = ''; start('tip');
    const low = stage.getBoundingClientRect().bottom - innerHeight; if (low > 0) scrollBy({top: Math.min(low, btn.getBoundingClientRect().top - 90)});
    if (!await ok(350)) return; A.vr = -14; start('fall'); flip();
    if (!await ok(450)) return; morph(true, 75);
    if (!await ok(1000)) return; finish(); bye.animate({opacity: [0, 1], transform: ['translateY(14px)', 'none']}, {duration: 420, easing: EASE});
  } else {
    flip(); bye.textContent = ''; ring.style.visibility = ''; note.textContent = 'Thanks. You can still fire us.';
    if (A.y > innerHeight) { A.y = innerHeight; A.vy = 0; } A.r = Math.max(-60, A.r); start('back');
    if (own.classList.contains('free')) morph(false, 35);
  }
}
btn.addEventListener('click', fire);
})();
