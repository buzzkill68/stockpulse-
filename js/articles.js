/* =============================================================================
   articles.js  -  the newsroom content (DATA ONLY, no logic)
   -----------------------------------------------------------------------------
   Each article is one object in the ARTS list. newsroom.js reads this list and
   builds the cards and the article pages from it, so to add an article you only
   add one more object here.

   Fields:  slug (used in the web address, e.g. #news/<slug>)   title   tag
            d / date (short and long date)   read (reading time)   img (photo
            name in images/)   alt (photo description)   lede (intro paragraph)
            secs (the sections: h = heading, p = paragraphs, ul = bullet list,
            q = pull quote)   take (key takeaways list)
   ============================================================================= */

const ARTS=[
{slug:"planning-racks-for-peak-season",title:"Planning racks for peak season",tag:"Storage",d:"12.14.26",date:"December 14, 2026",read:"5 min read",img:"wh",alt:"A tall warehouse aisle lined with racking and stocked pallets",
 lede:"Peak season rewards warehouses that decided where everything goes before the first extra pallet arrives. This is how we plan racking so the busiest weeks run on a layout, not on improvisation.",
 secs:[
 {h:"Start with how fast each item moves",p:["Racking plans usually fail because they are built around what is easy to store, not what is easy to pick. Before you move a single pallet, rank your items by how often they leave the building.","Fast movers belong closest to the dock and between knee and shoulder height, where a picker can reach them without a ladder or a lift. Slow movers can go high or deep, because nobody visits them often."],ul:["Fast movers: picked every day. Nearest the dock, at reach height.","Steady movers: picked most weeks. Mid-aisle, at any level.","Slow movers: picked a few times a season. Upper levels or the back of the building."]},
 {h:"Leave space on purpose",p:["A warehouse that is completely full cannot receive anything new without moving something else first. In peak season that means every delivery causes a chain of moves.","We aim to keep roughly one location in ten empty during the busiest weeks. Those empty locations absorb late deliveries and returns without disturbing the pick faces."],q:"A layout is a promise to your pickers about where things will be."},
 {h:"Plan the aisles as well as the shelves",p:["Check that forklifts can turn at the end of an aisle with a full pallet, that the dock has a staging area big enough for a full trailer, and that your busiest aisles run one way. Two vehicles trying to pass in a narrow aisle is where most near-misses happen."]},
 {h:"Freeze the layout before the rush",p:["Choose a cut-off date, usually two weeks before the first expected spike, after which locations do not change. Use that time for a trial pick walk: take ten real orders from last year and time how long each one takes.","If an order needs a long walk, you have found a slotting problem while it is still cheap to fix."]}],
 take:["Slot by how often items are picked, not by how they are shaped.","Keep around one location in ten free for late arrivals.","Freeze the layout two weeks before peak and test it with real orders."]},
{slug:"what-a-cycle-count-catches",title:"What a cycle count catches",tag:"Inventory",d:"11.30.26",date:"November 30, 2026",read:"4 min read",img:"bt",alt:"Aerial view of a bridge crossing water with boats below",
 lede:"An annual stocktake tells you how wrong the numbers were last year. Cycle counting tells you how wrong they are this week, while you can still find out why.",
 secs:[
 {h:"What a cycle count is",p:["Instead of closing the warehouse once a year, you count a small slice of it every day: a few aisles, a handful of high-value items, or the bins that saw the most movement. Over a month, every location gets counted at least once."]},
 {h:"The mistakes it finds",p:["Most stock errors are small and ordinary. They are rarely theft or disappearance, and they are usually found by looking in the right place at the right time."],ul:["Items put away in the wrong bin, which show as missing in one place and surplus in another.","Picks that took two units instead of one, or a different size of the same item.","Receiving errors, where the delivery note and the pallet did not match.","Damaged goods that were set aside but never taken off the system.","Unit mix-ups, such as counting cartons as single items."]},
 {h:"Decide what to count and when",p:["Count fast movers more often, because they have more chances to go wrong. Count after anything unusual: a large receipt, a returns batch, or a day with a lot of picks. Do the count when the area is quiet, so stock is not moving while you count.","Blind counts, where the counter does not see the system quantity, give more honest results than checking a number against a list."],q:"The count is not the point. The reason for the difference is the point."},
 {h:"Record the reason, not just the difference",p:["When the count does not match, write down what you think happened. After a few weeks the notes start to repeat, and those repeats show you which part of the process needs fixing.","Set a tolerance for what you will correct without investigating, such as one unit on a low-value item, and investigate everything above it."]}],
 take:["Count a little every day instead of everything once a year.","Count fast movers more often, and count after unusual activity.","Record why a difference happened so the process improves, not just the number."]},
{slug:"shorter-waits-at-the-dock",title:"Shorter waits at the dock",tag:"Operations",d:"11.09.26",date:"November 9, 2026",read:"4 min read",img:"port",alt:"Aerial view of trucks and containers at a busy container yard",
 lede:"Every minute a truck waits at the dock is a minute someone is paying for. Most delays come from a few causes that can be fixed without building anything.",
 secs:[
 {h:"Know what is arriving",p:["Ask suppliers for an advance shipping notice before the truck leaves. With a list of what is on board, your team can reserve bins and staff the right door before the driver has parked."]},
 {h:"Give every truck a time slot",p:["Appointments spread arrivals across the day. Without them, three trucks arrive at ten o’clock and then nobody arrives until noon. Offer slots of about an hour, keep a few open for late arrivals, and tell drivers what happens if they miss theirs."]},
 {h:"Keep the dock floor clear",p:["Receiving slows down when there is nowhere to put what you have just unloaded. Mark staging lanes on the floor, give each one a single job, and empty them before the next truck is due."],ul:["Lane 1: waiting to be checked.","Lane 2: checked and ready to put away.","Lane 3: damaged or short, waiting for a decision."],q:"You can’t shorten a wait you aren’t measuring."},
 {h:"Measure the wait",p:["Record two times for every truck: when it arrived and when it left the door. The gap is the dwell time. Review the longest ones each week and ask what the truck was waiting for. It is usually the same two or three causes."]}],
 take:["Ask for advance notice so you can prepare before the truck arrives.","Use time slots and keep a few free for late trucks.","Measure dwell time and review the longest waits every week."]},
{slug:"labelling-bins-people-can-read",title:"Labelling bins people can read",tag:"Process",d:"10.21.26",date:"October 21, 2026",read:"3 min read",img:"ship",alt:"Aerial view of a container ship loaded with colourful containers",
 lede:"A bin label has two readers: a scanner, and a tired person at the end of a long shift. Most labels are only designed for the scanner.",
 secs:[
 {h:"Make the location easy to say out loud",p:["Use a short, regular pattern such as aisle, bay and shelf: A-04-2. Anyone can read it across a room, say it over a radio and spot a mistake in it. Avoid codes that only make sense with a manual."]},
 {h:"Print it large and put it where eyes go",p:["The location should be the largest thing on the label, with the barcode beneath it. Place labels on the front edge of the shelf at a consistent height, and on the upright of the rack for high levels so they can be read from the floor."],q:"If a label needs explaining, it needs redesigning."},
 {h:"Use colour for zones, not decoration",p:["One colour for each zone or type of stock helps people notice when something is in the wrong area. Keep it to a few colours, and check that the text has strong contrast on each one."]},
 {h:"Plan for wear",p:["Labels get scuffed, torn and painted over. Choose a material that survives cleaning, keep a printer close to the floor, and make reprinting a two-minute job so that nobody writes a location on a shelf in marker."]}],
 take:["Use a short pattern people can say aloud.","Print the location large, with the barcode beneath it.","Use a few colours for zones and keep a printer nearby for replacements."]}
];
