/* ============================================================
   InstantDesign — shared prototype state
   One source of truth across Dashboard / Composer / Calendar.
   Persisted in localStorage so the flow survives navigation + reload.
   ============================================================ */
(function(){
  const KEY = 'id-proto-v1';

  // ---- Seed data ------------------------------------------------
  const SEED = {
    posts: [
      {
        id:'p1', kicker:'Behind the roast', thumbBig:'Slow is a flavor.', title:'Slow is a flavor',
        plat:'Instagram', format:'Carousel', day:'Mon', date:'Jun 16', time:'8:00am', dateNum:16,
        grad:'linear-gradient(150deg,#2a1206,#6e2a10 60%,#E86A3C)', status:'needs-approval', sel:0,
        cap:'Some mornings ask for patience. We roasted this batch a few degrees cooler and a few minutes longer — and you can taste it.',
        directions:[
          {title:'"Slow is a flavor"', sub:'Behind the roast · editorial', tag:'carousel', grad:'linear-gradient(150deg,#2a1206,#6e2a10 60%,#E86A3C)', k:'Behind the roast', big:'Slow is a<br>flavor.', small:"This week's single-origin, roasted by hand.",
           cap:"Some mornings ask for patience. We roasted this batch a few degrees cooler and a few minutes longer — and you can taste it.\n\n#ember #singleorigin #slowroast",
           why:'This leads with <b>process &amp; patience</b> — your #1 marketing angle, the one that earns 2.4× more saves. The slow-roast story matches your <b>craft-forward</b> positioning without claiming superlatives.',
           bullets:['Pulls your top angle from <a href="brand-brain.html">Brand Brain</a>','Voice matches your warm, unpretentious tone','Carousel format — your highest-saving on Mondays']},
          {title:'Roast-day timelapse', sub:'Behind the roast · video', tag:'reel', grad:'linear-gradient(135deg,#6e2a10,#F2A24B)', k:'Behind the roast', big:'Watch it<br>turn.', small:'90 seconds of a single batch coming alive.',
           cap:"From green to glossy in real time. The exact moment the beans crack is the moment the flavor decides what it wants to be.\n\n#roastday #ember #craftcoffee",
           why:'Same angle, but as <b>video</b> — and Reels are beating static <b>2.3×</b> for you this month. I\'d run this if you want reach over saves.',
           bullets:['Capitalizes on your Reels momentum','Process angle, motion format','Best for top-of-funnel reach']},
          {title:'Subscription spotlight', sub:'Product · your top seller, $24', tag:'carousel', grad:'linear-gradient(150deg,#1a0c04,#C9532E 55%,#F2A24B)', k:'Product', big:'The 6am<br>club.', small:'Single-Origin Subscription · $24 / mo',
           cap:"Never run out of the good stuff. Our Single-Origin Subscription lands fresh on your doorstep every month — $24, cancel anytime.\n\n#ember #coffeesubscription",
           why:'Pushes your <b>top seller</b> with the "never run out" hook — your #2 angle and best converter for new buyers (+38% CTR).',
           bullets:['Features your top-selling product','Conversion angle, not awareness','Use when sales is the goal this week']},
          {title:'Barista quote card', sub:'Cafe culture · static', tag:'static', grad:'linear-gradient(135deg,#3a1808,#E86A3C)', k:'Cafe culture', big:'"Good coffee<br>is patience."', small:'— Mara, head roaster',
           cap:"Mara's been pulling shots here for six years. Her one rule: never rush the bloom.\n\n#embercoffee #baristalife",
           why:'A <b>maker story</b> — your #3 angle, which builds trust 1.9× faster than product shots. Quietest reach, strongest brand equity.',
           bullets:['People-first content builds trust','Lower reach, higher affinity','Good for community goal']},
          {title:'Limited drop teaser', sub:'Product · static', tag:'static', grad:'linear-gradient(135deg,#1a0c04,#F2A24B)', k:'Limited', big:'Almost<br>gone.', small:'Ethiopia Yirgacheffe · 40 bags left',
           cap:"This season's Yirgacheffe is down to the last 40 bags. Bright, floral, and not coming back until next harvest.\n\n#singleorigin #limiteddrop",
           why:'Scarcity play on a seasonal SKU I spotted on Shopify. Effective, but use sparingly — overuse erodes the craft trust you\'ve built.',
           bullets:['Detected new seasonal launch on Shopify','Urgency angle — use occasionally','Pairs with low stock alerts']},
        ],
      },
      {
        id:'p2', kicker:'Product', thumbBig:'The 6am club.', title:'Subscription spotlight',
        plat:'Instagram', format:'Reel', day:'Wed', date:'Jun 18', time:'8:00am', dateNum:18,
        grad:'linear-gradient(150deg,#1a0c04,#C9532E 55%,#F2A24B)', status:'needs-approval', sel:0,
        cap:'Your top seller, framed for new buyers. Single-Origin Subscription, $24 — never run out, always fresh.',
        directions:[
          {title:'"The 6am club"', sub:'Product · reel', tag:'reel', grad:'linear-gradient(150deg,#1a0c04,#C9532E 55%,#F2A24B)', k:'Product', big:'The 6am<br>club.', small:'Single-Origin Subscription · $24 / mo',
           cap:"For the ones up before the world. Your monthly Single-Origin Subscription, $24 — never run out of the good stuff.\n\n#ember #coffeesubscription #morningritual",
           why:'Leads with your <b>top seller</b> in motion. Subscription convenience is your #2 angle (+38% CTR) and Reels are pulling 2.3× more reach this month.',
           bullets:['Top-selling product, conversion angle','Reel format rides your video momentum','Aimed at new-buyer acquisition']},
          {title:'Unboxing first sip', sub:'Product · reel', tag:'reel', grad:'linear-gradient(135deg,#2A1206,#E86A3C)', k:'Product', big:'First<br>sip.', small:'The subscriber unboxing, start to pour',
           cap:"The doormat thud, the bag crack, the first pour. Subscription means this happens every month — automatically.\n\n#ember #unboxing #freshcoffee",
           why:'Same product, softer sell — leads with sensory delight before the offer. Builds desire, lighter on the ask.',
           bullets:['Sensory-first, product second','Warmer brand tone','Good if sales feels too pushy this week']},
          {title:'Subscriber math', sub:'Product · carousel', tag:'carousel', grad:'linear-gradient(135deg,#3a1808,#F2A24B)', k:'Why subscribe', big:'$24,<br>sorted.', small:'A month of mornings, one decision',
           cap:"One subscription = ~30 cups of single-origin you actually look forward to. Cancel anytime — most don't.\n\n#ember #coffeesubscription",
           why:'Rational angle for the fence-sitters. Carousel lets the value stack build slide by slide.',
           bullets:['Value-justification angle','Carousel format for the breakdown','Best for high-intent followers']},
        ],
      },
      {
        id:'p3', kicker:'Brew education', thumbBig:'Grind matters.', title:'Why coffee tastes flat',
        plat:'X / Twitter', format:'Thread', day:'Fri', date:'Jun 20', time:'8:30am', dateNum:20,
        grad:'linear-gradient(150deg,#2A1206,#8A5A3A 60%,#E86A3C)', status:'needs-approval', sel:0,
        cap:'A short thread on grind size — the one thing most home brewers get wrong. Ends with your House Blend as the easy fix.',
        directions:[
          {title:'"Why your coffee tastes flat"', sub:'Brew education · thread', tag:'thread', grad:'linear-gradient(150deg,#2A1206,#8A5A3A 60%,#E86A3C)', k:'Brew education', big:'Grind<br>matters.', small:'A thread on the one thing most people get wrong',
           cap:"Your coffee tastes flat? It's almost always grind size. A quick thread on getting it right 👇\n\n(and the easy fix: our House Blend, pre-dialed)\n\n#coffeetips #homebrew",
           why:'Educational threads are your strongest <b>X</b> format for replies. Ends on your House Blend as a soft, helpful CTA — not a hard sell.',
           bullets:['Education angle builds authority','Thread format = your best on X','Soft product tie-in at the end']},
          {title:'Grind-size cheat sheet', sub:'Brew education · static', tag:'static', grad:'linear-gradient(135deg,#2A1206,#C9532E)', k:'Brew education', big:'Coarse →<br>fine.', small:'Save this for your next brew',
           cap:"Save-worthy: the grind-size cheat sheet for every method. French press to espresso, sorted.\n\n#coffeetips #homebrew #ember",
           why:'Same knowledge, packaged as a <b>saveable</b> reference card. Trades replies for saves and shares.',
           bullets:['High-save reference format','Authority without the sell','Repurposable to IG later']},
          {title:'Common brew mistakes', sub:'Brew education · thread', tag:'thread', grad:'linear-gradient(135deg,#3a1808,#8A5A3A)', k:'Brew education', big:'5<br>mistakes.', small:'The ones costing you flavor',
           cap:"5 brewing mistakes quietly ruining your morning cup — and the 30-second fixes 👇\n\n#coffeetips #homebrew",
           why:'Listicle framing for reach. Slightly more clickbait-y — use if engagement is the week\'s goal.',
           bullets:['Listicle hook for reach','Higher click-through, lower depth','Engagement-goal play']},
        ],
      },
    ],
    events: [
      {cls:'post',  icon:'↑', html:'Published <b>"First light"</b> to Instagram', t:'TODAY · 8:02AM · 412 reach so far'},
      {cls:'learn', icon:'◆', html:'Noticed Reels are beating static <b>2.3×</b> — shifting next week\'s mix toward video', t:'TODAY · 7:40AM'},
      {cls:'draft', icon:'✎', html:'Drafted <b>4 options</b> for next Monday\'s slot', t:'YESTERDAY · 6:15PM'},
      {cls:'post',  icon:'↑', html:'Published <b>"Weekend hours"</b> to Instagram + X', t:'YESTERDAY · 9:00AM'},
      {cls:'learn', icon:'◆', html:'Updated your Brand Brain — new <b>seasonal launch</b> detected on Shopify', t:'WED · 2:11PM'},
    ],
  };

  // ---- Store ----------------------------------------------------
  function load(){
    try{ var raw = localStorage.getItem(KEY); if(raw) return JSON.parse(raw); }catch(e){}
    return JSON.parse(JSON.stringify(SEED));
  }
  function save(s){ try{ localStorage.setItem(KEY, JSON.stringify(s)); }catch(e){} }

  let state = load();

  const API = {
    all(){ return state; },
    posts(){ return state.posts; },
    post(id){ return state.posts.find(function(p){return p.id===id;}); },
    pending(){ return state.posts.filter(function(p){return p.status==='needs-approval';}); },
    pendingCount(){ return API.pending().length; },
    events(){ return state.events; },
    setSelection(id, idx){ var p=API.post(id); if(p){ p.sel=idx; save(state);} },
    approve(id, opts){
      var p = API.post(id); if(!p) return;
      opts = opts || {};
      p.status = 'scheduled';
      if(opts.when){ p.date = opts.when.date || p.date; p.time = opts.when.time || p.time; p.day = opts.when.day || p.day; }
      var d = p.directions[p.sel||0];
      state.events.unshift({cls:'post', icon:'✓', html:'Approved <b>"'+(d?d.title.replace(/"/g,''):p.title)+'"</b> — scheduled for '+p.plat+', '+p.day+' '+p.time, t:'JUST NOW · BY YOU'});
      save(state);
    },
    skip(id){
      var p = API.post(id); if(!p) return;
      p.status = 'skipped';
      state.events.unshift({cls:'draft', icon:'✎', html:'Skipped <b>"'+p.title+'"</b> — I\'ll bring a fresh direction for this slot', t:'JUST NOW · BY YOU'});
      save(state);
    },
    publish(id){
      var p = API.post(id); if(!p) return;
      p.status = 'published';
      var d = p.directions[p.sel||0];
      state.events.unshift({cls:'post', icon:'↑', html:'Published <b>"'+(d?d.title.replace(/"/g,''):p.title)+'"</b> to '+p.plat, t:'JUST NOW · AUTOMATIC'});
      save(state);
    },
    reset(){ state = JSON.parse(JSON.stringify(SEED)); save(state); },
  };

  window.IDState = API;
})();
