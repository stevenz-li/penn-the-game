(()=>{
// PENN: The Game (v3). Two stats: GPA and Clout. Eight semesters, four at your own school.
const main=[
 {k:"start",t:"Move-In Day"},
 {k:"in",s:"seas"},{t:"DRL in eight minutes. It’s a nine-minute walk.",again:1},{k:"out",s:"seas"},
 {t:"The Fling headliner is someone your dad likes.",c:-10},{k:"poor"},
 {k:"in",s:"nursing"},{t:"You called MERT for a stranger and held her hair.",c:40},{k:"out",s:"nursing"},
 {k:"smokes",t:"Smokes"},
 {t:"Allegro, 1:52 a.m. You remember nothing. Your bank does.",c:-20},{k:"poor"},{t:"You DFMO’d your lab partner. There are twelve labs left.",c:-20},{t:"6 a.m. Pilates. You’ve mentioned it by 6:50.",c:20},{k:"poor"},{t:"High Rise elevator. 23 floors. You and your ex.",c:-30},
 {k:"loa",t:"Leave of Absence"},
 {k:"in",s:"wharton"},{t:"You told your own mother you’d circle back.",c:-20},{k:"out",s:"wharton"},
 {k:"compass",t:"The Compass",d:"Freshmen are cursed. −40 Clout. Everyone else, +20."},{k:"poor"},
 {k:"in",s:"college"},{t:"SABS outside Commons. Three hours. Zero pages.",c:40},{k:"out",s:"college"},
 {k:"abroad",t:"Go Abroad"},
 {t:"“Meet me at the dueling tampons.” Your mom is on the tour.",c:30},{t:"Your frat is technically not a frat anymore. Better parties.",c:20},{k:"poor"},{t:"You sat on Ben’s bench. You know what happens on Ben’s bench.",c:-30},{t:"You threw a whole bagel at Franklin Field. It hit a trustee.",c:50},{t:"Under the Button. Finally. A tour group has questions.",c:50}];
const schools={
 wharton:{n:"Wharton",tiles:[["Coffee chat with a sophomore. He calls you “champ.”",-20],["The mean was a 94. You were not the mean.",-30],["The guest speaker is your dad. You get the internship.",60],["Your club consults for a bakery. The bakery closes.",30],["You book a GSR to cry in. 90 minutes. Renewable.",20]]},
 college:{n:"The College",tiles:[["“And what do you do with that?” Your uncle. Again.",-20],["Three-hour seminar. You read the title. You spoke twice.",40],["Pre-law because you like to argue. You argue about this.",-10],["Your thesis is about your situationship. Honors.",50],["You take the class about rocks. You love rocks now.",40]]},
 seas:{n:"Engineering",tiles:[["36 hours in the basement. The sun is a rumor.",-20],["Your PennApps project is Uber for laundry. It wins.",40],["Group of four. You are the group.",-30],["The code works. Nobody touch it. Nobody breathe.",20],["You showered before office hours. People noticed.",50]]},
 nursing:{n:"Nursing",tiles:[["Clinical is at 6:45 a.m. Smokes closed at 2.",-30],["You saved a life. A finance bro saved 15% on Ubers.",40],["You miss Fling for a shift. The shift is Fling.",-20],["Only one at the pregame who knows CPR.",30],["You pass pharm. Now everyone has a rash to show you.",20]]}};
const abroad=[["London","Same people. Worse weather.",-20],["Madrid","Dinner at 11. Class is a suggestion.",60],["Copenhagen","You discover bikes. You tell everyone.",20],["Florence","Your entire sorority is here.",30],["Barcelona","Phone gone by day two. Healing.",-40],["Hong Kong","You networked on a rooftop.",40]];
const loa=[["1 to 3","You find yourself in Bali. And post it.",60],["4 to 6","Your roommate’s dad funds your startup.",80]];
const superday=[[9,"The Bulge Bracket","Eighty-hour weeks. Free dinner.",200],[8,"MBB","You will make slides about slides.",170],[7,"Big Tech","Free kombucha until the layoffs.",130],[6,"Dad’s Firm","You’ll say you earned it.",90],[5,"Your Roommate’s Startup","Paid in equity. The equity is a hoodie.",30],[0,"Exploring Opportunities","Open to work. So, so open.",-80]];
const transcripts=[[4.0,"You had the old exams."],[4.0,"You have no friends. You have this."],[3.9,"“I totally failed.” Every time. Shut up."],[3.8,"Grade inflation is real and she loves you."],[3.7,"The TA is in your a cappella group."],[3.7,"Pass/fail saved your life. Twice."],[3.6,"You cried in office hours. It worked."],[3.5,"You will be rounding this to a 3.6."],[3.4,"The curve giveth."],[3.3,"You were doing so well at the midterm."],[3.2,"Removed from LinkedIn."],[3.1,"Fling was right before finals. Whose idea was that."],[3.0,"B’s get degrees. And phone calls home."],[2.8,"The curve taketh away."],[2.6,"You took orgo for the plot."],[2.4,"You stepped on the Compass."]];
// Real maxims from Franklin's almanack (1733 to 1758); the Penn half is ours.
const poor=[
 ["He that lives upon Hope, dies farting.","The club said they’d “definitely be in touch.”","−20 Clout",{c:-20}],
 ["Three may keep a Secret, if two of them are dead.","You told the group chat.","Pick a player. You both lose 20.",{both:-20}],
 ["Diligence is the Mother of Good-Luck.","So is your dad’s roommate, Wharton ’89.","+50 Clout",{c:50}],
 ["The greatest monarch on the proudest throne, is oblig’d to sit upon his own arse.","Humbling, isn’t it.","Whoever has the most Clout loses 40.",{top:-40}],
 ["Fish and Visitors stink in 3 days.","Your friend from home is on day six. He’s made friends. More than you.","−20 Clout",{c:-20}],
 ["Force shites upon Reason’s Back.","You appealed a parking ticket. You now have two parking tickets.","−30 Clout",{c:-30}],
 ["He that lies down with Dogs, shall rise up with fleas.","His mattress was on the floor. You stayed anyway.","−30 Clout",{c:-30}],
 ["Great Talkers, little Doers.","They’ll circle back.","Every Wharton player loses 20.",{school:["wharton",-20]}],
 ["He that falls in love with himself, will have no Rivals.","You posted “humbled and honored.”","+30 Clout",{c:30}],
 ["God heals, and the Doctor takes the Fees.","And the nurse did it.","Every Nursing player gains 20.",{school:["nursing",20]}],
 ["Where there’s Marriage without Love, there will be Love without Marriage.","Marriage Pact says 96%. Your boyfriend says 41.","+20 Clout",{c:20}],
 ["Keep your eyes wide open before marriage, half shut afterwards.","Your ex is at the next table in Van Pelt. Do not look up.","Miss a turn.",{skip:1}],
 ["Glass, China, and Reputation, are easily crack’d, and never well mended.","There’s a video. You’re the one on the table.","Roll. Even, +60. Odd, −60.",{coin:60}],
 ["Creditors have better memories than debtors.","The Ubers. The pregame. The BYO. They remember.","Give every player 10.",{each:-10}],
 ["A countryman between two Lawyers, is like a fish between two cats.","Two pre-laws are debating. You sat in the middle.","Miss a turn.",{skip:1}],
 ["A learned blockhead is a greater blockhead than an ignorant one.","4.0. Has never seen a washing machine.","Pick him. He loses 30.",{hit:-30}],
 ["Love thy Neighbour; yet don’t pull down your Hedge.","High Rise walls are thin. You know about Kyle. Kyle’s girlfriend doesn’t.","+30 Clout",{c:30}],
 ["Half the Truth is often a great Lie.","“I go to school in Philly.” You waited. They asked.","+20 Clout",{c:20}],
 ["An empty bag will not stand upright.","You skipped dinner before the BYO.","−30 Clout",{c:-30}],
 ["Lost Time is never found again.","You napped at 4 p.m. It’s Thursday. You look incredible.","+40 Clout. Miss a turn.",{c:40,skip:1}],
 ["Necessity never made a good bargain.","The textbook is $240. It’s a code. The code expired.","−20 Clout",{c:-20}],
 ["If you would not be forgotten as soon as you are dead and rotten, either write things worth reading, or do things worth the writing.","Or give them a building.","Give 30 to whoever has the least.",{give:30}],
 ["Nothing but Money is sweeter than Honey.","Return offer. You have not been the same person since.","+60 Clout",{c:60}],
 ["God helps them that help themselves.","Free lunch in Huntsman. It was a memorial.","+20 Clout. Go back 3.",{c:20,back:3}]];
const tiers=[1300,1100,950];
const reunion={wharton:["Buys the Eagles. Renames them.","Runs Fund II. Don’t ask about Fund I.","Still says “quick sync.”","Sells a course on selling courses."],
 college:["Wins a Pulitzer. Thanks no one from Penn.","U.S. senator. You have the texts.","Has a podcast. You’re the guest.","Law school. The third one."],
 seas:["Builds a superintelligence. It asks for PTO.","Sold the company. Bought a boat. Hates the boat.","Fixes everyone’s printer. Forever.","Is a Wharton grad’s technical co-founder."],
 nursing:["Runs the hospital. And everyone in it.","Delivered your kids. Both of them.","Only one here with a pension.","Still the most useful person in the room."]};
const R={need:8,own:4,start:100,gpaMul:200,first:50,late:-100,smokes:40};
const DATA={main,schools,abroad,loa,superday,transcripts,poor,reunion,tiers,R};
if(typeof module!=='undefined')module.exports=DATA;else self.DATA=DATA;

})();
