(function () {
  var SECTIONS = [
    { id: "todo", title: "Before Chapter 3", sub: "Optional missions and camp tasks that can lock out when the camp moves. Make a manual save before A Strange Kindness.", items: [
      ["t1", "Money Lending and Other Sins I–III", "Strauss debt missions. Part IV opens in Chapter 3.", 1],
      ["t2", "Good, Honest, Snake Oil", "Optional mission, Valentine bounty.", 1],
      ["t3", "We Loved Once and True I–III", "Optional mission chain.", 1],
      ["t4", "One camp companion activity", "Charles's bison hunt or Javier's home robbery. Needed for Friends With Benefits.", 1],
      ["t5", "Camp item requests and the $250 donation", "Start the requests and donate toward $250.", 1],
      ["t6", "Chapter 2 stranger missions", "Most are missable.", 1],
      ["t9", "Manual save before A Strange Kindness", "The last mission of the chapter.", 1]
    ]},
    { id: "main", title: "Main missions", sub: "All 19 story missions of the chapter, in the order a guide lists them. They can be done in any order. A Strange Kindness ends the chapter, so keep it for last. Gold medal goals are from one guide, so check them in the pause menu.", items: [
      ["m01", "Polite Society, Valentine Style", "Gold: return the lost wagon horse, find Karen within 45 seconds.", 0],
      ["m02", "Americans at Rest", "Gold: save Javier within 15 seconds, defeat Tommy within 1:30.", 0],
      ["m03", "Who is Not without Sin", "Gold: win two poker hands, return Swanson to camp within 2:05.", 0],
      ["m04", "Exit Pursued by a Bruised Ego", "Hosea gives the Legendary Animal Map after this. Gold: track the bear within 1:30, shoot it at least six times, finish within 12 minutes.", 0],
      ["m05", "The First Shall Be Last", "Gold: silently kill the bounty hunters, 10 headshots, shoot the rope to free Sean, no health items.", 0],
      ["m06", "Paying a Social Call", "Gold: silently kill four O'Driscolls, 12 headshots, 80% accuracy, no health items.", 0],
      ["m07", "A Quiet Time", "Gold: make amends with an old rival, catch Lenny in the act, do not get arrested.", 0],
      ["m08", "Blessed are the Meek?", "Gold: kill all mounted lawmen within 55 seconds, 15 headshots, 75% accuracy, no health items.", 0],
      ["m09", "Good, Honest, Snake Oil", "Optional mission, Valentine bounty.", 1],
      ["m10", "We Loved Once and True I to III", "Gold: convince the Chelonians peacefully, return Jamie to Mary within 2:00.", 1],
      ["m11", "Money Lending and Other Sins I and II", "Strauss debts. Part III gold: finish within 2:10.", 1],
      ["m12", "Money Lending and Other Sins III", "Finish within 2:10 for gold.", 1],
      ["m13", "The Spines of America", "Gold: loot all items from the Carmody Dell house, stay unspotted, deliver the wagon within 1:10.", 0],
      ["m14", "Pouring Forth Oil I and II", "Unlocks the Rolling Block Rifle for legendary hunts. Part I may be skipped. Gold: deliver the wagon within 1:45, kill all train guards before Sean fires, escape the law within 1:30, 10 Deadeye kills, no health items.", 0],
      ["m15", "A Fisher of Men", "Gold: finish within 7:20, catch a fish within 1:30 of reaching the river.", 0],
      ["m16", "Pouring Forth Oil III and IV", "Continues the oil mission chain.", 0],
      ["m17", "An American Pastoral Scene", "Gold: headshot each mounted guard, 10 Deadeye kills, finish within 5:50, no health items.", 0],
      ["m18", "The Sheep and the Goats", "Gold: herd all sheep back to Valentine, 35 headshots, 80% accuracy, no health items.", 0],
      ["m19", "A Strange Kindness", "Last mission of the chapter. Gold: return the captive within 1:40, 5 headshots, 80% accuracy, no health items.", 0]
    ]},
    { id: "leg", title: "Legendary animals", sub: "Hunts open after Exit Pursued by a Bruised Ego. Each one is single-spawn, so kill cleanly with the strongest rifle you have.", items: [
      ["l1", "Legendary Bharati Grizzly Bear", "Grizzlies East, north of O'Creagh's Run.", 0],
      ["l2", "Legendary Bighorn Ram", "Cattail Pond, west of Valentine.", 0],
      ["l3", "Legendary White Bison", "Lake Isabella, Grizzlies West.", 0],
      ["l4", "Legendary Wolf", "Central Ambarino, north of the Dakota River.", 0],
      ["l5", "Legendary Beaver", "Roanoke Ridge, south of Elysian Pool.", 0],
      ["l6", "Legendary Elk", "Cumberland Forest, near Bacchus Station.", 0],
      ["l7", "Legendary Moose", "Roanoke Ridge, lake near Brandywine Drop.", 0]
    ]},
    { id: "ani", title: "Animals", sub: "Study and skin each one. Use the right weapon for a perfect pelt.", items: [
      ["a01", "American Bison", "Heartlands, southeast of camp.", 0],
      ["a02", "American Pronghorn", "Heartlands.", 0],
      ["a03", "Whitetail Deer", "Across New Hanover.", 0],
      ["a04", "American Black Bear", "Grizzlies East, forests around Annesburg.", 0],
      ["a05", "Grizzly Bear", "Grizzlies.", 0],
      ["a06", "Moose", "Ambarino and the Roanoke lakes.", 0],
      ["a07", "Rocky Mountain Elk", "Grizzlies and Cumberland Forest.", 0],
      ["a08", "Rocky Mountain Bighorn Ram", "Grizzlies West and East.", 0],
      ["a09", "Sierra Nevada Bighorn Ram", "North of Annesburg, Roanoke Valley.", 0],
      ["a10", "Timber Wolf", "Grizzlies.", 0],
      ["a11", "Cougar", "Grizzlies and forested New Hanover.", 0],
      ["a12", "Coyote", "Heartlands.", 0],
      ["a13", "Wild Boar", "New Hanover.", 0],
      ["a14", "American Red Fox", "Forests of New Hanover and Grizzlies East.", 0],
      ["a15", "American Gray Fox", "New Hanover.", 0],
      ["a16", "North American Raccoon", "Around Lucky's Cabin.", 0],
      ["a17", "North American Beaver", "Kamassa River, Roanoke Ridge.", 0],
      ["a18", "American Muskrat", "Rivers and ponds in New Hanover.", 0],
      ["a19", "Alpine Goat", "Cliffs in Grizzlies East.", 0],
      ["a20", "Angus Ox", "Downes Ranch and farms.", 0],
      ["a21", "Big China Pig", "Downes Ranch and farms.", 0],
      ["a22", "Old Spot Pig", "Downes Ranch and farms.", 0],
      ["a23", "Eastern Wild Turkey", "Around Lucky's Cabin.", 0],
      ["a24", "Ring-necked Pheasant", "Heartlands.", 0],
      ["a25", "Whooping Crane", "New Hanover wetlands.", 0],
      ["a26", "Red-tailed Hawk", "Scavenging near carcasses, cliffs in Grizzlies East.", 0],
      ["a27", "Rough-legged Hawk", "Scavenging near carcasses, cliffs in Grizzlies East.", 0],
      ["a28", "Golden Eagle", "Dakota River bridge near Flatneck Station.", 0],
      ["a29", "Timber Rattlesnake", "Around Lucky's Cabin.", 0]
    ]},
    { id: "fish", title: "Fish", sub: "Cast from rivers and lakes in New Hanover and Ambarino. Study each, then keep or release.", items: [
      ["f1", "Bluegill", "Rivers and ponds.", 0],
      ["f2", "Largemouth Bass", "Lakes and slow rivers.", 0],
      ["f3", "Smallmouth Bass", "Rivers.", 0],
      ["f4", "Rock Bass", "Rivers.", 0],
      ["f5", "Chain Pickerel", "Slow water.", 0],
      ["f6", "Redfin Pickerel", "Slow water.", 0],
      ["f7", "Channel Catfish", "Rivers.", 0],
      ["f8", "Lake Sturgeon", "Large lakes and rivers.", 0],
      ["f9", "Muskie", "Large lakes.", 0],
      ["f10", "Northern Pike", "Grizzlies waters.", 0],
      ["f11", "Sockeye Salmon", "Grizzlies waters.", 0],
      ["f12", "Steelhead Trout", "Cold rivers.", 0],
      ["f13", "Rainbow Trout", "Cold rivers.", 0]
    ]},
    { id: "plant", title: "Plants and herbs", sub: "Pick each one and study it in the compendium.", items: [
      ["p01", "Bay Bolete", "Heartlands, around Lucky's Cabin.", 0],
      ["p02", "Indian Tobacco", "Around Lucky's Cabin.", 0],
      ["p03", "Creeping Thyme", "Around Lucky's Cabin.", 0],
      ["p04", "Red Raspberry", "Downes Ranch.", 0],
      ["p05", "Yarrow", "Downes Ranch.", 0],
      ["p06", "Dragon's Mouth Orchid", "Ambarino.", 0],
      ["p07", "Alaskan Ginseng", "Grizzlies.", 0],
      ["p08", "American Ginseng", "Forests.", 0],
      ["p09", "Burdock Root", "Forests and meadows.", 0],
      ["p10", "Chanterelle", "Forest floors.", 0],
      ["p11", "Parasol Mushroom", "Forest floors.", 0],
      ["p12", "Common Bulrush", "Water edges.", 0],
      ["p13", "English Mace", "Meadows.", 0],
      ["p14", "Evergreen Huckleberry", "Forests.", 0],
      ["p15", "Golden Currant", "Hillsides.", 0],
      ["p16", "Hummingbird Sage", "Dry slopes.", 0],
      ["p17", "Prairie Poppy", "Heartlands.", 0],
      ["p18", "Red Sage", "Dry slopes.", 0],
      ["p19", "Wild Carrot", "Meadows.", 0],
      ["p20", "Wild Feverfew", "Meadows.", 0],
      ["p21", "Wild Mint", "Streams.", 0],
      ["p22", "Violet Snowdrop", "Grizzlies snow.", 0],
      ["p23", "Wintergreen Berry", "Grizzlies snow.", 0]
    ]},
    { id: "dc", title: "Dreamcatchers", sub: "Hung in trees across New Hanover and Ambarino. Three more sit in Lemoyne and wait until later. Collecting all 20 leads to the cave painting.", items: [
      ["d01", "Dreamcatcher: Cattail Pond ridge", "Grizzlies West.", 0],
      ["d02", "Dreamcatcher: Window Rock road", "Grizzlies West.", 0],
      ["d03", "Dreamcatcher: Cotorra Springs", "Grizzlies West.", 0],
      ["d04", "Dreamcatcher: south of Valentine", "New Hanover.", 0],
      ["d05", "Dreamcatcher: Caliban's Seat", "Heartlands.", 0],
      ["d06", "Dreamcatcher: Flatneck Station ridge", "Heartlands.", 0],
      ["d07", "Dreamcatcher: Citadel Rock railroad", "New Hanover.", 0],
      ["d08", "Dreamcatcher: western New Hanover tracks", "New Hanover.", 0],
      ["d09", "Dreamcatcher: the Heartlands lone tree", "Heartlands.", 0],
      ["d10", "Dreamcatcher: Heartland Overflow", "Heartlands.", 0],
      ["d11", "Dreamcatcher: central New Hanover", "New Hanover.", 0],
      ["d15", "Dreamcatcher: south of Elysian Pool", "Roanoke Ridge.", 0],
      ["d16", "Dreamcatcher: Roanoke Ridge road", "Roanoke Ridge.", 0],
      ["d17", "Dreamcatcher: south of Annesburg", "Roanoke Ridge.", 0],
      ["d18", "Dreamcatcher: Beaver Hollow", "Roanoke Ridge.", 0],
      ["d19", "Dreamcatcher: northern Roanoke Ridge", "Roanoke Ridge.", 0],
      ["d20", "Dreamcatcher: The Loft", "Northeastern Ambarino.", 0],
      ["d21", "Cave painting and Ancient Arrowhead", "Elysian Pool cave. Bring a lantern. Needs all 20, so finish it later.", 0]
    ]},
    { id: "bone", title: "Dinosaur bones", sub: "Seventeen bones are in Ambarino and New Hanover. The rest are in Lemoyne, West Elizabeth and New Austin.", items: [
      ["b01", "Bone: Grizzlies West", "Ambarino.", 0],
      ["b02", "Bone: south of Cotorra Springs", "Ambarino.", 0],
      ["b03", "Bone: northern Ambarino", "Ambarino.", 0],
      ["b04", "Bone: Donner Falls", "Ambarino.", 0],
      ["b05", "Bone: O'Creagh's Run", "Ambarino.", 0],
      ["b06", "Bone: eastern Ambarino border", "Ambarino.", 0],
      ["b07", "Bone: Bacchus Station", "Cumberland Forest.", 0],
      ["b08", "Bone: Cumberland Forest", "New Hanover.", 0],
      ["b09", "Bone: Valentine", "New Hanover.", 0],
      ["b10", "Bone: Cumberland Falls", "New Hanover.", 0],
      ["b11", "Bone: Heartlands oil derrick", "Ruined drilling tower. Climb down the ladder.", 0],
      ["b12", "Bone: southern Heartlands", "Heartlands.", 0],
      ["b13", "Bone: Heartlands railroad", "Heartlands.", 0],
      ["b14", "Bone: Roanoke Ridge", "New Hanover.", 0],
      ["b15", "Bone: west of Van Horn", "New Hanover.", 0],
      ["b16", "Bone: Elysian Pool", "New Hanover.", 0],
      ["b17", "Bone: northern New Hanover", "New Hanover.", 0]
    ]},
    { id: "rock", title: "Rock carvings", sub: "Sketch each one now. Francis Sinclair takes the sketches near Strawberry, so the hand-in comes later.", items: [
      ["r1", "Carving: Mount Hagen", "Very top of the mountain. Bring warm clothes.", 0],
      ["r2", "Carving: Whinyard Strait", "On the rocks along the river.", 0],
      ["r3", "Carving: Bacchus Station", "Up the mountain, on the left rock between two hills.", 0],
      ["r4", "Carving: Cumberland Forest", "Northern part, beside the river path.", 0],
      ["r5", "Carving: Moonstone Pond", "South of the pond between two slippery rocks. One of the harder ones.", 0],
      ["r6", "Carving: Roanoke Ridge", "Right side of the mountain. Stand back from the rock.", 0],
      ["r7", "Carving: Elysian Pool", "South of Annesburg, visible from the path.", 0],
      ["r8", "Carving: Dakota River", "Up a rock shelf. May sit near the chapter border, so check it.", 0]
    ]},
    { id: "other", title: "Other collectibles", sub: "Treasure maps, hunting requests, cigarette cards and wild horses you can reach in this chapter.", items: [
      ["o01", "Jack Hall treasure map, stop 1", "Buy the map for $10 from the stranger west of Flatneck Station.", 0],
      ["o02", "Jack Hall treasure map, stop 2", "Follow the first map's clues.", 0],
      ["o03", "Jack Hall treasure map, stop 3", "Follow the second map's clues.", 0],
      ["o04", "Ms. Hobbs hunting requests", "Start with A Better World, A New Friend. Needs perfect-condition carcasses.", 0],
      ["o09", "Wild Mustang", "Heartlands.", 0],
      ["o10", "Wild Tennessee Walker", "Heartlands.", 0],
      ["o11", "Wild Appaloosa", "South of Wapiti Reservation, near Donner Falls.", 0]
    ]},
    { id: "cards", title: "Cigarette cards", sub: "About 58 of the 144 cards sit in Ambarino and New Hanover; West Elizabeth and Lemoyne have their own sections below. Spots come from guides that name landmarks, so use the in-game map to confirm.", items: [
      ["cc01", "Amazing Inventions: Cylinder Phonograph", "Windowsill by the piano, Keane's Saloon, Valentine.", 0],
      ["cc02", "Amazing Inventions: Revolver", "Behind the gunsmith, Annesburg.", 0],
      ["cc03", "Amazing Inventions: Telegraph", "Abandoned train platform near Van Horn Trading Post.", 0],
      ["cc04", "Amazing Inventions: Electric Light Bulb", "Outside the front door, Doverhill.", 0],
      ["cc05", "Artists and Poets: W.G. Hoyt", "Cabin north of Emerald Ranch.", 0],
      ["cc06", "Artists and Poets: Preston T. Stephenson", "Supply office desk, Annesburg.", 0],
      ["cc07", "Artists and Poets: Slick Hutton", "Balcony of Van Horn mansion.", 0],
      ["cc08", "Artists and Poets: Charles Chatenay", "Porch table, Chadwick Farm, near Valentine.", 0],
      ["cc09", "Artists and Poets: Georgie Dixie", "Bed with a guitar, Guthrie Farm, west of Emerald Ranch.", 0],
      ["cc10", "Breeds of Horses: Turkoman", "Workbench, Veteran's Homestead, O'Creagh's Run.", 0],
      ["cc11", "Breeds of Horses: Dutch Warmblood", "Mantel, Downes Ranch main house.", 0],
      ["cc12", "Breeds of Horses: Mustang", "Top of the hay in the Downes Ranch barn.", 0],
      ["cc13", "Breeds of Horses: Andalusian", "Shelf by the stables, Painted Sky barn, near Valentine.", 0],
      ["cc14", "Famous Gunslingers: Frank Heck", "Headstone in Valentine graveyard.", 0],
      ["cc15", "Famous Gunslingers: Otis Miller Boys", "Back of a wagon, Six Point Cabin.", 0],
      ["cc16", "Famous Gunslingers: Jack Hall Gang", "Windowsill, Chez Porter, Ambarino.", 0],
      ["cc17", "Famous Gunslingers: Butcher Brothers", "Porch barrel, cabin at Butcher Creek.", 0],
      ["cc18", "Famous Gunslingers: Slim Grant", "Barrel at Fairvale Shanty, north of Grizzlies East.", 0],
      ["cc19", "Fauna of North America: Blue Jay", "Tree platform, Lookout Tower, Clingman.", 0],
      ["cc20", "Fauna of North America: Pheasant", "Same platform as the Blue Jay.", 0],
      ["cc21", "Fauna of North America: Large Mouth Bass", "Under the couch, Gill Landing.", 0],
      ["cc22", "Fauna of North America: Panther", "Central hut, Fort Brennand.", 0],
      ["cc23", "Fauna of North America: Snapping Turtle", "Crate under a dresser, Firewood Rise, Cumberland Forest.", 0],
      ["cc24", "Fauna of North America: Turkey", "Mantel in the burned sheriff's office, Van Horn.", 0],
      ["cc25", "Flora of North America: Hummingbird Sage", "Shack by the train station between Butcher Creek and Van Horn.", 0],
      ["cc26", "Flora of North America: Longleaf Pine", "Ladder crate at the southwest end of Annesburg mine.", 0],
      ["cc27", "Flora of North America: Black Mangrove", "Under a bench outside Emerald Station.", 0],
      ["cc28", "Gems of Beauty: Leila Stetson", "Fireplace, Carmody Dell, north of the Heartland oil fields.", 0],
      ["cc29", "Gems of Beauty: Isabelle Barlow", "Wall shelf, abandoned trading post south of Doverhill.", 0],
      ["cc30", "Gems of Beauty: Hattie Langtry", "Side table, Meteor House shack.", 0],
      ["cc31", "Gems of Beauty: Isabelle Standish", "Table by the entrance, Annesburg mine.", 0],
      ["cc32", "Gems of Beauty: Maud Engel", "Table in the Cornwall Kerosene and Tar house.", 0],
      ["cc33", "Gems of Beauty: Agnes Guyon", "Crate in Millesani Claim, Mount Hagen.", 0],
      ["cc34", "Gems of Beauty: Jennie Willetts", "Barrel behind the horse shoeing building, Van Horn.", 0],
      ["cc35", "Gems of Beauty: Fay Delaro", "Upstairs in the Valentine auction yard barn.", 0],
      ["cc36", "Gems of Beauty: Pauline Henderson", "Crate at the north end of Bacchus Station.", 0],
      ["cc37", "Marvels of Travel: Packet Ship", "Crate on the Annesburg pier.", 0],
      ["cc38", "Marvels of Travel: Schooner", "Under the hammock on the ship southeast of Van Horn.", 0],
      ["cc39", "Marvels of Travel: Goat Carriage", "Workbench in the Emerald Ranch stables.", 0],
      ["cc40", "Prominent Americans: Leviticus Cornwall", "Windowsill, southeast tower of Fort Wallace.", 0],
      ["cc41", "Prominent Americans: General Quincy Harris", "Bottom of the oil well tower, Cornwall Kerosene and Tar.", 0],
      ["cc42", "Stars of the Stage: Isadore Reid", "Back of a wagon southwest of Valentine.", 0],
      ["cc43", "Stars of the Stage: Nettie Palmer", "Inside the Magic Lantern Show tent, Valentine.", 0],
      ["cc44", "Stars of the Stage: Mittie Comstock", "Barrel outside Larned Sod, Heartlands.", 0],
      ["cc45", "Stars of the Stage: Louis Durand", "East porch of the shack west of Van Horn saloon.", 0],
      ["cc46", "Vistas of America: Rio Bravo", "Top of the windmill tower, Flatneck Station.", 0],
      ["cc47", "Vistas of America: Tall Trees", "Top of a barrel behind Flatneck Station.", 0],
      ["cc48", "Vistas of America: Valentine", "Table inside Valentine train station.", 0],
      ["cc49", "Vistas of America: Chicago", "Top of the windmill, Emerald Ranch.", 0],
      ["cc50", "Vistas of America: Annesburg", "Barrel on the west minecart tracks.", 0],
      ["cc51", "Vistas of America: San Francisco", "Southeast tower windowsill, Fort Brennand.", 0],
      ["cc52", "World's Champions: Percy Wood", "Top of the well at Huron Glen, northwest of Van Horn.", 0],
      ["cc53", "World's Champions: Edwin A. Rowe", "Windowsill, Clawson's Rest shack.", 0],
      ["cc54", "World's Champions: Capt. Jack Page", "Windowsill, Clawson's Rest shack.", 0],
      ["cc55", "World's Champions: Theobaud Getzin", "Shelf on the Emerald Ranch saloon porch.", 0],
      ["cc56", "World's Champions: William Sleicher", "Table in the house south of the Heartland oil fields.", 0],
      ["cc57", "World's Champions: Edwin Singerly", "Top of the wooden tower, Annesburg.", 0],
      ["cc58", "World's Champions: Felix Hawley", "Ice-covered shack north of Barrow Lagoon.", 0],
      ["cc59", "World's Champions: R.S. Harradon", "Northwest table, MacLean's House, north of Bluewater Marsh.", 0]
    ]},
    { id: "moreani", title: "Other species", sub: "Further species from regional lists. Domestic animals such as pigs, roosters, dogs and mules spawn at random, so keep revisiting farms.", items: [
      ["ma01", "American Pronghorn Doe", "Heartlands.", 0],
      ["ma02", "Rocky Mountain Bull Elk", "Grizzlies and New Hanover forests.", 0],
      ["ma03", "Rocky Mountain Cow Elk", "Grizzlies and New Hanover forests.", 0],
      ["ma04", "Western Moose", "Ambarino and Roanoke lakes.", 0],
      ["ma05", "California Valley Coyote", "Heartlands.", 0],
      ["ma06", "Bald Eagle", "Ambarino.", 0],
      ["ma07", "Eastern Turkey Vulture", "Scavenges near carcasses.", 0],
      ["ma08", "American Red Squirrel", "Forests.", 0],
      ["ma09", "Black Squirrel", "Forests.", 0],
      ["ma10", "Western Gray Squirrel", "Forests.", 0],
      ["ma11", "Western Chipmunk", "Forests.", 0],
      ["ma12", "Diamondback Rattlesnake", "Dry ground.", 0],
      ["ma13", "Northern Copperhead Snake", "Forests and water edges.", 0],
      ["ma14", "Southern Copperhead Snake", "Forests and water edges.", 0],
      ["ma15", "Canada Goose", "Lakes and rivers.", 0],
      ["ma16", "Mallard Duck", "Lakes and rivers.", 0],
      ["ma17", "Pekin Duck", "Farms and ponds.", 0],
      ["ma18", "Sandhill Crane", "Wetlands.", 0],
      ["ma19", "American White Pelican", "Lakes.", 0],
      ["ma20", "Common Loon", "Lakes.", 0],
      ["ma21", "Pacific Loon", "Lakes.", 0],
      ["ma22", "Yellow-billed Loon", "Lakes.", 0],
      ["ma23", "Double-crested Cormorant", "Rivers and lakes.", 0],
      ["ma24", "Neotropic Cormorant", "Rivers and lakes.", 0],
      ["ma25", "Chinese Ring-necked Pheasant", "Heartlands.", 0],
      ["ma26", "Pileated Woodpecker", "Forests.", 0],
      ["ma27", "Northern Cardinal", "Songbird. Forests.", 0],
      ["ma28", "Scarlet Tanager", "Songbird. Forests.", 0],
      ["ma29", "Western Tanager", "Songbird. Forests.", 0],
      ["ma30", "American Tree Sparrow", "Songbird.", 0],
      ["ma31", "Eurasian Tree Sparrow", "Songbird.", 0],
      ["ma32", "Golden Crowned Sparrow", "Songbird.", 0],
      ["ma33", "Berkshire Pig", "Random farm spawn.", 0],
      ["ma34", "Devon Ox", "Random farm spawn.", 0],
      ["ma35", "Merino Sheep", "Random farm spawn.", 0],
      ["ma36", "Mule", "Random farm spawn.", 0],
      ["ma37", "Leghorn Chicken and Rooster", "Random farm spawn.", 0],
      ["ma38", "Dominique Rooster", "Random farm spawn.", 0],
      ["ma39", "Java Rooster", "Random farm spawn.", 0],
      ["ma40", "Border Collie", "Random farm spawn.", 0],
      ["ma41", "Labrador Retriever", "Random spawn near homes.", 0],
      ["ma42", "Chesapeake Bay Retriever", "Random spawn near homes.", 0],
      ["ma43", "Bluetick Coonhound", "Random spawn near homes.", 0],
      ["ma44", "Siberian Husky", "Random spawn near homes.", 0]
    ]},
    { id: "lwe", title: "Wildlife", sub: "West Elizabeth is open around Strawberry. Lemoyne looks to open at the start of Chapter 3, so check whether you can ride in. Blackwater is off-limits until the epilogue.", items: [
      ["w01", "Legendary Buck", "Big Valley, northwest of Strawberry. West Elizabeth.", 0],
      ["w02", "Legendary Boar", "Bluewater Marsh, north of Lagras. Lemoyne.", 0],
      ["w03", "Legendary Coyote", "Scarlett Meadows, northwest of Rhodes. Lemoyne.", 0],
      ["w04", "Legendary Fox", "Mattock Pond, Scarlett Meadows. Lemoyne.", 0],
      ["w05", "Legendary Bullgator", "Lagras, Bayou Nwa. Tied to story progress.", 0],
      ["w06", "American Alligator", "Bayou Nwa swamps.", 0],
      ["w07", "American Bullfrog", "Bayou Nwa.", 0],
      ["w08", "Carolina Parakeet", "Bayou Nwa.", 0],
      ["w09", "Little Egret", "Bayou Nwa.", 0],
      ["w10", "Reddish Egret", "Bayou Nwa.", 0],
      ["w11", "Roseate Spoonbill", "Bayou Nwa.", 0],
      ["w12", "Red Swamp Crayfish", "Bayou Nwa waters.", 0],
      ["w13", "Great Blue Heron", "Lemoyne waters.", 0],
      ["w14", "Brown Pelican", "Lemoyne and West Elizabeth coast.", 0],
      ["w15", "Panther", "Lemoyne.", 0],
      ["w16", "Snapping Turtle", "Lemoyne waters.", 0],
      ["w17", "California Quail", "West Elizabeth.", 0],
      ["w18", "Common Raven", "West Elizabeth.", 0],
      ["w19", "Cedar Waxwing", "West Elizabeth.", 0],
      ["w20", "Sierra Nevada Bighorn Ram", "West Elizabeth mountains.", 0],
      ["w21", "Milkweed", "Plant. Bayou Nwa.", 0],
      ["w22", "Moccasin Flower Orchid", "Plant. Lemoyne.", 0],
      ["w23", "Sparrow's Egg Orchid", "Plant. Lemoyne.", 0],
      ["w24", "Ram's Head Orchid", "Plant. West Elizabeth.", 0],
      ["w25", "Oleander Sage", "Plant. Lemoyne, around Saint Denis.", 0]
    ]},
    { id: "lwc", title: "Remaining relics", sub: "Dreamcatchers 12 to 14, the rest of the bones and the last two rock carvings.", items: [
      ["w30", "Dreamcatcher: Aberdeen Pig Farm", "Lemoyne.", 0],
      ["w31", "Dreamcatcher: Lonnie's Shack", "Lemoyne.", 0],
      ["w32", "Dreamcatcher: Bluewater Marsh border", "Lemoyne.", 0],
      ["w33", "Bone: Dewberry Creek west", "Lemoyne.", 0],
      ["w34", "Bone: Dewberry Creek north", "Lemoyne.", 0],
      ["w35", "Bone: Big Valley cave", "West Elizabeth.", 0],
      ["w36", "Bone: Big Valley rocky slope", "West Elizabeth.", 0],
      ["w37", "Bone: Beryl's Dream", "West Elizabeth.", 0],
      ["w38", "Carving: Lake Owanjila", "Next to the path, near Strawberry.", 0],
      ["w39", "Carving: Big Valley", "Climb to the huge skeleton, then take the left path down.", 0]
    ]},
    { id: "ccwe", title: "West Elizabeth", label: "Cigarette cards, West Elizabeth", sub: "Cards in Blackwater stay out of reach until the epilogue. One horse card in this region is missing from my sources.", items: [
      ["we01", "Amazing Inventions: Electrical Execution Apparatus", "Under the bunk bed, house near Little Creek River.", 0],
      ["we02", "Amazing Inventions: Typewriter", "By a warehouse door near the second T in West Elizabeth.", 0],
      ["we03", "Artists and Poets: Elise Rose", "Second floor table, Strawberry hotel.", 0],
      ["we04", "Artists and Poets: Aldous Bramley", "Porch between chairs, south of Blackwater.", 0],
      ["we05", "Artists and Poets: Evelyn Miller", "Table near the clothesline, Blackwater. Epilogue.", 0],
      ["we06", "Breeds of Horses: Ardennes", "Shelf in Wallace Station.", 0],
      ["we07", "Famous Gunslingers: Bart Love", "Couch in the Hanging Dog Ranch house.", 0],
      ["we08", "Famous Gunslingers: Black Belle", "Barrel on the Blackwater pier. Epilogue.", 0],
      ["we09", "Fauna of North America: Black Widow Spider", "Cabin near Vetter's Echo.", 0],
      ["we10", "Flora of North America: Blazing Star", "Railing by the cabin door, Vetter's Echo.", 0],
      ["we11", "Flora of North America: Coastal Redwood", "Table at the back of a house, southeast Strawberry.", 0],
      ["we12", "Gems of Beauty: Geraldine Emerson", "Upper floor crate, Hanging Dog Ranch barn.", 0],
      ["we13", "Gems of Beauty: Sadie Russell", "Barrel in the Blackwater chicken coop. Epilogue.", 0],
      ["we14", "Marvels of Travel: Elephant Carriage", "Top of the stairs behind Trackers Hotel, Strawberry.", 0],
      ["we15", "Marvels of Travel: Stagecoach", "Bench outside Riggs Station.", 0],
      ["we16", "Stars of the Stage: Augusta Tremlow", "Top of the windmill, Hanging Dog Ranch.", 0],
      ["we17", "Vistas of America: Blackwater", "Rooftop of Blackwater Grand Theatre. Epilogue.", 0]
    ]},
    { id: "cclem", title: "Lemoyne", label: "Cigarette cards, Lemoyne", sub: "Fifty-nine cards. Saint Denis cards may stay locked until later chapters.", items: [
      ["le01", "Amazing Inventions: Dynamite", "Porch of Shady Belle.", 0],
      ["le02", "Amazing Inventions: Fountain Pen", "Desk in an open building, Pleasance.", 0],
      ["le03", "Amazing Inventions: Steam Locomotive", "Bird nest upstairs, ruined church, Bolger Glade.", 0],
      ["le04", "Amazing Inventions: Camera", "Deck by the photo studio, Saint Denis.", 0],
      ["le05", "Amazing Inventions: Manned Glider", "Bench inside the barn, Caliga Hall.", 0],
      ["le06", "Amazing Inventions: Player Piano", "Top of the piano, Saint Denis saloon.", 0],
      ["le07", "Artists and Poets: Edith Corinne", "Behind Braithwaite Manor.", 0],
      ["le08", "Artists and Poets: Laurence Carson", "Southeast alley, Saint Denis market.", 0],
      ["le09", "Artists and Poets: Maud Delancy", "Upper deck of the houseboat, Bluewater Marsh.", 0],
      ["le10", "Artists and Poets: Rochard McCullough", "Deck by the game board, north Saint Denis.", 0],
      ["le11", "Breeds of Horses: American Paint", "Crate by the cotton mill, Rhodes.", 0],
      ["le12", "Breeds of Horses: Appaloosa", "Barrel on the south docks, Saint Denis.", 0],
      ["le13", "Breeds of Horses: American Standardbred", "Nate's bedroom, Catfish Jackson's.", 0],
      ["le14", "Breeds of Horses: Nokota", "Stable across from Rhodes saloon.", 0],
      ["le15", "Breeds of Horses: Thoroughbred", "Wagon of crates by Rhodes train station.", 0],
      ["le16", "Breeds of Horses: Missouri Fox Trotter", "Nate's bedroom, Catfish Jackson's.", 0],
      ["le17", "Famous Gunslingers: Flaco Hernandez", "Northwest ledge, Rhodes bank roof.", 0],
      ["le18", "Famous Gunslingers: Emmet Granger", "Table in Canebreak Manor, Bluewater Marsh.", 0],
      ["le19", "Famous Gunslingers: Jim Boy Calloway", "Northwest mausoleum, Saint Denis cemetery.", 0],
      ["le20", "Fauna of North America: Bloodhound", "Ruined house near Bolger Glade.", 0],
      ["le21", "Fauna of North America: Coral Snake", "Largest house in Lakay.", 0],
      ["le22", "Fauna of North America: Grouper", "Fishing boat, west dock, Lagras.", 0],
      ["le23", "Fauna of North America: Parrot", "Crate on the pier by the Kamassa River.", 0],
      ["le24", "Fauna of North America: Catfish", "Barrel on the docks behind Angelo Bronte's mansion.", 0],
      ["le25", "Flora of North America: Golden Currant", "Shelf in the east building, Lakay.", 0],
      ["le26", "Flora of North America: Yarrow", "Crate outside the cabin south of Lakay.", 0],
      ["le27", "Flora of North America: Indian Tobacco", "Crate west of the cabin, southeast Lakay.", 0],
      ["le28", "Flora of North America: Oleander Sage", "Balcony between the photo studio and saloon, Saint Denis.", 0],
      ["le29", "Flora of North America: Horse Crippler Cactus", "Workbench by the northwest pier, Caliga Hall.", 0],
      ["le30", "Gems of Beauty: Ilga Ulmer", "Alley desk near the doctor's office, Saint Denis.", 0],
      ["le31", "Marvels of Travel: Camel Caravan", "Table by the clothesline, east of Rhodes gunsmith.", 0],
      ["le32", "Marvels of Travel: Hot Air Balloon", "Shelf in Doyle's Tavern, Saint Denis.", 0],
      ["le33", "Marvels of Travel: U.S. Frigate", "Workbench in the boathouse near Braithwaite Manor.", 0],
      ["le34", "Marvels of Travel: The Showboat", "Saint Denis docks.", 0],
      ["le35", "Marvels of Travel: Balener Whaling Vessel", "Blue kiosk windowsill, Saint Denis docks.", 0],
      ["le36", "Marvels of Travel: Steam Locomotive", "Ruined house, Clemens Point.", 0],
      ["le37", "Marvels of Travel: Velocipede", "Porch of a large house, northwest Saint Denis.", 0],
      ["le38", "Prominent Americans: President Fisher", "Barrel at Jansen Mills loading ramp, Scarlett Meadows.", 0],
      ["le39", "Prominent Americans: President Hardin", "Railing west of Lagras Bait and Tackle.", 0],
      ["le40", "Prominent Americans: Lillian Powell", "Crate northeast of the shack, Pleasance.", 0],
      ["le41", "Prominent Americans: JD McKnight", "Gazebo table east of Rhodes saloon.", 0],
      ["le42", "Prominent Americans: Luther Covington", "Crate on the southwest docks, Saint Denis.", 0],
      ["le43", "Prominent Americans: Harvey Griggs", "Workbench, Saint Denis freight hall.", 0],
      ["le44", "Prominent Americans: Henrietta Beatrice Woods", "Porch of a red house, northeast Saint Denis.", 0],
      ["le45", "Prominent Americans: General Cornelius Palmer", "Shed table, Hill Haven Ranch.", 0],
      ["le46", "Prominent Americans: Senator Thaddeus Waxman", "Mantel in the shack northwest of Pleasance schoolhouse.", 0],
      ["le47", "Prominent Americans: President Alfred MacAlister", "Windowsill, Crawdad Willies.", 0],
      ["le48", "Stars of the Stage: Laurence Dunn", "Mantel inside Robard Farm, Southfield Flats.", 0],
      ["le49", "Stars of the Stage: Jim Cobb", "Porch of the Eris Field shack, Ringneck Creek.", 0],
      ["le50", "Stars of the Stage: Mabel Potter", "West corridor, Saint Denis theatre.", 0],
      ["le51", "Stars of the Stage: Robin Koninsky", "Behind the left curtains, Saint Denis theatre. Later chapter.", 0],
      ["le52", "Stars of the Stage: Robert Elliot Patchen", "Crate beside the yellow hut, east of Rhodes.", 0],
      ["le53", "Vistas of America: New York", "Front porch, Caliga Hall.", 0],
      ["le54", "Vistas of America: Saint Denis", "By the green luggage near the post office benches.", 0],
      ["le55", "Vistas of America: Rhodes", "William Bowles gravestone, Rhodes graveyard.", 0],
      ["le56", "World's Champions: H.T. Slocum", "Crate under the Canebreak Manor shack.", 0],
      ["le57", "World's Champions: E.D. Ewing", "Basement of the burned Old Trail Rise shack.", 0],
      ["le58", "World's Champions: Patsey Hill", "Back porch of a shack, northeast Saint Denis.", 0],
      ["le59", "World's Champions: Axel McCormack", "Crate behind the Saint Denis saloon.", 0]
    ]}
  ];

  var byId = {};
  SECTIONS.forEach(function (s) { byId[s.id] = s; });

  // Mission flags: 0 required, 1 optional, 2 optional and missable. Other lists: 1 means missable.
  var CH = [
    { n: 1, label: "1", short: "Colter", name: "Colter", camp: "Colter, Grizzlies West",
      blurb: "The snowbound opening. Nothing here can be missed. Finish Eastward Bound to move to Horseshoe Overlook, then make a manual save.",
      missions: [
        ["c1m1", "Outlaws from the West", "", 0],
        ["c1m2", "Enter, Pursued by a Memory", "", 0],
        ["c1m3", "Old Friends", "", 0],
        ["c1m4", "The Aftermath of Genesis", "Hunt with Charles for food.", 0],
        ["c1m5", "Who the Hell is Leviticus Cornwall?", "", 0],
        ["c1m6", "Eastward Bound", "Moves camp from Colter to Horseshoe Overlook.", 0]
      ],
      todo: [
        ["c1t1", "Make a first manual save", "After Eastward Bound, once the gang reaches Horseshoe Overlook.", 0]
      ] },
    { n: 2, label: "2", short: "Horseshoe Overlook", name: "Horseshoe Overlook", camp: "Horseshoe Overlook, The Heartlands",
      blurb: "The first open chapter. Most optional missions and camp tasks vanish when the gang moves on, so do them now.",
      missions: byId.main.items,
      todo: byId.todo.items.concat([
        ["t10", "Gunslinger duels: collect each named weapon", "Flaco's Revolver, Granger's Revolver and Midnight's Pistol, taken after each duel.", 1],
        ["t11", "Camp item requests to look for", "Jack's comic book, Javier's Oleander Sage, Mary-Beth's fountain pen, Tilly's necklace, Susan's oregano, Bill's hair pomade.", 1]
      ]) },
    { n: 3, label: "3", short: "Clemens Point", name: "Clemens Point", camp: "Clemens Point, Scarlett Meadows",
      blurb: "Lemoyne opens up. Strauss gives a new round of debtors here and several camp tasks are exclusive to this chapter.",
      missions: [
        ["c3m01", "The New South", "", 0],
        ["c3m02", "Further Questions of Female Suffrage", "", 0],
        ["c3m03", "Money Lending and Other Sins IV", "Strauss debtors. Only available this chapter.", 1],
        ["c3m04", "American Distillation", "", 0],
        ["c3m05", "The Course of True Love I and II", "", 1],
        ["c3m06", "The Course of True Love III", "", 1],
        ["c3m07", "Advertising, the New American Art I and II", "", 0],
        ["c3m08", "Horse Flesh for Dinner", "", 0],
        ["c3m09", "The Fine Joys of Tobacco", "", 0],
        ["c3m10", "Magicians for Sport", "Loot the Rare Rolling Block Rifle from a bounty hunter in the Braithwaite barn.", 0],
        ["c3m11", "Friends in Very Low Places", "", 0],
        ["c3m12", "An Honest Mistake", "", 0],
        ["c3m13", "Preaching Forgiveness As He Went", "", 0],
        ["c3m14", "Sodom? Back to Gomorrah", "", 0],
        ["c3m15", "Blessed are the Peacemakers", "", 0],
        ["c3m16", "A Short Walk in a Pretty Town", "", 0],
        ["c3m17", "Blood Feuds, Ancient and Modern", "", 0],
        ["c3m18", "The Battle of Shady Belle", "Last mission of the chapter. Save first.", 0]
      ],
      todo: [
        ["c3t1", "Companion activity for this camp", "Fishing with Javier or Kieran or a coach robbery offered by Sean or Bill.", 1],
        ["c3t2", "Rare Rolling Block Rifle", "Loot it from the bounty hunter in the Braithwaite barn during Magicians for Sport. The regular rifle does not count.", 1],
        ["c3t3", "The three camp item requests exclusive to this chapter", "Keep delivering requests to camp members.", 1],
        ["c3t4", "Lion's Paw", "Collect it in the final part of the stranger mission He's British, of Course.", 1],
        ["c3t5", "Manual save before The Battle of Shady Belle", "", 1]
      ] },
    { n: 4, label: "4", short: "Shady Belle", name: "Shady Belle", camp: "Shady Belle, Bayou Nwa",
      blurb: "Saint Denis and the swamp. The third companion activity, the donation deadline and five camp requests all close out here.",
      missions: [
        ["c4m01", "The Joys of Civilization", "", 0],
        ["c4m02", "Angelo Bronte, a Man of Honor", "", 0],
        ["c4m03", "Money Lending and Other Sins V", "", 1],
        ["c4m04", "Help a Brother Out", "", 1],
        ["c4m05", "Brothers and Sisters, One and All", "Needed later for Of Men and Angels.", 1],
        ["c4m06", "Fatherhood and Other Dreams I and II", "", 1],
        ["c4m07", "No, No and Thrice, No", "", 0],
        ["c4m08", "The Gilded Cage", "", 0],
        ["c4m09", "American Fathers I and II", "", 0],
        ["c4m10", "A Fine Night of Debauchery", "", 0],
        ["c4m11", "High and Low Finance", "", 0],
        ["c4m12", "Horsemen, Apocalypses", "", 0],
        ["c4m13", "Urban Pleasures", "", 0],
        ["c4m14", "Country Pursuits", "", 0],
        ["c4m15", "Revenge is a Dish Best Eaten", "", 0],
        ["c4m16", "Banking, the Old American Art", "Last mission of the chapter. Save first.", 0]
      ],
      todo: [
        ["c4t1", "Third companion activity", "Micah's or Lenny's coach robbery, Pearson's hunting outing or Uncle's cattle robbery.", 1],
        ["c4t2", "Five camp item requests in total", "The fifth one is the Errand Boy trophy.", 1],
        ["c4t3", "Donate up to $250 before the tithing box disappears", "", 1],
        ["c4t4", "Story chains: Brother Dorkins, Sister Calderon and Mary's requests", "", 1],
        ["c4t5", "Manual save before Banking, the Old American Art", "", 1]
      ] },
    { n: 5, label: "5", short: "Guarma", name: "Guarma", camp: "Guarma, island off Cuba",
      blurb: "A short detour you cannot return to. The island animals and one hat can only be collected here.",
      missions: [
        ["c5m1", "Welcome to the New World", "", 0],
        ["c5m2", "Savagery Unleashed", "Can be missed if you talk to Dutch first. Enemies here can drop the Sun Hat.", 2],
        ["c5m3", "A Kind and Benevolent Despot", "", 0],
        ["c5m4", "Hell Hath No Fury", "", 0],
        ["c5m5", "Paradise Mercifully Departed", "", 0],
        ["c5m6", "Dear Uncle Tacitus", "Visit Shady Belle for the Letter from Caroline before going to Lakay.", 0],
        ["c5m7", "Fleeting Joy", "", 0],
        ["c5m8", "A Fork in the Road", "", 0],
        ["c5m9", "That's Murfree Country", "Last mission. Finishing it locks bounty hunting until the Epilogue.", 0]
      ],
      todo: [
        ["c5t1", "Sun Hat", "Dropped only by certain enemies in Guarma missions such as Savagery Unleashed.", 1],
        ["c5t2", "Letter from Caroline", "Found in Shady Belle after you return to Lemoyne. Get it before Lakay.", 1],
        ["c5t3", "Finish every bounty before That's Murfree Country", "Includes Good, Honest, Snake Oil in Valentine.", 1],
        ["c5t4", "The Wisdom of the Elders", "Stranger mission that opens in this chapter.", 1]
      ] },
    { n: 6, label: "6", short: "Beaver Hollow", name: "Beaver Hollow", camp: "Beaver Hollow, Roanoke Ridge",
      blurb: "The last chapter before the epilogue. Keep your Honor positive and finish camp and Honor tasks before Our Best Selves.",
      missions: [
        ["c6m01", "Icarus and Friends", "", 0],
        ["c6m02", "Visiting Hours", "", 0],
        ["c6m03", "Just a Social Call", "", 0],
        ["c6m04", "Do Not Seek Absolution I", "Needs Honor level 4.", 1],
        ["c6m05", "Do Not Seek Absolution II", "", 1],
        ["c6m06", "Of Men and Angels", "Needs Brothers and Sisters, One and All from Chapter 4.", 1],
        ["c6m07", "The Course of True Love IV and V", "", 1],
        ["c6m08", "Money Lending and Other Sins VI and VII", "", 1],
        ["c6m09", "The Delights of Van Horn", "", 0],
        ["c6m10", "The Bridge to Nowhere", "", 0],
        ["c6m11", "A Rage Unleashed", "", 0],
        ["c6m12", "Archeology for Beginners", "Accept Captain Monroe's request. Recover the sacred items without killing anyone for the Owl Feather Trinket.", 0],
        ["c6m13", "Honor, Amongst Thieves", "Unlocked by Captain Monroe's request.", 1],
        ["c6m14", "The Fine Art of Conversation", "", 0],
        ["c6m15", "Goodbye, Dear Friend", "", 0],
        ["c6m16", "Mrs. Sadie Adler, Widow I and II", "", 1],
        ["c6m17", "Favored Sons", "", 0],
        ["c6m18", "The King's Son", "", 0],
        ["c6m19", "My Last Boy", "", 0],
        ["c6m20", "Our Best Selves", "Leads straight into the next mission. Save first.", 0],
        ["c6m21", "Red Dead Redemption", "", 0]
      ],
      todo: [
        ["c6t1", "Manual save before Our Best Selves", "", 1],
        ["c6t2", "Sister Calderon's donation request", "Visit her in Saint Denis after A Fork in the Road but before The Fine Art of Conversation.", 1],
        ["c6t3", "Owl Feather Trinket", "In Archeology for Beginners, recover the sacred items without killing anyone. Save first.", 1],
        ["c6t4", "Old Brass Compass", "Inside Francis Sinclair's cabin, which opens after all ten rock carvings are mailed.", 1],
        ["c6t5", "Rare Shotgun", "From the hostile hermit north of Annesburg.", 1],
        ["c6t6", "Ornate Dagger", "From the Saint Denis vampire encounter. Save first.", 1]
      ] },
    { n: 7, label: "E", short: "Epilogue", name: "Epilogue", camp: "Pronghorn Ranch and Beecher's Hope",
      blurb: "Two parts after the story. New Austin opens and most remaining collectibles can be finished here.",
      missions: [
        ["e1m01", "The Wheel", "Part 1, Pronghorn Ranch.", 0],
        ["e1m02", "Simple Pleasures", "Part 1.", 0],
        ["e1m03", "Farming, for Beginners", "Part 1.", 0],
        ["e1m04", "Fatherhood, for Beginners", "Part 1.", 0],
        ["e1m05", "Old Habits", "Part 1.", 0],
        ["e1m06", "Jim Milton Rides, Again", "Part 1.", 0],
        ["e1m07", "Fatherhood, for Idiots", "Part 1.", 0],
        ["e1m08", "Motherhood", "Part 1.", 0],
        ["e1m09", "Home of the Gentry", "Part 1.", 0],
        ["e1m10", "Gainful Employment", "Part 1.", 0],
        ["e2m01", "Bare Knuckle Friendships", "Part 2, Beecher's Hope.", 0],
        ["e2m02", "Home Improvement for Beginners", "Part 2.", 0],
        ["e2m03", "An Honest Day's Labors", "Part 2.", 0],
        ["e2m04", "The Tool Box", "Part 2.", 0],
        ["e2m05", "A New Jerusalem", "Part 2.", 0],
        ["e2m06", "A Quick Favor for an Old Friend", "Part 2.", 0],
        ["e2m07", "Uncle's Bad Day", "Part 2.", 0],
        ["e2m08", "A Really Big Bastard", "Part 2.", 0],
        ["e2m09", "Trying Again", "Part 2.", 0],
        ["e2m10", "A New Future Imagined", "Part 2.", 0],
        ["e2m11", "American Venom", "Part 2.", 0]
      ],
      todo: [
        ["e7t1", "The Veteran", "Stranger mission. It starts with the man seated against a rock by O'Creagh's Run, west of Annesburg.", 1]
      ] }
  ];

  var COLLECT = SECTIONS.filter(function (s) { return s.id !== "main" && s.id !== "todo"; }).map(function (s) { s.ch = 2; return s; });
  COLLECT.push(
    { id: "exotics", ch: 4, title: "Exotics", sub: "The collector's requests begin partway through Chapter 4, at the growing house behind the Blue Hotel, north of Saint Denis.", items: [
      ["x1", "All five exotic requests", "Tick when the last request is delivered.", 0]
    ]},
    { id: "guarma", ch: 5, title: "Guarma wildlife", sub: "Logged in the compendium but not counted for the Zoologist trophy. Guarma cannot be revisited.", items: [
      ["g1", "Scarlet Macaw", "", 1],
      ["g2", "Blue and Yellow Macaw", "", 1],
      ["g3", "Great Green Macaw", "", 1],
      ["g4", "Red-Footed Booby", "", 1],
      ["g5", "Red-Tailed Boa Snake", "", 1],
      ["g6", "Rainbow Boa Snake", "", 1],
      ["g7", "Sunglow Boa Snake", "", 1],
      ["g8", "Green Turtle", "Observe and sketch only. It cannot be hunted.", 1]
    ]},
    { id: "graves", ch: 6, title: "Graves", sub: "Nine graves, available from this chapter. The first is Jenny Kirk's, in northwest Ambarino.", items: [
      ["gr1", "All nine graves visited", "Tick when the last one is done.", 0]
    ]},
    { id: "na", ch: 7, title: "New Austin and after the story", sub: "New Austin and Blackwater open in the epilogue. Legendary fish and challenges can also be finished here.", items: [
      ["n01", "Legendary Pronghorn", "Rio Del Lobo Rock, east of Fort Mercer.", 0],
      ["n02", "Legendary Tatanka Bison", "Hennigan's Stead, southeast of MacFarlane's Ranch.", 0],
      ["n03", "Legendary Cougar", "Gaptooth Ridge, west of Tumbleweed. Only after Chapter 6.", 0],
      ["n04", "Legendary Panther (Giaguaro)", "Only after the ninth Master Hunter challenge.", 0],
      ["n05", "Nine-Banded Armadillo", "Gaptooth Ridge, Cholla Springs and Rio Bravo.", 0],
      ["n06", "Bone: Hennigan's Stead", "", 0],
      ["n07", "Bone: San Luis River", "", 0],
      ["n08", "Bone: Rio Del Lobo Rock", "", 0],
      ["n09", "Bone: Rio Bravo", "", 0],
      ["n10", "Bone: Jorge's Gap", "", 0],
      ["n11", "Bone: Rattlesnake Hollow", "", 0],
      ["n12", "Bone: Gaptooth Ridge", "", 0],
      ["n13", "Bone: Tumbleweed north", "", 0],
      ["n14", "Cards: Flora of North America, Desert Fan Palm", "Between two deck chairs outside the mansion, Tumbleweed.", 0],
      ["n15", "Cards: Flora of North America, Carolina Lupine", "Rooftop behind the sign, Tumbleweed sheriff's office.", 0],
      ["n16", "Cards: Stars of the Stage, Jesse Raymond", "Burned-down house north in Tumbleweed.", 0],
      ["n17", "Cards: Stars of the Stage, Irene Grubb", "Bench by the train platform near MacFarlane's Ranch.", 0],
      ["n18", "Cards: Famous Gunslingers, Landon Ricketts", "Barrel behind the house opposite the undertaker, Armadillo.", 0],
      ["n19", "Cards: Famous Gunslingers, Billy Midnight", "East windmill, Tumbleweed.", 0],
      ["n20", "Cards: Vistas of America, Armadillo", "Barrel in the west pig pen, Armadillo.", 0],
      ["n21", "Cards: Vistas of America, The Grizzlies", "Inside Venter's Place shack, Armadillo.", 0],
      ["n22", "Cards: Breeds of Horses, Hungarian Halfbred", "Hole in the blacksmith's door, Armadillo.", 0],
      ["n23", "All thirteen legendary fish", "Post the last to Jeremy Gill, then wait for his invitation.", 0]
    ]}
  );

  // Trapper crafts. Material lists come from one guide, so check quantities at the Trapper before hunting.
  (function () {
    var note = "Lost legendary pelts are delivered to the Trapper automatically. Where the Trapper first opens is not stated in my sources, so these are listed from Chapter 2, when legendary hunts begin.";
    COLLECT.push(
      { id: "trset", ch: 2, label: "Trapper: sets", title: "Trapper sets", grouped: "prefix", sub: "Each set is a group of crafts that share a theme, listed as the Trapper lists them. Pelts must be perfect quality unless a legendary pelt is named. " + note, items: [
        ["trl24", "The Bear Hunter Set: Legendary Bear Head Hat", "", 0, 0, ["1 legendary Bear Pelt"]],
        ["trl14", "The Bear Hunter Set: Legendary Bear Coat", "", 0, 0, ["1 legendary Bear Pelt", "1 perfect Bison Pelt"]],
        ["trl03", "The Bear Hunter Set: Legendary Bear Roper", "", 0, 0, ["1 legendary Bear Pelt", "1 perfect Bull Hide"]],
        ["trg04", "The Bear Hunter Set: Boar Riding Gloves", "", 0, 0, ["1 perfect Boar Pelt", "2 perfect Rabbit Pelts"]],
        ["trh06", "The Trophy Buck Set: Raccoon Mountain Hat", "", 0, 0, ["1 perfect Beaver Pelt", "1 perfect Raccoon Pelt", "2 Hawk Feathers"]],
        ["trl33", "The Trophy Buck Set: Legendary Buck Vest", "", 0, 0, ["1 legendary Buck Pelt", "1 perfect Ram Hide"]],
        ["trl06", "The Trophy Buck Set: Legendary Fox Moccasins", "", 0, 0, ["1 legendary Fox Pelt", "1 perfect Elk Pelt"]],
        ["trl21", "The Trophy Buck Set: Legendary Buck and Fox Range Gloves", "", 0, 0, ["1 legendary Buck Pelt", "1 legendary Fox Pelt"]],
        ["trl26", "The Dreamcatcher Set: Legendary Beaver Flop Hat", "", 0, 0, ["1 legendary Beaver Pelt", "1 legendary Boar Pelt", "1 Cardinal Feather"]],
        ["trl31", "The Dreamcatcher Set: Legendary Bison Vest", "", 0, 0, ["1 legendary Tatanka Bison Pelt"]],
        ["trl09", "The Dreamcatcher Set: Legendary Bison Batwing Chaps", "", 0, 0, ["1 legendary Tatanka Bison Pelt"]],
        ["trl02", "The Dreamcatcher Set: Legendary Boar and Bison Fowlers", "", 0, 0, ["1 legendary Boar Pelt", "1 legendary Tatanka Bison Pelt"]],
        ["trl17", "The Dreamcatcher Set: Legendary Beaver Cavalry Gloves", "", 0, 0, ["1 legendary Beaver Pelt"]],
        ["trl27", "The Beast of Prey Set: Legendary Cougar Flop Hat", "", 0, 0, ["1 legendary Cougar Pelt", "2 Turkey Feathers"]],
        ["trl34", "The Beast of Prey Set: Legendary Cougar and Wolf Vest", "", 0, 0, ["1 legendary Cougar Pelt", "1 legendary Wolf Pelt"]],
        ["trl11", "The Beast of Prey Set: Legendary Wolf Batwing Chaps", "", 0, 0, ["1 legendary Wolf Pelt", "1 perfect Goat Hide"]],
        ["trb03", "The Beast of Prey Set: Bull Fowler Boots", "", 0, 0, ["1 perfect Boar Pelt", "1 perfect Bull Hide"]],
        ["trl19", "The Beast of Prey Set: Legendary Cougar Riding Gloves", "", 0, 0, ["1 legendary Cougar Pelt", "1 perfect Boar Pelt"]],
        ["trl25", "The Huntsman Set: Legendary Coyote Mountain Hat", "", 0, 0, ["1 legendary Coyote Pelt", "2 Eagle Feathers"]],
        ["trl12", "The Huntsman Set: Legendary Pronghorn Coat", "", 0, 0, ["1 legendary Pronghorn Hide", "1 perfect Moose Pelt"]],
        ["trl07", "The Huntsman Set: Legendary Coyote Half Chaps", "", 0, 0, ["1 legendary Coyote Pelt", "2 perfect Fox Pelts"]],
        ["trb04", "The Huntsman Set: Workman's Pride Boots", "", 0, 0, ["1 perfect Cow Hide", "1 perfect Goat Hide"]],
        ["trl20", "The Huntsman Set: Legendary Pronghorn Range Gloves", "", 0, 0, ["1 legendary Pronghorn Hide", "1 perfect Muskrat Pelt"]],
        ["trl30", "The Death Roll Set: Legendary Alligator Gambler's Hat", "", 0, 0, ["1 legendary Alligator Skin", "2 perfect Snake Skins"]],
        ["trl15", "The Death Roll Set: Legendary Panther Cloak", "", 0, 0, ["1 legendary Panther Pelt"]],
        ["trl32", "The Death Roll Set: Legendary Alligator Vest", "", 0, 0, ["1 legendary Alligator Skin"]],
        ["trl01", "The Death Roll Set: Legendary Alligator Fowlers", "", 0, 0, ["1 legendary Alligator Skin"]],
        ["trl22", "The Death Roll Set: Legendary Panther Range Gloves", "", 0, 0, ["1 legendary Panther Pelt", "1 perfect Gila Monster Skin"]],
        ["trl29", "The Stalker Set: Legendary Ram Hat", "", 0, 0, ["1 legendary Ram Hide"]],
        ["trl16", "The Stalker Set: Legendary Moose Hunting Jacket", "", 0, 0, ["1 legendary Moose Pelt", "1 perfect Wolf Pelt"]],
        ["trl10", "The Stalker Set: Legendary Ram Batwing Chaps", "", 0, 0, ["1 legendary Ram Hide"]],
        ["trl04", "The Stalker Set: Legendary Moose Moccasins", "", 0, 0, ["1 legendary Moose Pelt", "1 perfect Cow Hide"]],
        ["trl18", "The Stalker Set: Legendary Ram Rifleman Gloves", "", 0, 0, ["1 legendary Ram Hide", "1 perfect Boar Pelt"]],
        ["trl28", "The Ghost Bison Set: Legendary White Bison Hat", "", 0, 0, ["1 legendary White Bison Pelt"]],
        ["trl13", "The Ghost Bison Set: Legendary White Bison Coat", "", 0, 0, ["1 legendary White Bison Pelt"]],
        ["trl08", "The Ghost Bison Set: Legendary Elk Half Chaps", "", 0, 0, ["1 legendary Elk Pelt", "1 perfect Sheep Hide"]],
        ["trl05", "The Ghost Bison Set: Legendary Elk Moccasins", "", 0, 0, ["1 legendary Elk Pelt", "1 perfect Goat Hide"]],
        ["trl23", "The Ghost Bison Set: Legendary Elk Range Gloves", "", 0, 0, ["1 legendary Elk Pelt"]],
        ["trh18", "The Rattler Set: Ram Sombrero", "", 0, 0, ["1 perfect Ram Hide"]],
        ["trg18", "The Rattler Set: Outdoorsmen Vest", "", 0, 0, ["1 perfect Pronghorn Hide"]],
        ["trb11", "The Rattler Set: Javelina Half Chaps", "", 0, 0, ["1 perfect Collared Peccary Pig Pelt", "1 perfect Snake Skin"]],
        ["trg07", "The Rattler Set: Iguana Range Gloves", "", 0, 0, ["1 perfect Collared Peccary Pig Pelt", "2 perfect Iguana Skins"]],
        ["trh11", "The Wrangler Set: Goat Flop Hat", "", 0, 0, ["1 perfect Goat Hide", "1 perfect Pronghorn Hide"]],
        ["trb24", "The Wrangler Set: Trapper's Cloak", "", 0, 0, ["1 perfect Sheep Hide"]],
        ["trg20", "The Wrangler Set: No-Man's Vest", "", 0, 0, ["1 perfect Goat Hide", "1 perfect Panther Pelt"]],
        ["trb06", "The Wrangler Set: Two Toned Moccasins", "", 0, 0, ["1 perfect Buck Pelt"]],
        ["trg06", "The Wrangler Set: Moose Range Gloves", "", 0, 0, ["1 perfect Moose Pelt"]],
        ["trh12", "The Bronco Buster Set: Elk Flop Hat", "", 0, 0, ["1 perfect Elk Pelt"]],
        ["trb27", "The Bronco Buster Set: Coyote Scout Jacket", "", 0, 0, ["1 perfect Coyote Pelt", "1 perfect Ox Hide"]],
        ["trg12", "The Bronco Buster Set: Huntsman Vest", "", 0, 0, ["1 perfect Deer Pelt", "1 perfect Sheep Hide"]],
        ["trb18", "The Bronco Buster Set: Boar Fringed Shotgun Chaps", "", 0, 0, ["2 perfect Boar Pelts"]],
        ["trg08", "The Bronco Buster Set: Pigskin Rifleman Gloves", "", 0, 0, ["1 perfect Pig Hide"]],
        ["trh17", "The Marauder Set: Muskrat Cavalry Hat", "", 0, 0, ["1 perfect Muskrat Pelt", "4 perfect Rabbit Pelts"]],
        ["trg13", "The Marauder Set: Principal Vest", "", 0, 0, ["1 perfect Cow Hide", "1 perfect Deer Pelt"]],
        ["trb20", "The Marauder Set: Bull Fringed Shotgun Chaps", "", 0, 0, ["1 perfect Bull Hide"]],
        ["trg02", "The Marauder Set: Snake Skin Cavalry Gloves", "", 0, 0, ["1 perfect Boar Pelt", "1 perfect Snake Skin"]],
        ["trh14", "The Bounty Hunter Set: Plantation Slouch Hat", "", 0, 0, ["1 perfect Bison Pelt"]],
        ["trb26", "The Bounty Hunter Set: Beaver Hunting Jacket", "", 0, 0, ["2 perfect Beaver Pelts", "1 perfect Cow Hide"]],
        ["trg15", "The Bounty Hunter Set: Sheepskin Vest", "", 0, 0, ["2 perfect Sheep Hides"]],
        ["trb09", "The Bounty Hunter Set: Pronghorn Half Chaps", "", 0, 0, ["1 perfect Pronghorn Hide"]],
        ["trg03", "The Bounty Hunter Set: Buck Riding Gloves", "", 0, 0, ["1 perfect Buck Pelt"]],
        ["trh23", "The Desperado Set: Beaver Drifter Hat", "", 0, 0, ["2 perfect Beaver Pelts"]],
        ["trb22", "The Desperado Set: Wolf Coat", "", 0, 0, ["1 perfect Ram Hide", "1 perfect Wolf Pelt"]],
        ["trg10", "The Desperado Set: Billy Vest", "", 0, 0, ["2 perfect Armadillo Skins", "1 perfect Goat Hide"]],
        ["trb02", "The Desperado Set: Boar and Bull Fowler Boots", "", 0, 0, ["1 perfect Boar Pelt", "1 perfect Ox Hide"]],
        ["trg01", "The Desperado Set: Winter Cavalry Gloves", "", 0, 0, ["2 perfect Muskrat Pelts", "1 perfect Rabbit Pelt"]],
        ["trh21", "The Night Wrangler Set: Coyote Gambler's Hat", "", 0, 0, ["2 perfect Coyote Pelts"]],
        ["trb25", "The Night Wrangler Set: Cougar Cutaway Coat", "", 0, 0, ["1 perfect Black Bear Pelt", "2 perfect Cougar Pelts"]],
        ["trg14", "The Night Wrangler Set: Wilderness Vest", "", 0, 0, ["1 perfect Panther Pelt", "1 perfect Wolf Pelt"]],
        ["trb08", "The Night Wrangler Set: Moose Half Chaps", "", 0, 0, ["1 perfect Moose Pelt"]],
        ["trg09", "The Night Wrangler Set: Badger Rifleman Gloves", "", 0, 0, ["1 perfect Badger Pelt"]],
        ["trh03", "The Mountain Man Set: Grenadier Hat", "", 0, 0, ["1 perfect Beaver Pelt", "1 perfect Muskrat Pelt"]],
        ["trb23", "The Mountain Man Set: Ram Shotgun Coat", "", 0, 0, ["2 perfect Ram Hides"]],
        ["trg11", "The Mountain Man Set: Country Vest", "", 0, 0, ["1 perfect Beaver Pelt", "1 perfect Buck Pelt"]],
        ["trg05", "The Mountain Man Set: Elk Riding Gloves", "", 0, 0, ["1 perfect Elk Pelt"]]
      ] },
      { id: "trnon", ch: 2, label: "Trapper: other pieces", title: "Other pieces", grouped: "prefix", sub: "Crafts that belong to no set. Saddles cost only the pelts. Feather accessories need only feathers, so pick them up while hunting birds.", items: [
        ["trh08", "Hats and accessories: Badger Mountain Hat", "", 0, 0, ["1 perfect Badger Pelt"]],
        ["trh05", "Hats and accessories: Beaver Mountain Hat", "", 0, 0, ["1 perfect Beaver Pelt"]],
        ["trh09", "Hats and accessories: Fox Mountain Hat", "", 0, 0, ["1 perfect Fox Pelt"]],
        ["trh07", "Hats and accessories: Skunk Mountain Hat", "", 0, 0, ["1 perfect Skunk Pelt"]],
        ["trh04", "Hats and accessories: Bear Grenadier Hat", "", 0, 0, ["1 perfect Black Bear Pelt"]],
        ["trh01", "Hats and accessories: Squirrel Flat Cap", "", 0, 0, ["6 perfect Squirrel Pelts"]],
        ["trh02", "Hats and accessories: Rat Flat Cap", "", 0, 0, ["10 perfect Rat Pelts"]],
        ["trh13", "Hats and accessories: Snake Bulldogger Cap", "", 0, 0, ["1 perfect Sheep Hide", "1 perfect Snake Skin"]],
        ["trh15", "Hats and accessories: Iguana Big Valley Hat", "", 0, 0, ["1 perfect Cow Hide", "1 perfect Iguana Skin"]],
        ["trh22", "Hats and accessories: Gila Monster Gambler's Hat", "", 0, 0, ["1 perfect Elk Pelt", "1 perfect Gila Monster Skin"]],
        ["trh10", "Hats and accessories: Pronghorn Flop Hat", "", 0, 0, ["4 perfect Opossum Pelts", "1 perfect Pronghorn Hide"]],
        ["trh16", "Hats and accessories: Deer Cavalry Hat", "", 0, 0, ["1 perfect Deer Pelt", "10 Raven Feathers"]],
        ["trh20", "Hats and accessories: Bison Gambler's Hat", "", 0, 0, ["1 perfect Bison Pelt", "4 Oriole Feathers", "4 Robin Feathers"]],
        ["trh19", "Hats and accessories: Rat Infantry Hardee Hat", "", 0, 0, ["1 perfect Goat Hide", "6 perfect Rat Pelts"]],
        ["trs08", "Hats and accessories: Stalker Accessory", "", 0, 0, ["1 Condor Feather", "2 Loon Feathers", "3 Raven Feathers"]],
        ["trs09", "Hats and accessories: Scavenger Accessory", "", 0, 0, ["1 Seagull Feather", "1 Vulture Feather"]],
        ["trs12", "Hats and accessories: Native Accessory", "", 0, 0, ["1 Pheasant Feather", "3 Robin Feathers", "4 Sparrow Feathers"]],
        ["trs13", "Hats and accessories: Pilgrim Accessory", "", 0, 0, ["3 Blue Jay Feathers", "2 Cedar Waxwing Feathers", "1 Turkey Feather"]],
        ["trs10", "Hats and accessories: Huntsman Accessory", "", 0, 0, ["1 perfect Boar Pelt", "1 Hawk Feather", "2 Quail Feathers"]],
        ["trs15", "Hats and accessories: Pioneer Accessory", "", 0, 0, ["3 Chicken Feathers", "3 Duck Feathers", "3 Turkey Feathers"]],
        ["trs19", "Hats and accessories: Rococo Accessory", "", 0, 0, ["2 Cardinal Feathers", "2 Crow Feathers"]],
        ["trs17", "Hats and accessories: Glorious Accessory", "", 0, 0, ["1 Oriole Feather", "4 Woodpecker Feathers"]],
        ["trs14", "Hats and accessories: Pursuer Accessory", "", 0, 0, ["2 Eagle Feathers", "2 Pigeon Feathers"]],
        ["trs18", "Hats and accessories: Majestic Accessory", "", 0, 0, ["4 Rooster Feathers", "2 Songbird Feathers", "2 Woodpecker Feathers"]],
        ["trs11", "Hats and accessories: Homestead Accessory", "", 0, 0, ["1 Chicken Feather", "2 Goose Feathers"]],
        ["trs16", "Hats and accessories: Judicious Accessory", "", 0, 0, ["1 Owl Feather", "1 Pheasant Feather"]],
        ["trg16", "Vests: Rugged Wrangler Vest", "", 0, 0, ["1 perfect Pig Hide"]],
        ["trg17", "Vests: Hinterland Vest", "", 0, 0, ["1 perfect Ram Hide"]],
        ["trg19", "Vests: Rustic Vest", "", 0, 0, ["1 perfect Cougar Pelt"]],
        ["trb15", "Chaps: Bear Batwing Chaps", "", 0, 0, ["1 perfect Bear Pelt"]],
        ["trb17", "Chaps: Ox Fringed Shotgun Chaps", "", 0, 0, ["1 perfect Ox Hide"]],
        ["trb21", "Chaps: Elk Fringed Shotgun Chaps", "", 0, 0, ["1 perfect Elk Pelt"]],
        ["trb14", "Chaps: Moose Batwing Chaps", "", 0, 0, ["1 perfect Moose Pelt"]],
        ["trb13", "Chaps: Batwing Chaps", "", 0, 0, ["1 perfect Deer Pelt"]],
        ["trb19", "Chaps: Bear Fringed Shotgun Chaps", "", 0, 0, ["1 perfect Black Bear Pelt"]],
        ["trb16", "Chaps: Sheep Batwing Chaps", "", 0, 0, ["2 perfect Sheep Hides"]],
        ["trb12", "Chaps: Muskrat Half Chaps", "", 0, 0, ["2 perfect Muskrat Pelts"]],
        ["trb10", "Chaps: Deer Pelt Half Chaps", "", 0, 0, ["1 perfect Deer Pelt"]],
        ["trb07", "Boots: Javelina Moccasins", "", 0, 0, ["2 perfect Collared Peccary Pig Pelts"]],
        ["trb01", "Boots: Skunk Trapper Boots", "", 0, 0, ["2 perfect Skunk Pelts"]],
        ["trb05", "Boots: Moccasins", "", 0, 0, ["1 perfect Buck Pelt"]],
        ["trs07", "Saddles: Rattlesnake Vaquero Saddle", "", 0, 0, ["10 perfect Snake Skins"]],
        ["trs06", "Saddles: Cougar McClelland Saddle", "", 0, 0, ["1 perfect Cougar Pelt"]],
        ["trs03", "Saddles: Boar Mother Hubbard Saddle", "", 0, 0, ["1 perfect Boar Pelt"]],
        ["trs01", "Saddles: Alligator Ranch Cutter Saddle", "", 0, 0, ["1 perfect Alligator Skin"]],
        ["trs04", "Saddles: Bear Dakota Saddle", "", 0, 0, ["1 perfect Bear Pelt"]],
        ["trs02", "Saddles: Beaver Roping Saddle", "", 0, 0, ["1 perfect Beaver Pelt"]],
        ["trs05", "Saddles: Panther Trail Saddle", "", 0, 0, ["1 perfect Panther Pelt"]]
      ] }
    );
    COLLECT.push(
      { id: "pear", ch: 2, label: "Crafting: Pearson", title: "Pearson's crafts", grouped: "prefix", sub: "Pearson makes these once the camp has the Leather Working Tools upgrade, which costs $180. Pelts must be perfect quality.", items: [
        ["prs01", "Satchel upgrades: Valuables Satchel", "", 0, 0, ["1 perfect Beaver Skin", "1 perfect Rabbit Skin", "1 perfect Deer Skin"]],
        ["prs02", "Satchel upgrades: Materials Satchel", "", 0, 0, ["1 perfect Boar Hide", "1 perfect Iguana Skin", "1 perfect Deer Skin"]],
        ["prs03", "Satchel upgrades: Provisions Satchel", "", 0, 0, ["1 perfect Bison Hide", "1 perfect Raccoon Skin", "1 perfect Deer Skin"]],
        ["prs04", "Satchel upgrades: Kit Satchel", "", 0, 0, ["1 perfect Elk Skin", "1 perfect Panther Skin", "1 perfect Deer Skin"]],
        ["prs05", "Satchel upgrades: Ingredients Satchel", "", 0, 0, ["1 perfect Badger Skin", "1 perfect Squirrel Carcass", "1 perfect Deer Skin"]],
        ["prs06", "Satchel upgrades: Tonics Satchel", "", 0, 0, ["1 perfect Buck Hide", "1 perfect Elk Skin", "1 perfect Deer Skin"]],
        ["prs07", "Satchel upgrades: Legend of the East Satchel", "", 0, 0, ["1 perfect Wolf Skin", "1 perfect Cougar Skin", "1 perfect Deer Skin"]],
        ["prs08", "Camp decorations: Alligator Skull", "", 0, 0, ["1 perfect Alligator Skin"]],
        ["prs09", "Camp decorations: Big Horn Ram Skull", "", 0, 0, ["1 perfect Ram Carcass"]],
        ["prs10", "Camp decorations: Cougar Pelt Covered Chest", "", 0, 0, ["2 perfect Cougar Pelts"]],
        ["prs11", "Camp decorations: Boar Skin Table Cover", "", 0, 0, ["1 perfect Boar Pelt"]],
        ["prs12", "Camp decorations: Ox Hide Rug", "", 0, 0, ["2 perfect Ox Hides"]],
        ["prs13", "Camp decorations: Boar Skin Rug", "", 0, 0, ["4 perfect Boar Pelts"]],
        ["prs14", "Camp decorations: Pronghorn Leather Table Tops", "", 0, 0, ["2 perfect Pronghorn Hides"]],
        ["prs15", "Camp decorations: Pronghorn Skull", "", 0, 0, ["1 perfect Pronghorn Carcass"]],
        ["prs16", "Camp decorations: Moose Antlers", "", 0, 0, ["1 Moose Antler"]],
        ["prs17", "Camp decorations: Wolf Skull", "", 0, 0, ["1 perfect Wolf Carcass"]],
        ["prs18", "Camp decorations: Snake Skin Banjo Head", "", 0, 0, ["2 perfect Snake Skins"]],
        ["prs19", "Camp decorations: Campfire Seat Cover", "", 0, 0, ["1 perfect Beaver Pelt", "1 perfect Muskrat Pelt", "1 perfect Fox Pelt"]],
        ["prs20", "Camp decorations: Campfire Log Seat Cover", "", 0, 0, ["2 perfect Wolf Pelts"]],
        ["prs21", "Camp decorations: Lean-to Cow Hide Ground Cover", "", 0, 0, ["1 perfect Cow Hide"]],
        ["prs22", "Camp decorations: Scout Fire Ground Cover", "", 0, 0, ["2 perfect Goat Hides"]],
        ["prs23", "Camp decorations: Elk Antlers", "", 0, 0, ["1 Elk Antler"]],
        ["prs24", "Camp decorations: Hanging Bones", "", 0, 0, ["1 Buck Antlers"]]
      ] }
    );
  })();

  // Cigarette card sets in the in-game collection order, with each set's cards in card-number order.
  var CARD_SETS = [["Famous Gunslingers", ["Frank Heck", "Otis Miller Boys", "Jack Hall Gang", "Butcher Brothers", "Flaco Hernandez", "Slim Grant", "Landon Ricketts", "Black Belle", "Billy Midnight", "Emmet Granger", "Jim Boy Calloway", "Bart Love"]], ["Artists and Poets", ["Edith Corinne", "Elise Rose", "W.G. Hoyt", "Aldous Bramley", "Preston T. Stephenson", "Evelyn Miller", "Slick Hutton", "Laurence Carson", "Miss Maud Delancy", "Charles Chatenay", "Georgie Dixie", "Rochard McCullough"]], ["Vistas of America", ["New York", "Saint Denis", "Blackwater", "Armadillo", "Rio Bravo", "The Grizzlies", "San Francisco", "Tall Trees", "Valentine", "Chicago", "Rhodes", "Annesburg"]], ["Gems of Beauty", ["Leila Stetson", "Isabelle Barlow", "Hattie Langtry", "Isabelle Standish", "Maud Engel", "Sadie Russel", "Geraldine Emerson", "Agnes Guyon", "Jennie Willets", "Ilga Ulmer", "Fay Delaro", "Pauline Henderson"]], ["Flora of North America", ["Golden Currant", "Hummingbird Sage", "Oleander Sage", "Yarrow", "Indian Tobacco", "Black Mangrove", "Longleaf Pine", "Desert Fan Palm", "Coastal Redwood", "Horse Crippler Cactus", "Blazing Star", "Caroline Lupine"]], ["Stars of the Stage", ["Laurence Dunn", "Louis Durand", "Jesse Raymond", "Augusta Tremlow", "Mabel Potter", "Robin Koninsky", "Isadore Reid", "Irene Grubb", "Nettie Palmer", "Jim Cobb", "Mittie Comstock", "Robert Elliot Patchen"]], ["Fauna of North America", ["Black Widow Spider", "Bloodhound", "Blue Jay", "Catfish", "Coral Snake", "Grouper", "Large Mouth Bass", "Panther", "Parrot", "Pheasant", "Snapping Turtle", "Turkey"]], ["Marvels of Travel", ["Packet Ship", "Schooner", "Camel Caravan", "Elephant Carriage", "Goat Carriage", "Hot Air Balloon", "U.S. Frigate", "The Showboat", "Balener Whaling Vessel", "Stagecoach", "Steam Locomotive", "Velocipede"]], ["World's Champions", ["Percy Wood", "Edwin A Rowe", "Theobald Getzin", "H.T. Slocum", "R.S. Harradon", "E.D. Ewing", "Patsey Hill", "William Sleicher", "Edwin Singerly", "Felix Hawley", "Capt. Jack Page", "Axel McCormack"]], ["Amazing Inventions", ["Steam Locomotive", "Camera", "Electrical Execution Apparatus", "Typewriter", "Revolver", "Telegraph", "Manned Glider", "Dynamite", "Cylinder Phonograph", "Player Piano", "Electrical Light Bulb", "Fountain Pen"]], ["Breeds of Horses", ["American Paint", "Appaloosa", "Andalusian", "American Standardbred", "Nokota", "Ardennes", "Dutch Warmblood", "Turkoman", "Hungarian Halfbreed", "Mustang", "Thoroughbred", "Missouri Fox Trotter"]], ["Prominent Americans", ["President Fisher", "President Hardin", "Lillian Powell", "Leviticus Cornwall", "J.D. McKnight", "Luther Covington", "Harvey Griggs", "Henrietta Beatrice Woods", "General Quincy Harris", "General Cornelius Palmer", "Senator Thaddeus Waxman", "President Alfred Macalister"]]];
  var CARD_ALIAS = {"Electric Light Bulb": "Electrical Light Bulb", "Jennie Willetts": "Jennie Willets", "Theobaud Getzin": "Theobald Getzin", "Sadie Russell": "Sadie Russel", "Maud Delancy": "Miss Maud Delancy", "W.G. Hoyt": "W.G. Hoyt", "Charles Chatenay": "Charles Chatenay"};
  function cardKey(n) { return n.toLowerCase().replace(/[^a-z0-9]/g, ""); }
  var CARD_POS = {};
  CARD_SETS.forEach(function (s, si) { s[1].forEach(function (n, ci) { CARD_POS[cardKey(s[0]) + "|" + cardKey(n)] = si * 100 + ci; }); });
  function cardSplit(name) {
    var i = name.indexOf(": ");
    return i < 0 ? ["", name] : [name.slice(0, i), name.slice(i + 2)];
  }
  function cardPos(it) {
    var p = cardSplit(it[1]);
    var k = cardKey(p[0]) + "|" + cardKey(CARD_ALIAS[p[1]] || p[1]);
    return k in CARD_POS ? CARD_POS[k] : 99999;
  }

  // In-game compendium order for the animal, fish and plant lists. Names that differ slightly map through ALIAS.
  var DEX = {
    animals: ["American Alligator", "American Alligator (small)", "Nine-Banded Armadillo", "American Badger", "Little Brown Bat", "American Black Bear", "Grizzly Bear", "North American Beaver", "Blue Jay", "Wild Boar", "Whitetail Buck", "Whitetail Deer", "American Bison", "Angus Bull", "Devon Bull", "Hereford Bull", "American Bullfrog", "Northern Cardinal", "American Domestic Cat", "Cedar Waxwing", "Dominique Chicken", "Dominique Rooster", "Java Chicken", "Java Rooster", "Leghorn Chicken", "Leghorn Rooster", "Greater Prairie Chicken", "Western Chipmunk", "Californian Condor", "Cougar", "Double-crested Cormorant", "Neotropic Cormorant", "Florida Cracker Cow", "California Valley Coyote", "Cuban Land Crab", "Red Swamp Crayfish", "Whooping Crane", "Sandhill Crane", "American Crow", "American Fox Hound", "Australian Shepherd", "Bloodhound", "Bluetick Coonhound", "Border Collie", "Catahoula Cur", "Chesapeake Bay Retriever", "Siberian Husky", "Labrador Retriever", "Poodle", "Mutt", "Rufus", "Standard Donkey", "Mallard Duck", "Pekin Duck", "Bald Eagle", "Golden Eagle", "Reddish Egret", "Little Egret", "Snowy Egret", "Rocky Mountain Bull Elk", "Rocky Mountain Cow Elk", "American Red Fox", "American Gray Fox", "Silver Fox", "Banded Gila Monster", "Alpine Goat", "Canada Goose", "Ferruginous Hawk", "Red-tailed Hawk", "Rough-legged Hawk", "Great Blue Heron", "Tricolored Heron", "Desert Iguana", "Green Iguana", "Collared Peccary", "Common Loon", "Pacific Loon", "Yellow-billed Loon", "Western Bull Moose", "Western Moose", "Mule", "American Muskrat", "Baltimore Oriole", "Hooded Oriole", "Californian Horned Owl", "Coastal Horned Owl", "Great Horned Owl", "Angus Ox", "Devon Ox", "Panther", "Florida Panther", "Carolina Parakeet", "Blue and Yellow Macaw", "Great Green Macaw", "Scarlet Macaw", "American White Pelican", "Brown Pelican", "Ring-necked Pheasant", "Chinese Ring-necked Pheasant", "Berkshire Pig", "Big China Pig", "Old Spot Pig", "Band-tailed Pigeon", "Rock Pigeon", "Virginia Opossum", "American Pronghorn Buck", "American Pronghorn Doe", "Sonoran Pronghorn Buck", "Sonoran Pronghorn Doe", "Baja California Pronghorn Buck", "Baja California Pronghorn Doe", "California Quail", "Sierra Nevada Bighorn Ram", "Sierra Nevada Bighorn Sheep", "Desert Bighorn Ram", "Desert Bighorn Sheep", "Rocky Mountain Bighorn Ram", "Rocky Mountain Bighorn Sheep", "Black-tailed Jackrabbit", "North American Raccoon", "Black Rat", "Brown Rat", "Western Raven", "Red-footed Booby", "American Robin", "Roseate Spoonbill", "Herring Gull", "Laughing Gull", "Ring-billed Gull", "Merino Sheep", "Striped Skunk", "Red Boa Snake", "Rainbow Boa Snake", "Sunglow Boa Snake", "Diamondback Rattlesnake", "Fer-de-Lance Snake", "Black-tailed Rattlesnake", "Timber Rattlesnake", "Northern Copperhead Snake", "Southern Copperhead Snake", "Midland Water Snake", "Cottonmouth Snake", "Northern Water Snake", "Scarlet Tanager Songbird", "Western Tanager Songbird", "Eurasian Tree Sparrow", "American Tree Sparrow", "Golden Crowned Sparrow", "American Red Squirrel", "Western Gray Squirrel", "Black Squirrel", "Western Toad", "Sonoran Desert Toad", "Eastern Wild Turkey", "Rio Grande Wild Turkey", "Alligator Snapping Turtle", "Eastern Turkey Vulture", "Western Turkey Vulture", "Gray Wolf", "Timber Wolf", "Red-bellied Woodpecker", "Pileated Woodpecker", "Legendary Bull Gator", "Legendary Bharati Grizzly Bear", "Legendary Beaver", "Legendary White Bison", "Legendary Tatanka Bison", "Legendary Boar", "Legendary Buck", "Legendary Cougar", "Legendary Coyote", "Legendary Fox", "Legendary Elk", "Legendary Moose", "Legendary Giaguaro Panther", "Legendary Pronghorn", "Legendary Big Horn Ram", "Legendary Wolf"],
    fish: ["Bluegill", "Chain Pickerel", "Redfin Pickerel", "Rock Bass", "Smallmouth Bass", "Bullhead Catfish", "Perch", "Lake Sturgeon", "Largemouth Bass", "Steelhead Trout", "Channel Catfish", "Longnose Gar", "Muskie", "Northern Pike", "Sockeye Salmon", "Legendary Bluegill", "Legendary Chain Pickerel", "Legendary Bullhead Catfish", "Legendary Redfin Pickerel", "Legendary Rock Bass", "Legendary Smallmouth Bass", "Legendary Perch", "Legendary Lake Sturgeon", "Legendary Largemouth Bass", "Legendary Steelhead Trout", "Legendary Channel Catfish", "Legendary Longnose Gar", "Legendary Muskie", "Legendary Northern Pike", "Legendary Sockeye Salmon"],
    plants: ["Alaskan Ginseng", "American Ginseng", "Bay Bolete", "Blackberry", "Blackcurrant", "Burdock Root", "Chanterelles", "Common Bulrush", "Creeping Thyme", "Desert Sage", "English Mace", "Evergreen Huckleberry", "Golden Currant", "Hummingbird Sage", "Indian Tobacco", "Milkweed", "Oleander Sage", "Oregano", "Parasol Mushroom", "Prairie Poppy", "Ram's Head", "Red Raspberry", "Red Sage", "Vanilla Flower", "Violet Snowdrops", "Wild Carrot", "Wild Feverfew", "Wild Mint", "Wintergreen Berry", "Yarrow", "Acuna's Star Orchid", "Cigar Orchid", "Clamshell Orchid", "Dragon's Mouth Orchid", "Ghost Orchid", "Lady of the Night Orchid", "Lady Slipper Orchid", "Moccasin Flower Orchid", "Night Scented Orchid", "Queen's Orchid", "Rat Tail Orchid", "Sparrow's Egg Orchid", "Spider Orchid"]
  };
  var DEX_ALIAS = {"Red-Tailed Boa Snake": "Red Boa Snake", "Leghorn Rooster": "Leghorn Chicken", "Legendary Bighorn Ram": "Legendary Big Horn Ram", "American Pronghorn": "American Pronghorn Buck", "Moose": "Western Bull Moose", "Rocky Mountain Elk": "Rocky Mountain Bull Elk", "Coyote": "California Valley Coyote", "Scarlet Tanager": "Scarlet Tanager Songbird", "Western Tanager": "Western Tanager Songbird", "Leghorn Chicken and Rooster": "Leghorn Chicken", "Legendary Bullgator": "Legendary Bull Gator", "Snapping Turtle": "Alligator Snapping Turtle", "Common Raven": "Western Raven", "Ram's Head Orchid": "Ram's Head", "Chanterelle": "Chanterelles", "Violet Snowdrop": "Violet Snowdrops", "Rainbow Trout": "Steelhead Trout"};
  function dexSort(list) {
    function key(n) { return n.toLowerCase().replace(/[^a-z]/g, ""); }
    var pos = {};
    list.forEach(function (n, i) { if (!(key(n) in pos)) pos[key(n)] = i; });
    function at(it) { var k = key(DEX_ALIAS[it[1]] || it[1]); return k in pos ? pos[k] : 9999; }
    return function (a, b) { return at(a) - at(b); };
  }

  // Wildlife lists follow the in-game compendium order. The extra animals join the main animal list.
  (function () {
    var by = {};
    COLLECT.forEach(function (s) { by[s.id] = s; });
    function byName(a, b) { return a[1].localeCompare(b[1], undefined, { sensitivity: "base" }); }
    // The southern wildlife list joins the main lists: animals go to Animals and plants go to Plants and herbs.
    // The second Sierra Nevada Bighorn Ram is the same species as the one already in Animals, so it is dropped.
    var southPlants = by.lwe.items.filter(function (it) { return /^Plant\./.test(it[2]); });
    var southAnimals = by.lwe.items.filter(function (it) { return southPlants.indexOf(it) < 0 && it[0] !== "w20"; });
    by.ani.items = by.ani.items.concat(by.moreani.items, southAnimals);
    // The full compendium list: anything missing from the checklist is added, and the lists run in compendium order.
    var NOTE = " Entries with no note come from the full compendium list.";
    function dkey(n) { return n.toLowerCase().replace(/[^a-z]/g, ""); }
    function haveKeys() {
      var h = {};
      Array.prototype.slice.call(arguments).forEach(function (sec) { sec.items.forEach(function (it) { h[dkey(DEX_ALIAS[it[1]] || it[1])] = 1; }); });
      return h;
    }
    function addMissing(list, have, make) {
      list.forEach(function (n, i) { if (!have[dkey(DEX_ALIAS[n] || n)]) make(n, i); });
    }
    var haveAni = haveKeys(by.ani, by.leg, by.guarma, by.moreani, by.lwe);
    addMissing(DEX.animals, haveAni, function (n, i) {
      var row = ["dxa" + (i < 100 ? (i < 10 ? "00" : "0") : "") + i, n, "", 0];
      (/^Legendary /.test(n) ? by.leg : by.ani).items.push(row);
    });
    addMissing(DEX.fish, haveKeys(by.fish), function (n, i) { by.fish.items.push(["dxf" + (i < 10 ? "0" : "") + i, n, "", 0]); });
    addMissing(DEX.plants, haveKeys(by.plant, { items: southPlants }), function (n, i) { by.plant.items.push(["dxp" + (i < 10 ? "0" : "") + i, n, "", 0]); });
    by.leg.sub += NOTE; by.fish.sub += NOTE; by.plant.sub += NOTE;
    // Where a short name and its full compendium name are both listed, only the full name stays.
    [by.ani, by.fish].forEach(function (sec) {
      var own = {};
      sec.items.forEach(function (it) { own[dkey(it[1])] = 1; });
      sec.items = sec.items.filter(function (it) { var a = DEX_ALIAS[it[1]]; return !(a && dkey(a) !== dkey(it[1]) && own[dkey(a)]); });
    });
    function list(id, title, sub, names, prefix) {
      return { id: id, ch: 2, title: title, sub: sub, items: names.split("|").map(function (n, i) { return [prefix + (i < 10 ? "0" : "") + i, n, "", 0]; }) };
    }
    COLLECT.push(
      list("eq", "Equipment", "Gear in compendium order. Some pieces come from story and Stranger missions, others from crafting, trinkets, talismans and challenge rewards.", "Lasso|Binoculars|Fishing Rod|Electric Lantern|Old Lantern|Camera|Upgraded Bandolier|Upgraded Gun Belt|Upgraded Holster|Upgraded Off-Hand Holster|Ingredients Satchel|Materials Satchel|Valuables Satchel|Tonics Satchel|Legend of the East Satchel|Kit Satchel|Provisions Satchel|Alligator Tooth Talisman|Boar Tusk Talisman|Bison Horn Talisman|Bear Claw Talisman|Tatanka Bison Horn Trinket|Beaver Tooth Trinket|Buck Antler Trinket|Cougar Fang Trinket|Coyote Fang Trinket|Elk Antler Trinket|Fox Claw Trinket|Moose Antler Trinket|Owl Feather Trinket|Pronghorn Horn Trinket|Ram Horn Trinket|Eagle Talon Talisman|Raven Claw Talisman|Iguana Scale Trinket|Wolf Heart Trinket|Lion's Paw Trinket|Panther's Eye Trinket|Bandit Bandolier|Bandit Gun Belt|Bandit Holster|Bandit Off-Hand Holster|Explorer Bandolier|Explorer Gun Belt|Explorer Holster|Explorer Off-Hand Holster|Gambler Bandolier|Gambler Gun Belt|Gambler Holster|Gambler Off-Hand Holster|Herbalist Bandolier|Herbalist Gun Belt|Herbalist Holster|Herbalist Off-Hand Holster|Horseman Bandolier|Horseman Gun Belt|Horseman Holster|Horseman Off-Hand Holster|Master Hunter Bandolier|Master Hunter Gun Belt|Master Hunter Holster|Master Hunter Off-Hand Holster|Sharpshooter Bandolier|Sharpshooter Gun Belt|Sharpshooter Holster|Sharpshooter Off-Hand Holster|Survivalist Bandolier|Survivalist Gun Belt|Survivalist Holster|Survivalist Off-Hand Holster|Weapons Expert Bandolier|Weapons Expert Gun Belt|Weapons Expert Holster|Weapons Expert Off-Hand Holster", "dxe"),
      list("gang", "Gangs", "Gangs in compendium order. Tick each one you have met.", "Lemoyne Raiders|O'Driscoll Boys|The Murfree Brood|The Skinner Brothers|The Laramie Gang|Del Lobos", "dxg"),
      list("hor", "Horses", "Breeds in compendium order. Wild and unique horses are found in the world, and the rest come from stables and town streets.", "American Paint|American Standardbred|Andalusian|Appaloosa|Arabian|Ardennes|Belgian Draft Horse|Dutch Warmblood|Hungarian Halfbred|Kentucky Saddlers|Missouri Fox Trotter|Morgan|Mustang|Nokota|Shire|Suffolk Punch|Tennessee Walker|Thoroughbred|Turkoman", "dxh"),
      list("wpn", "Weapons", "Every weapon in compendium order. Tick each one you own.", "Cattleman Revolver|Granger's Revolver|Flaco's Revolver|John's Cattleman Revolver|Double-Action Revolver|Algernon's Revolver|Micah's Revolver|Schofield Revolver|Calloway's Revolver|Otis Miller's Revolver|Volcanic Pistol|Semi-Automatic Pistol|Mauser Pistol|Midnight's Pistol|Carbine Repeater|Lancaster Repeater|Litchfield Repeater|Varmint Rifle|Springfield Rifle|Bolt Action Rifle|Rolling Block Rifle|Rare Rolling Block Rifle|Carcano Rifle|Sawed-Off Shotgun|Double-Barreled Shotgun|Rare Shotgun|Pump-Action Shotgun|Semi-Auto Shotgun|Repeating Shotgun|Bow|Unarmed|Fire Bottle|Volatile Fire Bottle|Dynamite|Volatile Dynamite|Throwing Knife|Improved Throwing Knife|Poison Throwing Knife|Tomahawk|Improved Tomahawk|Homing Tomahawk|Ancient Tomahawk|Cleaver|Machete|Broken Pirate Sword|Hunting Knife|John's Knife|Antler Knife|Civil War Knife|Jawbone Knife|Wide-Blade Knife|Ornate Dagger|Hatchet|Hewing Hatchet|Stone Hatchet|Viking Hatchet|Hunter Hatchet|Rusted Hunter Hatchet|Double Bit Hatchet|Rusted Double Bit Hatchet", "dxw")
    );
    by.eq = COLLECT[COLLECT.length - 4]; by.gang = COLLECT[COLLECT.length - 3]; by.hor = COLLECT[COLLECT.length - 2]; by.wpn = COLLECT[COLLECT.length - 1];
    // Legendary animals live in their own list, wherever they came from.
    by.leg.items = by.leg.items.concat(by.ani.items.filter(function (it) { return /^Legendary /.test(it[1]); }));
    by.ani.items = by.ani.items.filter(function (it) { return !/^Legendary /.test(it[1]); });
    by.ani.items.sort(dexSort(DEX.animals));
    by.ani.title = "Animals";
    by.ani.sub = "Study and skin each one, using the right weapon for a perfect pelt. Domestic animals such as pigs, roosters and dogs spawn at random, so keep revisiting farms. West Elizabeth is open around Strawberry. Lemoyne looks to open at the start of Chapter 3, so check whether you can ride in. Blackwater is off-limits until the epilogue." + NOTE;
    // The remaining relics join their own lists, and the two regional card lists join the main card list.
    function pick(re) { return by.lwc.items.filter(function (it) { return re.test(it[1]); }); }
    by.dc.items = by.dc.items.concat(pick(/^Dreamcatcher:/));
    by.bone.items = by.bone.items.concat(pick(/^Bone:/));
    by.rock.items = by.rock.items.concat(pick(/^Carving:/));
    by.cards.items = by.cards.items.concat(by.ccwe.items, by.cclem.items).sort(function (a, b) { return cardPos(a) - cardPos(b); });
    by.cards.grouped = true;
    // Cards that no guide lists a spot for are added in their set order.
    (function () {
      var have = {};
      by.cards.items.forEach(function (it) { have[cardPos(it)] = 1; });
      CARD_SETS.forEach(function (s, si) { s[1].forEach(function (n, ci) { if (!have[si * 100 + ci]) by.cards.items.push(["dxc" + si + "x" + ci, s[0] + ": " + n, "", 0]); }); });
      by.cards.items.sort(function (a, b) { return cardPos(a) - cardPos(b); });
    })();
    // Tasks the 100 percent total needs besides story, collectibles and the compendium.
    COLLECT.push(
      { id: "side", ch: 2, title: "Side activities", sub: "Counts the 100 percent total needs. Tick one box each time you finish one.", items: [
        ["sd1", "Stranger missions", "Complete 10 of them.", 0, 10],
        ["sd2", "Bounties", "Complete 5 bounties from the wanted posters.", 0, 5],
        ["sd3", "Chance encounters", "Complete 25 of them.", 0, 25],
        ["sd4", "Gang ambush", "Survive 1 gang ambush (Bushwhacked).", 0],
        ["sd5", "Gang hideouts", "Clear 6 hideouts.", 0, 6],
        ["sd6", "Point of interest", "Find 1.", 0],
        ["sd7", "Treasure hunter chain", "Finish 1 chain from start to finish.", 0],
        ["sd8", "Hunting requests from train stations", "Complete all of them.", 0]
      ]},
      { id: "pt", ch: 2, title: "Player tasks", sub: "Core maximums, horse bonding and the 90 challenges (9 categories of 10 levels each).", items: [
        ["pt1", "Health core at maximum", "", 0],
        ["pt2", "Stamina core at maximum", "", 0],
        ["pt3", "Dead Eye core at maximum", "", 0],
        ["pt4", "Maximum bonding with a horse you own", "", 0],
        ["ch1", "Challenge: Bandit", "Tick each level as you finish it.", 0, 10],
        ["ch2", "Challenge: Explorer", "Tick each level as you finish it.", 0, 10],
        ["ch3", "Challenge: Gambler", "Tick each level as you finish it.", 0, 10],
        ["ch4", "Challenge: Herbalist", "Tick each level as you finish it.", 0, 10],
        ["ch5", "Challenge: Horseman", "Tick each level as you finish it.", 0, 10],
        ["ch6", "Challenge: Master Hunter", "Tick each level as you finish it.", 0, 10],
        ["ch7", "Challenge: Sharpshooter", "Tick each level as you finish it.", 0, 10],
        ["ch8", "Challenge: Survivalist", "Tick each level as you finish it.", 0, 10],
        ["ch9", "Challenge: Weapons Expert", "Tick each level as you finish it.", 0, 10]
      ]},
      { id: "misc", ch: 2, title: "Miscellaneous tasks", sub: "One-time activities the 100 percent total counts.", items: [
        ["ms1", "Discover shacks", "Find 5 of them.", 0, 5],
        ["ms2", "Kill legendary animals", "Kill 5 of the legendary animals listed in this app.", 0, 5],
        ["ms3", "Play poker", "Table game.", 0],
        ["ms4", "Play blackjack", "Table game.", 0],
        ["ms5", "Play dominoes", "Table game.", 0],
        ["ms6", "Play five finger fillet", "Table game.", 0],
        ["ms7", "Interact with ranters, ravers and campaigners", "Do it 5 times.", 0, 5],
        ["ms8", "Take a bath", "", 0],
        ["ms9", "Watch a show", "", 0],
        ["ms10", "Visit a theater", "", 0],
        ["ms11", "Craft a cooking recipe", "", 0],
        ["ms12", "Craft a tonic", "", 0],
        ["ms13", "Craft a type of ammunition", "", 0],
        ["ms14", "Craft a hunting item", "", 0],
        ["ms15", "Craft a horse care item", "", 0],
        ["ms16", "Craft a weapon", "", 0],
        ["ms17", "Rob a coach", "", 0],
        ["ms18", "Rob a home", "", 0],
        ["ms19", "Rob a shop", "", 0],
        ["ms20", "Rob a train", "", 0]
      ]}
    );
    var NEED = { ani: "50 of 178", fish: "10 of 30", eq: "10 of 74", gang: "all 6", hor: "10 of 19", plant: "20 of 43", wpn: "48 of 59" };
    COLLECT.forEach(function (s) { if (NEED[s.id]) s.sub = (s.sub ? s.sub + " " : "") + "For 100 percent you need " + NEED[s.id] + "."; });
    // Sections follow the order of the compendium page.
    var ORDER = ["side", "pt", "misc", "ani", "leg", "eq", "fish", "gang", "plant", "hor", "wpn", "cards"];
    COLLECT = COLLECT.map(function (s, i) { return [ORDER.indexOf(s.id) < 0 ? 100 + i : ORDER.indexOf(s.id), s]; })
      .sort(function (a, b) { return a[0] - b[0]; }).map(function (p) { return p[1]; });
    by.cards.sub = "Spots come from guides that name landmarks, so use the in-game map to confirm. Cards in Blackwater stay out of reach until the epilogue. Saint Denis cards may stay locked until later chapters. Cards with no note come from the full list.";
    COLLECT = COLLECT.filter(function (s) { return ["moreani", "lwe", "lwc", "ccwe", "cclem"].indexOf(s.id) < 0; });
    by.fish.items.sort(dexSort(DEX.fish));
    by.leg.items.sort(dexSort(DEX.animals));
    by.plant.items = by.plant.items.concat(southPlants).sort(dexSort(DEX.plants));
  })();

  var idCh = {};
  CH.forEach(function (c) { c.missions.concat(c.todo).forEach(function (it) { idCh[it[0]] = c.n; }); });
  COLLECT.forEach(function (s) { s.items.forEach(function (it) { idCh[it[0]] = s.ch; }); });

  // Items done several times get one box per time. A fifth array entry sets the count; these ids set it here.
  var COUNTS = {
    m10: 3, m11: 2, m14: 2, m16: 2,
    c3m05: 2, c3m07: 2, c3t3: 3,
    c4m06: 2, c4m09: 2, c4t2: 5, x1: 5,
    c6m07: 2, c6m08: 2, c6m16: 2,
    gr1: 9, n23: 13
  };
  var idCount = {};
  CH.forEach(function (c) { c.missions.concat(c.todo).forEach(function (it) { idCount[it[0]] = it[4] || COUNTS[it[0]] || 1; }); });
  COLLECT.forEach(function (s) { s.items.forEach(function (it) { idCount[it[0]] = it[4] || COUNTS[it[0]] || 1; }); });
  function hasSlots(id) { for (var k = 1; k <= idCount[id]; k++) { if (checked[id + "#" + k]) return true; } return false; }
  function slotOn(id, k) { return !!checked[id + "#" + k] || (!!checked[id] && !hasSlots(id)); }

  // A "Before leaving" task that is the same as one or more missions stays in step with them.
  var LINKS = { t1: ["m11", "m12"], t2: ["m09"], t3: ["m10"] };
  function setDone(id, on) {
    if (on) checked[id] = true; else delete checked[id];
    for (var k = 1; k <= (idCount[id] || 1); k++) {
      if ((idCount[id] || 1) > 1) { if (on) checked[id + "#" + k] = true; else delete checked[id + "#" + k]; }
    }
  }
  function syncLinks() {
    Object.keys(LINKS).forEach(function (tid) {
      var all = LINKS[tid].every(function (m) { return checked[m]; });
      if (all) checked[tid] = true; else delete checked[tid];
    });
  }
  function migrateLinks() {
    Object.keys(LINKS).forEach(function (tid) {
      if (checked[tid]) LINKS[tid].forEach(function (m) { setDone(m, true); });
    });
  }

  var KEY = "rdr2-ch2-ledger-v1";
  var VIEWKEY = KEY + "-view";
  var checked = {};
  var hideDone = false;
  var cat = "all";
  var mode = document.body.dataset.mode === "compendium" ? "compendium" : "story";
  var query = "";
  var cur = 1;
  var openState = {};

  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function required(n) { return CH[n - 1].missions.filter(function (m) { return !m[3]; }); }
  function countDone(list) { return list.filter(function (m) { return checked[m[0]]; }).length; }
  function missionsDone(n) { return countDone(required(n)) === required(n).length; }
  function passable(k) { return missionsDone(k) || !!checked["ov" + (k + 1)]; }
  function isUnlocked(n) { for (var k = 1; k < n; k++) { if (!passable(k)) return false; } return true; }
  function blocker(n) { for (var k = 1; k < n; k++) { if (!passable(k)) return k; } return 0; }
  // A chapter may be unlocked early just to look around. Its main missions can only be ticked once every earlier chapter's required missions are done.
  var missionCh = {};
  CH.forEach(function (c) { c.missions.forEach(function (it) { missionCh[it[0]] = c.n; }); });
  function earned(n) { for (var k = 1; k < n; k++) { if (!missionsDone(k)) return false; } return true; }
  function earnedBlocker(n) { for (var k = 1; k < n; k++) { if (!missionsDone(k)) return k; } return 0; }
  function maxOpen() { var m = 1; for (var n = 2; n <= 7; n++) { if (isUnlocked(n)) m = n; } return m; }
  function chTitle(n) { return n === 7 ? "the Epilogue" : "Chapter " + n; }
  function firstOpen() {
    for (var n = 1; n <= 7; n++) { if (isUnlocked(n) && !missionsDone(n)) return n; }
    return 7;
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var o = JSON.parse(raw); if (o && typeof o === "object") checked = o; }
    } catch (e) {}
  }
  function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(checked)); } catch (e) {} try { window.dispatchEvent(new CustomEvent("ledger:change", { detail: checked })); } catch (e) {} }

  // Progress ticked before chapters existed keeps its chapter open.
  function migrate() {
    var changed = false;
    for (var k = 1; k <= 6; k++) {
      if (checked["ov" + (k + 1)] || missionsDone(k)) continue;
      var higher = Object.keys(checked).some(function (id) { return checked[id] && idCh[id.split("#")[0]] && idCh[id.split("#")[0]] > k; });
      if (higher) { checked["ov" + (k + 1)] = true; changed = true; }
    }
    return changed;
  }

  function matKey(id, inp) { return id + "@" + inp.getAttribute("data-mat") + (inp.hasAttribute("data-k") ? "." + inp.getAttribute("data-k") : ""); }

  function itemHtml(it, isMission, extra) {
    var tag = "";
    if (it[3]) tag = isMission ? (it[3] === 2 ? "optional, missable" : "optional") : "missable";
    var cnt = idCount[it[0]] || 1;
    if (cnt > 1) {
      var boxes = "";
      for (var k = 1; k <= cnt; k++) {
        boxes += '<label class="slot"><input type="checkbox" id="c-' + it[0] + "-" + k + '" data-id="' + it[0] + '" data-slot="' + k + '" aria-label="' + esc(it[1]) + ", " + k + " of " + cnt + '"></label>';
      }
      return '<li data-id="' + it[0] + '" data-text="' + esc((it[1] + " " + it[2] + (extra ? " " + extra : "")).toLowerCase()) + '"><div class="mrow"><label class="mhead"><input type="checkbox" id="c-' + it[0] + '" data-id="' + it[0] + '" data-all="1" aria-label="Mark ' + esc(it[1]) + ' done">' +
        '<span class="txt"><span class="nm">' + esc(it[1]) +
        (tag ? ' <span class="flag">' + tag + "</span>" : "") + ' <span class="qty"></span></span>' +
        (it[2] ? '<span class="wh">' + esc(it[2]) + "</span>" : "") + '</span></label><span class="slots">' + boxes + "</span></div></li>";
    }
    var mats = "";
    if (it[5]) {
      mats = '<div class="mats">' + it[5].map(function (m, j) {
        var q = parseInt(m, 10) || 1, boxes = "";
        for (var b = 1; b <= q; b++) {
          boxes += '<input type="checkbox" data-id="' + it[0] + '" data-mat="' + (j + 1) + '"' + (q > 1 ? ' data-k="' + b + '"' : "") + ' aria-label="' + esc(it[1] + ", " + m + (q > 1 ? ", " + b + " of " + q : "")) + '">';
        }
        return '<label class="mat' + (q > 1 ? " multi" : "") + '"><span class="mb">' + boxes + "</span><span>" + esc(m) + "</span></label>";
      }).join("") + "</div>";
    }
    return '<li data-id="' + it[0] + '" data-text="' + esc((it[1] + " " + it[2] + (it[5] ? " " + it[5].join(" ") : "") + (extra ? " " + extra : "")).toLowerCase()) + '"><label>' +
      '<input type="checkbox" id="c-' + it[0] + '" data-id="' + it[0] + '">' +
      '<span class="txt"><span class="nm">' + esc(it[1]) + (tag ? ' <span class="flag">' + tag + "</span>" : "") + "</span>" +
      (it[2] ? '<span class="wh">' + esc(it[2]) + "</span>" : "") + "</span></label>" + mats + "</li>";
  }

  var IC = {
    flag: '<path d="M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6z"/>',
    bookmark: '<path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/>',
    star: '<path d="m12 17.27 6.18 3.73-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>',
    paw: '<circle cx="5" cy="10" r="2.2"/><circle cx="9.5" cy="5.5" r="2.2"/><circle cx="14.5" cy="5.5" r="2.2"/><circle cx="19" cy="10" r="2.2"/><path d="M12 10.5c-3 0-6 3.2-6 6 0 2 1.5 3 3 3 1.2 0 2-.5 3-.5s1.8.5 3 .5c1.5 0 3-1 3-3 0-2.8-3-6-6-6z"/>',
    leaf: '<path d="M6.05 8.05c-2.73 2.73-2.73 7.15-.02 9.88 1.47-3.4 4.09-6.24 7.36-7.93-2.77 2.34-4.71 5.61-5.39 9.32 2.6 1.23 5.8.78 7.95-1.37C19.1 14.9 20 4 20 4S9.3 4.9 6.05 8.05z"/>',
    chev: '<path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>',
    lock: '<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>',
    check: '<path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>'
  };
  function ico(name, cls) { return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false" fill="currentColor">' + IC[name] + "</svg>"; }
  function secIcon(sec) {
    var k = (sec.key + " " + sec.title).toLowerCase();
    if (/^main/.test(sec.key)) return "flag";
    if (/^(todo|left)/.test(sec.key)) return "bookmark";
    if (/^(tr(set|non)|pear)$/.test(sec.key)) return "paw";
    if (/plant|herb|flower|mushroom|berr/.test(k)) return "leaf";
    if (/animal|wildlife|fish|bird|mammal|reptile|amphib|legend|exotic|trapper|pelt/.test(k)) return "paw";
    return "star";
  }

  function secHtml(sec) {
    var open = openState[sec.key];
    if (open === undefined) open = !!sec.open;
    var h = '<details data-sec="' + esc(sec.key) + '"' + (open ? " open" : "") + "><summary><span class=\"sic\">" + ico(secIcon(sec)) + "</span><h2>" + esc(sec.title) + "</h2>" +
      (sec.from ? '<span class="from">' + esc(sec.from) + "</span>" : "") +
      '<span class="count"></span>' + ico("chev", "chev") + "</summary>";
    if (sec.sub) h += '<p class="sub">' + esc(sec.sub) + "</p>";
    h += "<ul>";
    var lastGroup = null;
    sec.items.forEach(function (it) {
      if (sec.grouped === "prefix") {
        var q = cardSplit(it[1]);
        if (q[0] !== lastGroup) { lastGroup = q[0]; h += '<li class="ghead" role="presentation"><span>' + esc(q[0]) + '</span><span class="gc"></span></li>'; }
        h += itemHtml([it[0], q[1], it[2], it[3], it[4], it[5]], false, q[0].toLowerCase());
        return;
      }
      if (sec.grouped) {
        var p = cardSplit(it[1]), g = cardPos(it) < 99999 ? p[0] : "Other";
        if (g !== lastGroup) { lastGroup = g; h += '<li class="ghead" role="presentation"><span>' + esc(g) + '</span><span class="gc"></span></li>'; }
        if (cardPos(it) < 99999) { h += itemHtml([it[0], p[1], it[2], it[3], it[4]], false, p[0].toLowerCase()); return; }
      }
      h += itemHtml(it, !!sec.mission);
    });
    h += '</ul></details>';
    return h;
  }

  function renderSecs() {
    var host = $("secs");
    var mh = $("mainh");
    if (mh) mh.textContent = mode === "compendium" ? "Completion" : "Checklist";
    var out = [];
    if (mode === "compendium") {
      var top = maxOpen();
      COLLECT.filter(function (s) { return s.ch <= top; }).forEach(function (s) {
        out.push({ key: s.id, title: s.title, sub: s.sub, items: s.items, grouped: s.grouped });
      });
    } else {
    if (!isUnlocked(cur)) { host.innerHTML = ""; return; }
    var c = CH[cur - 1];
    out.push({ key: "main" + cur, title: "Main missions", mission: true, open: true, items: c.missions,
      sub: !earned(cur) ? "Locked for ticking. Finish every required mission in " + chTitle(earnedBlocker(cur)) + " first. Unlocking a chapter early only lets you look around."
        : cur === 7 ? "Both parts of the epilogue, in the order a guide lists them." : "In the order a guide lists them. Optional missions are not needed to unlock the next chapter." });
    if (c.todo.length) out.push({ key: "todo" + cur, title: "Before leaving " + (cur === 7 ? "the epilogue" : "this chapter"), open: true, items: c.todo,
      sub: "Camp tasks and one-time items that can be lost when the camp moves." });
    var left = [];
    for (var k = 1; k < cur; k++) {
      CH[k - 1].missions.filter(function (m) { return m[3] && !checked[m[0]]; }).forEach(function (m) {
        left.push([m[0], m[1], (chTitle(k) === "Chapter " + k ? "Chapter " + k : "Epilogue") + ". " + (m[2] || "Optional mission."), 1]);
      });
      CH[k - 1].todo.filter(function (m) { return !checked[m[0]]; }).forEach(function (m) {
        left.push([m[0], m[1], "Chapter " + k + ". " + (m[2] || ""), 1]);
      });
    }
    if (left.length) out.push({ key: "left", title: "Left behind in earlier chapters", open: false, items: left,
      sub: "Optional missions and camp tasks you have not ticked. Many can no longer be done after the camp moves. Tick any you finished." });
    }
    // Category chips: only categories present in this chapter are offered
    var CATS = [["missions", "Missions"], ["animals", "Animals"], ["plants", "Plants"], ["gear", "Gear"], ["relics", "Relics"], ["cards", "Cards"], ["trapper", "Crafting"], ["tasks", "Tasks"], ["other", "Other"]];
    function catOf(key) {
      if (/^(main|todo|left)/.test(key)) return "missions";
      if (/^(leg|ani|fish|hor)$/.test(key)) return "animals";
      if (key === "plant") return "plants";
      if (/^(eq|wpn)$/.test(key)) return "gear";
      if (/^(dc|bone|rock)$/.test(key)) return "relics";
      if (key === "cards") return "cards";
      if (/^(side|pt|misc)$/.test(key)) return "tasks";
      if (/^(tr|pear)/.test(key)) return "trapper";
      return "other";
    }
    var present = {};
    out.forEach(function (s) { present[catOf(s.key)] = true; });
    var chips = CATS.filter(function (c) { return present[c[0]]; });
    if (cat !== "all" && !present[cat]) cat = "all";
    var bar = $("cats");
    if (bar) {
      bar.hidden = chips.length < 2;
      bar.innerHTML = [["all", "All"]].concat(chips).map(function (c) {
        return '<button type="button" class="chip" data-cat="' + c[0] + '" aria-pressed="' + (cat === c[0]) + '">' + c[1] + "</button>";
      }).join("");
    }
    if (cat !== "all") out = out.filter(function (s) { return catOf(s.key) === cat; });
    host.innerHTML = out.length ? out.map(secHtml).join("") : '<p class="empty"><b>Completion opens in Chapter 2.</b>Finish Chapter 1 or unlock Chapter 2 to start tracking tasks, collectibles, the compendium and crafting.</p>';
  }

  var LOCK = ico("lock", "lock");

  function renderTabs() {
    var strip = $("tabs");
    var sl = strip.scrollLeft;
    var h = "";
    CH.forEach(function (c) {
      var un = isUnlocked(c.n), req = required(c.n), d = countDone(req);
      var st = !un ? LOCK + '<span class="sr">Locked</span>' : (d === req.length ? "Done" : d + " / " + req.length);
      h += '<button type="button" class="tab' + (un ? "" : " locked") + '" role="tab" aria-selected="' + (c.n === cur) + '" data-act="tab" data-n="' + c.n + '"">' +
        "<b>" + c.label + "</b><small>" + esc(c.short) + "</small><small>" + st + "</small></button>";
    });
    strip.innerHTML = h;
    strip.scrollLeft = sl;
  }

  var tally = { done: 0, total: 0 };
  var barPct = 0;
  function pillHtml() {
    return '<div class="count total" title="Ticked in this chapter view"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg><b>' + tally.done + "</b><span>/</span><span>" + tally.total + "</span></div>";
  }

  function renderStatus() {
    var c = CH[cur - 1];
    var h = "";
    if (!isUnlocked(cur)) {
      var b = blocker(cur);
      var rem = required(b).length - countDone(required(b));
      h = '<div class="card ch-' + cur + '"><p class="eyebrow">' + (c.n === 7 ? "Epilogue" : "Chapter " + c.n) + " &middot; " + LOCK + '<span class="sr">locked</span></p><h2>' + esc(c.name) + "</h2>" +
        '<p class="lockline">Tick the ' + rem + " required main mission" + (rem === 1 ? "" : "s") + " left in " + chTitle(b) + " to open " + chTitle(b + 1) + ". Unlocking it early lets you look around, but its main missions stay locked until then.</p>" +
        '<div class="actions"><button type="button" class="primary" data-act="go" data-n="' + b + '">Go to ' + chTitle(b) + '</button>' +
        '<button type="button" data-act="unlockto" data-n="' + cur + '">Unlock ' + chTitle(cur) + "</button>" + pillHtml() + "</div></div>";
    } else {
      var req = required(cur), d = countDone(req), pct = req.length ? Math.round(d / req.length * 100) : 0;
      var gateOk = earned(cur);
      h = '<div class="card ch-' + cur + '"><p class="eyebrow">' + (c.n === 7 ? "Epilogue" : "Chapter " + c.n) + " &middot; " + esc(c.camp) + "</p><h2>" + esc(c.name) + "</h2>" +
        '<p class="blurb">' + esc(c.blurb) + "</p>" +
        '<div class="overall"><div class="bar" role="progressbar" aria-label="Required main missions" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>' +
        '<div class="count"><b>' + d + "</b> / " + req.length + " required missions</div></div>" +
        (gateOk ? "" : '<p class="lockline">Main missions stay locked until every required mission in ' + chTitle(earnedBlocker(cur)) + " is ticked off.</p>");
      if (cur < 7) {
        if (missionsDone(cur)) {
          h += '<p class="lockline">' + chTitle(cur + 1).replace(/^./, function (m) { return m.toUpperCase(); }) + " is unlocked.</p>" +
            '<div class="actions"><button type="button" class="primary" data-act="go" data-n="' + (cur + 1) + '">Open ' + chTitle(cur + 1) + "</button>" + pillHtml() + "</div>";
        } else if (checked["ov" + (cur + 1)]) {
          h += '<p class="lockline">' + chTitle(cur + 1).replace(/^./, function (m) { return m.toUpperCase(); }) + " was unlocked early.</p>" +
            '<div class="actions">' + (gateOk ? '<button type="button" class="primary" data-act="markdone" data-n="' + cur + '">Mark required missions done</button>' : "") + '' +
            '<button type="button" data-act="go" data-n="' + (cur + 1) + '">Open ' + chTitle(cur + 1) + '</button>' +
            '<button type="button" class="linkish" data-act="unoverride" data-n="' + (cur + 1) + '">Lock it again</button>' + pillHtml() + "</div>";
        } else {
          h += '<p class="lockline">Finish the ' + (req.length - d) + " required mission" + (req.length - d === 1 ? "" : "s") + " to unlock " + chTitle(cur + 1) + ".</p>" +
            '<div class="actions">' + (gateOk ? '<button type="button" class="primary" data-act="markdone" data-n="' + cur + '">Mark required missions done</button>' : "") + '' +
            pillHtml() + "</div>";
        }
      } else if (!missionsDone(cur)) {
        h += '<div class="actions">' + (gateOk ? '<button type="button" class="primary" data-act="markdone" data-n="' + cur + '">Mark required missions done</button>' : "") + '' + pillHtml() + "</div>";
      } else {
        h += '<p class="lockline">Every story mission is done. Finish the collectibles below for 100 percent.</p><div class="actions">' + pillHtml() + "</div>";
      }
      h += "</div>";
    }
    $("status").innerHTML = h;
  }

  // Header greeting: a random main character from the story says hello. Arthur and the gang greet you until the Epilogue opens.
  // After that only the people still around speak. Every line is original. {n} becomes the rider's name.
  // Each speaker has anytime lines (a) and one line per time of day (t: morning, afternoon, evening, night).
  var NPC = {
    "Arthur Morgan": { a: ["Well, if it ain't {n}.", "Howdy, {n}. Try not to shoot anything important.", "{n}! Got any tobacco? No? Pity.", "Seen any bears, {n}? Me neither. Yet.", "Ain't nothin' we can't loot, {n}.", "Keep at it, {n}. Hosea'd approve."], t: ["Mornin', {n}. Coffee's already gone cold.", "Afternoon, {n}. Lunch won't hunt itself.", "Evenin', {n}. Pull up a stump.", "Can't sleep, {n}? Same here."] },
    "Dutch van der Linde": { a: ["{n}, I got a plan. It's a good one.", "Have some faith, {n}.", "We'll get our money, {n}. Mark my words.", "Loyalty, {n}. That's all I ask.", "One more score, {n}. Then Tahiti."], t: ["Mornin', {n}. A fine day for ambition.", "Afternoon, {n}. Plans are in motion.", "Evenin', {n}. Gather round, I'll speak.", "Restless, {n}? Great minds are."] },
    "Hosea Matthews": { a: ["Easy now, {n}. Think it through.", "{n}, there's always a smarter way.", "Ah, {n}. A fine con needs patience.", "Don't rush, {n}. Rushing gets folks hanged.", "Nothin' wrong with a little charm, {n}."], t: ["Mornin', {n}. Tea or trouble?", "Afternoon, {n}. Time for a gentle swindle.", "Evenin', {n}. Fine night for a story.", "Up late, {n}? Scheming's best after dark."] },
    "Micah Bell": { a: ["Well, well, {n}. Look at you.", "Trust me, {n}. Everybody does.", "{n}, you're slower than a lame mule.", "Ain't you a sight, {n}.", "Bet you can't find me a thing, {n}."], t: ["Mornin', {n}. Don't talk to me yet.", "Afternoon, {n}. Bored already.", "Evenin', {n}. Got a bottle? Share it.", "Awake, {n}? I never sleep. Ask around."] },
    "Charles Smith": { a: ["Good to see you, {n}.", "Steady, {n}. Quiet's a good thing.", "The trail's clear, {n}. For now.", "{n}, watch the horizon.", "Take your time, {n}. Nature does."], t: ["Mornin', {n}. Dew's still fresh.", "Afternoon, {n}. Game's movin'.", "Evenin', {n}. Stars'll be out soon.", "Still awake, {n}? The night's good for listenin'."] },
    "Sadie Adler": { a: ["Hey, {n}. Ready to cause trouble?", "{n}, bring a rifle. Always.", "I ain't scared of nothin', {n}. Mostly.", "Careful, {n}. I bite.", "Lookin' fine, {n}. Dirty, but fine."], t: ["Mornin', {n}. Coffee first. Talk later.", "Afternoon, {n}. Got shootin' to do.", "Evenin', {n}. Pour me somethin' strong.", "Can't sleep, {n}? Me neither."] },
    "Javier Escuella": { a: ["{n}, my friend! Wonderful.", "Cheer up, {n}. Life is short.", "{n}, grab your guitar. Or a gun.", "Amigo {n}. Always a pleasure.", "Smile, {n}. It costs nothing."], t: ["Buenos días, {n}.", "Buenas tardes, {n}. Siesta?", "Buenas noches, {n}. Music time.", "Up late, {n}? Come, sing with me."] },
    "Uncle": { a: ["Ah, {n}! Gotta back ache. Again.", "{n}, let me tell you a story.", "Fetch my drink, {n}. Won't ya?", "I once caught a fish this big, {n}.", "Don't mind me, {n}. Just restin'."], t: ["Mornin', {n}. Too early for work.", "Afternoon, {n}. Nap time.", "Evenin', {n}. Bring the whiskey.", "Awake, {n}? I'm just gettin' started."] },
    "Miss Grimshaw": { a: ["{n}! Stop dawdling and help.", "Wipe your boots, {n}.", "Chores, {n}. Chores don't do themselves.", "Don't make me ask twice, {n}.", "Idle hands, {n}. Idle hands."], t: ["Up, {n}! Day's wastin'.", "Afternoon, {n}. Anything left undone?", "Evenin', {n}. Dishes. Now.", "Bed, {n}. This minute."] },
    "Lenny Summers": { a: ["Hey, {n}! Good to see you.", "{n}, let's go see the world.", "Just keepin' an eye out, {n}.", "Ain't life grand, {n}?", "Stay sharp, {n}. And stay kind."], t: ["Mornin', {n}. Sun's up. So am I.", "Afternoon, {n}. Fine weather.", "Evenin', {n}. Can't beat a campfire.", "Late, {n}. But the stars are worth it."] },
    "Abigail Roberts": { a: ["{n}, did you eat?", "Careful, {n}. Jack's watchin'.", "Don't you get him in trouble, {n}.", "Good to see you, {n}. Truly.", "Hush, {n}. The baby's sleepin'."], t: ["Mornin', {n}. Breakfast's on.", "Afternoon, {n}. Washin's done.", "Evenin', {n}. Supper's ready.", "Still up, {n}? Get some rest."] },
    "Pearson": { a: ["Stew's on, {n}. Don't ask what's in it.", "Careful, {n}. That knife's sharp.", "I once sailed the seas, {n}. Long story.", "Got any pelts, {n}? Asking for the camp.", "Don't tell Miss Grimshaw I salted it, {n}."], t: ["Mornin', {n}. Coffee's brewin'.", "Afternoon, {n}. Stew needs stirrin'.", "Evenin', {n}. Supper's ready. Mostly.", "Hungry, {n}? At this hour?"] },
    "Jack Marston": { a: ["Hey, {n}! Wanna see my drawing?", "{n}, I'm readin' a book!", "Pa says hi, {n}.", "Look, {n}! I found a frog.", "Ma says wash up, {n}."], t: ["Mornin', {n}! Is it breakfast yet?", "Afternoon, {n}. Can we go fishin'?", "Evenin', {n}. Tell me a story?", "Not sleepy, {n}. Honest."] },
    "John Marston": { a: ["Well, look who it is. {n}.", "Howdy, {n}. Mind the chickens.", "Quiet life suits you, {n}. Mostly.", "Fixed another fence today, {n}. Ain't glamorous.", "Mind the dog, {n}. He bites. Sometimes.", "Nobody's shootin' at us, {n}. Odd feelin'."], t: ["Mornin', {n}. Cattle need feedin'.", "Afternoon, {n}. Fence ain't gonna mend itself.", "Evenin', {n}. Porch is open.", "Still up, {n}? Old habits."] }
  };
  var GONE = { "Arthur Morgan": 1, "Dutch van der Linde": 1, "Hosea Matthews": 1, "Micah Bell": 1, "Lenny Summers": 1, "Miss Grimshaw": 1, "Pearson": 1 };
  var greetPick = { key: "", who: "", text: "" };
  function greetLine(name, epilogue, h) {
    var slot = h >= 22 || h < 5 ? 3 : h < 12 ? 0 : h < 18 ? 1 : 2;
    var key = (epilogue ? "e" : "s") + "|" + name + "|" + slot;
    if (greetPick.key !== key) {
      var names = Object.keys(NPC).filter(function (k) { return !epilogue || !GONE[k]; });
      var who = names[Math.floor(Math.random() * names.length)];
      var pool = NPC[who].a.concat(NPC[who].t[slot]);
      greetPick = { key: key, who: who, text: pool[Math.floor(Math.random() * pool.length)] };
    }
    return { who: greetPick.who, text: greetPick.text.replace(/\{n\}/g, name) };
  }
  var PIC = {"Arthur Morgan": "arthur-morgan", "Dutch van der Linde": "dutch-van-der-linde", "Hosea Matthews": "hosea-matthews", "Micah Bell": "micah-bell", "Charles Smith": "charles-smith", "Sadie Adler": "sadie-adler", "Javier Escuella": "javier-escuella", "Uncle": "uncle", "Miss Grimshaw": "miss-grimshaw", "Lenny Summers": "lenny-summers", "Abigail Roberts": "abigail-marston", "John Marston": "john-marston", "Pearson": "pearson", "Jack Marston": "jack-marston"};
  window.ledgerMode = function (m) {
    m = m === "compendium" ? "compendium" : "story";
    if (m === mode) return;
    mode = m;
    document.body.dataset.mode = m;
    cat = "all"; query = "";
    var qi = $("q"); if (qi) qi.value = "";
    render();
    try { window.scrollTo(0, 0); } catch (e) {}
  };
  window.ledgerGreet = function () {
    var g = $("greet"), w = $("who");
    if (!g || !w) return;
    var rider = (document.body.dataset.rider || "").trim() || "rider";
    var r = greetLine(rider, isUnlocked(7), new Date().getHours());
    g.textContent = r.who.replace(/^Miss /, "").split(" ")[0] + " says";
    w.textContent = r.text;
    // The avatar shows whoever is speaking.
    var av = $("avatar"), img = av && av.querySelector("img");
    if (img && PIC[r.who]) {
      img.src = "/characters/" + PIC[r.who] + ".webp";
      av.classList.remove("is-logo");
      av.classList.add("is-char");
    }
  };

  function update() {
    var total = 0, done = 0, anyShown = 0;
    document.querySelectorAll("#secs details").forEach(function (d) {
      var sd = 0, n = 0, shown = 0;
      d.querySelectorAll("li[data-id]").forEach(function (li) {
        var lid = li.getAttribute("data-id"), cnt = idCount[lid] || 1;
        var on = !!checked[lid];
        var gated = mode === "story" && missionCh[lid] && !earned(missionCh[lid]) && !on;
        li.classList.toggle("gated", !!gated);
        li.querySelectorAll("input").forEach(function (inp) { inp.disabled = !!gated; });
        n++; if (on) sd++;
        if (cnt > 1) {
          var got = 0;
          li.querySelectorAll("input[data-slot]").forEach(function (inp) {
            var v = slotOn(lid, parseInt(inp.getAttribute("data-slot"), 10));
            inp.checked = v;
            if (v) got++;
          });
          var q = li.querySelector(".qty");
          if (q) q.textContent = got + " / " + cnt;
          li.querySelector("input[data-all]").checked = on;
        } else {
          li.querySelector("input").checked = on;
          li.querySelectorAll("label.mat").forEach(function (lb) {
            var all = true;
            lb.querySelectorAll("input[data-mat]").forEach(function (inp) {
              var on2 = !!checked[matKey(lid, inp)];
              inp.checked = on2;
              if (!on2) all = false;
            });
            lb.classList.toggle("full", all);
          });
        }
        li.classList.toggle("done", on);
        var match = !query || li.getAttribute("data-text").indexOf(query) !== -1;
        var vis = match && !(hideDone && on);
        li.hidden = !vis;
        if (vis) shown++;
      });
      var head = null, hv = 0, hd = 0, ht = 0;
      function closeHead() { if (head) { head.hidden = hv === 0; head.querySelector(".gc").textContent = hd + " / " + ht; } }
      d.querySelectorAll("ul > li").forEach(function (li) {
        if (li.classList.contains("ghead")) { closeHead(); head = li; hv = 0; hd = 0; ht = 0; }
        else if (head) { ht++; if (!li.hidden) hv++; if (li.classList.contains("done")) hd++; }
      });
      closeHead();
      d.querySelector(".count").textContent = sd + " / " + n;
      d.hidden = shown === 0;
      if (shown > 0) anyShown++;
      total += n; done += sd;
    });
    var nores = $("nores");
    if (nores) nores.hidden = anyShown > 0;
    tally.done = done; tally.total = total;
    var pct = total ? Math.round(done / total * 100) : 0;
    barPct = pct;
    renderTabs();
    renderStatus();
    updateStats();
    window.ledgerGreet();
  }

  // Whole-game numbers for the statistics panel.
  function updateStats() {
    var rq = 0, rd = 0, un = 0, ticks = 0, n, C = 439.82;
    for (n = 1; n <= 7; n++) {
      var r = required(n);
      rq += r.length; rd += countDone(r);
      if (isUnlocked(n)) un++;
    }
    Object.keys(checked).forEach(function (k) {
      if (checked[k] && k.indexOf("#") < 0 && k.indexOf("@") < 0 && !/^ov\d/.test(k)) ticks++;
    });
    var pct = rq ? Math.round(rd / rq * 100) : 0;
    var ring = $("sring");
    if (!ring) return;
    ring.style.strokeDasharray = C;
    ring.style.strokeDashoffset = C * (1 - pct / 100);
    $("spct").textContent = pct + "%";
    $("s1").textContent = un + " / 7";
    $("s2").textContent = rd + " / " + rq;
    $("s3").textContent = ticks;
  }

  var enterDir = "";
  function enter() {
    var dir = enterDir;
    enterDir = "";
    ["status", "secs"].forEach(function (id) {
      var el = $(id);
      el.classList.remove("enter", "next", "prev");
      void el.offsetWidth;
      el.classList.add("enter");
      if (dir) el.classList.add(dir);
      clearTimeout(el._t);
      el._t = setTimeout(function () { el.classList.remove("enter"); }, 1200);
    });
  }
  // Parallax: the hero scenery drifts slower than the page. --py is read by the card's background-position.
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var parallaxQueued = false;
  function parallax() {
    parallaxQueued = false;
    var host = $("status"), card = host && host.querySelector(".card");
    if (!card) return;
    var r = card.getBoundingClientRect();
    if (r.bottom < -40 || r.top > window.innerHeight) return;
    // t runs 0 to 1 as the card crosses the screen from the bottom edge to the top edge.
    var t = (window.innerHeight - r.top) / (window.innerHeight + r.height);
    var shift = reduceMotion ? 0 : Math.max(0, Math.min(1, t)) * 32;
    host.style.setProperty("--py", shift.toFixed(1) + "px");
  }
  function queueParallax() { if (!parallaxQueued) { parallaxQueued = true; requestAnimationFrame(parallax); } }
  window.addEventListener("scroll", queueParallax, { passive: true });
  window.addEventListener("resize", queueParallax);
  function render() { renderSecs(); update(); enter(); queueParallax(); }

  function persist() { saveLocal(); }

  // Swipe the chapter card left or right to move between chapters (touch screens). The card follows the finger,
  // springs back if the swipe is short and the new chapter slides in from the matching side when it commits.
  (function () {
    var area = $("status");
    if (!area) return;
    var sx = 0, sy = 0, dx = 0, tracking = false, locked = false;
    function targets() { return [$("status")]; }
    function setShift(px, anim) {
      targets().forEach(function (el) {
        el.style.transition = anim ? "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s" : "none";
        el.style.transform = px ? "translateX(" + px + "px)" : "";
        el.style.opacity = px ? String(1 - Math.min(Math.abs(px) / 420, 0.35)) : "";
      });
    }
    area.addEventListener("touchstart", function (e) {
      tracking = false; locked = false;
      if (e.touches.length !== 1) return;
      var t = e.target;
      if (t && t.closest && t.closest("#tabs, input, textarea, button.tile, .slots")) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; tracking = true;
    }, { passive: true });
    area.addEventListener("touchmove", function (e) {
      if (!tracking) return;
      var x = e.touches[0].clientX - sx, y = e.touches[0].clientY - sy;
      if (!locked) {
        if (Math.abs(y) > 10 && Math.abs(y) > Math.abs(x)) { tracking = false; return; }
        if (Math.abs(x) > 12 && Math.abs(x) > Math.abs(y) * 1.4) locked = true; else return;
      }
      dx = x;
      var edge = (dx < 0 && cur >= 7) || (dx > 0 && cur <= 1);
      setShift(dx * (edge ? 0.12 : 0.45), false);
    }, { passive: true });
    function end() {
      if (!tracking || !locked) { tracking = false; return; }
      var n = cur + (dx < 0 ? 1 : -1);
      var commit = Math.abs(dx) > 70 && n >= 1 && n <= 7;
      tracking = false; locked = false;
      if (commit) { setShift(0, false); gotoChapter(n); }
      else setShift(0, true);
      dx = 0;
    }
    area.addEventListener("touchend", end);
    area.addEventListener("touchcancel", end);
  })();


  function gotoChapter(n) {
    enterDir = n > cur ? "next" : n < cur ? "prev" : "";
    cur = n;
    try { localStorage.setItem(VIEWKEY, String(n)); } catch (e) {}
    render();
    try {
      var sel = document.querySelector('.tab[aria-selected="true"]');
      if (sel) { var strip = $("tabs"); strip.scrollLeft = Math.max(0, sel.offsetLeft - 16); }
      window.scrollTo(0, 0);
    } catch (e) {}
  }

  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t && t.matches && t.matches('input[type="checkbox"][data-id]')) {
      var id = t.getAttribute("data-id");
      if (t.checked && missionCh[id] && !earned(missionCh[id])) { t.checked = false; update(); return; }
      if (t.hasAttribute("data-mat")) {
        var mk = matKey(id, t);
        if (t.checked) checked[mk] = true; else delete checked[mk];
        var lbl = t.closest("label.mat"), all = true;
        lbl.querySelectorAll("input[data-mat]").forEach(function (inp) { if (!inp.checked) all = false; });
        lbl.classList.toggle("full", all);
        persist();
        return;
      }
      if (t.hasAttribute("data-all")) {
        for (var j = 1; j <= (idCount[id] || 1); j++) {
          if (t.checked) checked[id + "#" + j] = true; else delete checked[id + "#" + j];
        }
        if (t.checked) checked[id] = true; else delete checked[id];
      } else if (t.hasAttribute("data-slot")) {
        var cnt = idCount[id] || 1, k;
        if (checked[id] && !hasSlots(id)) { for (k = 1; k <= cnt; k++) checked[id + "#" + k] = true; }
        var slot = id + "#" + t.getAttribute("data-slot");
        if (t.checked) checked[slot] = true; else delete checked[slot];
        var all = true;
        for (k = 1; k <= cnt; k++) { if (!checked[id + "#" + k]) all = false; }
        if (all) checked[id] = true; else delete checked[id];
      } else if (t.checked) checked[id] = true; else delete checked[id];
      if (!t.hasAttribute("data-all") && !t.hasAttribute("data-slot")) {
        var own = t.closest("li");
        if (own) own.querySelectorAll("input[data-mat]").forEach(function (inp) {
          var mk2 = matKey(id, inp);
          if (t.checked) checked[mk2] = true; else delete checked[mk2];
        });
      }
      if (LINKS[id]) LINKS[id].forEach(function (m) { setDone(m, t.checked); });
      syncLinks();
      update();
      persist();
    }
  });

  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-act]") : null;
    if (!t) return;
    var act = t.getAttribute("data-act");
    var n = parseInt(t.getAttribute("data-n"), 10);
    if (act === "tab" || act === "go") { gotoChapter(n); return; }
    if (act === "markdone" && !earned(n)) return;
    if (act === "markdone") { required(n).forEach(function (m) {
      checked[m[0]] = true;
      for (var k = 1; k <= (idCount[m[0]] || 1); k++) { if (idCount[m[0]] > 1) checked[m[0] + "#" + k] = true; }
    }); }
    else if (act === "override") { checked["ov" + n] = true; }
    else if (act === "unlockto") { for (var u = blocker(n) + 1; u <= n; u++) { checked["ov" + u] = true; } }
    else if (act === "unoverride") { delete checked["ov" + n]; }
    syncLinks();
    render();
    persist();
  });

  document.addEventListener("toggle", function (e) {
    var t = e.target;
    if (t && t.getAttribute && t.getAttribute("data-sec")) openState[t.getAttribute("data-sec")] = t.open;
  }, true);

  // Search combobox: suggestions from every chapter. Picking one opens its chapter and scrolls to it.
  var combo = { list: [], idx: -1, open: false, index: null, q: "" };
  function comboIndex() {
    if (combo.index) return combo.index;
    var seen = {}, out = [];
    function add(it, ch, sec, kind) {
      if (seen[it[0]]) return;
      seen[it[0]] = 1;
      out.push({ id: it[0], name: it[1], low: (it[1] + " " + (it[2] || "")).toLowerCase(), nm: it[1].toLowerCase(), ch: ch, sec: sec, kind: kind });
    }
    CH.forEach(function (c, i) {
      c.missions.forEach(function (m) { add(m, i + 1, "Main missions", "mission"); });
      c.todo.forEach(function (m) { add(m, i + 1, "Before leaving", "todo"); });
    });
    COLLECT.forEach(function (s) { s.items.forEach(function (m) { add(m, s.ch, s.label || s.title, "collect"); }); });
    combo.index = out;
    return out;
  }
  function comboFind(q) {
    var starts = [], has = [], idx = comboIndex().filter(function (r) { return mode === "compendium" ? r.kind === "collect" : r.kind !== "collect"; });
    for (var i = 0; i < idx.length && starts.length < 8; i++) {
      var r = idx[i];
      if (r.nm.indexOf(q) === 0) starts.push(r);
      else if (has.length < 8 && r.low.indexOf(q) !== -1) has.push(r);
    }
    var all = starts.concat(has);
    return all.filter(function (r) { return isUnlocked(r.ch); }).concat(all.filter(function (r) { return !isUnlocked(r.ch); })).slice(0, 8);
  }
  function comboMark(name, q) {
    var i = name.toLowerCase().indexOf(q);
    if (i < 0) return esc(name);
    return esc(name.slice(0, i)) + "<mark>" + esc(name.slice(i, i + q.length)) + "</mark>" + esc(name.slice(i + q.length));
  }
  function comboRender() {
    var ul = $("qlist"), q = $("q");
    if (!combo.open || !combo.q) { ul.hidden = true; q.setAttribute("aria-expanded", "false"); q.removeAttribute("aria-activedescendant"); return; }
    ul.hidden = false;
    q.setAttribute("aria-expanded", "true");
    if (!combo.list.length) { ul.hidden = true; q.setAttribute("aria-expanded", "false"); q.removeAttribute("aria-activedescendant"); return; }
    ul.innerHTML = combo.list.map(function (r, i) {
      var locked = !isUnlocked(r.ch);
      return '<li role="option" id="qo' + i + '" data-i="' + i + '"' + (i === combo.idx ? ' aria-selected="true"' : ' aria-selected="false"') + (locked ? ' aria-disabled="true"' : "") + ">" +
        '<span class="co-nm">' + comboMark(r.name, combo.q) + "</span>" +
        '<span class="co-sub">' + (r.ch === 7 ? "Epilogue" : "Chapter " + r.ch) + " &middot; " + esc(r.sec) + (locked ? " &middot; locked" : "") + "</span>" +
        (checked[r.id] ? '<span class="co-done" aria-label="done">' + ico("check", "") + "</span>" : "") + "</li>";
    }).join("");
    if (combo.idx >= 0) q.setAttribute("aria-activedescendant", "qo" + combo.idx); else q.removeAttribute("aria-activedescendant");
    var sel = ul.querySelector('[aria-selected="true"]');
    if (sel && sel.scrollIntoView) sel.scrollIntoView({ block: "nearest" });
  }
  function comboClose() { combo.open = false; combo.idx = -1; comboRender(); }
  function comboPick(i) {
    var r = combo.list[i];
    if (!r || !isUnlocked(r.ch)) return;
    var target = r.kind === "collect" ? cur : r.ch;
    cat = "all";
    $("q").value = r.name;
    query = r.name.toLowerCase();
    comboClose();
    if (target !== cur) gotoChapter(target);
    document.querySelectorAll("#secs details").forEach(function (d) { d.open = true; });
    update();
    try {
      var li = document.querySelector('#secs li[data-id="' + r.id + '"]');
      if (li) {
        var y = li.getBoundingClientRect().top + window.pageYOffset - 140;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        li.classList.remove("flash"); void li.offsetWidth; li.classList.add("flash");
        setTimeout(function () { li.classList.remove("flash"); }, 2200);
      }
      $("q").blur();
    } catch (e) {}
  }
  (function () {
    var q = $("q"), ul = $("qlist");
    function refresh() {
      combo.q = q.value.trim().toLowerCase();
      combo.list = combo.q ? comboFind(combo.q) : [];
      combo.idx = -1;
      combo.open = !!combo.q;
      comboRender();
    }
    q.addEventListener("input", refresh);
    q.addEventListener("focus", function () { if (q.value.trim()) refresh(); });
    q.addEventListener("blur", function () { setTimeout(comboClose, 120); });
    q.addEventListener("keydown", function (e) {
      var n = combo.list.length;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (!combo.open) { refresh(); }
        n = combo.list.length;
        if (!n) return;
        e.preventDefault();
        var step = e.key === "ArrowDown" ? 1 : -1, nx = combo.idx, tries = 0;
        do { nx = (nx + step + n) % n; tries++; } while (!isUnlocked(combo.list[nx].ch) && tries <= n);
        if (isUnlocked(combo.list[nx].ch)) { combo.idx = nx; comboRender(); }
      } else if (e.key === "Enter") {
        if (combo.open && combo.idx >= 0) { e.preventDefault(); comboPick(combo.idx); }
        else comboClose();
      } else if (e.key === "Escape") {
        if (combo.open) { e.preventDefault(); comboClose(); }
        else if (q.value) { q.value = ""; query = ""; update(); }
      } 
    });
    ul.addEventListener("mousedown", function (e) { e.preventDefault(); });
    ul.addEventListener("click", function (e) {
      var li = e.target.closest && e.target.closest("li[data-i]");
      if (li) { e.preventDefault(); e.stopPropagation(); comboPick(parseInt(li.getAttribute("data-i"), 10)); }
    });
    ul.addEventListener("mousemove", function (e) {
      var li = e.target.closest && e.target.closest("li[data-i]");
      if (li) { var i = parseInt(li.getAttribute("data-i"), 10); if (i !== combo.idx) { combo.idx = i; ul.querySelectorAll("li[data-i]").forEach(function (x) { x.setAttribute("aria-selected", x === li ? "true" : "false"); }); } }
    });
  })();

  $("q").addEventListener("input", function (e) {
    query = e.target.value.trim().toLowerCase();
    if (query) document.querySelectorAll("#secs details").forEach(function (d) { d.open = true; });
    update();
  });

  $("cats").addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button[data-cat]");
    if (!b) return;
    cat = b.getAttribute("data-cat");
    renderSecs();
    update();
  });

  $("hide").addEventListener("click", function () {
    hideDone = !hideDone;
    this.setAttribute("aria-pressed", String(hideDone));
    update();
  });

  // Name of the playthrough this device is showing (empty for guests). Export, import and reset all act on it.
  function ptName() { return document.body.dataset.pt || ""; }
  function showResetButton() {
    var box = $("resetbox");
    box.innerHTML = '<button type="button" id="reset" class="tile danger"><span class="tic"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></span><span>Reset</span></button>';
    $("reset").addEventListener("click", showConfirm);
  }
  function showConfirm() {
    var box = $("resetbox");
    box.innerHTML = '<div class="confirm"><span>' + (ptName() ? "Clear every tick in " + esc(ptName()) + "?" : "Clear every tick?") + '</span><button type="button" id="yes" class="danger">Yes, reset</button><button type="button" id="no">Keep them</button></div>';
    $("yes").addEventListener("click", function () {
      checked = {};
      cur = 1;
      try { localStorage.setItem(VIEWKEY, "1"); } catch (e) {}
      render();
      persist();
      showResetButton();
    });
    $("no").addEventListener("click", showResetButton);
  }
  $("reset").addEventListener("click", showConfirm);

  loadLocal();
  migrateLinks();
  syncLinks();
  migrate();
  var savedView = null;
  try { savedView = parseInt(localStorage.getItem(VIEWKEY), 10); } catch (e) {}
  cur = (savedView >= 1 && savedView <= 7) ? savedView : firstOpen();
  try {
    if (!localStorage.getItem("rdr2-matsync-1")) {
      var msd = false;
      COLLECT.forEach(function (s) { s.items.forEach(function (it) {
        if (it[5] && checked[it[0]]) it[5].forEach(function (m, j) {
          var q = parseInt(m, 10) || 1;
          for (var b = 1; b <= q; b++) { checked[it[0] + "@" + (j + 1) + (q > 1 ? "." + b : "")] = true; msd = true; }
        });
      }); });
      localStorage.setItem("rdr2-matsync-1", "1");
      if (msd) persist();
    }
  } catch (e) {}
  render();


  // Backup, install and offline support
  function setNote(t) { $("sync").textContent = t; }
  $("export").addEventListener("click", function () {
    var pn = ptName();
    var data = JSON.stringify({ app: "frontier-ledger", version: 1, playthrough: pn || undefined, exported: new Date().toISOString(), checked: checked }, null, 1);
    var url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "frontier-ledger-progress" + (pn ? "-" + pn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") : "") + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    setNote("Progress exported.");
  });
  $("import").addEventListener("click", function () { $("importfile").click(); });
  $("importfile").addEventListener("change", function (e) {
    var f = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var obj = JSON.parse(String(r.result));
        var src = (obj && obj.checked && typeof obj.checked === "object") ? obj.checked : obj;
        var added = 0;
        Object.keys(src || {}).forEach(function (k) {
          if (k.length <= 40 && src[k] === true && !checked[k]) { checked[k] = true; added++; }
        });
        migrateLinks();
        syncLinks();
        migrate();
        saveLocal();
        render();
        setNote("Imported " + added + " new tick" + (added === 1 ? "" : "s") + (ptName() ? " into " + ptName() : "") + ".");
      } catch (err) {
        setNote("That file is not a progress export.");
      }
    };
    r.readAsText(f);
  });
  var installEvent = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    installEvent = e;
    $("install").hidden = false;
  });
  window.addEventListener("appinstalled", function () { $("install").hidden = true; installEvent = null; });
  $("install").addEventListener("click", function () {
    if (!installEvent) return;
    installEvent.prompt();
    installEvent.userChoice.then(function () { installEvent = null; $("install").hidden = true; });
  });
})();
