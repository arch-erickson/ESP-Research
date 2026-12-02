/* Wind-Sill PV · the story, one step per screen.
   lines  = what the viewer reads, one sentence at a time (keep them short, no dashes).
   learn  = the "Learn more" panel: paragraphs + works cited.
   visual = what the animation shows (brief for the animation build).
   kind   = 3d (live model in poster line style) · 2d (diagram) · app (app emulation) · photo.
   slider = the viewer can drag this control inside the animation.
   notitle = no title at the bottom of the screen (the title still heads Learn more). */
window.STEPS = [
{ id:'intro', chapter:'Wind-Sill PV', title:'Solar power for people who rent', dur:10, kind:'3d',
  lines:["Our research asks how people who rent can make their own solar power.", "The answer became a panel that clamps to an ordinary New York window.", "What follows is how the question turned into a design."],
  visual:'Brick walkup facade in poster line style, seen straight on. One window carries the kit; the panel is the only element with a pastel blue face. Slow push in toward that window.',
  learn:{ text:['Wind-Sill PV is a research project by Erickson Cabrera (architecture) and Cindi Sosa (structural engineering) for ESP Research at New York City College of Technology, Fall 2026.','The system is a 100 watt panel hung outside a window, a steel and aluminium frame that grips the window from inside, and a tray on the interior sill that holds the battery and the controls.'], cite:[] } },

{ id:'problem', notitle:true, chapter:'The problem', title:'Why not the roof', dur:12, kind:'3d',
  lines:["Rooftop solar needs an owner's consent, and most renters cannot even reach their roof.", "Bolting to a building also takes expertise, and a bolted system cannot follow its owner to the next apartment.", "One street facade offers about as much surface as the roof, and when it faces south each panel yields more."],
  visual:'The six storey walk-up from the 3D model, seen from above the street. The roof plane and the street facade are outlined in turn, each with its area, so the two can be compared.',
  learn:{ text:['About two thirds of New York City households rent their home. A renter cannot alter the roof, often has no access to it, and a system bolted to the building needs skilled installation and stays behind after a move.','We compared the two surfaces on the walk-up we modelled. Its street facade is about 25 ft wide and 69 ft tall, close to 1,750 sq ft. On a standard 25 by 100 ft lot with the required 30 ft rear yard the building can be 70 ft deep, so the roof is also close to 1,750 sq ft, before stair bulkheads, vents and fire access paths are taken out. Every added storey adds facade and no roof.','Our energy model then showed that a panel tilted monthly at a south window yields slightly more in a year than the same panel fixed on the roof.'], cite:['U.S. Census Bureau, American Community Survey 2023, housing tenure, New York City.','New York City Zoning Resolution, rear yard regulations for residential districts.'] } },

{ id:'facades', chapter:'First idea', title:'We began with the whole facade', dur:12, kind:'3d',
  lines:["We first studied solar at the scale of a whole facade, with panels that track the sun.", "That study proved how much tilt matters to output.", "It also depended on an owner, scaffolding and permits, so we kept the finding and changed the scale."],
  visual:'Concept 1 (Generating Facades): a facade bay of framed tracking panels in line style, panels rotating together; then it greys out and shrinks toward a single window.',
  learn:{ text:['Generating Facades (October 2026) proposed framed photovoltaic modules mounted across a facade, each bay rotating to follow the sun.','The study taught us how much tilt matters to output. It also showed the limit of the idea: it needs the owner, structural work and street permits. We kept the lesson about tilt and changed the scale.'], cite:['Svetozarevic, B. et al., "Dynamic photovoltaic building envelopes for adaptive energy and comfort management", Nature Energy 4, 2019.'] } },

{ id:'precedents', chapter:'Precedents', title:'Small solar already works elsewhere', dur:18, kind:'photo',
  lines:["Other cities showed us that small, personal solar is already ordinary.", "Barcelona, Seoul and Germany rely on sills and balcony rails, while Zurich and Copenhagen show what tilting adds.", "New York has few balconies, so we adapted the idea to what it has in abundance: window sills."],
  visual:'Photo cards, one per precedent, sliding through: Low-tech Magazine Barcelona, Seoul mini solar, German balcony power plants, ETH Adaptive Solar Facade, Copenhagen International School, SolarGaps blinds, no drill window AC bracket. Ends on a line drawing of a New York window sill.',
  learn:{ text:['Low-tech Magazine, Barcelona: Kris De Decker powers a home office from small panels on window sills and a 12 volt battery.','Seoul mini solar: the city subsidises small panels that hang from apartment balcony railings.','Balkonkraftwerk, Germany: plug in balcony panels, simplified by the Solarpaket I law of 2024.','ETH Adaptive Solar Facade, Zurich: lightweight panels that tilt on soft actuators to follow the sun.','Copenhagen International School: 12,000 individually angled panels form the cladding.','SolarGaps: exterior blinds whose slats are solar cells.','Window air conditioner brackets: the everyday New York proof that equipment can hang outside a window without drilling into the building.'],
    cite:['De Decker, K., "How to go off grid in your apartment", Low-tech Magazine, 2016.','Seoul Metropolitan Government, mini solar program.','Germany, Solarpaket I, 2024.','Svetozarevic, B. et al., Nature Energy 4, 2019.','C.F. Møller Architects, Copenhagen International School Nordhavn, 2017.'] } },

{ id:'window', chapter:'Second idea', title:'One window, one panel, one battery', dur:12, kind:'3d',
  lines:["Reducing the project to one window made it something a single household can decide on.", "Keeping it off grid, with a battery indoors, means no permit and no electrician.", "That left two research problems: holding on without damage, and following the sun."],
  visual:'Cutaway of one window in line style: panel outside, flat cable under the sash, battery on the interior sill. A pastel blue line traces the energy from panel to battery to a lamp.',
  learn:{ text:['The system is off grid: the panel charges a battery and the battery powers devices directly. Nothing feeds back into the building wiring, which keeps it legal for a tenant today.','The remaining problems were structural and mechanical, which is why the project became a collaboration between architecture and structural engineering.'], cite:['NFPA 70, National Electrical Code 2023, articles 690 and 706.'] } },

{ id:'method', notitle:true, chapter:'Method', title:'Design and engineering, in one loop', dur:12, kind:'2d',
  lines:["Two disciplines worked as one loop: architecture proposed, and structural engineering tested.","Form, joints, loads and sizes were decided together. Tap any icon to see how we used it."],
  visual:'Two overlapping circles, pastel blue (research through design) and pastel yellow (research through engineering). Small icons appear in order: precedents, sun study, sketch, 3D model, iteration | form, joints, loads, sizes | design wind, materials, load path, size parts, check. A dot travels the loop.',
  learn:{ text:['Research through design treats making as a way of finding things out: each model is a question put to the problem. Research through engineering tests those answers against code loads and material limits.','The two overlapped on four shared decisions: form, joints, loads and sizes.'], cite:['Frayling, C., "Research in Art and Design", Royal College of Art Research Papers 1(1), 1993.'] } },

{ id:'sun', chapter:'Designing it', title:'The sun moves. So should the panel.', dur:16, kind:'3d', slider:'Month',
  lines:["The sun study from our first concept set the brief for the second.", "New York's noon sun swings from 73° in June to 26° in December, so one fixed angle wastes a season.", "We chose a monthly tilt, from 20° to 64°, as the simplest way to recover that energy."],
  visual:'Side section through the window in line style. Sun disc (pastel yellow) and three rays; the panel rotates about its hinge under the sill so the rays stay square to the glass. Ghosted positions at 20°, 43°, 64°. Month slider along the bottom of the drawing.',
  learn:{ text:['A panel produces most when sunlight meets it at a right angle. In New York the noon sun climbs to about 73° in June and only 26° in December.','Fixed panels compromise on one angle. Ours changes once a month: 20° in summer, 43° in spring and autumn, 64° in winter. That monthly step is what lets a small window panel keep up with a rooftop one.'], cite:['Holmgren, W. et al., "pvlib python", Journal of Open Source Software 3(29), 2018.','NREL, TMY3 weather data, New York Central Park.'] } },

{ id:'iterations', chapter:'Designing it', title:'Three attempts at holding on', dur:15, kind:'3d',
  lines:["We tested three ways for the panel to hold on and to tilt.", "Hooks were easy to install but needed a deep sill, and a single push bar put all the wind on one line.", "Folded side plates shared the load and kept every adjustment indoors, so they became the design."],
  visual:'Iterations A, B, C in line style from the same three quarter view, cross fading in place so the differences read; C ends with its two side plates tinted pastel blue.',
  learn:{ text:['Iteration A used J hooks over a fixed bar. It was easy to lift on, but relied on a deep interior stool that many apartments lack.','Iteration B drove the tilt through one central push bar. It was simple, yet all the wind load ran through a single line.','Iteration C splits the load to two folded plates, makes the top tube of the frame act as the hinge, and keeps every adjustment reachable from inside.'], cite:[] } },

{ id:'structure', chapter:'Designing it', title:'The window is the structure', dur:14, kind:'3d',
  lines:["Drilling was avoided to widen who can install this and where it fits.", "A lease forbids holes, and brick should not be trusted to hold an anchor set by an amateur.", "So the kit borrows strength from the window itself, clamping the interior stool and bearing on the wall below the sill."],
  visual:'Close view of one side of the kit in line style. The stool clamp closes (thumb screw turns, padded bar rises); the wall pad meets the brick. The two contact faces flash pastel yellow, the colour reserved for kit meets building.',
  learn:{ text:['The stone sill outside and the wooden stool inside exist at nearly every prewar window. The side brackets pass over the sill; a clamp squeezes the stool from above and below, and a pad bears on the brick beneath the sill.','The clamp resists the panel pulling outward. The pad resists it pushing inward. Neither leaves a mark when the tenant moves out.'], cite:['NYC Building Code 2022, chapter 16.'] } },

{ id:'wind', chapter:'Checking it', title:'Wind governs, not weight', dur:15, kind:'3d', slider:'Tilt',
  lines:["Engineering changed what we thought the problem was.", "The panel weighs little, but a storm presses on it with 41 pounds per square foot and can pull just as hard.", "Wind therefore sized every part, and snow turned the steep winter angle into a safety rule."],
  visual:'Side section in line style. Pastel blue arrows press square onto the panel, then reverse into suction; then pastel yellow arrows fall vertically as snow. Large figures 41 psf and 35 psf.',
  learn:{ text:['Wind: qh = 0.00256 · Kh · Kzt · Kd · Ke · V². With Kh 1.4, Kzt 1, Kd 0.85, Ke 1 and V = 116 mph, qh = 41 psf, acting at 90° to the panel in either direction.','Snow: pf = 0.7 · Ce · Ct · pg = 0.7 × 0.9 × 1.2 × 46 = 35 psf, acting straight down.','Because snow matters only at flat tilts, keeping the winter angle from November to March is a safety rule as well as an energy choice.'], cite:['ASCE/SEI 7-22, Minimum Design Loads and Associated Criteria for Buildings and Other Structures, 2022.','ASCE Hazard Tool, wind and snow data, New York.'] } },

{ id:'loadpath', notitle:true, chapter:'Checking it', title:'Where the force goes', dur:15, kind:'3d',
  lines:["Tracing the load showed which parts mattered most.", "Everything the panel feels passes through two steel plates before it reaches the building.", "Sizing those plates for wind and snow together is what lets us call the kit safe."],
  visual:'Three quarter view in line style. A pastel blue pulse travels the load path part by part: panel, frame tubes, levers and hinge, side plates, then splits to stool clamp and wall pad (pastel yellow at the building). Ends on a small beam diagram: w = 107 lb/ft, L = 1.74 ft, Mu = 40.5 lb·ft.',
  learn:{ text:['Each side plate is a 1/4 × 2 inch A36 steel bar that carries half the panel: a tributary width of 20.9 inches.','Wind and snow combined give 61.5 psf, or 107 lb per foot along a 1.74 ft span. The design moment is Mu = wL²/8 = 107 × 1.74² ÷ 8 = 40.5 lb·ft.','The hinge and the tilt strut resolve that into pairs of horizontal and vertical reactions at the wall.'], cite:['AISC 360-22, Specification for Structural Steel Buildings.','ASCE/SEI 7-22.'] } },

{ id:'kit', chapter:'The final design', title:'Nine parts, carried up the stairs', dur:14, kind:'3d', slider:'Assemble',
  lines:["A design for renters has to arrive like furniture.", "We limited the system to nine parts that fit a stairwell and assemble at the window.", "Each uses a standard panel, common steel sections and stainless fasteners, so any part can be replaced."],
  visual:'Exploded axonometric of the kit in line style (panel with 2 in frame, frame tubes, levers and link, centre keepers, base tubes, side brackets, stool clamps, spine and push bar, tray). Slider runs from assembled to exploded; numbered tags 1 to 9.',
  learn:{ text:['1 Solar panel in a 2 inch frame. 2 Frame tubes and plugs. 3 Levers and link. 4 Centre keepers. 5 Base tubes. 6 Side brackets. 7 Stool clamps. 8 Spine and push bar. 9 Tray with battery, planter, phone pad, joystick and actuator.','The panel is a standard 100 watt monocrystalline module, 1062 × 530 mm, so it can be replaced off the shelf.'], cite:['Renogy, 100 W monocrystalline panel datasheet.'] } },

{ id:'joints', notitle:true, chapter:'The final design', title:'Four joints do the work', dur:16, kind:'3d',
  lines:["Four joints carry the whole argument of the project.", "Each one works in both directions, because wind lifts as readily as it pushes.", "None of them touches the building with anything sharper than a rubber pad."],
  visual:'Four close ups in line style, each assembling in turn with only the parts that physically connect: 01 centre hooks and keepers, 02 panel frame and lever, 03 stool clamp, 04 side bracket and wall pad. Connection faces in pastel blue.',
  learn:{ text:['01 Centre hooks and keepers. 02 Panel frame and lever. 03 Stool clamp. 04 Side bracket and wall pad.','Every fastener is stainless steel, and each joint is designed to work in both directions because wind can push or pull.'], cite:[] } },

{ id:'tray', chapter:'Inside', title:'Indoors, it becomes a windowsill garden', dur:13, kind:'3d',
  lines:["The research also asked what makes someone keep a device in their home.", "We gave the interior a second purpose: a waterproof tray for plants.", "The south window that feeds the panel is the same one where plants grow best."],
  visual:'Interior view of the tray in line style, seen from the room. The left compartment fills with a few plants drawn in line; a soft pastel yellow band of sunlight crosses the tray.',
  learn:{ text:['The tray turns equipment into furniture. The planter is sealed so it can be watered in place, and it sits on the side of the window that the battery does not need.','Orientation serves both uses: the south facade that gives the panel its best yield is also where houseplants do best.'], cite:[] } },

{ id:'battery', notitle:true, chapter:'Inside', title:'Power, where you would plug in anyway', dur:13, kind:'3d',
  lines:["Energy is only useful where people already reach for it.", "The battery sits on the sill with a wall outlet, USB-C, USB-A and USB-B, and a wireless pad on its lid.", "Placing storage at the window keeps the cable short and the power in plain sight."],
  visual:'Same interior view, camera eases to the right half of the tray. The battery bay ghosts open to show the module; the front outlets are tagged one by one; a phone outline lands on the wireless pad and a pastel blue ring pulses once.',
  learn:{ text:['The battery sits directly below the controls, so the cable from the panel is short. Its face carries a standard wall outlet and USB-C, USB-A and USB-B ports.','An electromagnetic induction pad on the lid charges a phone wirelessly.'], cite:['NFPA 70, National Electrical Code 2023, article 706.'] } },

{ id:'joystick', chapter:'Inside', title:'A joystick aims the panel', dur:15, kind:'3d', slider:'Tilt',
  lines:["Tilting by hand could have been a chore, so we made it the most inviting part.", "A joystick above the battery moves the panel through a small actuator while the window stays closed.", "Control from inside is what makes a monthly adjustment realistic."],
  visual:'Split view in line style: the joystick on the tray in the foreground, the panel beyond the glass. Slider moves the joystick and the panel together between 20° and 64°; a small readout shows the angle.',
  learn:{ text:['The joystick drives a 12 volt linear actuator under the planter. The actuator moves a push bar that runs beneath the closed sash and turns the panel about its hinge.','The window stays shut the whole time, and the renter never reaches outside.'], cite:[] } },

{ id:'app-today', notitle:true, chapter:'The app', title:'Tilting becomes a daily habit', dur:14, kind:'app',
  lines:["A design that depends on a habit needs a reason to return to it.", "We imagined a companion app that shows what the window is producing at this moment.", "It turns each adjustment into visible gain, through the day as well as the year."],
  visual:'Phone screen of the concept app "Sill": today view. A large live figure (64 W now), a soft day curve with the present moment marked, energy stored today (312 Wh), battery level, and one calm prompt: "Tilt to 38° for the afternoon sun." Fraunces, white, pastel blue and yellow only.',
  learn:{ text:['The app is a concept we emulate here; the figures are examples. It reads the output of the panel and compares the current tilt with the best tilt for the hour.','Small nudges through the day add to the monthly setting, and each one is counted toward a yearly recap.'], cite:[] } },

{ id:'app-month', notitle:true, chapter:'The app', title:'One reminder a month', dur:12, kind:'app',
  lines:["Twelve adjustments a year capture most of what full tracking would.", "A single monthly reminder keeps that promise without asking for attention every day.", "In winter the same reminder holds the panel steep enough to shed snow."],
  visual:'Phone lock screen with one notification: "October. Set your panel to 50°." It opens to a simple dial showing the current and the recommended tilt, and a line: "+9% this month."',
  learn:{ text:['Twelve adjustments a year capture most of the benefit of tracking the sun without motors that run all day.','From November to March the app also holds the panel at 43° or steeper so snow slides off.'], cite:['ASCE/SEI 7-22, chapter 7, snow loads.'] } },

{ id:'app-recap', notitle:true, chapter:'The app', title:'A year of sunlight, recapped', dur:15, kind:'app',
  lines:["Feedback is what turns a routine into a commitment.", "A yearly recap shows the energy made and the share earned by tilting.", "A citywide leaderboard makes one window part of a shared effort across New York."],
  visual:'Three app cards in sequence: (1) "Your 2026 in sunlight" with 158 kWh and twelve monthly bars; (2) "You adjusted 214 times. That earned 31 kWh more than a fixed panel."; (3) "New York leaderboard": a clean ranked list of neighbourhoods and users with the viewer at number 12 of 4,380.',
  learn:{ text:['The recap borrows the logic of year in review features: it turns a utility into something people look forward to and share.','A leaderboard across New York makes optimisation social. All numbers on this screen are illustrative.'], cite:[] } },

{ id:'results', chapter:'Results', title:'A window that keeps up with a roof', dur:14, kind:'2d',
  lines:["The modelling answered the question we began with.", "Tilted monthly, a south window yields 156 kWh a year, slightly more than the same panel fixed on a roof.", "A renter gives up almost nothing by not owning one."],
  visual:'Horizontal bars growing in turn: Window south 156 (pastel blue), Roof 35° south 150, Window east 120, Window west 119, Window north 102 (greys). Then a large figure 427 Wh a day.',
  learn:{ text:['Modelled with pvlib for a 100 watt panel using typical year weather for Central Park, with no shading from neighbours.','156 kWh a year is 427 Wh a day on average: enough to charge a laptop about seven times, every day.','North windows were kept at their flattest tilt, 20°.'], cite:['Holmgren, W. et al., "pvlib python", Journal of Open Source Software 3(29), 2018.','NREL, TMY3 weather data, New York Central Park.'] } },

{ id:'atmosphere', notitle:true, chapter:'Results', title:'What it is like to live with', dur:11, kind:'photo', dark:true,
  lines:["Indoors it reads as a shelf of plants, and when the lease ends it leaves with the tenant."],
  visual:'The interior rendering by Erickson, starting black and white and warming to colour, with a slow push in toward the tray.',
  learn:{ text:['The interior was designed to be minimal: rounded corners, concealed structure and a single tray, so the system belongs in a home.'], cite:[] } },

{ id:'conclusion', notitle:true, chapter:'What we learned', title:'Two lessons', dur:13, kind:'2d',
  lines:["Design taught us that the window can be the structure.", "Engineering taught us that wind, not weight, decides the sizes.", "Together they give a renter 427 watt hours a day from something every apartment already has."],
  visual:'Three large figures counting up in Fraunces: 427 Wh a day, 156 kWh a year, 41 · 35 psf. Thin rules between them.',
  learn:{ text:['Through design: the stool and the stone sill carry the kit. One interior tray for battery, tilt control and charging made the system visible and usable.','Through engineering: 41 psf of wind sizes the clamps and plate beams. Snow matters only at flat tilts. Monthly tilt lets a south window match a roof.'], cite:[] } },

{ id:'future', chapter:'What comes next', title:'From model to window', dur:13, kind:'2d',
  lines:["The work so far is modelled and calculated, not yet measured.", "Next come a full size prototype on a real window and load tests to failure.", "A year of field data and a path through the building code would make it ready for tenants."],
  visual:'Four numbered milestones on a vertical line, appearing in order: 01 Instrument a prototype, 02 Test to failure, 03 Field energy study, 04 Renters and code.',
  learn:{ text:['01 Instrument a prototype: a full size kit on a New York window, logging tilt, wind and output.','02 Test to failure: laboratory tests of clamps and plate beams, compared with the 41 and 35 psf calculations.','03 Field energy study: a year of output on south, east and west windows against the 156 kWh model.','04 Renters and code: surveys of renters and landlords, and a map of the code paths for window photovoltaics.'], cite:[] } },

{ id:'credits', chapter:'Credits', title:'Thank you', dur:12, kind:'2d', bare:true,
  lines:["Research by Erickson Cabrera, architecture, and Cindi Sosa, structural engineering.", "Advised by Prof. Khashayar Koly and Prof. Juan Roque Urrutia.", "ESP Research, City Tech, Fall 2026."],
  visual:'City Tech logo, title, the two authors, advisors and thanks, set in Fraunces on white.',
  learn:{ text:['Everything this research draws on, including the earlier Generating Facades study and the precedents behind the window sill idea.'], cite:[
    'ASCE/SEI 7-22, Minimum Design Loads and Associated Criteria for Buildings and Other Structures, 2022.',
    'ASCE Hazard Tool, wind and snow data, New York.',
    'AISC 360-22, Specification for Structural Steel Buildings.',
    'New York City Building Code 2022, chapter 16.',
    'New York City Zoning Resolution, rear yard regulations for residential districts.',
    'NFPA 70, National Electrical Code 2023, articles 690 and 706.',
    'Holmgren, W. et al., "pvlib python", Journal of Open Source Software 3(29), 2018.',
    'NREL, TMY3 weather data, New York Central Park.',
    'EU Joint Research Centre, PVGIS.',
    'NREL, Best Practices for Operation and Maintenance of Photovoltaic and Energy Storage Systems, 2018.',
    'U.S. Census Bureau, American Community Survey 2023, housing tenure, New York City.',
    'Frayling, C., "Research in Art and Design", Royal College of Art Research Papers 1(1), 1993.',
    'Renogy, 100 W monocrystalline panel datasheet.',
    'De Decker, K., "How to go off grid in your apartment", Low-tech Magazine, 2016.',
    'Seoul Metropolitan Government, mini solar program.',
    'Germany, Solarpaket I (balcony solar), 2024.',
    'Svetozarevic, B. et al., "Dynamic photovoltaic building envelopes for adaptive energy and comfort management", Nature Energy 4, 2019.',
    'Jayathissa, P. et al., "Optimising net energy demand with dynamic BIPV shading", Applied Energy 202, 2017.',
    'Schlüter, A., "Soft robotics for adaptive building facades", Robohub, 2015.',
    'C.F. Møller Architects, Copenhagen International School Nordhavn, 2017.',
    'Flumroc AG, Bürohaus im Plus, 2015.',
    'Lloyd Jones, D., "The Solar Office", European Directory of Sustainable Building, 1999.',
    'IEA SHC Task 16, Photovoltaics in Buildings: A Design Handbook, Sick and Erge (eds.), 1996.',
    'IEA PVPS Task 15, BIPV Technical Guidebook, 2025.',
    'University of Stuttgart ITKE and ITFT, FlectoLine and Flectuation projects.',
    'Zou et al., "Dynamic vertical PV building envelope", Engineering 39, 2024.',
    'Li et al., "Airfoil piezoelectric energy harvester", Applied Sciences 12, 12514, 2022.',
    'U.S. Department of Energy, Small Wind Guidebook.',
    'U.S. Department of Energy, A Common Definition for Zero Energy Buildings, 2015.',
    'IEC 63092-1 and 63092-2:2020, Photovoltaics in buildings.',
    'ASTM E331, water penetration of exterior windows, skylights, doors and curtain walls.',
    'NIST Technical Note 1297, guidelines for expressing measurement uncertainty.',
    'Cabrera, E. and Sosa, C., Generating Facades, research reports 01 to 05, September 2026.',
    'Anthropic, Claude (AI): data summarization, 2026.'] } }
];
