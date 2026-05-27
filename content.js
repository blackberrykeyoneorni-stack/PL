// =====================================================
// POLSKI w drodze — Lerninhalte
// Polnische Grammatik mit Eselsbrücken & Reisebeispielen
// =====================================================

const CONTENT = {};

// =====================================================
// 1) ÜBERSICHT — Wozu welcher Fall?
// =====================================================
CONTENT.casesOverview = `
<div class="intro-card">
  Polnisch hat <strong>7 Fälle</strong>. Das klingt viel, ist aber sehr <em>logisch</em>: jeder Fall hat eine klare Aufgabe. Dieser Reiter ist deine <strong>Landkarte</strong>: Welcher Fall wofür? Sobald du das im Gefühl hast, fallen die Endungen viel leichter.
</div>

<div class="compare-de">
  <div class="compare-de-label">↔ Vergleich mit Deutsch</div>
  Deutsch hat 4 Fälle (Nominativ, Genitiv, Dativ, Akkusativ). Polnisch hat <strong>dieselben 4 plus 3 weitere</strong>: Instrumental, Lokativ und Vokativ. Die ersten 4 funktionieren ähnlich, nur dass Polnisch sie <em>häufiger einsetzt</em>.
</div>

<div class="case-box nom">
  <div class="case-header">
    <span class="case-num">1.</span>
    <span class="case-name">Nominativ <small>· mianownik</small></span>
  </div>
  <div class="case-question">Wer? Was? — kto? co?</div>
  <div class="case-use">
    Die Grundform. Subjekt des Satzes — wie im Deutschen.
    <div class="example-box">
      <div class="ex-pl"><strong>Hotel</strong> jest blisko.</div>
      <div class="ex-de">Das <strong>Hotel</strong> ist in der Nähe.</div>
    </div>
  </div>
</div>

<div class="case-box gen">
  <div class="case-header">
    <span class="case-num">2.</span>
    <span class="case-name">Genitiv <small>· dopełniacz</small></span>
  </div>
  <div class="case-question">Wessen? Von wem? — kogo? czego?</div>
  <div class="case-use">
    Der <strong>wichtigste</strong> Fall im Polnischen! Er steht:
    <ul>
      <li>nach <strong>Verneinung</strong>: <em>nie mam czasu</em> (ich habe keine Zeit)</li>
      <li>nach <strong>Mengen</strong>: <em>dużo wody</em> (viel Wasser)</li>
      <li>bei <strong>Besitz</strong> (von, des): <em>centrum miasta</em> (Zentrum der Stadt)</li>
      <li>nach Präpositionen: <em>do, od, z, bez, dla, u</em></li>
    </ul>
  </div>
  <div class="mnemonic">
    <div class="mnemonic-label">💡 Eselsbrücke</div>
    <div class="mnemonic-text">„Wo Verneinung ist, ist der <strong>Genitiv</strong>." — <em>Mam czas</em> → <em>nie mam <strong>czasu</strong></em>. Sobald „nicht" auftaucht, wechseln Substantive in den Genitiv.</div>
  </div>
</div>

<div class="case-box dat">
  <div class="case-header">
    <span class="case-num">3.</span>
    <span class="case-name">Dativ <small>· celownik</small></span>
  </div>
  <div class="case-question">Wem? — komu? czemu?</div>
  <div class="case-use">
    Wie im Deutschen: der Empfänger. <em>Geben, sagen, helfen, danken.</em>
    <div class="example-box">
      <div class="ex-pl"><strong>Kelnerowi</strong> dziękuję.</div>
      <div class="ex-de">Ich danke <strong>dem Kellner</strong>.</div>
    </div>
  </div>
  <div class="compare-de">
    <div class="compare-de-label">↔ Vergleich mit Deutsch</div>
    <strong>Funktioniert wie der deutsche Dativ.</strong> "Ich gebe <em>dem Mann</em> das Buch" → "Daję <em>mężczyźnie</em> książkę."
  </div>
</div>

<div class="case-box acc">
  <div class="case-header">
    <span class="case-num">4.</span>
    <span class="case-name">Akkusativ <small>· biernik</small></span>
  </div>
  <div class="case-question">Wen? Was? — kogo? co?</div>
  <div class="case-use">
    Das direkte Objekt — was wird getan? Wie im Deutschen.
    <div class="example-box">
      <div class="ex-pl">Zamawiam <strong>kawę</strong>.</div>
      <div class="ex-de">Ich bestelle <strong>(einen) Kaffee</strong>.</div>
    </div>
    Auch nach <em>na, w, przez</em> (Bewegung wohin?).
  </div>
  <div class="mnemonic">
    <div class="mnemonic-label">💡 Eselsbrücke</div>
    <div class="mnemonic-text">Frauen-Akkusativ endet auf <strong>-ę</strong> (mit Schwänzchen): <em>kobieta → kobietę</em>, <em>kawa → kawę</em>, <em>Polska → Polskę</em>. Das Schwänzchen am Wortende = der Akkusativ-Hut bei der Polin.</div>
  </div>
</div>

<div class="case-box ins">
  <div class="case-header">
    <span class="case-num">5.</span>
    <span class="case-name">Instrumental <small>· narzędnik</small></span>
  </div>
  <div class="case-question">Mit wem? Womit? — z kim? z czym?</div>
  <div class="case-use">
    Den Fall gibt es im Deutschen nicht — wird mit "mit" gebildet:
    <ul>
      <li><strong>Werkzeug/Mittel</strong>: <em>jadę autobusem</em> (ich fahre mit dem Bus)</li>
      <li><strong>Begleitung</strong>: <em>kawa z mlekiem</em> (Kaffee mit Milch)</li>
      <li><strong>Beruf/Identität</strong>: <em>jestem Niemcem</em> (ich bin Deutscher)</li>
    </ul>
  </div>
  <div class="mnemonic">
    <div class="mnemonic-label">💡 Eselsbrücke</div>
    <div class="mnemonic-text">"<strong>I</strong>nstrumental = <strong>I</strong>nstrument = <strong>i</strong>m Polnischen am Ende oft ein <strong>-em</strong> (Maskulinum/Neutrum) oder <strong>-ą</strong> (Femininum)." Merksatz: <em>"Jadę autobus<strong>em</strong> z żon<strong>ą</strong>"</em> — Ich fahre mit dem Bus mit der Frau.</div>
  </div>
</div>

<div class="case-box loc">
  <div class="case-header">
    <span class="case-num">6.</span>
    <span class="case-name">Lokativ <small>· miejscownik</small></span>
  </div>
  <div class="case-question">Über wen? Wo? — o kim? o czym?</div>
  <div class="case-use">
    Reine <strong>Präposition-Fall</strong> — steht NUR nach 5 Präpositionen:
    <ul>
      <li><strong>w / we</strong> (in) — <em>w hotelu</em></li>
      <li><strong>na</strong> (auf/an) — <em>na lotnisku</em> (am Flughafen)</li>
      <li><strong>o</strong> (über/um) — <em>o Polsce</em> (über Polen)</li>
      <li><strong>przy</strong> (bei) — <em>przy stole</em> (am Tisch)</li>
      <li><strong>po</strong> (nach) — <em>po obiedzie</em> (nach dem Mittagessen)</li>
    </ul>
  </div>
  <div class="mnemonic">
    <div class="mnemonic-label">💡 Eselsbrücke</div>
    <div class="mnemonic-text">"<strong>Lo</strong>kativ = <strong>Lo</strong>kalisierung — der Fall vom <em>Wo?</em>" Merke dir die 5 Vorworte als kurze Reihe: <strong>w · na · o · przy · po</strong>. Sobald eines davon im Satz steht — Lokativ!</div>
  </div>
</div>

<div class="case-box voc">
  <div class="case-header">
    <span class="case-num">7.</span>
    <span class="case-name">Vokativ <small>· wołacz</small></span>
  </div>
  <div class="case-question">Anrede — wen rufst du an?</div>
  <div class="case-use">
    Den Fall benutzt du, wenn du <strong>jemanden direkt ansprichst</strong>. Im Deutschen fehlt er — wir sagen nur den Namen. Polnisch hat dafür eine eigene Form.
    <div class="example-box">
      <div class="ex-pl"><strong>Panie</strong> kelnerze, proszę!</div>
      <div class="ex-de"><strong>Herr</strong> Kellner, bitte!</div>
      <div class="ex-grammar">Vokativ von "pan"</div>
    </div>
  </div>
  <div class="mnemonic">
    <div class="mnemonic-label">💡 Eselsbrücke</div>
    <div class="mnemonic-text">"<strong>Vo</strong>kativ = <strong>Vo</strong>cation = jemanden <em>rufen</em>". Häufig genug für Reisende: <em>Panie!</em> (Herr!), <em>Pani!</em> (Frau!), <em>Marko!</em> (zu dir: Marco!). Sehr höflich — auch in Polen geschätzt.</div>
  </div>
</div>

<div class="tip">
  Tipp: Beim Reisen brauchst du am häufigsten den <strong>Akkusativ</strong> (was bestelle ich?), den <strong>Lokativ</strong> (wo bin ich?), den <strong>Instrumental</strong> (womit fahre ich?) und den <strong>Genitiv</strong> (was habe ich nicht?). Fang damit an.
</div>
`;

// =====================================================
// 2) SUBSTANTIVE — Geschlechter und Deklination
// =====================================================
CONTENT.nouns = `
<div class="intro-card">
  Polnische Substantive haben <strong>drei Geschlechter</strong>: maskulin, feminin und neutral. Anders als im Deutschen erkennst du das Geschlecht <em>fast immer an der Endung</em> — keine Artikel-Lotterie wie bei der/die/das.
</div>

<div class="accordion open">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Geschlechter erkennen <small>so einfach wie nie</small></h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="table-wrap">
      <div class="table-title">Geschlecht an der Endung erkennen</div>
      <table class="gtab">
        <thead>
          <tr><th>Geschlecht</th><th>Endung im Nominativ</th><th>Beispiele</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="gender-pill gp-m">M</span></td>
            <td><strong>Konsonant</strong></td>
            <td class="pl">hotel, pan, sklep, dom</td>
          </tr>
          <tr>
            <td><span class="gender-pill gp-f">F</span></td>
            <td><strong>-a</strong> (manchmal -i)</td>
            <td class="pl">kobieta, kawa, Polska, herbata</td>
          </tr>
          <tr>
            <td><span class="gender-pill gp-n">N</span></td>
            <td><strong>-o, -e, -ę, -um</strong></td>
            <td class="pl">okno, morze, imię, muzeum</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — die "KAO-Regel"</div>
      <div class="mnemonic-text">
        <strong>K</strong>onsonant → männlich (wie <em>pan</em> = Herr)<br/>
        <strong>A</strong> → weiblich (wie <em>kobieta</em> = Frau, endet auf -a)<br/>
        <strong>O</strong> → sächlich (wie <em>okno</em> = Fenster)<br/>
        Merke: <strong>K-A-O</strong> wie das polnische Lieblings-Spielzeug "Käo" 😉
      </div>
    </div>

    <div class="compare-de">
      <div class="compare-de-label">↔ Vergleich mit Deutsch</div>
      Im Deutschen musst du das Geschlecht <strong>auswendig lernen</strong> (warum heißt es "das Mädchen", obwohl es weiblich ist?). Im Polnischen <strong>siehst</strong> du es. Das ist eine echte Erleichterung beim Vokabellernen.
    </div>

  </div>
</div>

<!-- ========== MASKULIN ========== -->
<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3><span class="gender-pill gp-m">M</span> Maskulin — alle 7 Fälle <small>am Beispiel "hotel"</small></h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="intro-card">
      Bei maskulinen Wörtern unterscheidet man <strong>belebt</strong> (Menschen, Tiere) und <strong>unbelebt</strong> (Sachen). Das wird vor allem im <em>Akkusativ</em> wichtig: belebte werden wie der Genitiv dekliniert, unbelebte bleiben wie der Nominativ.
    </div>

    <div class="table-wrap">
      <div class="table-title">hotel <small>· unbelebt · Singular</small></div>
      <table class="gtab">
        <thead><tr><th>Fall</th><th>Form</th><th>Beispiel</th></tr></thead>
        <tbody>
          <tr><td class="case-label">Nom.</td><td class="pl">hotel</td><td class="de">Hotel <span class="q">(kto? co?)</span></td></tr>
          <tr><td class="case-label">Gen.</td><td class="pl">hotel<span class="ending">u</span></td><td class="de">des Hotels <span class="q">(z hotelu)</span></td></tr>
          <tr><td class="case-label">Dat.</td><td class="pl">hotel<span class="ending">owi</span></td><td class="de">dem Hotel</td></tr>
          <tr><td class="case-label">Akk.</td><td class="pl">hotel</td><td class="de">das Hotel <span class="q">(= Nom., unbelebt)</span></td></tr>
          <tr><td class="case-label">Inst.</td><td class="pl">hotel<span class="ending">em</span></td><td class="de">mit dem Hotel</td></tr>
          <tr><td class="case-label">Lok.</td><td class="pl">w hotel<span class="ending">u</span></td><td class="de">im Hotel</td></tr>
          <tr><td class="case-label">Vok.</td><td class="pl">hotel<span class="ending">u</span>!</td><td class="de">Hotel! <span class="q">(selten)</span></td></tr>
        </tbody>
      </table>
    </div>

    <div class="endings-summary">
      <h4>Endungen Maskulin Singular</h4>
      <div class="endings-list">
        <span class="ending-chip">— / -u / -owi / — / -em / -u / -u</span>
      </div>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "U-Owi-Em"</div>
      <div class="mnemonic-text">
        Die drei häufigsten maskulinen Endungen klingen wie ein Mantra: <strong>U-OWI-EM</strong>.<br/>
        Sprich's laut: <em>"hotel<strong>u</strong> · hotel<strong>owi</strong> · hotel<strong>em</strong>"</em> — wie ein Refrain. Drei Mal gehört, nie vergessen.
      </div>
    </div>

    <div class="table-wrap">
      <div class="table-title">pan <small>· belebt · Singular</small></div>
      <table class="gtab">
        <thead><tr><th>Fall</th><th>Form</th><th>Beispiel</th></tr></thead>
        <tbody>
          <tr><td class="case-label">Nom.</td><td class="pl">pan</td><td class="de">der Herr</td></tr>
          <tr><td class="case-label">Gen.</td><td class="pl">pan<span class="ending">a</span></td><td class="de">des Herrn</td></tr>
          <tr><td class="case-label">Dat.</td><td class="pl">pan<span class="ending">u</span></td><td class="de">dem Herrn</td></tr>
          <tr><td class="case-label">Akk.</td><td class="pl">pan<span class="ending">a</span></td><td class="de">den Herrn <span class="q">(= Gen., belebt!)</span></td></tr>
          <tr><td class="case-label">Inst.</td><td class="pl">pan<span class="ending">em</span></td><td class="de">mit dem Herrn</td></tr>
          <tr><td class="case-label">Lok.</td><td class="pl">o pan<span class="ending">u</span></td><td class="de">über den Herrn</td></tr>
          <tr><td class="case-label">Vok.</td><td class="pl">pan<span class="ending">ie</span>!</td><td class="de">Herr! <span class="q">(in Anrede)</span></td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — Belebt vs. unbelebt</div>
      <div class="mnemonic-text">
        <strong>Lebewesen verlieren ihr Wort doppelt</strong>: Akkusativ = Genitiv (auf <em>-a</em>). Tote Dinge bleiben gleich. Merke: <em>Widzę <strong>pana</strong>. Widzę <strong>hotel</strong>.</em> — Ich sehe den Herrn. Ich sehe das Hotel. Lebende Person → Endung wechselt.
      </div>
    </div>

    <div class="example-box">
      <div class="ex-pl">Jestem w <strong>hotelu</strong> z <strong>panem</strong>.</div>
      <div class="ex-de">Ich bin im Hotel mit dem Herrn.</div>
      <div class="ex-grammar">Lokativ · Instrumental</div>
    </div>

  </div>
</div>

<!-- ========== FEMININ ========== -->
<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3><span class="gender-pill gp-f">F</span> Feminin — alle 7 Fälle <small>am Beispiel "kawa"</small></h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="table-wrap">
      <div class="table-title">kawa <small>· Kaffee · Singular</small></div>
      <table class="gtab">
        <thead><tr><th>Fall</th><th>Form</th><th>Beispiel</th></tr></thead>
        <tbody>
          <tr><td class="case-label">Nom.</td><td class="pl">kaw<span class="ending">a</span></td><td class="de">Kaffee</td></tr>
          <tr><td class="case-label">Gen.</td><td class="pl">kaw<span class="ending">y</span></td><td class="de">des Kaffees / kein Kaffee</td></tr>
          <tr><td class="case-label">Dat.</td><td class="pl">kaw<span class="ending">ie</span></td><td class="de">dem Kaffee</td></tr>
          <tr><td class="case-label">Akk.</td><td class="pl">kaw<span class="ending">ę</span></td><td class="de">den Kaffee <span class="q">(zamawiam kawę)</span></td></tr>
          <tr><td class="case-label">Inst.</td><td class="pl">kaw<span class="ending">ą</span></td><td class="de">mit Kaffee</td></tr>
          <tr><td class="case-label">Lok.</td><td class="pl">o kaw<span class="ending">ie</span></td><td class="de">über (den) Kaffee</td></tr>
          <tr><td class="case-label">Vok.</td><td class="pl">kaw<span class="ending">o</span>!</td><td class="de">Kaffee! <span class="q">(selten)</span></td></tr>
        </tbody>
      </table>
    </div>

    <div class="endings-summary">
      <h4>Endungen Feminin Singular</h4>
      <div class="endings-list">
        <span class="ending-chip">-a / -y / -ie / -ę / -ą / -ie / -o</span>
      </div>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — die "Hutmützen-Regel"</div>
      <div class="mnemonic-text">
        Drei wichtige Feminin-Formen tragen einen <strong>Hut (Schwänzchen)</strong>:<br/>
        <strong>-ę</strong> (Akkusativ): <em>zamawiam kaw<strong>ę</strong></em> — ich bestelle Kaffee<br/>
        <strong>-ą</strong> (Instrumental): <em>kawa z mlekiem</em> → <em>z kaw<strong>ą</strong></em> mit Kaffee<br/>
        Das Schwänzchen am Ende = aktive Handlung mit/an der Sache.
      </div>
    </div>

    <div class="example-box">
      <div class="ex-pl">Proszę <strong>kawę</strong> z <strong>wodą</strong>.</div>
      <div class="ex-de">Bitte einen Kaffee mit Wasser.</div>
      <div class="ex-grammar">Akkusativ + Instrumental</div>
    </div>

    <div class="example-box">
      <div class="ex-pl">Nie ma <strong>kawy</strong>.</div>
      <div class="ex-de">Es gibt keinen Kaffee.</div>
      <div class="ex-grammar">Genitiv nach Verneinung</div>
    </div>

  </div>
</div>

<!-- ========== NEUTRUM ========== -->
<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3><span class="gender-pill gp-n">N</span> Neutrum — alle 7 Fälle <small>am Beispiel "okno"</small></h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="table-wrap">
      <div class="table-title">okno <small>· Fenster · Singular</small></div>
      <table class="gtab">
        <thead><tr><th>Fall</th><th>Form</th><th>Beispiel</th></tr></thead>
        <tbody>
          <tr><td class="case-label">Nom.</td><td class="pl">okn<span class="ending">o</span></td><td class="de">Fenster</td></tr>
          <tr><td class="case-label">Gen.</td><td class="pl">okn<span class="ending">a</span></td><td class="de">des Fensters</td></tr>
          <tr><td class="case-label">Dat.</td><td class="pl">okn<span class="ending">u</span></td><td class="de">dem Fenster</td></tr>
          <tr><td class="case-label">Akk.</td><td class="pl">okn<span class="ending">o</span></td><td class="de">das Fenster <span class="q">(= Nom.)</span></td></tr>
          <tr><td class="case-label">Inst.</td><td class="pl">okn<span class="ending">em</span></td><td class="de">mit dem Fenster</td></tr>
          <tr><td class="case-label">Lok.</td><td class="pl">o okn<span class="ending">ie</span></td><td class="de">über das Fenster</td></tr>
          <tr><td class="case-label">Vok.</td><td class="pl">okn<span class="ending">o</span>!</td><td class="de">Fenster! <span class="q">(= Nom.)</span></td></tr>
        </tbody>
      </table>
    </div>

    <div class="endings-summary">
      <h4>Endungen Neutrum Singular</h4>
      <div class="endings-list">
        <span class="ending-chip">-o / -a / -u / -o / -em / -ie / -o</span>
      </div>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "Neutrum bleibt sich treu"</div>
      <div class="mnemonic-text">
        Im Neutrum sind <strong>Nominativ = Akkusativ = Vokativ</strong> immer gleich (Endung <em>-o</em>). Du kannst dir merken: <strong>"Sachen sind passiv — sie ändern sich nicht beim Anschauen oder Anrufen."</strong> Nur Genitiv, Dativ, Instrumental und Lokativ haben eigene Formen.
      </div>
    </div>

    <div class="compare-de">
      <div class="compare-de-label">↔ Vergleich mit Deutsch</div>
      Genau wie im Deutschen: <em>das Fenster</em> (Nom.) = <em>das Fenster</em> (Akk.). Beim Sächlichen sind beide Formen identisch — in beiden Sprachen.
    </div>

  </div>
</div>

<!-- ========== PLURAL-EINFÜHRUNG ========== -->
<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Plural — die Kurzform <small>für später</small></h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="intro-card">
      Plural ist im Polnischen ein eigenes Thema (mit eigener Tücke: belebte männliche Personen haben sogar eine eigene Form). Hier nur die wichtigsten <strong>Nominativ-Plural-Endungen</strong> für den Anfang:
    </div>

    <div class="table-wrap">
      <div class="table-title">Plural-Bildung im Nominativ</div>
      <table class="gtab">
        <thead><tr><th>Geschlecht</th><th>Sg → Pl</th><th>Beispiel</th></tr></thead>
        <tbody>
          <tr>
            <td><span class="gender-pill gp-m">M</span> Sache</td>
            <td><strong>-y / -i / -e</strong></td>
            <td class="pl">hotel → hotele</td>
          </tr>
          <tr>
            <td><span class="gender-pill gp-m">M</span> Person</td>
            <td><strong>-owie / -i</strong></td>
            <td class="pl">pan → panowie</td>
          </tr>
          <tr>
            <td><span class="gender-pill gp-f">F</span></td>
            <td><strong>-y / -i / -e</strong></td>
            <td class="pl">kobieta → kobiety</td>
          </tr>
          <tr>
            <td><span class="gender-pill gp-n">N</span></td>
            <td><strong>-a</strong></td>
            <td class="pl">okno → okna</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="tip">
      Konzentriere dich für die Reise zuerst auf den <strong>Singular</strong>. Plural kommt, wenn die Singular-Endungen sitzen — sonst Überforderung.
    </div>

  </div>
</div>

<!-- ========== ÜBERSICHT ALLER ENDUNGEN ========== -->
<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Spickzettel — alle Endungen auf einen Blick</h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="table-wrap">
      <div class="table-title">Alle Singular-Endungen <small>· schnelle Referenz</small></div>
      <table class="gtab">
        <thead><tr><th>Fall</th><th><span class="gender-pill gp-m">M</span></th><th><span class="gender-pill gp-f">F</span></th><th><span class="gender-pill gp-n">N</span></th></tr></thead>
        <tbody>
          <tr><td class="case-label">Nom.</td><td class="pl">—</td><td class="pl">-a</td><td class="pl">-o/-e</td></tr>
          <tr><td class="case-label">Gen.</td><td class="pl">-u/-a</td><td class="pl">-y/-i</td><td class="pl">-a</td></tr>
          <tr><td class="case-label">Dat.</td><td class="pl">-owi</td><td class="pl">-ie</td><td class="pl">-u</td></tr>
          <tr><td class="case-label">Akk.</td><td class="pl">— / -a*</td><td class="pl">-ę</td><td class="pl">-o/-e</td></tr>
          <tr><td class="case-label">Inst.</td><td class="pl">-em</td><td class="pl">-ą</td><td class="pl">-em</td></tr>
          <tr><td class="case-label">Lok.</td><td class="pl">-e/-u</td><td class="pl">-ie</td><td class="pl">-ie/-u</td></tr>
          <tr><td class="case-label">Vok.</td><td class="pl">-e/-u</td><td class="pl">-o</td><td class="pl">-o/-e</td></tr>
        </tbody>
      </table>
    </div>
    <div class="tip">* M-Akkusativ: belebt → wie Genitiv (-a), unbelebt → wie Nominativ (—)</div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Die "ą-Frage" als Schlüssel</div>
      <div class="mnemonic-text">
        Hörst du am Wortende ein <strong>ą</strong>? Dann ist es entweder:<br/>
        • feminin Instrumental (<em>z żoną</em>)<br/>
        • oder 3. Person Plural Verb (<em>idą</em>)<br/>
        Das <strong>ą</strong> ist ein starkes Signal beim Zuhören.
      </div>
    </div>

  </div>
</div>
`;

// =====================================================
// 3) VERBEN — Präsens und Präteritum
// =====================================================
CONTENT.verbs = `
<div class="intro-card">
  Polnische Verben haben im <strong>Präsens vier Konjugationsklassen</strong>. Klingt viel, ist aber gut sortiert: an den Endungen der 1. und 2. Person Singular erkennst du sofort, zu welcher Klasse das Verb gehört. Das <strong>Präteritum</strong> ist überraschend einfach — eine einzige Bildungsregel für fast alle Verben.
</div>

<div class="compare-de">
  <div class="compare-de-label">↔ Vergleich mit Deutsch</div>
  Im Polnischen lässt man das <strong>Personalpronomen meist weg</strong>: nicht "ich gehe", sondern einfach <em>idę</em> — die Endung sagt schon, wer gemeint ist. Wie im Lateinischen oder Italienischen.
</div>

<!-- ========== PRÄSENS — KLASSEN ========== -->
<div class="accordion open">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Präsens — die 4 Konjugationsklassen</h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="intro-card">
      Die Klasse erkennst du an der <strong>1. Person (ich-Form)</strong> und der <strong>2. Person (du-Form)</strong>:
    </div>

    <div class="table-wrap">
      <div class="table-title">Übersicht der 4 Klassen</div>
      <table class="gtab">
        <thead><tr><th>Klasse</th><th>ich · ty</th><th>Beispielverb</th></tr></thead>
        <tbody>
          <tr><td class="case-label">I</td><td class="pl"><strong>-ę / -esz</strong></td><td class="pl">pisać (schreiben)</td></tr>
          <tr><td class="case-label">II</td><td class="pl"><strong>-ę / -isz/-ysz</strong></td><td class="pl">mówić (sprechen)</td></tr>
          <tr><td class="case-label">III</td><td class="pl"><strong>-am / -asz</strong></td><td class="pl">mieszkać (wohnen)</td></tr>
          <tr><td class="case-label">IV</td><td class="pl"><strong>-em / -esz</strong></td><td class="pl">jeść (essen)</td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — die "AM-EM-Ę" Tür</div>
      <div class="mnemonic-text">
        Die <strong>ich-Form</strong> in allen 4 Klassen endet auf: <strong>-ę, -ę, -am, -em</strong>. Sprich's wie ein kurzes Lied: <em>"ę-ę-am-em"</em> — die vier Türen ins Polnische. Mit diesen vier Tönen kannst du jede ich-Form bilden.
      </div>
    </div>

    <!-- KLASSE I -->
    <div class="table-wrap">
      <div class="table-title">Klasse I — pisać <small>· schreiben</small></div>
      <table class="gtab">
        <thead><tr><th>Person</th><th>Form</th><th>Deutsch</th></tr></thead>
        <tbody>
          <tr><td class="case-label">ja</td><td class="pl">pisz<span class="ending">ę</span></td><td class="de">ich schreibe</td></tr>
          <tr><td class="case-label">ty</td><td class="pl">pisz<span class="ending">esz</span></td><td class="de">du schreibst</td></tr>
          <tr><td class="case-label">on/ona</td><td class="pl">pisz<span class="ending">e</span></td><td class="de">er/sie schreibt</td></tr>
          <tr><td class="case-label">my</td><td class="pl">pisz<span class="ending">emy</span></td><td class="de">wir schreiben</td></tr>
          <tr><td class="case-label">wy</td><td class="pl">pisz<span class="ending">ecie</span></td><td class="de">ihr schreibt</td></tr>
          <tr><td class="case-label">oni/one</td><td class="pl">pisz<span class="ending">ą</span></td><td class="de">sie schreiben</td></tr>
        </tbody>
      </table>
    </div>

    <!-- KLASSE II -->
    <div class="table-wrap">
      <div class="table-title">Klasse II — mówić <small>· sprechen</small></div>
      <table class="gtab">
        <thead><tr><th>Person</th><th>Form</th><th>Deutsch</th></tr></thead>
        <tbody>
          <tr><td class="case-label">ja</td><td class="pl">mów<span class="ending">ię</span></td><td class="de">ich spreche</td></tr>
          <tr><td class="case-label">ty</td><td class="pl">mów<span class="ending">isz</span></td><td class="de">du sprichst</td></tr>
          <tr><td class="case-label">on/ona</td><td class="pl">mów<span class="ending">i</span></td><td class="de">er/sie spricht</td></tr>
          <tr><td class="case-label">my</td><td class="pl">mów<span class="ending">imy</span></td><td class="de">wir sprechen</td></tr>
          <tr><td class="case-label">wy</td><td class="pl">mów<span class="ending">icie</span></td><td class="de">ihr sprecht</td></tr>
          <tr><td class="case-label">oni/one</td><td class="pl">mów<span class="ending">ią</span></td><td class="de">sie sprechen</td></tr>
        </tbody>
      </table>
    </div>

    <!-- KLASSE III -->
    <div class="table-wrap">
      <div class="table-title">Klasse III — mieszkać <small>· wohnen</small></div>
      <table class="gtab">
        <thead><tr><th>Person</th><th>Form</th><th>Deutsch</th></tr></thead>
        <tbody>
          <tr><td class="case-label">ja</td><td class="pl">mieszk<span class="ending">am</span></td><td class="de">ich wohne</td></tr>
          <tr><td class="case-label">ty</td><td class="pl">mieszk<span class="ending">asz</span></td><td class="de">du wohnst</td></tr>
          <tr><td class="case-label">on/ona</td><td class="pl">mieszk<span class="ending">a</span></td><td class="de">er/sie wohnt</td></tr>
          <tr><td class="case-label">my</td><td class="pl">mieszk<span class="ending">amy</span></td><td class="de">wir wohnen</td></tr>
          <tr><td class="case-label">wy</td><td class="pl">mieszk<span class="ending">acie</span></td><td class="de">ihr wohnt</td></tr>
          <tr><td class="case-label">oni/one</td><td class="pl">mieszk<span class="ending">ają</span></td><td class="de">sie wohnen</td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — Klasse III ist die "freundlichste"</div>
      <div class="mnemonic-text">
        Klasse III (am/asz) ist <strong>am leichtesten</strong> für Deutsche: viele Reiseverben gehören dazu! <em>mieszkam</em> (ich wohne), <em>rozumiem</em> (ich verstehe), <em>czekam</em> (ich warte), <em>śniadam</em> (ich frühstücke), <em>pytam</em> (ich frage). Wenn du unsicher bist — versuche Klasse III, du liegst oft richtig.
      </div>
    </div>

    <!-- KLASSE IV -->
    <div class="table-wrap">
      <div class="table-title">Klasse IV — jeść <small>· essen</small></div>
      <table class="gtab">
        <thead><tr><th>Person</th><th>Form</th><th>Deutsch</th></tr></thead>
        <tbody>
          <tr><td class="case-label">ja</td><td class="pl">j<span class="ending">em</span></td><td class="de">ich esse</td></tr>
          <tr><td class="case-label">ty</td><td class="pl">j<span class="ending">esz</span></td><td class="de">du isst</td></tr>
          <tr><td class="case-label">on/ona</td><td class="pl">j<span class="ending">e</span></td><td class="de">er/sie isst</td></tr>
          <tr><td class="case-label">my</td><td class="pl">j<span class="ending">emy</span></td><td class="de">wir essen</td></tr>
          <tr><td class="case-label">wy</td><td class="pl">j<span class="ending">ecie</span></td><td class="de">ihr esst</td></tr>
          <tr><td class="case-label">oni/one</td><td class="pl">j<span class="ending">edzą</span></td><td class="de">sie essen</td></tr>
        </tbody>
      </table>
    </div>

    <div class="tip">
      Klasse IV ist klein (nur eine Handvoll Verben: <em>jeść</em> essen, <em>wiedzieć</em> wissen, <em>umieć</em> können), aber sehr häufig.
    </div>

  </div>
</div>

<!-- ========== PRÄTERITUM ========== -->
<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Präteritum — die Vergangenheit <small>einfacher als gedacht</small></h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="intro-card">
      Das polnische Präteritum hat <strong>eine einzige Bildungsregel</strong> für fast alle Verben — und ist damit <em>einfacher als das Präsens</em>. Aber: es richtet sich nach dem <strong>Geschlecht</strong> des Sprechers/Subjekts (im Singular).
    </div>

    <div class="compare-de">
      <div class="compare-de-label">↔ Vergleich mit Deutsch</div>
      <strong>Riesenunterschied:</strong> Im Polnischen sagt eine Frau "byłam" (ich war), ein Mann "byłem" (ich war). Das Geschlecht steckt im Verb! Im Deutschen ist das Verb geschlechtsneutral.
    </div>

    <div class="intro-card">
      <strong>Bildung:</strong> Nimm den Infinitiv-Stamm (ohne <em>-ć</em>) und hänge die Vergangenheits-Endung an.<br/>
      Beispiel: <em>być</em> (sein) → Stamm <em>by-</em> → <em>był</em> (er war), <em>była</em> (sie war), <em>było</em> (es war).
    </div>

    <div class="table-wrap">
      <div class="table-title">być im Präteritum <small>· ich war, du warst …</small></div>
      <table class="gtab">
        <thead><tr><th>Person</th><th>Maskulin</th><th>Feminin</th></tr></thead>
        <tbody>
          <tr><td class="case-label">ja</td><td class="pl">był<span class="ending">em</span></td><td class="pl">był<span class="ending">am</span></td></tr>
          <tr><td class="case-label">ty</td><td class="pl">był<span class="ending">eś</span></td><td class="pl">był<span class="ending">aś</span></td></tr>
          <tr><td class="case-label">on/ona</td><td class="pl">był</td><td class="pl">był<span class="ending">a</span></td></tr>
          <tr><td class="case-label">my</td><td class="pl">był<span class="ending">iśmy</span></td><td class="pl">był<span class="ending">yśmy</span></td></tr>
          <tr><td class="case-label">wy</td><td class="pl">był<span class="ending">iście</span></td><td class="pl">był<span class="ending">yście</span></td></tr>
          <tr><td class="case-label">oni/one</td><td class="pl">był<span class="ending">i</span></td><td class="pl">był<span class="ending">y</span></td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "EM für IHN, AM für SIE"</div>
      <div class="mnemonic-text">
        Die ich-Form für Männer endet auf <strong>-em</strong>: <em>byłem, miałem, robiłem</em>.<br/>
        Die ich-Form für Frauen endet auf <strong>-am</strong>: <em>byłam, miałam, robiłam</em>.<br/>
        <strong>Merksatz:</strong> "Männer hatten <em>em</em>otionen, Frauen hatten <em>am</em>orelle Stimmungen." Du als Marco sagst also immer <em>-em</em>.
      </div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Byłem</strong> wczoraj w restauracji.</div>
      <div class="ex-de"><strong>Ich war</strong> gestern im Restaurant. (M)</div>
      <div class="ex-grammar">Präteritum · masculin</div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Miałem</strong> dobry dzień.</div>
      <div class="ex-de"><strong>Ich hatte</strong> einen guten Tag. (M)</div>
      <div class="ex-grammar">Präteritum von "mieć"</div>
    </div>

    <div class="table-wrap">
      <div class="table-title">mieszkać im Präteritum <small>· wohnen</small></div>
      <table class="gtab">
        <thead><tr><th>Person</th><th>Maskulin</th><th>Feminin</th></tr></thead>
        <tbody>
          <tr><td class="case-label">ja</td><td class="pl">mieszkał<span class="ending">em</span></td><td class="pl">mieszkał<span class="ending">am</span></td></tr>
          <tr><td class="case-label">ty</td><td class="pl">mieszkał<span class="ending">eś</span></td><td class="pl">mieszkał<span class="ending">aś</span></td></tr>
          <tr><td class="case-label">on/ona</td><td class="pl">mieszkał</td><td class="pl">mieszkał<span class="ending">a</span></td></tr>
        </tbody>
      </table>
    </div>

    <div class="endings-summary">
      <h4>Präteritum-Endungen — Stammergänzung</h4>
      <div class="endings-list">
        <span class="ending-chip">M: -łem / -łeś / -ł / -liśmy / -liście / -li</span>
        <span class="ending-chip">F: -łam / -łaś / -ła / -łyśmy / -łyście / -ły</span>
      </div>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — das "Ł" ist der Vergangenheits-Stempel</div>
      <div class="mnemonic-text">
        Wenn du irgendwo ein <strong>ł</strong> im Verb siehst, denke sofort: <em>Vergangenheit!</em> Das ł ist wie ein kleiner Zeit-Stempel: <em>był, miał, robił, mieszkał, jadł, mówił</em>. Im Präsens fehlt das ł.
      </div>
    </div>

  </div>
</div>

<!-- ========== ASPEKT (kurz erklärt) ========== -->
<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Aspekt — die polnische Eigenheit <small>vollendet vs. unvollendet</small></h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="intro-card">
      Polnische Verben kommen meist in <strong>Paaren</strong>: ein <em>unvollendetes</em> (was läuft / wiederholt sich) und ein <em>vollendetes</em> (was einmalig abgeschlossen ist). Beide werden anders konjugiert.
    </div>

    <div class="table-wrap">
      <div class="table-title">Aspekt-Paare · Reise-Beispiele</div>
      <table class="gtab">
        <thead><tr><th>Bedeutung</th><th>Unvollendet</th><th>Vollendet</th></tr></thead>
        <tbody>
          <tr><td class="de">kaufen</td><td class="pl">kupować</td><td class="pl">kupić</td></tr>
          <tr><td class="de">essen</td><td class="pl">jeść</td><td class="pl">zjeść</td></tr>
          <tr><td class="de">trinken</td><td class="pl">pić</td><td class="pl">wypić</td></tr>
          <tr><td class="de">lesen</td><td class="pl">czytać</td><td class="pl">przeczytać</td></tr>
          <tr><td class="de">schreiben</td><td class="pl">pisać</td><td class="pl">napisać</td></tr>
          <tr><td class="de">machen</td><td class="pl">robić</td><td class="pl">zrobić</td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "Z, Wy, Prze, Na = fertig!"</div>
      <div class="mnemonic-text">
        Die vollendete Form bekommt oft eine <strong>Vorsilbe</strong>: <em><strong>z</strong>jeść, <strong>wy</strong>pić, <strong>prze</strong>czytać, <strong>na</strong>pisać</em>. Die Vorsilbe ist wie ein <strong>"Erledigt!"-Stempel</strong> vor dem Verb. Ohne Stempel = Prozess, mit Stempel = Ergebnis.
      </div>
    </div>

    <div class="compare-de">
      <div class="compare-de-label">↔ Vergleich mit Deutsch</div>
      Im Deutschen unterscheiden wir das durch <strong>Kontext</strong>: "Ich habe gegessen" (vollendet) vs. "Ich war beim Essen" (unvollendet). Im Polnischen ist das in das Verb selbst eingebaut.
    </div>

    <div class="example-box">
      <div class="ex-pl">Wczoraj <strong>czytałem</strong> książkę.</div>
      <div class="ex-de">Gestern <strong>las ich</strong> ein Buch. (unvollendet — der Prozess)</div>
    </div>

    <div class="example-box">
      <div class="ex-pl">Wczoraj <strong>przeczytałem</strong> książkę.</div>
      <div class="ex-de">Gestern <strong>las ich ein Buch zu Ende</strong>. (vollendet — fertig!)</div>
    </div>

    <div class="tip">
      Für die Reise reicht es, das Konzept zu <em>erkennen</em>. Aktiv produzieren kommt mit der Zeit. Im Zweifel: nimm die unvollendete Form — sie ist die "normale".
    </div>

  </div>
</div>
`;

// =====================================================
// 4) SONDERVERBEN
// =====================================================
CONTENT.irregular = `
<div class="intro-card">
  Diese fünf Verben hörst und brauchst du <strong>ständig</strong>. Sie sind unregelmäßig, aber wenn du sie sicher beherrschst, kommst du in Polen weit. Lerne sie wie eine Hymne — laut, oft, mit Rhythmus.
</div>

<!-- BYĆ -->
<div class="accordion open">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>być <small>· sein — das wichtigste Verb</small></h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="table-wrap">
      <div class="table-title">być — Präsens</div>
      <table class="gtab">
        <thead><tr><th>Person</th><th>Form</th><th>Deutsch</th></tr></thead>
        <tbody>
          <tr><td class="case-label">ja</td><td class="pl">jest<span class="ending">em</span></td><td class="de">ich bin</td></tr>
          <tr><td class="case-label">ty</td><td class="pl">jest<span class="ending">eś</span></td><td class="de">du bist</td></tr>
          <tr><td class="case-label">on/ona/ono</td><td class="pl">jest</td><td class="de">er/sie/es ist</td></tr>
          <tr><td class="case-label">my</td><td class="pl">jest<span class="ending">eśmy</span></td><td class="de">wir sind</td></tr>
          <tr><td class="case-label">wy</td><td class="pl">jest<span class="ending">eście</span></td><td class="de">ihr seid</td></tr>
          <tr><td class="case-label">oni/one</td><td class="pl">są</td><td class="de">sie sind</td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "Jestem-Jesteś-Jest"</div>
      <div class="mnemonic-text">
        Die drei wichtigsten Singularformen sind nah verwandt mit Englisch: <em>jest</em> klingt fast wie "is(t)". Merksatz: <strong>"Ich bin Jestem"</strong> — denk an "I am Jestem" (mein Name).
      </div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Jestem</strong> z Niemiec.</div>
      <div class="ex-de">Ich bin aus Deutschland.</div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Jesteśmy</strong> w Polsce.</div>
      <div class="ex-de">Wir sind in Polen.</div>
    </div>

    <div class="tip">
      Beachte: Nach <em>jestem</em> kommt für Beruf/Nationalität der <strong>Instrumental</strong>! <em>Jestem Niemcem</em> (Ich bin Deutscher), <em>Jestem turystą</em> (Ich bin Tourist).
    </div>

  </div>
</div>

<!-- MIEĆ -->
<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>mieć <small>· haben</small></h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="table-wrap">
      <div class="table-title">mieć — Präsens <small>· Klasse III</small></div>
      <table class="gtab">
        <thead><tr><th>Person</th><th>Form</th><th>Deutsch</th></tr></thead>
        <tbody>
          <tr><td class="case-label">ja</td><td class="pl">m<span class="ending">am</span></td><td class="de">ich habe</td></tr>
          <tr><td class="case-label">ty</td><td class="pl">m<span class="ending">asz</span></td><td class="de">du hast</td></tr>
          <tr><td class="case-label">on/ona</td><td class="pl">m<span class="ending">a</span></td><td class="de">er/sie hat</td></tr>
          <tr><td class="case-label">my</td><td class="pl">m<span class="ending">amy</span></td><td class="de">wir haben</td></tr>
          <tr><td class="case-label">wy</td><td class="pl">m<span class="ending">acie</span></td><td class="de">ihr habt</td></tr>
          <tr><td class="case-label">oni/one</td><td class="pl">m<span class="ending">ają</span></td><td class="de">sie haben</td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "Mama mama"</div>
      <div class="mnemonic-text">
        <em>mam, masz, ma, mamy, macie, mają</em> — klingt wie ein <strong>Kinderlied über die Mama</strong>. Eine Mutter "hat" (mam) ihr Kind. Einmal mit Rhythmus gesungen, sitzt das Verb für immer.
      </div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Mam</strong> rezerwację.</div>
      <div class="ex-de">Ich habe eine Reservierung.</div>
    </div>

    <div class="example-box">
      <div class="ex-pl">Czy <strong>masz</strong> chwilę?</div>
      <div class="ex-de">Hast du einen Moment?</div>
    </div>

    <div class="tip">
      <strong>Nie ma</strong> heißt "es gibt nicht" oder "ist nicht da". Sehr häufig: <em>nie ma problemu</em> (kein Problem), <em>nie ma kawy</em> (es gibt keinen Kaffee).
    </div>

  </div>
</div>

<!-- IŚĆ -->
<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>iść <small>· gehen (zu Fuß)</small></h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="table-wrap">
      <div class="table-title">iść — Präsens</div>
      <table class="gtab">
        <thead><tr><th>Person</th><th>Form</th><th>Deutsch</th></tr></thead>
        <tbody>
          <tr><td class="case-label">ja</td><td class="pl">id<span class="ending">ę</span></td><td class="de">ich gehe</td></tr>
          <tr><td class="case-label">ty</td><td class="pl">idzi<span class="ending">esz</span></td><td class="de">du gehst</td></tr>
          <tr><td class="case-label">on/ona</td><td class="pl">idzi<span class="ending">e</span></td><td class="de">er/sie geht</td></tr>
          <tr><td class="case-label">my</td><td class="pl">idzi<span class="ending">emy</span></td><td class="de">wir gehen</td></tr>
          <tr><td class="case-label">wy</td><td class="pl">idzi<span class="ending">ecie</span></td><td class="de">ihr geht</td></tr>
          <tr><td class="case-label">oni/one</td><td class="pl">id<span class="ending">ą</span></td><td class="de">sie gehen</td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "I-de-mu-mente"</div>
      <div class="mnemonic-text">
        <em>idę</em> klingt wie das deutsche "<strong>i geh</strong>" (bairisch). Beim Hören merken: <em>idę = i' geh!</em><br/>
        Für "fahren" benutzt man <strong>jechać</strong> (jadę, jedziesz...). Faustregel: <em>Beine = iść, Räder = jechać.</em>
      </div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Idę</strong> do hotelu.</div>
      <div class="ex-de">Ich gehe zum Hotel.</div>
    </div>

    <div class="compare-de">
      <div class="compare-de-label">↔ Vergleich mit Deutsch</div>
      Im Deutschen sagen wir "ich gehe nach Polen" auch wenn wir fliegen. Im Polnischen <strong>unbedingt</strong> trennen: <em>idę</em> = zu Fuß, <em>jadę</em> = mit Fahrzeug. <em>"Jadę do Polski"</em> (Ich fahre nach Polen).
    </div>

  </div>
</div>

<!-- CHCIEĆ -->
<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>chcieć <small>· wollen</small></h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="table-wrap">
      <div class="table-title">chcieć — Präsens</div>
      <table class="gtab">
        <thead><tr><th>Person</th><th>Form</th><th>Deutsch</th></tr></thead>
        <tbody>
          <tr><td class="case-label">ja</td><td class="pl">chc<span class="ending">ę</span></td><td class="de">ich will</td></tr>
          <tr><td class="case-label">ty</td><td class="pl">chc<span class="ending">esz</span></td><td class="de">du willst</td></tr>
          <tr><td class="case-label">on/ona</td><td class="pl">chc<span class="ending">e</span></td><td class="de">er/sie will</td></tr>
          <tr><td class="case-label">my</td><td class="pl">chc<span class="ending">emy</span></td><td class="de">wir wollen</td></tr>
          <tr><td class="case-label">wy</td><td class="pl">chc<span class="ending">ecie</span></td><td class="de">ihr wollt</td></tr>
          <tr><td class="case-label">oni/one</td><td class="pl">chc<span class="ending">ą</span></td><td class="de">sie wollen</td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "Chce mi się"</div>
      <div class="mnemonic-text">
        <em>chcę</em> wird wie <strong>"chzä"</strong> ausgesprochen — als müsstest du niesen. Merke: <strong>"Ich nies-chce."</strong> Häufige Frage: <em>"Co chcesz?"</em> (Was willst du?) — du hörst das in jedem Restaurant.
      </div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Chcę</strong> kawę.</div>
      <div class="ex-de">Ich will einen Kaffee.</div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Chciałbym</strong> rezerwować pokój.</div>
      <div class="ex-de">Ich möchte ein Zimmer reservieren.</div>
      <div class="ex-grammar">höflicher Konditional</div>
    </div>

    <div class="tip">
      Höflicher und in Polen viel verwendet: <em>chciałbym</em> (M) / <em>chciałabym</em> (F) — "ich möchte". Sehr nützlich an Theke und Rezeption.
    </div>

  </div>
</div>

<!-- MÓC -->
<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>móc <small>· können</small></h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="table-wrap">
      <div class="table-title">móc — Präsens</div>
      <table class="gtab">
        <thead><tr><th>Person</th><th>Form</th><th>Deutsch</th></tr></thead>
        <tbody>
          <tr><td class="case-label">ja</td><td class="pl">mog<span class="ending">ę</span></td><td class="de">ich kann</td></tr>
          <tr><td class="case-label">ty</td><td class="pl">moż<span class="ending">esz</span></td><td class="de">du kannst</td></tr>
          <tr><td class="case-label">on/ona</td><td class="pl">moż<span class="ending">e</span></td><td class="de">er/sie kann</td></tr>
          <tr><td class="case-label">my</td><td class="pl">moż<span class="ending">emy</span></td><td class="de">wir können</td></tr>
          <tr><td class="case-label">wy</td><td class="pl">moż<span class="ending">ecie</span></td><td class="de">ihr könnt</td></tr>
          <tr><td class="case-label">oni/one</td><td class="pl">mog<span class="ending">ą</span></td><td class="de">sie können</td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "g→ż" Konsonanten-Wechsel</div>
      <div class="mnemonic-text">
        Beachte den <strong>Stammwechsel g ↔ ż</strong>: <em>mogę</em> (ich kann) aber <em>możesz</em> (du kannst). Solche Wechsel sind im Polnischen häufig. Merke: <strong>ich/sie behalten das harte g, die anderen Personen kriegen das weiche ż.</strong> Ein typisch polnisches Muster.
      </div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Czy mogę</strong> zapłacić kartą?</div>
      <div class="ex-de">Kann ich mit Karte zahlen?</div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Czy może pan</strong> powtórzyć?</div>
      <div class="ex-de">Können Sie das wiederholen? (zu Mann, höflich)</div>
    </div>

    <div class="tip">
      <strong>Höflichkeitsform:</strong> In Polen sagst du nicht "Sie" wie im Deutschen — du redest den Menschen mit <em>pan</em> (Herr) / <em>pani</em> (Frau) und 3. Person an: <em>"Czy pan może...?"</em> (Können Sie / wörtlich: kann der Herr...?).
    </div>

  </div>
</div>
`;

// =====================================================
// 5) PRONOMEN
// =====================================================
CONTENT.pronouns = `
<div class="intro-card">
  Personalpronomen werden im Polnischen <strong>meist weggelassen</strong> — die Verbform sagt schon, wer gemeint ist. Aber wenn du sie betonen oder ihre <em>Fälle</em> verwenden willst, brauchst du diese Tabelle.
</div>

<div class="compare-de">
  <div class="compare-de-label">↔ Vergleich mit Deutsch</div>
  Im Deutschen "ich gehe" — im Polnischen reicht <em>idę</em>. Erst wenn du betonen willst <strong>"ICH gehe (nicht du)"</strong>, sagst du <em>ja idę</em>. Wie das italienische "io".
</div>

<div class="accordion open">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Personalpronomen — die Grundform</h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="table-wrap">
      <div class="table-title">Personalpronomen Nominativ</div>
      <table class="gtab">
        <thead><tr><th>Polnisch</th><th>Deutsch</th><th>Anmerkung</th></tr></thead>
        <tbody>
          <tr><td class="pl">ja</td><td class="de">ich</td><td class="q">[ja]</td></tr>
          <tr><td class="pl">ty</td><td class="de">du</td><td class="q">[ty]</td></tr>
          <tr><td class="pl">on</td><td class="de">er</td><td class="q">[on]</td></tr>
          <tr><td class="pl">ona</td><td class="de">sie</td><td class="q">[ona]</td></tr>
          <tr><td class="pl">ono</td><td class="de">es</td><td class="q">selten benutzt</td></tr>
          <tr><td class="pl">my</td><td class="de">wir</td><td class="q">[my]</td></tr>
          <tr><td class="pl">wy</td><td class="de">ihr</td><td class="q">[wy]</td></tr>
          <tr><td class="pl">oni</td><td class="de">sie (Männer/gemischt)</td><td class="q">[oni]</td></tr>
          <tr><td class="pl">one</td><td class="de">sie (alle anderen)</td><td class="q">[one]</td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — oni vs. one</div>
      <div class="mnemonic-text">
        <strong>oni</strong> = mindestens <em>ein</em> Mann dabei (auch in einer Gruppe). <strong>one</strong> = nur Frauen oder Sachen. Merke: <em>oni</em> hat das <strong>i</strong> wie "ich, ein Mann!" — <em>one</em> hat das <strong>e</strong> wie "elles" (französisch für "sie/Frauen").
      </div>
    </div>

  </div>
</div>

<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Pronomen in Fällen — die häufigsten Formen</h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="intro-card">
      Hier die wichtigsten Pronomen-Formen im Akkusativ und Dativ — du brauchst sie ständig.
    </div>

    <div class="table-wrap">
      <div class="table-title">"ich" / "du" in allen Fällen</div>
      <table class="gtab">
        <thead><tr><th>Fall</th><th>ich</th><th>du</th></tr></thead>
        <tbody>
          <tr><td class="case-label">Nom.</td><td class="pl">ja</td><td class="pl">ty</td></tr>
          <tr><td class="case-label">Gen.</td><td class="pl">mnie</td><td class="pl">ciebie / cię</td></tr>
          <tr><td class="case-label">Dat.</td><td class="pl">mi / mnie</td><td class="pl">ci / tobie</td></tr>
          <tr><td class="case-label">Akk.</td><td class="pl">mnie</td><td class="pl">ciebie / cię</td></tr>
          <tr><td class="case-label">Inst.</td><td class="pl">mną</td><td class="pl">tobą</td></tr>
          <tr><td class="case-label">Lok.</td><td class="pl">o mnie</td><td class="pl">o tobie</td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "mi vs. mnie"</div>
      <div class="mnemonic-text">
        <strong>mi</strong> = unbetonte Kurzform (im Satz versteckt): <em>Daj mi to.</em> (Gib mir das.)<br/>
        <strong>mnie</strong> = betonte Langform (am Satzanfang oder mit Nachdruck): <em>Mnie to nie interesuje.</em> (MICH interessiert das nicht.)<br/>
        Wie deutsch "mich" vs. "mir" — beide möglich, je nach Position.
      </div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Mam dla ciebie</strong> prezent.</div>
      <div class="ex-de"><strong>Ich habe für dich</strong> ein Geschenk.</div>
      <div class="ex-grammar">Genitiv nach "dla"</div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Pomóż mi</strong>, proszę.</div>
      <div class="ex-de">Hilf <strong>mir</strong>, bitte.</div>
      <div class="ex-grammar">Dativ</div>
    </div>

  </div>
</div>

<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Possessivpronomen — mein, dein, sein</h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="intro-card">
      Possessivpronomen passen sich an Geschlecht und Fall des Bezugsworts an — wie Adjektive.
    </div>

    <div class="table-wrap">
      <div class="table-title">mein / dein / unser im Nominativ</div>
      <table class="gtab">
        <thead><tr><th>Bezugswort</th><th>mein</th><th>dein</th><th>unser</th></tr></thead>
        <tbody>
          <tr><td><span class="gender-pill gp-m">M</span></td><td class="pl">mój</td><td class="pl">twój</td><td class="pl">nasz</td></tr>
          <tr><td><span class="gender-pill gp-f">F</span></td><td class="pl">moja</td><td class="pl">twoja</td><td class="pl">nasza</td></tr>
          <tr><td><span class="gender-pill gp-n">N</span></td><td class="pl">moje</td><td class="pl">twoje</td><td class="pl">nasze</td></tr>
        </tbody>
      </table>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "Mój-moja-moje"</div>
      <div class="mnemonic-text">
        Die drei Formen folgen demselben Muster wie das Geschlecht: <strong>m</strong>ó<strong>j</strong> (Mann), <strong>moja</strong> (Frau, mit -a), <strong>moje</strong> (Neutrum, mit -e). Singen wie ein Vers: <em>"mój-moja-moje, twój-twoja-twoje"</em>.
      </div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Mój</strong> hotel jest blisko.</div>
      <div class="ex-de"><strong>Mein</strong> Hotel ist in der Nähe.</div>
      <div class="ex-grammar">M: hotel → mój</div>
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>Moja</strong> żona jest Polką.</div>
      <div class="ex-de"><strong>Meine</strong> Frau ist Polin.</div>
      <div class="ex-grammar">F: żona → moja</div>
    </div>

    <div class="tip">
      <strong>jego, jej, ich</strong> = sein, ihr, ihr (Plural) — diese drei ändern sich <em>nie</em>, egal welcher Fall oder welches Geschlecht. Eine seltene Erleichterung!
    </div>

  </div>
</div>
`;

// =====================================================
// 6) AUSSPRACHE
// =====================================================
CONTENT.pronunciation = `
<div class="intro-card">
  Polnisch wirkt geschrieben einschüchternd — aber: die Aussprache ist <strong>extrem regelmäßig</strong>. Jeder Buchstabe klingt immer gleich. Anders als Englisch oder Französisch. Wenn du diese Tabelle kannst, kannst du jedes polnische Wort lesen.
</div>

<div class="compare-de">
  <div class="compare-de-label">↔ Vergleich mit Deutsch</div>
  Polnisch ist <strong>phonetisch</strong> — wie es geschrieben wird, wird es gesprochen. Im Deutschen hat ein "v" mal den Klang [f] (Vater), mal [w] (Vase). Im Polnischen nie: <em>w</em> ist immer [w].
</div>

<div class="accordion open">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Die berühmten Sonderzeichen — diakritische Buchstaben</h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="table-wrap">
      <div class="table-title">Buchstaben mit Strich, Punkt, Hut, Schwänzchen</div>
      <div style="padding: 6px 16px;">
        <div class="pron-row">
          <div class="pron-letter">ą</div>
          <div class="pron-sound">[on/om]</div>
          <div class="pron-example">nasaliert wie französisches "on" · <strong>są</strong> [son] = sind</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">ę</div>
          <div class="pron-sound">[en/em]</div>
          <div class="pron-example">nasaliert wie franz. "in" · <strong>imię</strong> [imje] = Name</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">ć</div>
          <div class="pron-sound">[tsch]</div>
          <div class="pron-example">weiches tsch · <strong>być</strong> [bytsch] = sein</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">ń</div>
          <div class="pron-sound">[nj]</div>
          <div class="pron-example">wie spanisches ñ · <strong>dzień</strong> [djenj] = Tag</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">ś</div>
          <div class="pron-sound">[ßj]</div>
          <div class="pron-example">weiches s · <strong>jest</strong> aber <strong>sześć</strong> [scheschtsch] = sechs</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">ź</div>
          <div class="pron-sound">[sj]</div>
          <div class="pron-example">weiches z · <strong>źle</strong> [sjle] = schlecht</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">ż</div>
          <div class="pron-sound">[sch]</div>
          <div class="pron-example">stimmhaftes sch · <strong>żona</strong> [schona] = Ehefrau</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">ł</div>
          <div class="pron-sound">[w/u]</div>
          <div class="pron-example">englisches w · <strong>były</strong> [bywy] = waren</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">ó</div>
          <div class="pron-sound">[u]</div>
          <div class="pron-example">wie deutsches u · <strong>mój</strong> [muj] = mein</div>
        </div>
      </div>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "ł ist kein L"</div>
      <div class="mnemonic-text">
        Das durchgestrichene <strong>ł</strong> ist KEIN L — es ist ein englisches <strong>W</strong>! <em>Wałęsa</em> = "Wawensa", nicht "Walensa". Merke dir das mit dem polnischen Schauspieler-Vornamen <strong>Paweł</strong> (= "Pawew"). Das normale L ohne Strich klingt wie im Deutschen.
      </div>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — die "weichen Geschwister"</div>
      <div class="mnemonic-text">
        <strong>ć, ń, ś, ź</strong> tragen alle einen <em>Strich oben drauf</em> — das ist der Polens "Weichmacher". Sie klingen wie ihre Verwandten ohne Strich, aber <em>weicher, mit ja/je-Beigeschmack</em>. Merke: <strong>"Punkt oder Strich oben = weich gesprochen."</strong>
      </div>
    </div>

  </div>
</div>

<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Buchstaben-Kombinationen — die Zischlaute</h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="intro-card">
      Polnisch liebt Konsonanten-Kombinationen. Diese hier <strong>sehen schwer aus, sind aber alle einfach lesbar</strong>, wenn du die Paare kennst:
    </div>

    <div class="table-wrap">
      <div class="table-title">Zischlaut-Kombinationen</div>
      <div style="padding: 6px 16px;">
        <div class="pron-row">
          <div class="pron-letter">cz</div>
          <div class="pron-sound">[tsch]</div>
          <div class="pron-example">hartes tsch · <strong>czas</strong> [tschas] = Zeit</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">sz</div>
          <div class="pron-sound">[sch]</div>
          <div class="pron-example">hartes sch · <strong>szkoła</strong> [schkowa] = Schule</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">rz</div>
          <div class="pron-sound">[sch]</div>
          <div class="pron-example">wie ż · <strong>rzeka</strong> [scheka] = Fluss</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">ch</div>
          <div class="pron-sound">[ch]</div>
          <div class="pron-example">wie deutsches ch (in "Bach") · <strong>chleb</strong> [chleb] = Brot</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">dz</div>
          <div class="pron-sound">[ds]</div>
          <div class="pron-example">stimmhaftes z · <strong>bardzo</strong> [bardso] = sehr</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">dzi</div>
          <div class="pron-sound">[dj]</div>
          <div class="pron-example">weiches dj · <strong>dziękuję</strong> [djenkuje] = danke</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">dż</div>
          <div class="pron-sound">[dsch]</div>
          <div class="pron-example">wie englisches "j" · <strong>dżem</strong> [dschem] = Marmelade</div>
        </div>
      </div>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Eselsbrücke — "cz/sz/rz" sind alle Zisch-Geschwister"</div>
      <div class="mnemonic-text">
        Drei wichtige Paare zum Auswendiglernen:<br/>
        <strong>cz = tsch</strong> (hartes tsch, wie Tscheche)<br/>
        <strong>sz = sch</strong> (hartes sch, wie Schule)<br/>
        <strong>rz = sch</strong> (weicheres sch, gleicher Klang wie ż)<br/>
        Merke: das <strong>z</strong> hinter cz/sz/rz ist immer das "Zischmittel".
      </div>
    </div>

  </div>
</div>

<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Vokale & einfache Konsonanten — Schnellüberblick</h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="intro-card">
      Polnische Vokale sind <strong>kurz und klar</strong>. Keine Umlaute, keine Längen, keine Doppellaute. Sehr italienisch.
    </div>

    <div class="table-wrap">
      <div class="table-title">Vokale & wichtige Konsonanten</div>
      <div style="padding: 6px 16px;">
        <div class="pron-row">
          <div class="pron-letter">a, e, i, o, u, y</div>
          <div class="pron-sound">kurz, klar</div>
          <div class="pron-example">wie italienische Vokale, kurz</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">c</div>
          <div class="pron-sound">[ts]</div>
          <div class="pron-example">wie "z" im Deutschen · <strong>co</strong> [tso] = was</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">w</div>
          <div class="pron-sound">[w]</div>
          <div class="pron-example">wie deutsches "w" · <strong>woda</strong> [woda] = Wasser</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">j</div>
          <div class="pron-sound">[j]</div>
          <div class="pron-example">wie deutsches "j" · <strong>jest</strong> [jest] = ist</div>
        </div>
        <div class="pron-row">
          <div class="pron-letter">y</div>
          <div class="pron-sound">[i kurz]</div>
          <div class="pron-example">kurzes "i" · <strong>my</strong> [mi] = wir</div>
        </div>
      </div>
    </div>

    <div class="compare-de">
      <div class="compare-de-label">↔ Vergleich mit Deutsch</div>
      Polnisches <strong>c</strong> = deutsches <strong>z</strong>! <em>Cześć</em> (Hallo) liest sich "Tscheschtsch". Polnisches <strong>w</strong> = deutsches <strong>w</strong>. Aber polnisches <strong>v</strong> existiert eigentlich nicht — in eingedeutschten Wörtern selten.
    </div>

  </div>
</div>

<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Betonung — eine sehr einfache Regel</h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="intro-card">
      Polnisch betont <strong>immer die vorletzte Silbe</strong>. Punkt. Egal welches Wort, egal wie lang. Eine der einfachsten Regeln im Polnischen.
    </div>

    <div class="example-box">
      <div class="ex-pl"><strong>dzię</strong>-ku-ję</div>
      <div class="ex-de">danke — Betonung auf "dzię" (die vorletzte Silbe: -KU- ist vorletzt, also dziE-KU-je)</div>
    </div>

    <div class="example-box">
      <div class="ex-pl">dzień <strong>do</strong>-bry</div>
      <div class="ex-de">guten Tag — Betonung auf "do"</div>
    </div>

    <div class="example-box">
      <div class="ex-pl">War-<strong>sza</strong>-wa</div>
      <div class="ex-de">Warschau — Betonung auf "sza"</div>
    </div>

    <div class="mnemonic">
      <div class="mnemonic-label">💡 Merke — die "Penultima-Regel"</div>
      <div class="mnemonic-text">
        Penultima = "vorletzte". Immer die <strong>vorletzte Silbe</strong> betonen. Wenn du das automatisierst, klingst du sofort polnischer.
      </div>
    </div>

  </div>
</div>

<div class="accordion">
  <div class="accordion-head" onclick="toggleAccordion(this)">
    <h3>Reise-Wörter mit Aussprache</h3>
    <div class="accordion-icon">▼</div>
  </div>
  <div class="accordion-body">

    <div class="intro-card">
      Die 20 wichtigsten Reise-Phrasen mit phonetischer Umschrift. Lerne sie laut!
    </div>

    <div class="table-wrap">
      <div class="table-title">Top 20 Reise-Phrasen</div>
      <table class="gtab">
        <thead><tr><th>Polnisch</th><th>Aussprache</th><th>Deutsch</th></tr></thead>
        <tbody>
          <tr><td class="pl">dzień dobry</td><td class="q">djenj DO-bry</td><td class="de">guten Tag</td></tr>
          <tr><td class="pl">dobry wieczór</td><td class="q">DO-bry WJE-tschur</td><td class="de">guten Abend</td></tr>
          <tr><td class="pl">do widzenia</td><td class="q">do wi-DSE-nja</td><td class="de">auf Wiedersehen</td></tr>
          <tr><td class="pl">cześć</td><td class="q">tscheschtsch</td><td class="de">hallo / tschüss</td></tr>
          <tr><td class="pl">dziękuję</td><td class="q">djen-KU-je</td><td class="de">danke</td></tr>
          <tr><td class="pl">proszę</td><td class="q">PRO-sche</td><td class="de">bitte</td></tr>
          <tr><td class="pl">przepraszam</td><td class="q">psche-PRA-scham</td><td class="de">entschuldigung</td></tr>
          <tr><td class="pl">tak / nie</td><td class="q">tak / nje</td><td class="de">ja / nein</td></tr>
          <tr><td class="pl">nie rozumiem</td><td class="q">nje ro-SU-mjem</td><td class="de">ich verstehe nicht</td></tr>
          <tr><td class="pl">mówi pan po niemiecku?</td><td class="q">MU-wi pan po nje-MJEZ-ku</td><td class="de">sprechen Sie Deutsch?</td></tr>
          <tr><td class="pl">ile to kosztuje?</td><td class="q">I-le to kosch-TU-je</td><td class="de">wie viel kostet das?</td></tr>
          <tr><td class="pl">gdzie jest...?</td><td class="q">gdje jest</td><td class="de">wo ist...?</td></tr>
          <tr><td class="pl">poproszę</td><td class="q">po-PRO-sche</td><td class="de">ich bitte um (Bestellung)</td></tr>
          <tr><td class="pl">rachunek proszę</td><td class="q">ra-CHU-nek PRO-sche</td><td class="de">die Rechnung bitte</td></tr>
          <tr><td class="pl">pomocy!</td><td class="q">po-MO-tsy</td><td class="de">Hilfe!</td></tr>
          <tr><td class="pl">na zdrowie</td><td class="q">na ZDRO-wje</td><td class="de">zum Wohl / Gesundheit</td></tr>
          <tr><td class="pl">smacznego</td><td class="q">smatsch-NE-go</td><td class="de">guten Appetit</td></tr>
          <tr><td class="pl">jeden bilet</td><td class="q">JE-den BI-let</td><td class="de">eine Fahrkarte</td></tr>
          <tr><td class="pl">dworzec</td><td class="q">DWO-schets</td><td class="de">Bahnhof</td></tr>
          <tr><td class="pl">lotnisko</td><td class="q">lot-NIS-ko</td><td class="de">Flughafen</td></tr>
        </tbody>
      </table>
    </div>

    <div class="tip">
      <strong>Großbuchstaben</strong> = betonte Silbe. Probiere, sie zu lesen — auch wenn es anfangs holprig klingt. Polen sind dankbar für jeden Versuch in ihrer Sprache.
    </div>

  </div>
</div>
`;

// =====================================================
// 7) KARTEIKARTEN — DATA
// =====================================================
CONTENT.flashcards = [
  // BEGRÜSSUNG & HÖFLICHKEIT
  { cat: "Höflichkeit", front: "dzień dobry", back: "guten Tag<br/><small>[djenj DO-bry]</small>" },
  { cat: "Höflichkeit", front: "dobry wieczór", back: "guten Abend" },
  { cat: "Höflichkeit", front: "do widzenia", back: "auf Wiedersehen" },
  { cat: "Höflichkeit", front: "dziękuję", back: "danke<br/><small>[djen-KU-je]</small>" },
  { cat: "Höflichkeit", front: "proszę", back: "bitte" },
  { cat: "Höflichkeit", front: "przepraszam", back: "entschuldigung" },
  { cat: "Höflichkeit", front: "tak / nie", back: "ja / nein" },
  { cat: "Höflichkeit", front: "cześć", back: "hallo / tschüss (informell)" },
  { cat: "Höflichkeit", front: "nie ma za co", back: "keine Ursache" },

  // ZAHLEN
  { cat: "Zahlen", front: "jeden", back: "1 (mask.)" },
  { cat: "Zahlen", front: "dwa", back: "2" },
  { cat: "Zahlen", front: "trzy", back: "3<br/><small>[tschy]</small>" },
  { cat: "Zahlen", front: "cztery", back: "4<br/><small>[TSCHTE-ry]</small>" },
  { cat: "Zahlen", front: "pięć", back: "5<br/><small>[pjentsch]</small>" },
  { cat: "Zahlen", front: "sześć", back: "6<br/><small>[scheschtsch]</small>" },
  { cat: "Zahlen", front: "siedem", back: "7" },
  { cat: "Zahlen", front: "osiem", back: "8" },
  { cat: "Zahlen", front: "dziewięć", back: "9<br/><small>[DJE-wjentsch]</small>" },
  { cat: "Zahlen", front: "dziesięć", back: "10<br/><small>[DJE-schentsch]</small>" },
  { cat: "Zahlen", front: "dwadzieścia", back: "20" },
  { cat: "Zahlen", front: "sto", back: "100" },
  { cat: "Zahlen", front: "tysiąc", back: "1000" },

  // VERBEN (häufige, mit ich-Form)
  { cat: "Verben", front: "być — jestem", back: "sein — ich bin" },
  { cat: "Verben", front: "mieć — mam", back: "haben — ich habe" },
  { cat: "Verben", front: "iść — idę", back: "(zu Fuß) gehen — ich gehe" },
  { cat: "Verben", front: "jechać — jadę", back: "(mit Fahrzeug) fahren — ich fahre" },
  { cat: "Verben", front: "chcieć — chcę", back: "wollen — ich will" },
  { cat: "Verben", front: "móc — mogę", back: "können — ich kann" },
  { cat: "Verben", front: "wiedzieć — wiem", back: "wissen — ich weiß" },
  { cat: "Verben", front: "rozumieć — rozumiem", back: "verstehen — ich verstehe" },
  { cat: "Verben", front: "mówić — mówię", back: "sprechen — ich spreche" },
  { cat: "Verben", front: "mieszkać — mieszkam", back: "wohnen — ich wohne" },
  { cat: "Verben", front: "jeść — jem", back: "essen — ich esse" },
  { cat: "Verben", front: "pić — piję", back: "trinken — ich trinke" },
  { cat: "Verben", front: "płacić — płacę", back: "bezahlen — ich zahle" },
  { cat: "Verben", front: "kupować — kupuję", back: "kaufen — ich kaufe" },

  // FALL-FRAGEN
  { cat: "Fälle", front: "kto? co?", back: "Wer? Was? → Nominativ" },
  { cat: "Fälle", front: "kogo? czego?", back: "Wessen? → Genitiv" },
  { cat: "Fälle", front: "komu? czemu?", back: "Wem? → Dativ" },
  { cat: "Fälle", front: "kogo? co?", back: "Wen? Was? → Akkusativ" },
  { cat: "Fälle", front: "z kim? z czym?", back: "Mit wem? Womit? → Instrumental" },
  { cat: "Fälle", front: "o kim? o czym?", back: "Über wen? Wo? → Lokativ" },

  // REISE-WÖRTER
  { cat: "Reise", front: "hotel", back: "Hotel <span class='gender-pill gp-m'>M</span>" },
  { cat: "Reise", front: "pokój", back: "Zimmer <span class='gender-pill gp-m'>M</span>" },
  { cat: "Reise", front: "rezerwacja", back: "Reservierung <span class='gender-pill gp-f'>F</span>" },
  { cat: "Reise", front: "lotnisko", back: "Flughafen <span class='gender-pill gp-n'>N</span>" },
  { cat: "Reise", front: "dworzec", back: "Bahnhof <span class='gender-pill gp-m'>M</span>" },
  { cat: "Reise", front: "pociąg", back: "Zug <span class='gender-pill gp-m'>M</span>" },
  { cat: "Reise", front: "autobus", back: "Bus <span class='gender-pill gp-m'>M</span>" },
  { cat: "Reise", front: "bilet", back: "Fahrkarte <span class='gender-pill gp-m'>M</span>" },
  { cat: "Reise", front: "ulica", back: "Straße <span class='gender-pill gp-f'>F</span>" },
  { cat: "Reise", front: "rynek", back: "Marktplatz <span class='gender-pill gp-m'>M</span>" },
  { cat: "Reise", front: "kościół", back: "Kirche <span class='gender-pill gp-m'>M</span>" },
  { cat: "Reise", front: "muzeum", back: "Museum <span class='gender-pill gp-n'>N</span>" },
  { cat: "Reise", front: "restauracja", back: "Restaurant <span class='gender-pill gp-f'>F</span>" },
  { cat: "Reise", front: "kawiarnia", back: "Café <span class='gender-pill gp-f'>F</span>" },
  { cat: "Reise", front: "sklep", back: "Laden / Geschäft <span class='gender-pill gp-m'>M</span>" },
  { cat: "Reise", front: "apteka", back: "Apotheke <span class='gender-pill gp-f'>F</span>" },
  { cat: "Reise", front: "ile to kosztuje?", back: "wie viel kostet das?" },
  { cat: "Reise", front: "gdzie jest...?", back: "wo ist...?" },
  { cat: "Reise", front: "poproszę", back: "ich hätte gerne (Bestellung)" },
  { cat: "Reise", front: "rachunek", back: "die Rechnung" },

  // ESSEN & TRINKEN
  { cat: "Essen", front: "woda", back: "Wasser <span class='gender-pill gp-f'>F</span>" },
  { cat: "Essen", front: "kawa", back: "Kaffee <span class='gender-pill gp-f'>F</span>" },
  { cat: "Essen", front: "herbata", back: "Tee <span class='gender-pill gp-f'>F</span>" },
  { cat: "Essen", front: "piwo", back: "Bier <span class='gender-pill gp-n'>N</span>" },
  { cat: "Essen", front: "chleb", back: "Brot <span class='gender-pill gp-m'>M</span>" },
  { cat: "Essen", front: "śniadanie", back: "Frühstück <span class='gender-pill gp-n'>N</span>" },
  { cat: "Essen", front: "obiad", back: "Mittagessen <span class='gender-pill gp-m'>M</span>" },
  { cat: "Essen", front: "kolacja", back: "Abendessen <span class='gender-pill gp-f'>F</span>" },
  { cat: "Essen", front: "smacznego!", back: "guten Appetit!" },
  { cat: "Essen", front: "na zdrowie!", back: "zum Wohl!" },

  // GRAMMATIK-MERKER
  { cat: "Grammatik", front: "Akkusativ-Endung (F)", back: "<strong>-ę</strong> · kawa → kawę" },
  { cat: "Grammatik", front: "Instrumental-Endung (F)", back: "<strong>-ą</strong> · kawa → z kawą" },
  { cat: "Grammatik", front: "Instrumental-Endung (M)", back: "<strong>-em</strong> · pan → z panem" },
  { cat: "Grammatik", front: "Lokativ-Vorsilben", back: "<strong>w · na · o · przy · po</strong>" },
  { cat: "Grammatik", front: "Nach Verneinung kommt der...", back: "<strong>Genitiv</strong> · nie mam czasu" },
  { cat: "Grammatik", front: "Ich-Endung Klasse I", back: "<strong>-ę</strong> · piszę" },
  { cat: "Grammatik", front: "Ich-Endung Klasse III", back: "<strong>-am</strong> · mieszkam" },
  { cat: "Grammatik", front: "Präteritum M ich-Form", back: "<strong>-łem</strong> · byłem, miałem" },
  { cat: "Grammatik", front: "Betonungs-Regel", back: "immer die <strong>vorletzte Silbe</strong>" },
];

