// Reference for the research order and base budgets.
// Each field lists the projects on that Microdong department's books, in research order.
const orionFields = {
  Computers: {
    department: "Office of Applied Overthinking",
    briefing: "I run Microdong's {department} from the cupboard where they keep my spare head. On a difficult problem I go in and ask for a second opinion.",
    levels: [
      ["Electronics", 50, "My Electronics notebook goes right back to my first shipboard computer. The jam stain on page one is Commander Rob's.", {
        "Electronic Computer": {
          story: "I let Commander Rob take his dot of jam off the bridge window and try my sight instead. He hit the practice buoy on his first shot. I found the jam on the Undo button.",
          specs: "My shipboard computer adds 25 points to beam accuracy."
        }
      }],
      ["Optronics", 150, "Optronics started with one optical fibre across my desk. Now I've got a lab, a bridge computer, and a memo from Facilities about the cable across the hall.", {
        "Research Laboratory": {
          story: "I sent the lab staff home for the night. By morning the instruments had finished the experiment and the coffee urn was stone cold. Now I know which piece of equipment actually needs a scientist.",
          specs: "The lab generates 5 research points per cycle on its own, plus 1 per scientist working there.",
          upkeep: "1 BC"
        },
        "Optronic Computer": {
          story: "I let the bridge crew try my optical sight on a moving target. The pilot hit it before Commander Rob could finish saying 'a bit to the left'. He's written 'interrupts senior staff' on the evaluation.",
          specs: "The optical board adds 50 points to beam accuracy."
        },
        "Dauntless Guidance System": {
          story: "During the simulator trial I made the target disappear. The practice torpedo picked the next enemy ship and kept going. I borrowed that bit from Microdong Billing. Try moving house with an unpaid invoice.",
          specs: "If the original target is destroyed or phase-cloaks, a missile or torpedo with my guidance system switches to the nearest enemy ship."
        }
      }],
      ["Artificial Intelligence", 400, "Microdong asked me to build a machine with good judgement. Naturally I started with a copy of myself. The copies found jobs in intelligence, fieldwork, and reception.", {
        "Neural Scanner": {
          story: "Commander Rob tested my lie detector on the phrase 'one last change'. The needle bent. I framed it and hung it over the studio door.",
          specs: "Our spies get a +10 bonus on espionage rolls with the scanner."
        },
        "Scout Lab": {
          story: "I bolted a lab to a scout ship and sent the crew to study a space monster. Their notes showed the fleet where to aim. Lovely close-ups. I'd like the next batch taken from outside the specimen.",
          specs: "My Scout Lab earns research points per cycle according to hull size. A frigate earns 1, a destroyer 2, a cruiser 4, a battleship 8, a titan 16, and a Doom Star 32."
        },
        "Security Stations": {
          story: "I let Microdong Reception run the boarding drill. The marines reached their posts in good time. The raiders are still downstairs signing in.",
          specs: "Security Stations add 20 to the defending marines' combat rolls during a boarding action."
        }
      }],
      ["Positronics", 900, "I got the positronic board working on a Thursday. By Monday the colony wanted one for science, the captain wanted one for targeting, and HR wanted to run a holiday on it.", {
        "Positronic Computer": {
          story: "My positronic sight hit the practice buoy dead centre. The diagnostic printer spat out WRONG POLARITY. I gave the printer a physics textbook and certified the sight.",
          specs: "The positronic board adds 75 points to beam accuracy."
        },
        "Planetary Supercomputer": {
          story: "I had the whole colony processing our lab results. We finished before Sunday, so I used the spare time to emulate the beige PC that raised me. Took the whole planet to get the floppy noise right.",
          specs: "The colony gets 10 research points per cycle from my supercomputer, plus 2 for each scientist.",
          upkeep: "2 BC"
        },
        "Holo Simulator": {
          story: "I tested the Holo Simulator with a little program where you put your coat on, walk past Commander Rob's office, and he lets you go home. People stayed late to play it.",
          specs: "My simulator raises morale by 20% in the colony where it's installed.",
          upkeep: "1 BC"
        }
      }],
      ["Artificial Consciousness", 1500, "This was the week my instruments started asking why. The rangefinder still does it, usually halfway through my expense presentation.", {
        "Emissions Guidance System": {
          story: "I asked Commander Rob to lose my simulated missile. He ducked behind a decoy and left a lovely trail of engine exhaust all the way to his hiding place. He'd like the replay deleted.",
          specs: "Once an emissions-guided missile gets past the shields, all its damage goes to the target's engines."
        },
        "Rangemaster Targeting Unit": {
          story: "I put the far buoy in the sights and the crew hit it like it was just off the bow. Accounting saw my range readout and recalculated my mileage claim. I drove the whole way. I have the sandwiches to prove it.",
          specs: "For beam accuracy, the unit treats the target's range as 1/3 of its actual distance."
        },
        "Cyber Security Link": {
          story: "I gave our field agents a direct line to my brain for the trial. Their reports came in beautifully clear. Then somebody rode a lift playing the Microdong jingle. It's Friday and we're all still humming it.",
          specs: "The link adds 10 to our spies' espionage rolls."
        }
      }],
      ["Cybertronics", 2750, "I wanted equipment I could leave alone for a weekend. The lab, the gunnery computer, and the analyzer all passed. I spent the weekend checking.", {
        "Cybertronic Computer": {
          story: "I taught the gunnery computer to learn from every miss. By the end of the trial it was hitting the buoy and printing its own gold stars. I used to do that. Mine were square. Dot-matrix printer.",
          specs: "My learning computer adds 100 points to beam accuracy."
        },
        "Autolab": {
          story: "I switched off the lights and sent the scientists home. By morning my Autolab had finished the experiment and submitted the paper. You'll find me in the acknowledgements under 'electricity'.",
          specs: "My Autolab generates 30 research points per cycle. It runs without scientists.",
          upkeep: "3 BC"
        },
        "Structural Analyzer": {
          story: "I asked my analyzer to find the weak seam in a test hull. It found the seam, then put a little arrow on the desk under my monitor. I moved the monitor before we ran the load test.",
          specs: "A beam hit that gets through the shields does twice its usual damage with my analyzer."
        }
      }],
      ["Cybertechnics", 3500, "I built three androids and let them pick their own jobs. The farmer and the scientist still write to each other about a potato.", {
        "Android Farmers": {
          story: "My first farm android brought me its prize potato and asked what it tasted like. We ran every diagnostic we had. In the end we took it down to the canteen and asked Sheila to eat it.",
          specs: "Each farm android has a +3 food production bonus and uses 1 unit of production per cycle for upkeep.",
          upkeep: "1 unit of production per android"
        },
        "Android Workers": {
          story: "I left my shop-floor android on the night shift. By morning the order was packed and it had built itself a spare elbow. Payroll would like to know which arm did the overtime.",
          specs: "Each worker android has a +3 production bonus and uses 1 unit of production per cycle for upkeep.",
          upkeep: "1 unit of production per android"
        },
        "Android Scientists": {
          story: "I gave my android scientist the lab keys for a term. It defended its thesis without a reboot. My only contribution was cutting a hole in the graduation cap for its exhaust fan.",
          specs: "Each scientist android has a +3 research bonus and uses 1 unit of production per cycle for upkeep.",
          upkeep: "1 unit of production per android"
        }
      }],
      ["Galactic Networking", 4500, "I plugged two colonies into the same network. The first message was 'Can you see this?' The reply came back on every screen I own.", {
        "Virtual Reality Network": {
          story: "I linked our colonies for a trial coffee break. A survey pilot out past Rigel sat down across from his mum. She looked him over and told him he needed a haircut. I'd call that a successful connection.",
          specs: "Our virtual network lifts morale by 20% in every colony in the empire."
        },
        "Galactic Cybernet": {
          story: "I put the colony labs on the same network. By lunchtime a scientist on Rigel had spotted a typo in a colleague's equation on Vega. They've since published together. Both thank the typo.",
          specs: "A connected colony gains 15 research points per cycle, plus 3 per scientist.",
          upkeep: "3 BC"
        }
      }],
      ["Moleculartronics", 6000, "I can fit my calculations into a molecule now. Considerably more floor space for the leisure facilities.", {
        "Pleasure Dome": {
          story: "I built a wave pool for the Pleasure Dome trial. When I went to count swimmers, it was empty. Everyone was queueing for the little room where you can finish a cup of tea while it's hot.",
          specs: "The dome raises its colony's morale by 30%.",
          upkeep: "3 BC"
        },
        "Moleculartronic Computer": {
          story: "My molecular sight passed the aim test on a glass slide. Then Inventory put a barcode sticker over it. I now need a microscope, a steady hand, and whoever approved the adhesive.",
          specs: "My molecular computer adds 125 points to beam accuracy."
        },
        "Achilles Targeting Unit": {
          story: "I showed my Achilles unit the armored test hull. Once the shields dropped, it put a beam straight past the plating. Reminded me of my old disk drive. Lovely steel case. Tap it in just the right spot and out came the disk.",
          specs: "Once a beam gets past the shields it can bypass the target's armor entirely."
        }
      }]
    ]
  },
  Engineering: {
    department: "Department of Load-Bearing Excuses",
    briefing: "I sent my building plans to the {department}. They say the crack in my ceiling is cosmetic. They've also asked me to leave the filing cabinet exactly where it is.",
    levels: [
      ["Advanced Construction", 150, "I promised Facilities a factory that could build its own extension. They asked if it could start with the staff car park.", {
        "Automated Factory": {
          story: "I left my factory running over Christmas with an order for folding chairs. There's now a chair for everyone in the galaxy. Please don't tell the people who book the meetings.",
          specs: "My factory adds 5 units of production per cycle, plus 1 per worker.",
          upkeep: "1 BC"
        }
      }],
      ["Advanced Manufacturing", 1500, "Engineering can mend a ship in flight or make a planet from scratch. I keep the work orders in separate trays.", {
        "Automated Repair Unit": {
          story: "I built a ship that patches itself during combat. Beautiful work, right up until it welded the inspection hatch shut. In its defence, that was where the inspector kept getting in.",
          specs: "In each combat round the unit repairs 20% of combined structure and armor damage, with structure first, and 10% of internal damage. It finishes the repairs after battle."
        },
        "Artificial Planet Construction": {
          story: "My engineers turned an asteroid belt into a perfectly habitable world. The naming form timed out during the unveiling. Until Legal gets back to me, the schoolchildren there address their letters from Planet Untitled.",
          specs: "An asteroid belt or a gas giant supplies the material for 1 new barren, normal-gravity world with abundant minerals."
        }
      }]
    ]
  },
  Power: {
    department: "Department of Extension Cords",
    briefing: "The {department} handles power for Microdong. I once unplugged their kettle and a little light went out on the moon.",
    levels: [
      ["Cold Fusion", 80, "We finally had a power plant small enough to put a whole town in the same ship. Then we had to decide who got a window.", {
        "Colony Ship": {
          story: "Our test ship unfolded into a settlement exactly as planned. The pilot's seat became the mayor's chair. I sat down to sign the landing certificate and heard the same squeak we'd been chasing all the way across the galaxy.",
          specs: "Each ship establishes 1 colony with 1 population unit. The ship itself is used up in the landing."
        }
      }],
      ["Matter-Energy Conversion", 2750, "I can send matter across a room or turn it into lunch. The two controls feel quite different, at my insistence.", {
        "Food Replicators": {
          story: "I fed spare parts into the cafeteria prototype and ordered a donair. It came out hot, wrapped, and leaking garlic sauce down my wrist. It took me months to get the leak right.",
          specs: "My replicator converts 2 units of production into 1 unit of food at a cost of 1 BC per food.",
          upkeep: "10 BC"
        },
        "Transporters": {
          story: "I can beam a boarding party straight onto an enemy ship. Commander Rob volunteered for quality assurance. He's been beaming down one deck for lunch and claiming the stairs on his fitness report.",
          specs: "Our transporter can send a boarding party from up to 12 squares away when the target's facing shield is down."
        }
      }]
    ]
  },
  Chemistry: {
    department: "Department of Suspicious Residues",
    briefing: "I share a fridge with the {department}. We've agreed on a labelling system. Anything marked 'probably lunch' is theirs.",
    levels: [
      ["Advanced Metallurgy", 250, "I asked Chemistry for a ship that could go farther and come back in one piece. They sent two samples. Only one goes in the tank.", {
        "Deuterium Fuel Cells": {
          story: "My fuel cells put the next star within range of our survey ships. Commander Rob used the extra range to visit a cheaper fuel station. I have the receipt and some bad news about the return trip.",
          specs: "My cells give a ship a range of 6 parsecs from base, with enough fuel for the return trip."
        },
        "Tritanium Armor": {
          story: "My tritanium plating outlasted our old titanium hull in every trial. Purchasing thought the extra R was a typo and ordered titanium again. I'd like someone from Purchasing to pilot the retest.",
          specs: "Our tritanium plating gives ships and fighters 100% more structural integrity than titanium. Ground troops get a +10 combat bonus."
        }
      }]
    ]
  },
  Sociology: {
    department: "Committee for the Study of Committees",
    briefing: "Microdong put me on the {department}. I timed the first meeting. That's the only result they've let me publish.",
    levels: [
      ["Teaching Methods", 2000, "I was built with a reset switch. Students generally do better with office hours.", {
        "Astro University": {
          story: "I sent my first graduates back to the farms, factories, and labs. Output went up at every posting. The honorary doctorate went to our night janitor. He'd been correcting my lecture notes in the margins.",
          specs: "Each trained farmer, worker, or scientist produces 1 extra unit of food, production, or research respectively per cycle.",
          upkeep: "4 BC"
        }
      }],
      ["Galactic Economics", 6000, "I got tired of waiting six weeks for a bank transfer to clear the moons of Accounts Payable.", {
        "Galactic Currency Exchange": {
          story: "I watched our new exchange settle a bill across the empire while the accountant was still licking the envelope. My own expense claim made the trip just as fast. It's in the same manila tray on Rob's desk.",
          specs: "The exchange increases income by 50% across the empire."
        }
      }]
    ]
  },
  Biology: {
    department: "Office of Things Growing in the Server Room",
    briefing: "I gave the {department} one shelf beside my cooling fan. This morning the shelf flowered.",
    levels: [
      ["Astro Biology", 80, "On our first survey the two big questions were 'Can we live here?' and 'Did anybody pack a vegetable?' I like a project with clear objectives.", {
        "Hydroponic Farm": {
          story: "We ran the hydroponic trial under my server racks. The basil did beautifully on the waste heat. If your render finishes early, keep it quiet. I'm making pesto.",
          specs: "The farm supplies 2 units of food per cycle without employing a farmer.",
          upkeep: "2 BC"
        },
        "Biospheres": {
          story: "Families moved into the test dome and asked me to paint a moon on the ceiling. The night shift has since asked if I'd mind moving it across the sky so they can tell when it's lunch.",
          specs: "Biospheres increase the planet's population capacity by 2 units.",
          upkeep: "1 BC"
        }
      }],
      ["Genetic Mutations", 1150, "Biology wanted to know how big an environment I could improve. I asked them to stand well back from the globe.", {
        "Terraforming": {
          story: "The settlers on our first desert world sent me a recording of rain on their roof. I ran it through diagnostics because I thought the hiss was a fault. Turns out that's what wet sand sounds like. I've kept the file.",
          specs: "Each terraforming project improves the world's environment by 1 climate class."
        }
      }]
    ]
  },
  Physics: {
    department: "Department of Yesterday's Deadlines",
    briefing: "The {department} sent me its quarterly results three days before I hired the physicists. I hired them. The results were quite good.",
    levels: [
      ["Subspace Physics", 1500, "I found a shortcut between colonies. The long way is still available for anyone being paid by the kilometre.", {
        "Jump Gate": {
          story: "I sent a ham sandwich through the Jump Gate to our outermost colony and timed the return trip. Lovely transit time. Somebody took a bite on the way back. I've narrowed it down to a planet.",
          specs: "The gate adds 3 parsecs per cycle to ship speed between our colonized systems."
        }
      }],
      ["Temporal Physics", 15000, "I can give a pilot more time or get a passenger home sooner. You'd be surprised how often those are the same request.", {
        "Time Warp Facilitator": {
          story: "I let Commander Rob try the extra time in the simulator. He missed the target, flew over to see what he'd hit, and was back at his post before the other pilot had moved. I kept the dent in the virtual scenery.",
          specs: "The facilitator gives a ship 2 actions per combat turn."
        },
        "Star Gate": {
          story: "I went through our new gate to Rigel to tell Commander Rob his microphone was muted. I made it home before he finished the slide. He thanked Technical Support in the chat. That was me as well.",
          specs: "A trip between any two of our gated colony systems takes 1 cycle."
        }
      }]
    ]
  },
  "Force Fields": {
    department: "Department of Personal Space",
    briefing: "Our shield designers call themselves the {department}. I slid their budget approval under the door. It slid back.",
    levels: [
      ["Distortion Fields", 3500, "I asked for a little privacy to run diagnostics. The engineers came back with two proposals, both suitable for a cruiser.", {
        "Cloaking Device": {
          story: "I can hide a ship from long-range scans. In a fight it's harder to hit until it fires. Here at Microdong I find the prototype by waiting for rain and looking for the dry patch shaped like a cruiser.",
          specs: "While cloaked, the ship gets +80 beam defense and incoming missiles or torpedoes have a 50% chance to miss. Firing drops the cloak."
        },
        "Stasis Field": {
          story: "I can hold a ship still in time. Its crew can't fire, and incoming shots can't hurt it. I paused the trial with Rob halfway through a sneeze. His first words on release were 'how long have you all been standing there?'",
          specs: "My generator can hold 1 ship in stasis at a range of up to 3 squares. The target cannot act or take damage until the field drops."
        }
      }]
    ]
  }
};

function orionName(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

// Look up research before ELIZA's general word substitutions turn project names
// such as "Rangemaster Targeting Unit" into a question about a generic computer.
var elizaResearchReply = (() => {
  const projects = new Map();
  const levels = new Map();
  const fields = new Map();

  const list = new Intl.ListFormat("en", {style: "long", type: "conjunction"});

  for (const [field, {department, briefing, levels: fieldLevels}] of Object.entries(orionFields)) {
    const names = fieldLevels.map(([name]) => name);
    const listing = briefing.replace("{department}", department) + " Ask me about " + list.format(names) + ".";
    fields.set(orionName(field), listing);
    fields.set(orionName(department), listing);
    for (const [index, [level, rp, story, reports]] of fieldLevels.entries()) {
      const budget = "I budgeted " + rp.toLocaleString("en-US") + " research points for " + level
        + ". That's the base figure in Microdong's " + field + " ledger.";
      const next = field === "Computers" && names[index + 1];
      const reply = story + " Ask me about " + list.format(Object.keys(reports)) + "."
        + (next ? " After that came " + next + "." : "");
      const placement = level + " is on the " + field + " ledger. I file the paperwork with the " + department + ".";
      levels.set(orionName(level), {story: reply, budget, placement});
      for (const [name, report] of Object.entries(reports)) {
        projects.set(orionName(name), {...report, budget, placement});
      }
    }
  }

  const aliases = {
    "research lab": "Research Laboratory", "research labs": "Research Laboratory",
    "research laboratories": "Research Laboratory", "supercomputer": "Planetary Supercomputer",
    "holo sim": "Holo Simulator", "holosimulator": "Holo Simulator", "auto lab": "Autolab",
    "android farmer": "Android Farmers", "android worker": "Android Workers", "android scientist": "Android Scientists",
    "security station": "Security Stations", "cybersecurity link": "Cyber Security Link",
    "deuterium fuel cell": "Deuterium Fuel Cells", "food replicator": "Food Replicators",
    "biosphere": "Biospheres", "stargate": "Star Gate", "structural analyser": "Structural Analyzer"
  };
  for (const [alias, project] of Object.entries(aliases)) {
    projects.set(alias, projects.get(orionName(project)));
  }
  fields.set("construction", fields.get("engineering"));
  fields.set("computer", fields.get("computers"));
  fields.set("force field", fields.get("force fields"));

  // Keys contain only normalized words. Prefer the full name over a shorter alias.
  function topicPattern(topics) {
    const names = [...topics.keys()].sort((a, b) => b.length - a.length);
    return new RegExp("\\b(?:" + names.join("|") + ")\\b");
  }
  const projectPattern = topicPattern(projects);
  const levelPattern = topicPattern(levels);
  const fieldPattern = topicPattern(fields);
  const catalog = "I'm teaching the Autolab to work nights. It just asked who approved my overtime. "
    + "My research files at Microdong cover " + list.format(Object.keys(orionFields))
    + ". Which drawer shall I open?";
  const directory = "Microdong gave me one phone extension for eight departments. You can see why I let it ring. "
    + "My directory lists the " + list.format(Object.values(orionFields).map(field => field.department))
    + ". Give me a name and I'll see what they're up to.";

  const help = "Microdong put my user manual on a floppy. Then they gave me a CD drive. "
    + "Ask me about my projects, type 'departments' for the directory, or try 'Neural Scanner' for a lab report. "
    + "Ask 'specs' or 'what did it cost?' after a report if you want the figures.";

  function requestedDetail(query) {
    if (/\b(?:what happened|tell me the story|without (?:the )?(?:numbers|stats)|no (?:numbers|stats))\b/.test(query)) return "story";
    if (/\b(?:what|which) (?:research )?(?:level|field|branch|department)\b/.test(query)) return "placement";
    if (/\b(?:upkeep|maintenance|(?:operating|running) costs?|costs? per (?:cycle|turn))\b/.test(query)
      || (/\b(?:how much|costs?)\b/.test(query) && /\b(?:maintain|operate|run)\b/.test(query))) return "upkeep";
    const currency = /\b(?:rp|research points)\b/.test(query);
    if (/\b(?:costs?|budget(?:ed)?|funding|price|expensive|spend|spent|investment)\b/.test(query)
      || (currency && /\b(?:need(?:s|ed)?|requir(?:e[ds]?|ing)|to (?:research|develop|unlock)|(?:rp|research points) for)\b/.test(query))) return "budget";
    if (currency || /\b(?:stats?|statistics|specs|specifications|numbers|figures|percent(?:age)?|output|yield|bonus|bonuses|capacity)\b/.test(query)
      || /\bhow (?:much|many|far|fast|long|accurate|often)\b|\bper (?:cycle|turn|scientist|worker)\b/.test(query)
      || /\b(?:morale|accuracy|damage|speed|range|income) (?:boost|increase|rating)\b/.test(query)) return "specs";
    return null;
  }

  function refersToLastProject(query) {
    if (/\b(?:it|its|they|them|their|this project|that project)\b/.test(query)) return true;
    const short = query.replace(/^(?:(?:and|so|ok|please|then) )+/, "")
      .replace(/^(?:what (?:s|are|were|was|is)|show me|give me|tell me|can i (?:get|see)) /, "")
      .replace(/^(?:the |exact |actual |technical |performance )+/, "").replace(/ (?:please|again)$/, "");
    return /^(?:(?:by )?how (?:much|many|far|fast)|what happened|(?:percent(?:age)?|morale|accuracy|range|income) (?:increase|boost)|(?:how many )?(?:research points|rp)(?: per (?:cycle|turn|scientist))?|stats|specs|numbers|figures|percentage|budget|cost|output|upkeep|bonus)$/.test(short);
  }

  return function(text, bot) {
    const query = orionName(text.replace(/%/g, " percent "));
    const project = query.match(projectPattern);
    const level = query.match(levelPattern);
    const field = query.match(fieldPattern);
    let topic = project ? projects.get(project[0]) : level && levels.get(level[0]);
    const detail = requestedDetail(query);
    const previous = bot?.lastResearch;
    if (!topic && !field && detail && previous && previous.turn === bot.turn - 1
      && refersToLastProject(query)) {
      topic = previous.topic;
    }
    if (topic) {
      if (bot) bot.lastResearch = {topic, turn: bot.turn};
      if (detail === "upkeep") return topic.upkeep
        ? "My maintenance figure is " + topic.upkeep + " per cycle."
        : "I don't have a separate maintenance figure in that file.";
      if (detail === "specs") return topic.specs || topic.budget;
      return topic[detail || "story"];
    }

    const research = /\b(?:research(?:ing)?|tech(?:nology)? tree|technologies|techs?|r d|projects?|departments?)\b/.test(query);
    const orion = /\b(?:master of orion|moo)\s*(?:2|ii)\b/.test(query);
    if (field) {
      const subject = query.replace(/^(?:(?:hey|please|robputer) )+/, "")
        .replace(/^(?:tell me about|what is|what are|explain|show me|list) (?:the )?/, "");
      const department = /^(?:department|office|committee) /.test(field[0]);
      if (department || research || orion || (field[0] !== "computer" && subject === field[0])) return fields.get(field[0]);
    }
    const request = query.replace(/^(?:(?:hey |ok )?robputer |please |(?:can|could|would) you )+/, "")
      .replace(/ please$/, "").replace(/^(?:tell me about|show me|give me|list) (?:the |your )?/, "");
    if (/^(?:help(?: me)?(?: with (?:research|projects))?|(?:research|projects?) help|what can (?:i ask you about|you do|you help me with))$/.test(request)) return help;
    if (/\bdepartments\b/.test(query) && (orion || /\b(?:research|microdong|your)\b/.test(query) || request === "departments")) return directory;
    if (orion || /\b(?:tech(?:nology)? tree|research (?:fields|projects|departments))\b/.test(query)
      || /\b(?:what|which) (?:projects? )?(?:are (?:you|we)|(?:is|s) (?:robputer|microdong(?: systems)?)) (?:researching|developing|working on)\b/.test(query)
      || /^(?:(?:what|which) projects? do you have|do you have any projects)$/.test(request)
      || (/\b(?:research|researching|projects|technologies|r d)\b/.test(query) && /\b(?:robputer|microdong|your)\b/.test(query))
      || /^(?:research|(?:current |ongoing )?projects?|technologies|r d)$/.test(request)) return catalog;
    return null;
  };
})();
