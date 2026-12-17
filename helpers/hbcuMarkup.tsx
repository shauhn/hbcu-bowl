// Generated from hbcu_bowl.html by convert.py. Edit the game file, not this.
export const hbcuMarkup = `<div id="wrap"><canvas id="view"></canvas></div>

<div id="bandBanner" class="hide"></div>
<div id="msg"></div>

<div id="presnap" class="hide">
  <button class="pb" id="fPrev" aria-label="Previous formation">◀</button>
  <div id="fBox"><div id="fName"></div><div id="fSub"></div></div>
  <button class="pb" id="fNext" aria-label="Next formation">▶</button>
  <div id="callBox"><button class="pb pc hide" id="pPrev" aria-label="Previous play">◀</button><div id="callInner"><div id="callTop"><span id="callTag">RUN</span><span id="callName"></span></div><div id="callDesc"></div></div><button class="pb pc hide" id="pNext" aria-label="Next play">▶</button></div>
  <button class="pb hide" id="spotBtn" style="width:auto;padding:0 6px;font-size:7px">OWN 25</button>
  <button class="pb" id="tempoBtn" style="width:auto;padding:0 6px;font-size:7px">TEMPO</button>
  <button class="pb" id="zoomBtn" style="width:auto;padding:0 6px;font-size:7px">ZOOM: FIT</button>
  <button class="pbtn" id="snapBtn">SNAP</button>
</div>

<button id="audBtn" class="hide" aria-label="Audible"><span class="aic">⇄</span><span><span class="al1">AUDIBLE</span><span class="al2"><span id="audTag">RUN</span><span id="audName"></span></span></span></button>
<button class="pbtn hide" id="readyBtn">READY TO PLAY ▸</button>
<div id="rcvPad" class="hide"></div>
<div id="sitBar" class="hide"><span id="sitTxt"></span><button class="sitb" id="toBtn">TIMEOUT</button><button class="sitb" id="spikeBtn">SPIKE</button><button class="sitb" id="kneelBtn">KNEEL</button><button class="sitb" id="fgBtn">FIELD GOAL</button></div>
<div id="padL" class="pad hide"><button data-k="up" aria-label="Steer left">◀</button><button data-k="down" aria-label="Steer right">▶</button></div>
<div id="padR" class="pad hide"><button id="scrBtn">SCRAMBLE</button><button id="jukeBtn">JUKE</button><button id="diveBtn">DIVE</button></div>
<div id="hint" class="hide"></div>

<div id="modal"><div id="mbox"></div></div>

<div id="title">
  <div class="tbox">
    <div class="tleft">
      <h1>HBCU<br>BOWL</h1>
      <div class="sub">THE CLASSIC</div>
      <div id="matchup">Pick your school to start</div><div style="font-size:9px;opacity:.55;margin-top:4px;text-align:center">VERSION 2.0</div>
      <div class="trow">
        <button class="pbtn" id="startBtn" disabled>KICK OFF</button>
        <button class="pbtn alt" id="oppBtn" disabled>CHANGE OPPONENT</button>
      </div>
      <div class="trow2"><button class="pbtn" id="seasonBtn" disabled>QB CAREER</button><button class="pbtn alt" id="practiceBtn" disabled>PRACTICE</button><button class="pbtn alt hide" id="contBtn">CONTINUE SEASON</button><button id="loadBtn" class="sbtn">LOAD SAVE</button></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button id="muteBtn">SOUND ON</button><button id="fsBtn" class="hide">FULL SCREEN</button><button class="sbtn" id="howBtn">HOW TO PLAY</button><button class="sbtn hide" id="musicBtn">MY MUSIC</button><button class="sbtn" id="openBtn">OPEN: TAGS</button><button class="sbtn" id="viewBtn">VIEW: CLASSIC</button><button class="sbtn" id="designBtn">PLAY DESIGNER</button></div>
    </div>
    <div class="tright">
      <div id="teamGrid"></div>
    </div>
  </div>
</div>
<div id="season" class="hide"><div class="sbox">
  <div class="shead"><div><div id="sTitle"></div><div id="sYear"></div></div><div id="sRec"></div></div>
  <div id="sNext"></div>
  <div id="sCareer" class="spanel hide"></div>
  <div class="sfoot"><button class="sbtn" id="sSave">SAVE FILE</button><button class="sbtn" id="sCode">SAVE CODE</button><button class="sbtn" id="sLoad">LOAD SAVE</button><button class="sbtn" id="sMenu">MAIN MENU</button></div>
  <div class="scols"><div class="spanel"><div class="sph">Schedule</div><div id="sSched"></div></div><div class="spanel"><div class="sph">Standings <span class="dim">conf / overall</span></div><div id="sStand"></div></div></div>
</div></div>
<input type="file" id="songFile" accept="audio/*,.mp3,.m4a,.aac,.wav" multiple class="hide">
<input type="file" id="saveFile" accept=".json,application/json,text/plain" class="hide">
<div id="matchCard"></div>
<div id="playStrip" class="hide"><div class="pst"><span id="psTag"></span><span id="psName"></span></div><div id="psDesc"></div></div>
<div id="designer" class="hide">
  <div id="dTop"><button id="dClose" aria-label="Close designer">✕</button><button id="dFP" aria-label="Previous formation">◀</button><span id="dForm"></span><button id="dFN" aria-label="Next formation">▶</button><button id="dType">PASS</button><input id="dName" maxlength="22" placeholder="NAME YOUR PLAY" autocomplete="off"><button id="dSave" class="gold">SAVE</button><button id="dList">MY PLAYS</button></div>
  <div id="dWrap"><canvas id="dCan"></canvas><div id="dHint"></div><div id="dPanel" class="hide"></div></div>
  <div id="dTools"><button data-t="move">MOVE</button><button data-t="route">ROUTE</button><button data-t="motion">MOTION</button><button data-t="ball">BALL CARRIER</button><button data-t="pull">PULL</button><button data-t="erase">ERASE</button><button id="dUndo">UNDO</button><button id="dClear">START OVER</button></div>
</div>
<div id="howto" class="hide"><div class="hbox">
  <div class="hpages">
   <section class="hp">
    <h2>How to play</h2>
    <svg viewBox="0 0 300 92" class="hart"><rect width="300" height="92" fill="#4f9c3a"/><g fill="#e9efe2"><rect x="40" y="0" width="2" height="92"/><rect x="110" y="0" width="2" height="92"/><rect x="180" y="0" width="2" height="92"/><rect x="250" y="0" width="2" height="92"/></g><rect x="108" y="0" width="4" height="92" fill="#2459e0"/><rect x="178" y="0" width="4" height="92" fill="#f5cc1b"/><path d="M96 46 L150 46 L170 22" stroke="#ffc93a" stroke-width="4" fill="none"/><g fill="#0057B8"><circle cx="100" cy="38" r="5"/><circle cx="100" cy="46" r="5"/><circle cx="100" cy="54" r="5"/><circle cx="88" cy="46" r="5"/></g><g fill="#f4f4f4"><circle cx="118" cy="40" r="5"/><circle cx="118" cy="52" r="5"/><circle cx="135" cy="30" r="5"/></g></svg>
    <ol>
     <li><b>Pick your school</b> on the title screen. KICK OFF plays one game, QB CAREER follows your quarterback through four seasons of classics, and PRACTICE lets you pick any play and run it as often as you want, with no clock. Tap READY TO PLAY when you're warmed up to jump into the game.</li>
     <li><b>Choose a formation</b> with the ◀ ▶ arrows on the bar at the bottom.</li>
     <li><b>The coordinator calls the play.</b> The tag tells you what it is: <span class="tg" style="background:#ffb24d">RUN</span> <span class="tg" style="background:#7fd3ff">PASS</span> <span class="tg" style="background:#ff9ad5">OPTION</span> <span class="tg" style="background:#b4f07a">RPO</span>. Gold lines show the run path, green lines show pass routes.</li>
     <li><b>Press the joystick to snap.</b> Before every play it says SNAP. Keep your thumb on it after the snap to steer right away.</li>
    </ol>
    <p class="hnote">Blue line: line of scrimmage. Yellow line: first down. Tap the scoreboard to pause. Seasons save themselves after every game: see "Saving your season".</p>
   </section>
   <section class="hp">
    <h2>Two camera angles</h2>
    <svg viewBox="0 0 300 120" class="hart">
     <rect x="8" y="22" width="150" height="80" rx="10" fill="#111" stroke="#F2B51D" stroke-width="3"/><path d="M20 98 L60 46 L106 46 L146 98 Z" fill="#4f9c3a"/><rect x="20" y="32" width="126" height="14" fill="#2a2a38"/><g fill="#0057B8"><circle cx="78" cy="82" r="4"/><circle cx="88" cy="82" r="4"/></g><g fill="#f4f4f4"><circle cx="78" cy="66" r="3"/><circle cx="90" cy="66" r="3"/></g>
     <text x="83" y="116" fill="#FFF6DA" font-size="9" text-anchor="middle" font-family="monospace">SIDEWAYS</text>
     <rect x="200" y="4" width="74" height="104" rx="10" fill="#111" stroke="#F2B51D" stroke-width="3"/><path d="M208 102 L224 50 L250 50 L266 102 Z" fill="#4f9c3a"/><rect x="208" y="14" width="58" height="36" fill="#2a2a38"/><g fill="#0057B8"><circle cx="232" cy="88" r="3.5"/><circle cx="242" cy="88" r="3.5"/><circle cx="237" cy="96" r="4"/></g><g fill="#f4f4f4"><circle cx="232" cy="72" r="2.5"/><circle cx="244" cy="72" r="2.5"/></g>
     <text x="237" y="118" fill="#FFF6DA" font-size="9" text-anchor="middle" font-family="monospace">UPRIGHT</text></svg>
    <p><b>Hold your phone sideways</b> for the broadcast camera. It sits high behind your offense, like a TV game, so you see the full width of the field and both sidelines. Best for running plays and wide receivers on the edges.</p>
    <p><b>Hold it upright</b> for the quarterback camera. It sits behind your QB and looks straight downfield, so you see deep routes all the way to the end zone. Best for throwing long.</p>
    <p class="hnote">Turn your phone any time, even in the middle of a game, and the camera switches. If it doesn't, turn off your phone's rotation lock.</p>
    <p><b>The camera works for you:</b> before the snap it fits every player, before the throw it frames your receivers, it moves in a little on runs, and it follows the ball on deep throws. It always keeps the ball above your buttons.</p>
    <p><b>ZOOM</b> on the play bar sets how close it stays for the whole play: <b>FIT</b> (normal), <b>CLOSE</b> (bigger players) or <b>WIDE</b> (more of the field).</p>
   </section>
   <section class="hp">
    <h2>Overhead view and Play Designer</h2>
    <svg viewBox="0 0 300 100" class="hart"><rect width="300" height="100" fill="#4f9c3a"/><rect x="0" y="62" width="300" height="3" fill="#2459e0"/><g stroke="#F2B51D" stroke-width="2" fill="#0057B8"><circle cx="40" cy="70" r="7"/><circle cx="118" cy="70" r="7"/><circle cx="134" cy="70" r="7"/><rect x="143" y="63" width="14" height="14"/><circle cx="166" cy="70" r="7"/><circle cx="182" cy="70" r="7"/><circle cx="250" cy="70" r="7"/><circle cx="150" cy="88" r="7"/></g><g stroke="#ffe14d" stroke-width="3" fill="none"><path d="M40 63 L40 30 L70 18"/><path d="M250 63 L250 35 L215 26"/><path d="M182 63 L200 40"/></g><g fill="#f4f4f4" stroke="#222"><circle cx="128" cy="52" r="6"/><circle cx="172" cy="52" r="6"/><circle cx="150" cy="36" r="6"/></g></svg>
    <p><b>VIEW: OVERHEAD</b> (title screen, or CAMERA in the pause menu) puts the camera high behind your offense, looking down the field like a coaching film. Before the snap each player has a tag with his position letter. VIEW: CLASSIC keeps the low stadium camera with the crowd and the band. In both views the players run, cut, throw, reach for catches, block, dive and go down on tackles.</p>
    <p><b>PLAY DESIGNER</b> (title screen) lets you draw your own plays. Pick a formation and PASS or RUN, then:</p>
    <ul>
     <li><b>MOVE:</b> drag players to line them up. <b>ROUTE:</b> drag from a receiver to draw his route. <b>MOTION:</b> drag a player to where his motion ends.</li>
     <li><b>BALL CARRIER</b> (runs): drag from the runner to the hole. <b>PULL:</b> drag a lineman to where he pulls. <b>ERASE</b> and <b>UNDO</b> fix mistakes.</li>
     <li>Name it and tap <b>SAVE</b>. In a game, pick the <b>MY PLAYS</b> formation and use the arrows on the play bar to choose your play. The Audible button works there too.</li>
    </ul>
   </section>
   <section class="hp">
    <h2>QB career</h2>
    <ul>
     <li><b>Your quarterback:</b> tap QB CAREER, give him a name and a number, and he starts as a freshman at the school you picked. He has four seasons of eligibility inside a five-year clock, so a medical redshirt can give him a fifth year.</li>
     <li><b>The story:</b> before each game, the season screen sets the scene: the opener in Atlanta, homecoming, the classics and rivalry week.</li>
     <li><b>Stats:</b> every pass, run and sack counts, in games you play and games you sim (marked *). The career panel shows each game and the season total. CAREER STATS shows every year.</li>
     <li><b>The Yard:</b> after every game he's on the cover of The Yard, the black college football weekly. Tap THE YARD to see the latest cover again.</li>
     <li><b>Fame and NIL:</b> big games and big numbers make him famous. Local businesses offer NIL deals: take the money, take the deal that builds his name, or pass.</li>
     <li><b>The decision and the NFL:</b> after every season, stay, transfer or go pro. Juniors and seniors can declare. The NFL advisory committee projects a round. Then it's an all-star game, the combine or a pro day, and draft weekend. HBCU quarterbacks are drafted rarely: a late round or undrafted is common, and an early pick is a very big deal.</li>
     <li><b>Transfer portal:</b> after each season, tap FINISH SEASON for the review, then stay or transfer. Every school brings an NIL package, and famous quarterbacks hear from the top programs.</li>
     <li><b>Senior year:</b> after his last season the next stop is the NFL draft. Then FINISH CAREER shows his legacy, and NEW CAREER starts the next one.</li>
    </ul>
   </section>
   <section class="hp">
    <h2>Saving your season</h2>
    <ul>
     <li><b>Seasons save themselves.</b> After every game your season is saved on this phone. To pick it back up, tap <b>CONTINUE SEASON</b> on the title screen.</li>
     <li><b>KICK OFF</b> games and <b>PRACTICE</b> are not saved. Only seasons are.</li>
     <li><b>Back it up:</b> on the season screen, <b>SAVE FILE</b> downloads your season as a file, and <b>SAVE CODE</b> shows a code that starts with HBCU1:. Copy it into your notes or text it to yourself.</li>
     <li><b>Bring it back:</b> tap <b>LOAD SAVE</b> (title or season screen), then upload the file or paste the code. This also moves your season to another phone or browser.</li>
     <li><b>Your plays come too:</b> plays you drew in the Play Designer are saved on this phone and are included in your save file and code.</li>
     <li>Clearing your browser data or using a private tab erases what's saved on this phone, so keep a file or code if your season matters to you.</li>
    </ul>
   </section>
   <section class="hp">
    <h2>Running the ball</h2>
    <svg viewBox="0 0 300 110" class="hart"><rect width="300" height="110" fill="#4f9c3a"/><rect x="0" y="86" width="300" height="3" fill="#2459e0"/><circle cx="190" cy="60" r="8" fill="#0057B8" stroke="#ffe14d" stroke-width="2"/><path d="M190 50 Q 196 30 214 18" stroke="#fff" stroke-width="2" stroke-dasharray="4 4" fill="none"/><path d="M208 16 L218 14 L214 23 Z" fill="#fff"/><g fill="#f4f4f4"><circle cx="176" cy="26" r="6"/><circle cx="240" cy="44" r="6"/></g><circle cx="58" cy="66" r="30" fill="rgba(0,0,0,.45)" stroke="#F2B51D" stroke-width="3"/><circle cx="70" cy="58" r="13" fill="#ffd23a"/><text x="58" y="106" fill="#fff" font-size="9" text-anchor="middle" font-family="monospace">LEFT THUMB</text><rect x="252" y="62" width="40" height="16" fill="rgba(0,0,0,.6)" stroke="#F2B51D" stroke-width="2"/><text x="272" y="73" fill="#F2B51D" font-size="7" text-anchor="middle" font-family="monospace">JUKE</text><rect x="252" y="82" width="40" height="16" fill="rgba(0,0,0,.6)" stroke="#F2B51D" stroke-width="2"/><text x="272" y="93" fill="#F2B51D" font-size="7" text-anchor="middle" font-family="monospace">DIVE</text></svg>
    <ul>
     <li><b>The joystick is always in the same spot:</b> the bottom-left corner when you play sideways, just above the play bar when you play upright. Before the play it says SNAP: press it to snap the ball, and keep your thumb down to steer the moment someone has the ball.</li>
     <li><b>The handoff is automatic.</b> Your ball carrier gets a gold outline and the joystick lights up.</li>
     <li><b>Steer:</b> push left or right to cut. Pull back to slow down and let your blockers set up. Let go and he runs straight upfield.</li>
     <li><b>Cut early:</b> hold a direction through the snap and he cuts that way the moment he has the ball. Don't touch it and he follows the play's designed path to the hole.</li>
     <li><b>JUKE</b> (right side) sidesteps the nearest defender. A quick tap on the right side of the field also jukes.</li>
     <li><b>DIVE</b> lunges forward for extra yards before contact.</li>
     <li><b>Options and RPOs:</b> the quarterback reads the defense himself. Watch for GIVE or QB KEEPS.</li>
     <li><b>Prefer the old way?</b> Pause and switch RUNNING to HOLD BESIDE: no joystick, a SNAP button on the play bar, and you hold your finger to the left or right of your runner to steer.</li>
    </ul>
    <p class="hnote">Get out of bounds late in a half to stop the clock.</p>
   </section>
   <section class="hp">
    <h2>Passing the ball</h2>
    <svg viewBox="0 0 300 120" class="hart"><rect width="300" height="120" fill="#4f9c3a"/><rect x="0" y="86" width="300" height="3" fill="#2459e0"/><circle cx="150" cy="100" r="7" fill="#0057B8"/><path d="M150 100 Q 190 10 228 30" stroke="#5aa9ff" stroke-width="3" fill="none" stroke-dasharray="5 4"/><ellipse cx="228" cy="34" rx="14" ry="6" fill="none" stroke="#3ee07a" stroke-width="3"/><circle cx="228" cy="30" r="6" fill="#0057B8"/><rect x="236" y="14" width="10" height="10" fill="#ffd23a"/><text x="241" y="22" fill="#000" font-size="8" text-anchor="middle" font-family="monospace">1</text><ellipse cx="80" cy="44" rx="14" ry="6" fill="none" stroke="#ff5a5a" stroke-width="3"/><circle cx="80" cy="40" r="6" fill="#0057B8"/><circle cx="86" cy="36" r="5" fill="#f4f4f4"/><circle cx="228" cy="30" r="17" fill="none" stroke="#F2B51D" stroke-width="2" opacity=".9"/><circle cx="228" cy="30" r="24" fill="none" stroke="#F2B51D" stroke-width="1.5" opacity=".5"/><text x="228" y="66" fill="#fff" font-size="9" text-anchor="middle" font-family="monospace">TAP</text></svg>
    <ul>
     <li><b>Wait a beat</b> for numbers to appear over your receivers. That's when you can throw.</li>
     <li><b>Read the ring</b> under each receiver: <span style="color:#3ee07a">green is open</span>, <span style="color:#ffd23a">yellow is tight</span>, <span style="color:#ff5a5a">red is covered</span>.</li>
     <li><b>Pick how open receivers are shown</b> with the OPEN button on the title screen or in the pause menu: TAGS puts an OPEN, TIGHT or COVERED label over every receiver; BEST OPEN puts a gold arrow over the most open one; RINGS ONLY shows just the rings.</li>
     <li><b>Throw with the color buttons:</b> on pass plays and RPOs, each receiver gets his own color and number, shown in a round badge over his head and on a round button in the bottom-right corner. Tap a button to throw to that receiver. The ring around each button turns green, yellow or red to show if he's open.</li>
     <li><b>Or tap the receiver himself</b> on the field. The QB leads him so he catches it in stride.</li>
     <li><b>RUN</b> in the button corner tucks the ball for your QB. On RPOs, <b>GIVE</b> hands off right away.</li>
     <li><b>Yellow number boxes</b> at the screen edge are receivers who are off screen. Tap the box to throw to him.</li>
     <li><b>Throwing deep?</b> Hold your phone upright to see the whole route.</li>
     <li><b>Move your QB with the joystick:</b> slide away from a pass rusher, step up, or roll out. Let go and he stays in the pocket. Throws on the move are a little less accurate than throws from a set pocket.</li>
     <li><b>Scramble:</b> push him past the line of scrimmage and he tucks it and runs. The RUN button does the same thing. Once he crosses the line, he can't throw.</li>
     <li><b>After the catch,</b> the joystick steers your receiver.</li>
     <li><b>RPO:</b> throw within about a second, tap GIVE to hand off now, or wait and the back gets it.</li>
    </ul>
   </section>
   <section class="hp">
    <h2>Clock and kicking</h2>
    <ul>
     <li><b>4th down:</b> go for it, punt, or kick a field goal. Tap KICK when the marker is in the gold, then watch it fly: good, wide, short or off the upright. Where the marker stops decides the miss: just outside the gold hits the upright, and a long kick that barely misses falls short. Tap to skip.</li>
     <li><b>Kicks:</b> tap KICK when the white marker is inside the gold zone. Longer kicks have a smaller zone.</li>
     <li><b>Timeouts:</b> 3 per half, shown as gold marks under each team on the scoreboard. When the clock is running between plays, tap TIMEOUT to stop it.</li>
     <li><b>Last two minutes:</b> the clock runs while you line up. Use SPIKE to stop it, FIELD GOAL to kick on any down, or KNEEL to run out the clock with a lead.</li>
     <li><b>AUDIBLE</b> (above the play bar, before the snap) flips your call: a pass play switches to a run from the same formation, a run switches to a pass. It fits the situation: on long yardage the run is a draw, counter or jet play, and on short yardage the pass is a quick throw. Tap it again to go back.</li>
     <li><b>Long and short yardage:</b> on 3rd or 4th down with 7 or more yards to go the coordinator always calls a pass, and with 2 or fewer yards to go it always calls a run.</li>
     <li><b>TEMPO</b> runs hurry-up: less time between plays and a more tired defense.</li>
     <li><b>Your opponent's drives</b> play out on the scoreboard screen. Tap SKIP to jump to the result.</li>
    </ul>
    <p class="hnote">You can open this guide any time from HOW TO PLAY on the title screen or the pause menu.</p>
    <p class="hnote"><b>Version 2.0.</b> New Gun Split Backs plays: GT Counter Orbit and Crack Toss G Lead. New icon: a new school every update.</p>
    <p class="hnote"><b>Version 1.9.</b> The decision: after every season he can stay, transfer, or declare for the NFL draft. All-star games, the combine, draft weekend and a rookie contract. A medical redshirt can give him a fifth year. New Wing-T Shotgun play: Counter Motion Z Cross. New icon: Texas Southern.</p>
    <p class="hnote"><b>Version 1.8.</b> New home screen icon: a Drum Major in Prairie View A&amp;M purple and gold. The icon changes with every update.</p>
    <p class="hnote"><b>Version 1.7.</b> QB career: four years with your own quarterback, a story every week, game and season stats, The Yard magazine, NIL deals and the transfer portal. New Pistol plays: Toss Fake Y Wheel and Jet Fake Y Corner.</p>
    <p class="hnote"><b>Version 1.6.</b> New Double Wing play: Split Arc QB Blast. Field goals now drift in the air, leave a longer trail, and miss the way the marker says: off the upright, short or wide.</p>
    <p class="hnote"><b>Version 1.5.</b> All-new players in both views, with real running, cutting, throwing, catching, blocking and tackling moves, in each school's colors. The Overhead camera now sits high behind your offense.</p>
    <p class="hnote"><b>Version 1.4.</b> New: Fake Drop Draw, Motion Slip Screen, Shallow Cross Mesh, Swing Screen Left, Overhang Dig Read, Jet Fake QB Leak and Post-Corner Double Move. The audible now fits the down and distance.</p>
   </section>
  </div>
  <div class="hnav"><button class="sbtn" id="hPrev">BACK</button><div id="hDots"></div><button class="pbtn" id="hNext">NEXT</button></div>
</div></div>
<div id="deskBlock" class="hide"><div class="phone" style="animation:none;transform:rotate(-90deg)"></div><div><b>Best played on mobile</b><br>HBCU Bowl is built for touch: you tap receivers to pass and steer runners with your thumb,<br>and you can play holding your phone sideways or upright.<br>Open this link on your phone or tablet to play.</div><div id="deskUrl"></div></div>
<div id="rotate" class="hide"><div class="phone"></div><div><b>Turn your phone</b><br>HBCU Bowl plays sideways or upright.</div></div>`;
