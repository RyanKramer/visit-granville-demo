(() => {
  const PLACES = [
    {
      id: "strong-arm-baking",
      name: "Strong Arm Baking Co.",
      category: "Eat & Drink",
      town: "Oxford",
      address: "117 Main St., Oxford, NC 27565",
      hours: "Wed–Sat · Bakery, Coffee & Lunch",
      desc: "Beloved downtown Oxford artisan bakery serving naturally leavened breads, flaky pastries, espresso, and locally sourced lunches across from The Orpheum.",
      url: "https://www.visitnc.com/itinerary/gather-together-ultimate-small-town-getaway-granville-county"
    },
    {
      id: "tobacco-wood-brewing",
      name: "Tobacco Wood Brewing Co.",
      category: "Eat & Drink",
      town: "Oxford",
      address: "117 Wall St., Oxford, NC 27565",
      hours: "Tue–Sun · Taproom & Kitchen",
      desc: "North Carolina's first female, veteran-owned brewery—pouring small-batch craft beers alongside flatbreads, sandwiches, and family-friendly patio seating.",
      url: "https://www.visitnc.com/itinerary/gather-together-ultimate-small-town-getaway-granville-county"
    },
    {
      id: "cedar-creek-gallery",
      name: "Cedar Creek Gallery",
      category: "Things To Do",
      town: "Creedmoor",
      address: "1150 Fleming Rd., Creedmoor, NC 27522",
      hours: "Daily 10 AM – 6 PM",
      desc: "Nationally acclaimed fine craft gallery nestled in wooded Piedmont gardens, showcasing 200+ American potters, glassblowers, woodworkers, and jewelers.",
      url: "https://cedarcreekgallery.com/"
    },
    {
      id: "kerr-lake",
      name: "Kerr Lake State Recreation Area",
      category: "Things To Do",
      town: "Stovall",
      address: "Northern Granville County, NC (off US-15)",
      hours: "Open Year-Round · Sunrise to Sunset",
      desc: "50,000 acres of shimmering water and 800 miles of wooded shoreline for boating, striped bass fishing, lakeside camping, and golden-hour paddling.",
      url: "https://www.ncparks.gov/state-parks/kerr-lake-state-recreation-area"
    },
    {
      id: "oxford-oaks-verdigris",
      name: "Oxford Oaks Distillery & Verdigris",
      category: "Eat & Drink",
      town: "Oxford",
      address: "Historic Main St., Oxford, NC 27565",
      hours: "Dinner & Tasting Room",
      desc: "Award-winning small-batch distillery paired with Verdigris—bringing upscale farm-to-table Carolina dining to Oxford's walkable Main Street.",
      url: "https://www.visitnc.com/itinerary/gather-together-ultimate-small-town-getaway-granville-county"
    },
    {
      id: "hub-on-main",
      name: "The Hub on Main",
      category: "Things To Do",
      town: "Oxford",
      address: "100 Main St., Oxford, NC 27565",
      hours: "Downtown Market & Studios",
      desc: "Vibrant downtown Oxford marketplace and small-business incubator featuring local artists, handcrafted gifts, creative studios, beer, and wine.",
      url: "https://www.visitnc.com/itinerary/gather-together-ultimate-small-town-getaway-granville-county"
    },
    {
      id: "lake-rogers-park",
      name: "Lake Rogers Park",
      category: "Things To Do",
      town: "Creedmoor",
      address: "1718 NC-56, Creedmoor, NC 27522",
      hours: "Daily · Boat Rentals Seasonal",
      desc: "175-acre scenic lake just northwest of downtown Creedmoor with fishing piers, kayak and paddleboat rentals, wooded walking trails, and picnic shelters.",
      url: "https://visitgranvillenc.com/uniquely-carolina/parks-rec/"
    },
    {
      id: "sunnyside-on-main",
      name: "Sunnyside on Main",
      category: "Eat & Drink",
      town: "Creedmoor",
      address: "Main St., Creedmoor, NC 27522",
      hours: "Breakfast, Coffee & Ice Cream",
      desc: "Creedmoor's welcoming morning and afternoon stop for fresh breakfast sandwiches, specialty espresso drinks, lunch, and hand-scooped ice cream.",
      url: "https://thelocalpalate.com/articles/the-perfect-day-in-granville-north-carolina/"
    },
    {
      id: "lake-holt-butner",
      name: "Lake Holt & Falls Lake Access",
      category: "Things To Do",
      town: "Butner",
      address: "Butner, NC 27509 (I-85 Exits 186 & 189)",
      hours: "Open Daily · Boating & Fishing",
      desc: "Peaceful Piedmont waters minutes from Durham and I-85—ideal for calm morning kayaking, bank fishing, birdwatching, and wooded trail loops.",
      url: "https://visitgranvillenc.com/uniquely-carolina/outdoors/"
    },
    {
      id: "granville-athletic-park",
      name: "Granville Athletic Park (GAP)",
      category: "Sports & Venues",
      town: "Oxford",
      address: "4615 Belltown Rd., Oxford, NC 27565",
      hours: "Daily · Regional Tournament Complex",
      desc: "Premier multi-sport tournament complex hosting baseball, softball, soccer, walking trails, and family playgrounds just off I-85 Exit 202.",
      url: "https://visitgranvillenc.com/uniquely-carolina/parks-rec/"
    },
    {
      id: "best-western-creedmoor",
      name: "Best Western Butner Creedmoor Inn",
      category: "Stay",
      town: "Creedmoor",
      address: "I-85 Exit 191 · Creedmoor, NC 27522",
      hours: "24-Hour Check-In · Free Breakfast",
      desc: "Convenient I-85 Exit 191 home base minutes from Cedar Creek Gallery, Lake Rogers Park, Falls Lake, and a 25-minute drive to Durham and Raleigh.",
      url: "https://www.bestwestern.com/en-us/book/hotel/creedmoor/best-western-butner-creedmoor-inn/34167"
    },
    {
      id: "comfort-inn-oxford",
      name: "Comfort Inn & Suites Oxford South",
      category: "Stay",
      town: "Oxford",
      address: "I-85 Exit 202/204 · Oxford, NC 27565",
      hours: "24-Hour Check-In · Group Friendly",
      desc: "Comfortable overnight stay near Granville Athletic Park and Oxford's historic downtown—popular with weekenders, festival guests, and visiting sports families.",
      url: "https://visitgranvillenc.com/where-to-stay/"
    },
    {
      id: "quality-inn-butner",
      name: "Quality Inn & Suites Creedmoor-Butner",
      category: "Stay",
      town: "Butner",
      address: "I-85 Exit 191 · Butner / Creedmoor, NC",
      hours: "24-Hour Check-In · Free Parking",
      desc: "Team- and family-friendly suites right off I-85 with quick access to Lake Holt, Butner Athletic Park, and southern Granville County attractions.",
      url: "https://visitgranvillenc.com/where-to-stay/"
    },
    {
      id: "stem-piedmont-trails",
      name: "Stem Backroads & Tar River Preserves",
      category: "Things To Do",
      town: "Stem",
      address: "Stem, NC 27581",
      hours: "Daylight Hours · Scenic Drives & Trails",
      desc: "Rolling Piedmont farmland, quiet Tar River Land Conservancy trails, and authentic rural heritage connecting Creedmoor and Oxford off the beaten path.",
      url: "https://visitgranvillenc.com/uniquely-carolina/agri-tourism/"
    }
  ];

  const I85_EXITS = {
    "204": {
      title: "Exit 204 · NC-96 to Historic Downtown Oxford",
      dist: "5 min from I-85",
      coffee: { name: "Strong Arm Baking Co.", detail: "Fresh croissants, locally roasted coffee & scratch sandwiches on Main St." },
      walk: { name: "Main & College St. Historic District", detail: "Easy 20-minute loop past 200+ Italianate, Victorian & Queen Anne landmarks." },
      bonus: { name: "Tobacco Wood Brewing & The Hub on Main", detail: "Browse local makers or grab a patio pint before getting back on the road—or stay the night." },
      itineraryKey: "craft-weekend"
    },
    "191": {
      title: "Exit 191 · NC-56 to Creedmoor & Butner",
      dist: "4 min from I-85",
      coffee: { name: "Sunnyside on Main", detail: "Breakfast sandwiches, specialty coffee & hand-scooped ice cream in downtown Creedmoor." },
      walk: { name: "Lake Rogers Park Pier & Trail", detail: "Stretch your legs along 175 acres of calm lakefront just minutes west on NC-56." },
      bonus: { name: "Cedar Creek Gallery (10 min)", detail: "Stroll wooded gardens and browse 200+ American craft artists. Hotels right at Exit 191." },
      itineraryKey: "makers-weekend"
    },
    "202": {
      title: "Exit 202 · US-15 Oxford South & Granville Athletic Park",
      dist: "3 min from I-85",
      coffee: { name: "Oxford South Dining & Coffee", detail: "Quick fueling options near US-15 before heading to the fields or downtown Oxford." },
      walk: { name: "Granville Athletic Park Walking Loop", detail: "Paved family-friendly walking trails, shaded pavilions, and playground right off Belltown Rd." },
      bonus: { name: "Overnight Team Lodging", detail: "Comfort Inn & Suites sits minutes away for tournament weekends and I-85 road trippers." },
      itineraryKey: "sports-weekend"
    },
    "189": {
      title: "Exit 189 · Gate Two Rd to Butner & Lake Holt",
      dist: "6 min from I-85",
      coffee: { name: "Butner Local Cafes", detail: "Easy local stops along Central Ave. minutes from the interstate." },
      walk: { name: "Lake Holt Shoreline & Gazebo Park", detail: "Quiet water views, picnic tables, and a refreshing pine-shaded break." },
      bonus: { name: "Camp Butner Heritage", detail: "Explore WWII Piedmont history and head 10 minutes north to Cedar Creek Gallery." },
      itineraryKey: "lakes-weekend"
    },
    "186": {
      title: "Exit 186 · US-15 South to Falls Lake & Southern Granville",
      dist: "7 min from I-85",
      coffee: { name: "Creedmoor / Butner Corridor", detail: "Quick hop up to Creedmoor's Main Street for coffee and baked treats." },
      walk: { name: "Falls Lake Trailheads", detail: "Scenic Piedmont forest trails and lakeside overlooks just north of Durham." },
      bonus: { name: "Easy Triangle Weekend Base", detail: "30 minutes from RDU Airport with small-town rates and zero city traffic." },
      itineraryKey: "lakes-weekend"
    },
    "206": {
      title: "Exit 206 · US-158 to Oxford North, Stovall & Kerr Lake",
      dist: "4–15 min from I-85",
      coffee: { name: "Downtown Oxford (5 min south)", detail: "Swing into Main Street for Strong Arm Baking Co. before heading north to the lake." },
      walk: { name: "Kerr Lake State Recreation Area", detail: "Breathtaking 50,000-acre reservoir overlooks, wooded coves, and boat ramps." },
      bonus: { name: "Unplugged Lake Weekend", detail: "Stay the weekend for sunrise fishing, kayaking, and evening craft brews in Oxford." },
      itineraryKey: "lakes-weekend"
    }
  };

  let EVENTS = [
    {
      id: "hot-sauce",
      title: "NC Hot Sauce Contest & Festival",
      date: "September 2027 (Annual)",
      isoDate: "20270911",
      town: "Oxford",
      category: "Festival",
      cost: "Free",
      venue: "Historic Downtown Oxford",
      desc: "Granville County's signature festival celebrating NC hot sauces, craft breweries, barbecue, live music, and classic cars."
    },
    {
      id: "creedmoor-music",
      title: "Creedmoor Music Festival",
      date: "September 2027 (Annual)",
      isoDate: "20270918",
      town: "Creedmoor",
      category: "Music & Nightlife",
      cost: "Free",
      venue: "Main Street, Creedmoor",
      desc: "Live bands, local craft vendors, food trucks, and family activities filling downtown Creedmoor."
    },
    {
      id: "butner-summer",
      title: "Butner Summer Festival",
      date: "June 2027 (Annual)",
      isoDate: "20270605",
      town: "Butner",
      category: "Festival",
      cost: "Free",
      venue: "Gazebo Park, Butner",
      desc: "Classic car cruise-in, live Carolina music, arts & crafts, and local food in the heart of Butner."
    },
    {
      id: "cedar-creek-kiln",
      title: "Cedar Creek Gallery Spring Kiln Opening",
      date: "April 2027",
      isoDate: "20270410",
      town: "Creedmoor",
      category: "Arts & Craft",
      cost: "Free",
      venue: "1150 Fleming Rd., Creedmoor",
      desc: "Watch resident potters unload fresh stoneware from the wood-fired kiln amid blooming spring gardens."
    },
    {
      id: "oxford-farmers-market",
      title: "Granville County Farmers Market",
      date: "Saturdays · Spring–Fall",
      isoDate: "20270508",
      town: "Oxford",
      category: "Food & Market",
      cost: "Free",
      venue: "Downtown Oxford",
      desc: "Fresh Piedmont produce, local honey, baked goods, and handmade crafts from Granville farms and makers."
    },
    {
      id: "kerr-lake-paddle",
      title: "Kerr Lake Sunrise Paddle & Shoreline Meetup",
      date: "May 2027",
      isoDate: "20270522",
      town: "Stovall",
      category: "Festival",
      cost: "$10",
      venue: "Kerr Lake State Recreation Area",
      desc: "Guided morning kayak loop across calm northern Granville coves, followed by coffee in Oxford."
    }
  ];

  const PRESET_ITINERARIES = {
    "craft-weekend": ["cedar-creek-gallery", "strong-arm-baking", "tobacco-wood-brewing", "comfort-inn-oxford"],
    "lakes-weekend": ["lake-rogers-park", "lake-holt-butner", "kerr-lake", "best-western-creedmoor"],
    "makers-weekend": ["cedar-creek-gallery", "hub-on-main", "sunnyside-on-main", "best-western-creedmoor"],
    "sports-weekend": ["granville-athletic-park", "strong-arm-baking", "tobacco-wood-brewing", "comfort-inn-oxford"]
  };

  let state = {
    cat: "All",
    town: "All",
    query: "",
    saved: JSON.parse(localStorage.getItem("vg_weekend_plan") || "[]"),
    referrals: Number(localStorage.getItem("vg_referrals") || "0")
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];

  function updateReferralCount() {
    $("#referral-count").textContent = String(state.referrals);
  }

  function trackReferral(partnerName) {
    state.referrals += 1;
    localStorage.setItem("vg_referrals", String(state.referrals));
    updateReferralCount();
    const pill = $("#referral-counter");
    pill.setAttribute("title", "Last tracked GA4 outbound referral: " + partnerName);
  }

  function savePlan() {
    localStorage.setItem("vg_weekend_plan", JSON.stringify(state.saved));
    $("#planner-count").textContent = String(state.saved.length);
    renderPlanner();
  }

  function renderDirectory() {
    const q = state.query.trim().toLowerCase();
    const filtered = PLACES.filter((p) => {
      const catOk = state.cat === "All" || p.category === state.cat;
      const townOk = state.town === "All" || p.town === state.town;
      const qOk = !q || (p.name + " " + p.desc + " " + p.town + " " + p.category).toLowerCase().includes(q);
      return catOk && townOk && qOk;
    });

    $("#directory-meta").textContent = `Showing ${filtered.length} verified ${filtered.length === 1 ? "place" : "places"} in Granville County, North Carolina`;

    const grid = $("#directory-grid");
    if (!filtered.length) {
      grid.innerHTML = "<p>No places match those filters. Try clearing your search or selecting All 5 Towns.</p>";
      return;
    }

    grid.innerHTML = filtered.map((p) => {
      const isSaved = state.saved.includes(p.id);
      const catClass = p.category === "Stay" ? "cat-stay" : p.category === "Eat & Drink" ? "cat-eat" : "";
      return `
        <article class="place-card">
          <div>
            <div class="place-top">
              <span class="place-cat ${catClass}">${p.category}</span>
              <span class="place-town">${p.town}, NC</span>
            </div>
            <h3>${p.name}</h3>
            <p class="place-desc">${p.desc}</p>
            <p class="place-meta"><strong>${p.address}</strong><br />${p.hours}</p>
          </div>
          <div class="place-actions">
            <button type="button" class="btn-save ${isSaved ? "saved" : ""}" data-save-id="${p.id}">
              ${isSaved ? "✓ In My Weekend" : "+ Save to Weekend"}
            </button>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="partner-link track-referral" data-partner="${p.name}">
              ${p.category === "Stay" ? "Book Stay ↗" : "Visit Partner ↗"}
            </a>
          </div>
        </article>`;
    }).join("");
  }

  function renderExit(exitNum) {
    const ex = I85_EXITS[exitNum];
    if (!ex) return;
    $("#exit-panel").innerHTML = `
      <div class="exit-header">
        <div>
          <p class="eyebrow">I-85 NORTH CAROLINA &middot; GRANVILLE COUNTY</p>
          <h3>${ex.title}</h3>
        </div>
        <span class="exit-distance">${ex.dist}</span>
      </div>
      <div class="exit-stops">
        <div class="exit-stop-box">
          <span>Coffee &amp; Local Bite</span>
          <strong>${ex.coffee.name}</strong>
          <p>${ex.coffee.detail}</p>
        </div>
        <div class="exit-stop-box">
          <span>20-Minute Walk</span>
          <strong>${ex.walk.name}</strong>
          <p>${ex.walk.detail}</p>
        </div>
        <div class="exit-stop-box">
          <span>Why Come Back</span>
          <strong>${ex.bonus.name}</strong>
          <p>${ex.bonus.detail}</p>
        </div>
      </div>
      <button type="button" class="btn btn-gold" data-load-itinerary="${ex.itineraryKey}">
        Turn Exit ${exitNum} Into a Weekend Plan &rarr;
      </button>
    `;
  }

  function renderEvents() {
    const town = $("#event-town-filter").value;
    const cat = $("#event-cat-filter").value;
    const freeOnly = $("#event-free-only").checked;

    const list = EVENTS.filter((ev) => {
      const tOk = town === "All" || ev.town === town;
      const cOk = cat === "All" || ev.category === cat;
      const fOk = !freeOnly || ev.cost.toLowerCase() === "free";
      return tOk && cOk && fOk;
    });

    $("#events-grid").innerHTML = list.map((ev) => `
      <article class="event-card">
        <div>
          <div class="event-date-row">
            <span class="event-date">${ev.date}</span>
            <span class="event-cost">${ev.cost}</span>
          </div>
          <h3>${ev.title}</h3>
          <p>${ev.desc}</p>
          <p class="event-loc">${ev.venue} &middot; ${ev.town}, NC</p>
        </div>
        <div class="event-actions">
          <span class="place-town">${ev.category}</span>
          <button type="button" class="ics-btn" data-ics-id="${ev.id}">+ Add to Calendar (.ics)</button>
        </div>
      </article>
    `).join("") || "<p>No events match those filters.</p>";
  }

  function renderPlanner() {
    const wrap = $("#planner-items");
    if (!state.saved.length) {
      wrap.innerHTML = '<p style="color:#4b525c;font-size:0.92rem;">Your Granville County weekend is empty. Click <strong>+ Save to Weekend</strong> on any attraction, brewery, or hotel—or load a curated itinerary from our Stories section.</p>';
      return;
    }
    wrap.innerHTML = state.saved.map((id) => {
      const p = PLACES.find((x) => x.id === id);
      if (!p) return "";
      return `
        <div class="planner-item">
          <div>
            <strong>${p.name}</strong>
            <span>${p.category} &middot; ${p.town}, NC</span>
          </div>
          <button type="button" class="remove-item-btn" data-remove-id="${p.id}" aria-label="Remove ${p.name}">Remove</button>
        </div>`;
    }).join("");
  }

  function openDrawer() {
    $("#planner-backdrop").hidden = false;
    $("#planner-drawer").hidden = false;
    $("#close-planner-btn").focus();
  }
  function closeDrawer() {
    $("#planner-backdrop").hidden = true;
    $("#planner-drawer").hidden = true;
  }
  function openEventModal() {
    $("#event-modal-backdrop").hidden = false;
    $("#event-modal").hidden = false;
    $("#ev-title").focus();
  }
  function closeEventModal() {
    $("#event-modal-backdrop").hidden = true;
    $("#event-modal").hidden = true;
  }

  document.addEventListener("click", (e) => {
    const saveBtn = e.target.closest("[data-save-id]");
    if (saveBtn) {
      const id = saveBtn.dataset.saveId;
      if (state.saved.includes(id)) state.saved = state.saved.filter((x) => x !== id);
      else state.saved.push(id);
      savePlan();
      renderDirectory();
      return;
    }

    const remBtn = e.target.closest("[data-remove-id]");
    if (remBtn) {
      state.saved = state.saved.filter((x) => x !== remBtn.dataset.removeId);
      savePlan();
      renderDirectory();
      return;
    }

    const loadItin = e.target.closest("[data-load-itinerary]");
    if (loadItin) {
      const ids = PRESET_ITINERARIES[loadItin.dataset.loadItinerary] || [];
      state.saved = [...new Set([...state.saved, ...ids])];
      savePlan();
      renderDirectory();
      openDrawer();
      return;
    }

    const refLink = e.target.closest(".track-referral");
    if (refLink) {
      trackReferral(refLink.dataset.partner || "Partner");
    }

    const townBtn = e.target.closest("[data-filter-town]");
    if (townBtn) {
      state.town = townBtn.dataset.filterTown;
      $("#town-filter").value = state.town;
      renderDirectory();
      $("#directory").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const quickCat = e.target.closest("[data-quick-cat]");
    if (quickCat) {
      state.cat = quickCat.dataset.quickCat;
      $$(".cat-tab").forEach((t) => {
        const active = t.dataset.cat === state.cat;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderDirectory();
      return;
    }

    const icsBtn = e.target.closest("[data-ics-id]");
    if (icsBtn) {
      const ev = EVENTS.find((x) => x.id === icsBtn.dataset.icsId);
      if (ev) {
        const ics = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Visit Granville County NC//Events//EN",
          "BEGIN:VEVENT",
          "SUMMARY:" + ev.title,
          "DTSTART;VALUE=DATE:" + ev.isoDate,
          "LOCATION:" + ev.venue + ", " + ev.town + ", NC",
          "DESCRIPTION:" + ev.desc,
          "END:VEVENT",
          "END:VCALENDAR"
        ].join("\r\n");
        const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = ev.id + "-granville-nc.ics";
        a.click();
      }
    }
  });

  $$(".cat-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.cat = tab.dataset.cat;
      $$(".cat-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderDirectory();
    });
  });

  $("#town-filter").addEventListener("change", (e) => { state.town = e.target.value; renderDirectory(); });
  $("#search-listings").addEventListener("input", (e) => { state.query = e.target.value; renderDirectory(); });

  $$(".exit-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      $$(".exit-pill").forEach((p) => {
        p.classList.toggle("active", p === pill);
        p.setAttribute("aria-selected", String(p === pill));
      });
      renderExit(pill.dataset.exit);
    });
  });

  $("#event-town-filter").addEventListener("change", renderEvents);
  $("#event-cat-filter").addEventListener("change", renderEvents);
  $("#event-free-only").addEventListener("change", renderEvents);

  $("#toggle-takeover").addEventListener("click", () => {
    const banner = $("#takeover-banner");
    const isHidden = banner.hidden;
    banner.hidden = !isHidden;
    $("#toggle-takeover").setAttribute("aria-expanded", String(isHidden));
  });
  $("#close-takeover").addEventListener("click", () => {
    $("#takeover-banner").hidden = true;
    $("#toggle-takeover").setAttribute("aria-expanded", "false");
  });

  const setMobileMenu = (open) => {
    const nav = $("#mobile-nav");
    const btn = $("#mobile-menu-btn");
    nav.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    btn.classList.toggle("is-open", open);
  };
  $("#mobile-menu-btn").addEventListener("click", () => {
    setMobileMenu($("#mobile-nav").hidden);
  });
  $$("#mobile-nav a").forEach((a) => a.addEventListener("click", () => setMobileMenu(false)));

  $("#open-planner-btn").addEventListener("click", openDrawer);
  $("#close-planner-btn").addEventListener("click", closeDrawer);
  $("#planner-backdrop").addEventListener("click", closeDrawer);
  $("#upsell-all-stays").addEventListener("click", () => {
    closeDrawer();
    state.cat = "Stay";
    $$(".cat-tab").forEach((t) => {
      const active = t.dataset.cat === "Stay";
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    renderDirectory();
  });
  $("#clear-plan-btn").addEventListener("click", () => {
    state.saved = [];
    savePlan();
    renderDirectory();
    $("#planner-feedback").textContent = "Weekend plan cleared.";
  });
  $("#copy-plan-btn").addEventListener("click", () => {
    const names = state.saved.map((id) => PLACES.find((x) => x.id === id)?.name).filter(Boolean);
    const summary = names.length
      ? "My Granville County, NC Weekend: " + names.join(" → ") + " (visitgranvillenc.com)"
      : "Explore Granville County, North Carolina at visitgranvillenc.com";
    navigator.clipboard?.writeText(summary).catch(() => {});
    $("#planner-feedback").textContent = "Itinerary copied to clipboard!";
  });

  $("#open-event-modal").addEventListener("click", openEventModal);
  $("#hero-submit-event").addEventListener("click", openEventModal);
  $("#partner-submit-event").addEventListener("click", openEventModal);
  $("#close-event-modal").addEventListener("click", closeEventModal);
  $("#event-modal-backdrop").addEventListener("click", closeEventModal);

  $("#event-submit-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const newEv = {
      id: "user-" + Date.now(),
      title: $("#ev-title").value.trim(),
      date: $("#ev-date").value + " (Pending TDA Review)",
      isoDate: ($("#ev-date").value || "2027-05-15").replace(/-/g, ""),
      town: $("#ev-town").value,
      category: $("#ev-cat").value,
      cost: $("#ev-cost").value.trim() || "Free",
      venue: $("#ev-venue").value.trim(),
      desc: "Submitted via on-site community portal with photo rights confirmed. Accessibility: " + ($("#ev-access").value.trim() || "Standard access")
    };
    EVENTS.unshift(newEv);
    renderEvents();
    $("#ev-submit-status").textContent = "Submitted! Confirmation email queued and event added to the preview moderation feed.";
    e.target.reset();
    setTimeout(() => { closeEventModal(); $("#ev-submit-status").textContent = ""; }, 1800);
  });

  $("#newsletter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    $("#nl-status").textContent = "Subscribed to the Granville County Weekly Events Digest!";
    e.target.reset();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeEventModal();
      if (!$("#mobile-nav").hidden) {
        setMobileMenu(false);
        $("#mobile-menu-btn").focus();
      }
    }
  });

  updateReferralCount();
  savePlan();
  renderDirectory();
  renderExit("204");
  renderEvents();
})();


// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
