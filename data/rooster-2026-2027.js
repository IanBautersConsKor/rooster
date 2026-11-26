/*
  Roosterwijzer – gegevens schooljaar 2026-2027 (domein Muziek)
  Bron: lessenroosters op https://www.kortrijk.be/conservatorium/lessenroosters
        (pdf's van 19/09/2026), overgenomen op 26/11/2026.

  Dit is het enige bestand dat je moet aanpassen als een rooster wijzigt.

  Dagen:  ma di wo do vr za
  Uren:   "HH:MM"
  Locaties: zie LOCATIES hieronder (id's gebruiken).

  - Een "reeks" is een vaste groep met één of meer lesmomenten die samen horen
    (bv. MCV in de tweede graad: 2 x 1 uur per week bij dezelfde groep).
  - Een "blok" is een tijdvenster waarin een leerkracht aanwezig is.
    Binnen dat venster wordt een les van 60 minuten afgesproken.
*/
window.ROOSTER = {
  schooljaar: "2026-2027",
  bronDatum: "19/09/2026",
  bronUrl: "https://www.kortrijk.be/conservatorium/lessenroosters",

  LOCATIES: {
    kortrijk: { naam: "Kortrijk" },
    aalbeke:  { naam: "Aalbeke" },
    bellegem: { naam: "Bellegem" },
    marke:    { naam: "Marke (VCS)" },
    bissegem: { naam: "Bissegem" },
    heule:    { naam: "Heule" },
    gullegem: { naam: "Gullegem (Poststraat)" },
    avelgem:  { naam: "Avelgem" }
  },

  /* Geschatte verplaatsingstijd in minuten (wagen, incl. parkeren).
     Niet vermelde combinaties: STANDAARD_REISTIJD. Pas gerust aan. */
  STANDAARD_REISTIJD: 20,
  REISTIJD: {
    "kortrijk-heule": 10, "kortrijk-bissegem": 10, "kortrijk-marke": 10,
    "kortrijk-aalbeke": 15, "kortrijk-bellegem": 15, "kortrijk-gullegem": 15,
    "kortrijk-avelgem": 25,
    "aalbeke-bellegem": 10, "aalbeke-marke": 10, "bellegem-marke": 10,
    "heule-bissegem": 10, "heule-gullegem": 10, "bissegem-gullegem": 10,
    "avelgem-aalbeke": 25, "avelgem-bellegem": 20, "avelgem-marke": 20,
    "avelgem-heule": 30, "avelgem-bissegem": 30, "avelgem-gullegem": 35
  },

  /* Instrumenten die een leerling kan kiezen, met de lesnamen uit de pdf die
     erbij horen (sommige leerkrachten geven twee instrumenten). */
  INSTRUMENTEN: {
    klassiek: {
      accordeon:  { naam: "Accordeon",   lessen: ["Accordeon"] },
      cello:      { naam: "Cello",       lessen: ["Cello", "Cello en contrabas"] },
      contrabas:  { naam: "Contrabas",   lessen: ["Cello en contrabas"] },
      dwarsfluit: { naam: "Dwarsfluit",  lessen: ["Fluit"] },
      fagot:      { naam: "Fagot",       lessen: ["Fagot"] },
      gitaar:     { naam: "Gitaar",      lessen: ["Gitaar"] },
      harp:       { naam: "Harp",        lessen: ["Harp"] },
      hobo:       { naam: "Hobo",        lessen: ["Hobo"] },
      hoorn:      { naam: "Hoorn",       lessen: ["Hoorn"] },
      klarinet:   { naam: "Klarinet",    lessen: ["Klarinet", "Klarinet-saxofoon"] },
      koperhoog:  { naam: "Koper hoog (trompet, bugel, cornet)", lessen: ["Koper-Hoog", "Koper-Hoog/Laag"] },
      koperlaag:  { naam: "Koper laag (trombone, euphonium, tuba)", lessen: ["Koper-Laag", "Koper-Hoog/Laag"] },
      orgel:      { naam: "Orgel",       lessen: ["Orgel"] },
      piano:      { naam: "Piano",       lessen: ["Piano"] },
      saxofoon:   { naam: "Saxofoon",    lessen: ["Saxofoon", "Klarinet-saxofoon"] },
      slagwerk:   { naam: "Slagwerk",    lessen: ["Slagwerk"] },
      viool:      { naam: "Viool",       lessen: ["Viool"] },
      zang:       { naam: "Zang",        lessen: ["Zang"] }
    },
    jpr: {
      basgitaar:  { naam: "Basgitaar (JPR)", lessen: ["Basgitaar-JPR"] },
      gitaar:     { naam: "Gitaar (JPR)",    lessen: ["Gitaar-JPR"] },
      koper:      { naam: "Koper (JPR)",     lessen: ["Koper-JPR"] },
      piano:      { naam: "Piano / keys (JPR)", lessen: ["Piano-JPR"] },
      saxofoon:   { naam: "Saxofoon (JPR)",  lessen: ["Saxofoon-JPR"] },
      drums:      { naam: "Drums / slagwerk (JPR)", lessen: ["Slagwerk-JPR"] },
      zang:       { naam: "Zang (JPR)",      lessen: ["Zang-JPR"] }
    }
  },

  /* Aanwezigheid instrumentleerkrachten: [les, locatie, dag, van, tot, leerkracht] */
  INSTRUMENT_BLOKKEN: [
    // Instrument/zang klassiek
    ["Accordeon","kortrijk","di","17:30","18:30","B. Ardenois"],
    ["Accordeon","kortrijk","di","19:30","20:30","B. Ardenois"],
    ["Accordeon","kortrijk","wo","11:00","12:00","B. Ardenois"],
    ["Accordeon","kortrijk","wo","14:00","15:00","B. Ardenois"],
    ["Accordeon","kortrijk","wo","16:30","18:30","B. Ardenois"],
    ["Cello","avelgem","di","16:15","17:15","R. Ackaert"],
    ["Cello","avelgem","di","19:15","21:15","R. Ackaert"],
    ["Cello en contrabas","kortrijk","ma","16:30","21:30","I. Brys"],
    ["Cello en contrabas","kortrijk","di","16:30","20:30","I. Brys"],
    ["Cello en contrabas","kortrijk","wo","14:00","15:00","I. Brys"],
    ["Cello en contrabas","kortrijk","wo","16:00","18:00","I. Brys"],
    ["Cello en contrabas","kortrijk","wo","18:30","21:30","I. Brys"],
    ["Cello en contrabas","kortrijk","za","08:30","13:30","I. Brys"],
    ["Cello en contrabas","kortrijk","za","14:00","15:00","I. Brys"],
    ["Fagot","kortrijk","wo","13:00","17:00","K. Pieters"],
    ["Fagot","kortrijk","wo","18:00","21:00","K. Pieters"],
    ["Fluit","aalbeke","wo","11:45","13:45","H. Jacobs"],
    ["Fluit","avelgem","vr","16:00","20:00","H. Jacobs"],
    ["Fluit","heule","di","16:30","20:30","H. Jacobs"],
    ["Fluit","kortrijk","wo","15:00","18:00","T. Vrijens"],
    ["Fluit","kortrijk","wo","19:00","21:00","T. Vrijens"],
    ["Fluit","kortrijk","za","08:30","09:30","T. Vrijens"],
    ["Fluit","kortrijk","za","10:30","11:30","T. Vrijens"],
    ["Fluit","kortrijk","za","08:30","09:30","H. Jacobs"],
    ["Fluit","kortrijk","za","10:30","12:30","H. Jacobs"],
    ["Fluit","kortrijk","za","14:00","15:00","H. Jacobs"],
    ["Fluit","gullegem","wo","14:00","16:00","H. Jacobs"],
    ["Gitaar","aalbeke","do","16:15","20:15","A. Maeckelberghe"],
    ["Gitaar","avelgem","di","16:15","19:15","K. Boucquet"],
    ["Gitaar","avelgem","wo","13:00","18:00","K. Boucquet"],
    ["Gitaar","avelgem","wo","19:15","20:15","K. Boucquet"],
    ["Gitaar","kortrijk","ma","16:30","18:30","K. Boucquet"],
    ["Gitaar","kortrijk","ma","16:30","20:30","B. Vermeire"],
    ["Gitaar","kortrijk","di","16:30","18:30","A. Maeckelberghe"],
    ["Gitaar","kortrijk","di","16:30","20:30","B. Vermeire"],
    ["Gitaar","kortrijk","di","19:30","20:30","A. Maeckelberghe"],
    ["Gitaar","kortrijk","wo","19:00","20:00","A. Maeckelberghe"],
    ["Gitaar","kortrijk","vr","15:30","20:30","K. Boucquet"],
    ["Gitaar","kortrijk","vr","15:30","19:30","A. Maeckelberghe"],
    ["Gitaar","kortrijk","za","09:30","11:30","B. Vermeire"],
    ["Gitaar","kortrijk","za","09:30","12:30","A. Maeckelberghe"],
    ["Gitaar","kortrijk","za","12:30","13:30","B. Vermeire"],
    ["Gitaar","gullegem","wo","14:00","20:00","B. Vermeire"],
    ["Gitaar","gullegem","do","16:15","20:15","B. Vermeire"],
    ["Harp","kortrijk","vr","14:30","16:30","F. Vancoillie"],
    ["Harp","kortrijk","vr","17:30","18:30","F. Vancoillie"],
    ["Hobo","kortrijk","ma","16:00","20:00","T. Verhoeven"],
    ["Hoorn","kortrijk","ma","16:15","19:15","J. Billiet"],
    ["Hoorn","kortrijk","za","09:30","15:30","D. Minne"],
    ["Klarinet","aalbeke","di","17:45","19:45","L. Van Duffel"],
    ["Klarinet","aalbeke","wo","12:30","16:30","L. Van Duffel"],
    ["Klarinet","heule","di","15:30","17:30","L. Van Duffel"],
    ["Klarinet","kortrijk","ma","15:30","16:30","L. Van Duffel"],
    ["Klarinet","kortrijk","ma","16:30","20:30","L. Van Duffel"],
    ["Klarinet","kortrijk","za","08:30","09:30","L. Van Duffel"],
    ["Klarinet","kortrijk","za","09:30","10:30","L. Van Duffel"],
    ["Klarinet","kortrijk","za","12:30","13:30","L. Van Duffel"],
    ["Klarinet-saxofoon","aalbeke","di","16:15","18:15","L. Deryckere"],
    ["Klarinet-saxofoon","avelgem","vr","15:15","17:15","L. Deryckere"],
    ["Klarinet-saxofoon","avelgem","vr","18:15","21:15","L. Deryckere"],
    ["Klarinet-saxofoon","heule","di","18:30","19:30","L. Deryckere"],
    ["Klarinet-saxofoon","heule","wo","17:30","19:30","L. Deryckere"],
    ["Klarinet-saxofoon","gullegem","do","16:15","20:15","L. Deryckere"],
    ["Klarinet-saxofoon","gullegem","za","08:30","11:30","L. Deryckere"],
    ["Klarinet-saxofoon","kortrijk","wo","13:00","16:00","L. Deryckere"],
    ["Koper-Hoog","aalbeke","di","15:00","19:00","B. DHeere"],
    ["Koper-Hoog","heule","di","17:30","19:30","P. Maertens"],
    ["Koper-Hoog","kortrijk","wo","11:00","18:00","B. DHeere"],
    ["Koper-Hoog","gullegem","wo","13:00","19:00","P. Maertens"],
    ["Koper-Hoog/Laag","avelgem","ma","16:15","20:15","P. Maertens"],
    ["Koper-Laag","aalbeke","za","10:00","12:00","J. Verleden"],
    ["Koper-Laag","heule","ma","16:30","20:00","G.-J. Schoup"],
    ["Koper-Laag","kortrijk","wo","16:30","20:00","G.-J. Schoup"],
    ["Koper-Laag","kortrijk","za","12:30","14:30","J. Verleden"],
    ["Koper-Laag","gullegem","wo","14:00","16:00","G.-J. Schoup"],
    ["Orgel","kortrijk","wo","12:30","15:30","C. Deslee"],
    ["Piano","aalbeke","ma","15:15","19:15","E. Masschelein"],
    ["Piano","aalbeke","wo","10:30","13:30","E. Masschelein"],
    ["Piano","aalbeke","wo","14:30","16:30","E. Masschelein"],
    ["Piano","aalbeke","vr","14:30","19:30","E. Masschelein"],
    ["Piano","aalbeke","za","08:30","10:30","E. Masschelein"],
    ["Piano","aalbeke","za","11:30","14:30","E. Masschelein"],
    ["Piano","avelgem","ma","17:15","18:15","C. Speckstadt"],
    ["Piano","avelgem","ma","19:15","20:15","C. Speckstadt"],
    ["Piano","avelgem","wo","10:30","12:30","A. Naessens"],
    ["Piano","avelgem","wo","13:00","14:00","A. Naessens"],
    ["Piano","avelgem","wo","15:00","18:00","A. Naessens"],
    ["Piano","avelgem","do","16:00","19:00","M. Ntibanoboka"],
    ["Piano","avelgem","za","09:15","12:15","A. Naessens"],
    ["Piano","avelgem","za","09:30","12:30","M. Peeters"],
    ["Piano","avelgem","za","13:00","15:00","M. Peeters"],
    ["Piano","gullegem","di","16:00","19:00","M. Ntibanoboka"],
    ["Piano","gullegem","wo","12:00","16:00","A. Gevaert"],
    ["Piano","gullegem","vr","15:00","18:00","A. Naessens"],
    ["Piano","heule","wo","12:00","19:00","H. Coppé"],
    ["Piano","kortrijk","ma","15:30","18:30","J. Brys"],
    ["Piano","kortrijk","ma","19:30","20:30","J. Brys"],
    ["Piano","kortrijk","ma","16:30","20:30","S. Decramer"],
    ["Piano","kortrijk","di","14:00","15:00","A. Naessens"],
    ["Piano","kortrijk","di","15:30","20:30","A. Taraban"],
    ["Piano","kortrijk","di","16:00","18:00","A. Naessens"],
    ["Piano","kortrijk","wo","13:00","20:00","N. Ardachirova"],
    ["Piano","kortrijk","wo","14:00","19:00","S. Decramer"],
    ["Piano","kortrijk","wo","14:00","19:00","M. Peeters"],
    ["Piano","kortrijk","wo","16:30","20:30","C. Speckstadt"],
    ["Piano","kortrijk","do","15:30","20:30","H. Coppé"],
    ["Piano","kortrijk","do","16:30","19:30","A. Gevaert"],
    ["Piano","kortrijk","do","15:30","21:30","J. Brys"],
    ["Piano","kortrijk","vr","15:30","20:30","M. Debonnet"],
    ["Piano","kortrijk","vr","15:30","17:30","H. Coppé"],
    ["Piano","kortrijk","vr","15:30","20:30","M. Peeters"],
    ["Piano","kortrijk","vr","18:30","19:30","H. Coppé"],
    ["Piano","kortrijk","za","08:30","12:30","H. Coppé"],
    ["Piano","kortrijk","za","13:30","15:30","H. Coppé"],
    ["Saxofoon","aalbeke","ma","16:15","22:15","C. Denys"],
    ["Saxofoon","kortrijk","do","16:30","21:30","C. Denys"],
    ["Saxofoon","kortrijk","vr","16:00","21:00","C. Denys"],
    ["Slagwerk","avelgem","di","16:15","18:15","P. Bernaert"],
    ["Slagwerk","avelgem","di","20:15","21:15","P. Bernaert"],
    ["Slagwerk","kortrijk","di","16:30","20:30","P. De Block"],
    ["Slagwerk","kortrijk","wo","13:00","19:00","P. De Block"],
    ["Slagwerk","kortrijk","do","16:30","20:30","P. De Block"],
    ["Slagwerk","kortrijk","vr","15:30","18:30","P. De Block"],
    ["Slagwerk","kortrijk","za","08:30","09:30","P. De Block"],
    ["Slagwerk","kortrijk","za","10:30","11:30","P. De Block"],
    ["Slagwerk","kortrijk","za","13:00","15:00","P. De Block"],
    ["Slagwerk","gullegem","ma","16:15","19:15","P. Bernaert"],
    ["Viool","avelgem","ma","16:15","17:15","L. Kindt"],
    ["Viool","kortrijk","ma","16:30","20:30","C. Vandelanotte"],
    ["Viool","kortrijk","di","15:30","19:30","G. Verbanck"],
    ["Viool","kortrijk","di","16:30","20:30","J. De Beer"],
    ["Viool","kortrijk","wo","12:00","19:00","J. De Beer"],
    ["Viool","kortrijk","wo","13:00","20:00","G. Verbanck"],
    ["Viool","kortrijk","za","08:30","10:30","G. Verbanck"],
    ["Viool","kortrijk","za","11:30","12:30","G. Verbanck"],
    ["Zang","avelgem","za","11:00","13:00","C. Paganini"],
    ["Zang","kortrijk","ma","15:30","20:30","A. Gevaert"],
    ["Zang","kortrijk","di","15:30","20:30","A. Gevaert"],
    ["Zang","kortrijk","do","15:30","16:30","A. Gevaert"],
    // Instrument/zang Jazz-Pop-Rock
    ["Basgitaar-JPR","kortrijk","di","15:00","21:00","S. Deldaele"],
    ["Gitaar-JPR","kortrijk","di","17:30","20:30","A. Steyaert"],
    ["Gitaar-JPR","kortrijk","wo","14:00","16:00","A. Steyaert"],
    ["Gitaar-JPR","kortrijk","wo","17:00","18:00","A. Steyaert"],
    ["Gitaar-JPR","kortrijk","wo","19:00","20:00","A. Steyaert"],
    ["Gitaar-JPR","kortrijk","za","09:30","12:30","D. Elegheert"],
    ["Gitaar-JPR","kortrijk","za","13:30","14:30","D. Elegheert"],
    ["Koper-JPR","kortrijk","wo","16:00","20:00","H. Bossuyt"],
    ["Piano-JPR","kortrijk","ma","15:30","19:30","I. Verbelen"],
    ["Piano-JPR","kortrijk","ma","17:30","21:30","D. Vantomme"],
    ["Piano-JPR","kortrijk","di","15:30","21:30","J. Vandecaetsbeek"],
    ["Piano-JPR","kortrijk","wo","13:00","16:00","J. Vandecaetsbeek"],
    ["Piano-JPR","kortrijk","do","16:30","20:30","I. Verbelen"],
    ["Piano-JPR","kortrijk","za","08:30","11:30","R. Vantomme"],
    ["Piano-JPR","kortrijk","za","12:30","13:30","R. Vantomme"],
    ["Piano-JPR","kortrijk","za","08:30","11:30","D. Vantomme"],
    ["Piano-JPR","kortrijk","za","12:30","13:30","D. Vantomme"],
    ["Saxofoon-JPR","kortrijk","wo","13:00","19:00","R. Banken"],
    ["Saxofoon-JPR","kortrijk","wo","18:00","19:00","F.-J. Pauwels"],
    ["Saxofoon-JPR","kortrijk","wo","20:00","22:00","F.-J. Pauwels"],
    ["Slagwerk-JPR","kortrijk","di","16:30","21:30","S. Rijckaert"],
    ["Zang-JPR","kortrijk","di","16:30","21:30","V. Matthys"],
    ["Zang-JPR","kortrijk","di","16:30","18:30","M. Cneut"],
    ["Zang-JPR","kortrijk","di","19:00","21:00","M. Cneut"],
    ["Zang-JPR","kortrijk","wo","16:00","19:00","V. Matthys"],
    ["Zang-JPR","kortrijk","do","16:30","18:30","M. Cneut"],
    ["Zang-JPR","kortrijk","do","19:00","21:00","M. Cneut"],
    ["Zang-JPR","kortrijk","za","08:30","13:30","V. Matthys"],
    ["Zang-JPR","kortrijk","za","14:45","16:45","M. Cneut"]
  ],

  /* Groepsvakken met vaste uren.
     vak, lj (leerjaren), groep, loc, dag, van, tot, lkr, richting, reeks
     Lesmomenten met dezelfde "reeks" horen samen. */
  GROEPSVAKKEN: [
    // ---------- Eerste graad: Opmaatjes (1 uur) ----------
    { vak:"Opmaatjes", lj:["1.1"], groep:"A", loc:"kortrijk", dag:"wo", van:"13:00", tot:"14:00", lkr:"C. Speckstadt" },
    { vak:"Opmaatjes", lj:["1.2"], groep:"A", loc:"kortrijk", dag:"wo", van:"14:00", tot:"15:00", lkr:"C. Speckstadt" },
    { vak:"Opmaatjes", lj:["1.1"], groep:"B", loc:"kortrijk", dag:"za", van:"10:30", tot:"11:30", lkr:"C. Speckstadt" },
    { vak:"Opmaatjes", lj:["1.2"], groep:"B", loc:"kortrijk", dag:"za", van:"11:30", tot:"12:30", lkr:"C. Speckstadt" },
    { vak:"Opmaatjes", lj:["1.1"], groep:"C", loc:"kortrijk", dag:"vr", van:"15:30", tot:"16:30", lkr:"C. Speckstadt" },
    { vak:"Opmaatjes", lj:["1.2"], groep:"C", loc:"kortrijk", dag:"vr", van:"16:30", tot:"17:30", lkr:"C. Speckstadt" },
    { vak:"Opmaatjes", lj:["1.1"], loc:"marke",    dag:"di", van:"16:15", tot:"17:15", lkr:"E. Oosthuyse" },
    { vak:"Opmaatjes", lj:["1.2"], loc:"marke",    dag:"di", van:"17:15", tot:"18:15", lkr:"E. Oosthuyse" },
    { vak:"Opmaatjes", lj:["1.1"], loc:"aalbeke",  dag:"do", van:"16:15", tot:"17:15", lkr:"E. Oosthuyse" },
    { vak:"Opmaatjes", lj:["1.2"], loc:"aalbeke",  dag:"do", van:"17:15", tot:"18:15", lkr:"E. Oosthuyse" },
    { vak:"Opmaatjes", lj:["1.1"], loc:"bellegem", dag:"do", van:"16:15", tot:"17:15", lkr:"S. Valetta" },
    { vak:"Opmaatjes", lj:["1.2"], loc:"bellegem", dag:"do", van:"17:15", tot:"18:15", lkr:"S. Valetta" },
    { vak:"Opmaatjes", lj:["1.1"], loc:"bissegem", dag:"di", van:"16:15", tot:"17:15", lkr:"S. Valletta" },
    { vak:"Opmaatjes", lj:["1.2"], loc:"bissegem", dag:"di", van:"17:15", tot:"18:15", lkr:"S. Valletta" },
    { vak:"Opmaatjes", lj:["1.1"], loc:"heule",    dag:"ma", van:"16:30", tot:"17:30", lkr:"C. Dognaux" },
    { vak:"Opmaatjes", lj:["1.2"], loc:"heule",    dag:"ma", van:"17:30", tot:"18:30", lkr:"C. Dognaux" },
    { vak:"Opmaatjes", lj:["1.1"], loc:"gullegem", dag:"ma", van:"16:15", tot:"17:15", lkr:"E. Oosthuyse" },
    { vak:"Opmaatjes", lj:["1.2"], loc:"gullegem", dag:"ma", van:"17:15", tot:"18:15", lkr:"E. Oosthuyse" },
    { vak:"Opmaatjes", lj:["1.1"], loc:"avelgem",  dag:"wo", van:"16:00", tot:"17:00", lkr:"C. Dognaux" },
    { vak:"Opmaatjes", lj:["1.2"], loc:"avelgem",  dag:"wo", van:"17:00", tot:"18:00", lkr:"C. Dognaux" },

    // ---------- Tweede graad: MCV (2 x 1 uur, zelfde groep) ----------
    // Kortrijk
    { vak:"MCV", lj:["2.1"], groep:"A", loc:"kortrijk", dag:"ma", van:"16:30", tot:"17:30", lkr:"K. Dhoop", reeks:"K-2.1-A" },
    { vak:"MCV", lj:["2.1"], groep:"A", loc:"kortrijk", dag:"do", van:"16:30", tot:"17:30", lkr:"K. Dhoop", reeks:"K-2.1-A" },
    { vak:"MCV", lj:["2.1"], groep:"B", loc:"kortrijk", dag:"di", van:"16:30", tot:"17:30", lkr:"L. Pauwels", reeks:"K-2.1-B" },
    { vak:"MCV", lj:["2.1"], groep:"B", loc:"kortrijk", dag:"vr", van:"15:30", tot:"16:30", lkr:"L. Pauwels", reeks:"K-2.1-B" },
    { vak:"MCV", lj:["2.1"], groep:"C", loc:"kortrijk", dag:"wo", van:"16:00", tot:"17:00", lkr:"C. De Cooman", reeks:"K-2.1-C" },
    { vak:"MCV", lj:["2.1"], groep:"C", loc:"kortrijk", dag:"za", van:"09:30", tot:"10:30", lkr:"C. De Cooman", reeks:"K-2.1-C" },
    { vak:"MCV", lj:["2.1"], groep:"D", loc:"kortrijk", dag:"wo", van:"15:00", tot:"16:00", lkr:"C. Speckstadt", reeks:"K-2.1-D" },
    { vak:"MCV", lj:["2.1"], groep:"D", loc:"kortrijk", dag:"za", van:"08:30", tot:"09:30", lkr:"C. Speckstadt", reeks:"K-2.1-D" },
    { vak:"MCV", lj:["2.1"], groep:"E", loc:"kortrijk", dag:"di", van:"16:30", tot:"17:30", lkr:"nog te bepalen", reeks:"K-2.1-E" },
    { vak:"MCV", lj:["2.1"], groep:"E", loc:"kortrijk", dag:"vr", van:"15:30", tot:"16:30", lkr:"T. Castelein", reeks:"K-2.1-E" },

    { vak:"MCV", lj:["2.2"], groep:"A", loc:"kortrijk", dag:"ma", van:"17:30", tot:"18:30", lkr:"K. Dhoop", reeks:"K-2.2-A" },
    { vak:"MCV", lj:["2.2"], groep:"A", loc:"kortrijk", dag:"do", van:"17:30", tot:"18:30", lkr:"K. Dhoop", reeks:"K-2.2-A" },
    { vak:"MCV", lj:["2.2"], groep:"B", loc:"kortrijk", dag:"di", van:"17:30", tot:"18:30", lkr:"L. Pauwels", reeks:"K-2.2-B" },
    { vak:"MCV", lj:["2.2"], groep:"B", loc:"kortrijk", dag:"vr", van:"16:30", tot:"17:30", lkr:"L. Pauwels", reeks:"K-2.2-B" },
    { vak:"MCV", lj:["2.2"], groep:"C", loc:"kortrijk", dag:"wo", van:"15:00", tot:"16:00", lkr:"C. De Cooman", reeks:"K-2.2-C" },
    { vak:"MCV", lj:["2.2"], groep:"C", loc:"kortrijk", dag:"za", van:"08:30", tot:"09:30", lkr:"C. De Cooman", reeks:"K-2.2-C" },
    { vak:"MCV", lj:["2.2"], groep:"D", loc:"kortrijk", dag:"wo", van:"16:00", tot:"17:00", lkr:"L. Hauspie", reeks:"K-2.2-D" },
    { vak:"MCV", lj:["2.2"], groep:"D", loc:"kortrijk", dag:"za", van:"09:30", tot:"10:30", lkr:"L. Hauspie", reeks:"K-2.2-D" },
    { vak:"MCV", lj:["2.2"], groep:"E", loc:"kortrijk", dag:"di", van:"17:30", tot:"18:30", lkr:"nog te bepalen", reeks:"K-2.2-E" },
    { vak:"MCV", lj:["2.2"], groep:"E", loc:"kortrijk", dag:"vr", van:"16:30", tot:"17:30", lkr:"T. Castelein", reeks:"K-2.2-E" },

    { vak:"MCV", lj:["2.3"], groep:"A", loc:"kortrijk", dag:"ma", van:"18:30", tot:"19:30", lkr:"K. Dhoop", reeks:"K-2.3-A" },
    { vak:"MCV", lj:["2.3"], groep:"A", loc:"kortrijk", dag:"do", van:"18:30", tot:"19:30", lkr:"K. Dhoop", reeks:"K-2.3-A" },
    { vak:"MCV", lj:["2.3"], groep:"B", loc:"kortrijk", dag:"di", van:"18:30", tot:"19:30", lkr:"L. Pauwels", reeks:"K-2.3-B" },
    { vak:"MCV", lj:["2.3"], groep:"B", loc:"kortrijk", dag:"vr", van:"17:30", tot:"18:30", lkr:"L. Pauwels", reeks:"K-2.3-B" },
    { vak:"MCV", lj:["2.3"], groep:"C", loc:"kortrijk", dag:"wo", van:"18:00", tot:"19:00", lkr:"C. De Cooman", reeks:"K-2.3-C" },
    { vak:"MCV", lj:["2.3"], groep:"C", loc:"kortrijk", dag:"za", van:"11:30", tot:"12:30", lkr:"C. De Cooman", reeks:"K-2.3-C" },
    { vak:"MCV", lj:["2.3"], groep:"D", loc:"kortrijk", dag:"wo", van:"17:00", tot:"18:00", lkr:"L. Hauspie", reeks:"K-2.3-D" },
    { vak:"MCV", lj:["2.3"], groep:"D", loc:"kortrijk", dag:"za", van:"10:30", tot:"11:30", lkr:"L. Hauspie", reeks:"K-2.3-D" },

    { vak:"MCV", lj:["2.4"], groep:"A", loc:"kortrijk", dag:"ma", van:"19:30", tot:"20:30", lkr:"K. Dhoop", reeks:"K-2.4-A" },
    { vak:"MCV", lj:["2.4"], groep:"A", loc:"kortrijk", dag:"do", van:"19:30", tot:"20:30", lkr:"K. Dhoop", reeks:"K-2.4-A" },
    { vak:"MCV", lj:["2.4"], groep:"B", loc:"kortrijk", dag:"di", van:"19:30", tot:"20:30", lkr:"L. Pauwels", reeks:"K-2.4-B" },
    { vak:"MCV", lj:["2.4"], groep:"B", loc:"kortrijk", dag:"vr", van:"18:30", tot:"19:30", lkr:"L. Pauwels", reeks:"K-2.4-B" },
    { vak:"MCV", lj:["2.4"], groep:"C", loc:"kortrijk", dag:"wo", van:"17:00", tot:"18:00", lkr:"C. De Cooman", reeks:"K-2.4-C" },
    { vak:"MCV", lj:["2.4"], groep:"C", loc:"kortrijk", dag:"za", van:"10:30", tot:"11:30", lkr:"C. De Cooman", reeks:"K-2.4-C" },
    { vak:"MCV", lj:["2.4"], groep:"D", loc:"kortrijk", dag:"wo", van:"18:00", tot:"19:00", lkr:"L. Hauspie", reeks:"K-2.4-D" },
    { vak:"MCV", lj:["2.4"], groep:"D", loc:"kortrijk", dag:"za", van:"11:30", tot:"12:30", lkr:"L. Hauspie", reeks:"K-2.4-D" },

    // Aalbeke (C. De Cooman) en Bellegem (P. Celis): maandag + donderdag
    ...["2.1","2.2","2.3","2.4"].flatMap((lj, i) => {
      const van = ["16:15","17:15","18:15","19:15"][i], tot = ["17:15","18:15","19:15","20:15"][i];
      return [
        { vak:"MCV", lj:[lj], loc:"aalbeke",  dag:"ma", van, tot, lkr:"C. De Cooman", reeks:"AA-"+lj },
        { vak:"MCV", lj:[lj], loc:"aalbeke",  dag:"do", van, tot, lkr:"C. De Cooman", reeks:"AA-"+lj },
        { vak:"MCV", lj:[lj], loc:"bellegem", dag:"ma", van, tot, lkr:"P. Celis", reeks:"BE-"+lj },
        { vak:"MCV", lj:[lj], loc:"bellegem", dag:"do", van, tot, lkr:"P. Celis", reeks:"BE-"+lj },
        { vak:"MCV", lj:[lj], loc:"bissegem", dag:"ma", van, tot, lkr:"J. Maes", reeks:"BI-"+lj },
        { vak:"MCV", lj:[lj], loc:"bissegem", dag:"do", van, tot, lkr:"J. Maes", reeks:"BI-"+lj },
        { vak:"MCV", lj:[lj], loc:"gullegem", dag:"di", van, tot, lkr:"L. Verhoeven", reeks:"GU-"+lj },
        { vak:"MCV", lj:[lj], loc:"gullegem", dag:"do", van, tot, lkr:"L. Verhoeven", reeks:"GU-"+lj }
      ];
    }),
    // Heule (C. Dognaux): dinsdag + donderdag
    ...["2.1","2.2","2.3","2.4"].flatMap((lj, i) => {
      const van = ["16:30","17:30","18:30","19:30"][i], tot = ["17:30","18:30","19:30","20:30"][i];
      return [
        { vak:"MCV", lj:[lj], loc:"heule", dag:"di", van, tot, lkr:"C. Dognaux", reeks:"HE-"+lj },
        { vak:"MCV", lj:[lj], loc:"heule", dag:"do", van, tot, lkr:"C. Dognaux", reeks:"HE-"+lj }
      ];
    }),
    // Avelgem (K. Dhoop)
    { vak:"MCV", lj:["2.1"], groep:"A", loc:"avelgem", dag:"wo", van:"13:00", tot:"14:00", lkr:"K. Dhoop", reeks:"AV-2.1-A" },
    { vak:"MCV", lj:["2.1"], groep:"A", loc:"avelgem", dag:"za", van:"11:30", tot:"12:30", lkr:"K. Dhoop", reeks:"AV-2.1-A" },
    { vak:"MCV", lj:["2.1"], groep:"B", loc:"avelgem", dag:"di", van:"16:15", tot:"17:15", lkr:"K. Dhoop", reeks:"AV-2.1-B" },
    { vak:"MCV", lj:["2.1"], groep:"B", loc:"avelgem", dag:"wo", van:"15:00", tot:"16:00", lkr:"K. Dhoop", reeks:"AV-2.1-B" },
    { vak:"MCV", lj:["2.2"], groep:"A", loc:"avelgem", dag:"wo", van:"14:00", tot:"15:00", lkr:"K. Dhoop", reeks:"AV-2.2-A" },
    { vak:"MCV", lj:["2.2"], groep:"A", loc:"avelgem", dag:"za", van:"10:30", tot:"11:30", lkr:"K. Dhoop", reeks:"AV-2.2-A" },
    { vak:"MCV", lj:["2.2"], groep:"B", loc:"avelgem", dag:"di", van:"17:15", tot:"18:15", lkr:"K. Dhoop", reeks:"AV-2.2-B" },
    { vak:"MCV", lj:["2.2"], groep:"B", loc:"avelgem", dag:"wo", van:"16:00", tot:"17:00", lkr:"K. Dhoop", reeks:"AV-2.2-B" },
    { vak:"MCV", lj:["2.3"], groep:"A", loc:"avelgem", dag:"wo", van:"17:00", tot:"18:00", lkr:"K. Dhoop", reeks:"AV-2.3-A" },
    { vak:"MCV", lj:["2.3"], groep:"A", loc:"avelgem", dag:"za", van:"09:30", tot:"10:30", lkr:"K. Dhoop", reeks:"AV-2.3-A" },
    { vak:"MCV", lj:["2.3"], groep:"B", loc:"avelgem", dag:"di", van:"18:15", tot:"19:15", lkr:"K. Dhoop", reeks:"AV-2.3-B" },
    { vak:"MCV", lj:["2.3"], groep:"B", loc:"avelgem", dag:"wo", van:"19:00", tot:"20:00", lkr:"K. Dhoop", reeks:"AV-2.3-B" },
    { vak:"MCV", lj:["2.4"], loc:"avelgem", dag:"wo", van:"18:00", tot:"19:00", lkr:"K. Dhoop", reeks:"AV-2.4" },
    { vak:"MCV", lj:["2.4"], loc:"avelgem", dag:"za", van:"08:30", tot:"09:30", lkr:"K. Dhoop", reeks:"AV-2.4" },

    // ---------- Derde graad: Muzieklab (1 uur) ----------
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.1"], groep:"A", loc:"kortrijk", dag:"wo", van:"17:00", tot:"18:00", lkr:"P. Celis" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.2"], groep:"A", loc:"kortrijk", dag:"wo", van:"18:00", tot:"19:00", lkr:"P. Celis" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.3"], groep:"A", loc:"kortrijk", dag:"wo", van:"19:00", tot:"20:00", lkr:"P. Celis" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.1"], groep:"B", loc:"kortrijk", dag:"za", van:"09:30", tot:"10:30", lkr:"K. Dessein" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.2"], groep:"B", loc:"kortrijk", dag:"za", van:"10:30", tot:"11:30", lkr:"K. Dessein" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.3"], groep:"B", loc:"kortrijk", dag:"za", van:"11:30", tot:"12:30", lkr:"K. Dessein" },
    { vak:"Muzieklab JPR", richting:"jpr", lj:["3.1"], loc:"kortrijk", dag:"di", van:"18:30", tot:"19:30", lkr:"L. Vandorpe" },
    { vak:"Muzieklab JPR", richting:"jpr", lj:["3.2"], loc:"kortrijk", dag:"di", van:"17:30", tot:"18:30", lkr:"L. Vandorpe" },
    { vak:"Muzieklab JPR", richting:"jpr", lj:["3.3"], loc:"kortrijk", dag:"di", van:"19:30", tot:"20:30", lkr:"L. Vandorpe" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.1"], loc:"aalbeke",  dag:"wo", van:"13:30", tot:"14:30", lkr:"P. Celis" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.2"], loc:"aalbeke",  dag:"wo", van:"14:30", tot:"15:30", lkr:"P. Celis" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.3"], loc:"aalbeke",  dag:"wo", van:"15:30", tot:"16:30", lkr:"P. Celis" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.1"], loc:"gullegem", dag:"wo", van:"14:00", tot:"15:00", lkr:"K. Dessein" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.2"], loc:"gullegem", dag:"wo", van:"15:00", tot:"16:00", lkr:"K. Dessein" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.3"], loc:"gullegem", dag:"wo", van:"16:00", tot:"17:00", lkr:"K. Dessein" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.1"], loc:"avelgem",  dag:"di", van:"17:15", tot:"18:15", lkr:"P. Celis" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.2"], loc:"avelgem",  dag:"di", van:"18:15", tot:"19:15", lkr:"P. Celis" },
    { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.3"], loc:"avelgem",  dag:"di", van:"19:15", tot:"20:15", lkr:"P. Celis" },

    // ---------- Derde graad: PAD (Productie, Audiotechnieken en DJ) ----------
    { vak:"Muzieklab PAD", richting:"pad", lj:["3.1","3.2","3.3","4.1","4.2","4.3"], loc:"kortrijk", dag:"ma", van:"18:00", tot:"19:00", lkr:"A. Malfait" },
    { vak:"Klanklab PAD",  richting:"pad", lj:["3.1","3.2","3.3","4.1","4.2","4.3"], loc:"kortrijk", dag:"ma", van:"19:00", tot:"20:00", lkr:"A. Malfait" }
  ],

  /* Keuzevakken derde/vierde graad (zaterdag, Kortrijk). Niet verplicht. */
  KEUZEVAKKEN: [
    { vak:"Analyse",          lj:["3.1","3.2","3.3","4.1","4.2","4.3"], loc:"kortrijk", dag:"za", van:"08:30", tot:"09:30", lkr:"G. Noppe" },
    { vak:"Arrangeren",       lj:["3.1","3.2","3.3"],                   loc:"kortrijk", dag:"za", van:"09:30", tot:"10:30", lkr:"G. Noppe" },
    { vak:"Arrangeren",       lj:["3.1","3.2","3.3","4.1","4.2","4.3"], loc:"kortrijk", dag:"za", van:"11:30", tot:"12:30", lkr:"G. Noppe" },
    { vak:"Arrangeren",       lj:["3.1","3.2","3.3","4.1","4.2","4.3"], loc:"kortrijk", dag:"za", van:"12:30", tot:"13:30", lkr:"G. Noppe" },
    { vak:"MCV gevorderden",  lj:["3.1","3.2","3.3","4.1","4.2","4.3"], loc:"kortrijk", dag:"za", van:"10:30", tot:"11:30", lkr:"G. Noppe" },
    { vak:"Compositie",       lj:["3.1","3.2","3.3","4.1","4.2","4.3"], loc:"kortrijk", dag:"za", van:"08:30", tot:"12:30", lkr:"J. De Brauwer", blok:true },
    { vak:"Compositie",       lj:["3.1","3.2","3.3","4.1","4.2","4.3"], loc:"kortrijk", dag:"za", van:"13:00", tot:"17:00", lkr:"J. De Brauwer", blok:true }
  ],

  /* Groepsmusiceren (derde en vierde graad).
     voor: instrument-id's waarvoor het ensemble bedoeld is (leeg = iedereen).
     blok:true = venster waarbinnen 1 uur wordt afgesproken. */
  GROEPSMUSICEREN: [
    // Grote ensembles klassiek
    { vak:"Flute Choir", richting:"klassiek", loc:"kortrijk", dag:"za", van:"09:30", tot:"10:30", lkr:"T. Vrijens", voor:["dwarsfluit"] },
    { vak:"Strijkorkest BellArko (vierde graad)", richting:"klassiek", graad:[4], loc:"kortrijk", dag:"za", van:"09:30", tot:"10:30", lkr:"R. Ackaert", voor:["viool","cello","contrabas"] },
    { vak:"Slagwerkensemble (derde graad)", richting:"klassiek", graad:[3], loc:"kortrijk", dag:"za", van:"09:30", tot:"10:30", lkr:"P. De Block", voor:["slagwerk"] },
    { vak:"Clarinet Choir Spinto", richting:"klassiek", loc:"kortrijk", dag:"za", van:"10:30", tot:"11:30", lkr:"L. Van Duffel", voor:["klarinet"] },
    { vak:"Strijkorkest BellArko (derde graad)", richting:"klassiek", graad:[3], loc:"kortrijk", dag:"za", van:"10:30", tot:"11:30", lkr:"G. Verbanck", voor:["viool","cello","contrabas"] },
    { vak:"Koperensemble", richting:"klassiek", loc:"kortrijk", dag:"za", van:"11:30", tot:"12:30", lkr:"T. Verstaen", voor:["koperhoog","koperlaag","hoorn"] },
    { vak:"Gitaarensemble", richting:"klassiek", loc:"kortrijk", dag:"za", van:"11:30", tot:"12:30", lkr:"B. Vermeire", voor:["gitaar"] },
    { vak:"Slagwerkensemble (vierde graad)", richting:"klassiek", graad:[4], loc:"kortrijk", dag:"za", van:"11:30", tot:"12:30", lkr:"P. De Block", voor:["slagwerk"] },
    { vak:"Koor Jongeren", richting:"klassiek", loc:"kortrijk", dag:"wo", van:"15:00", tot:"16:00", lkr:"V. Matthys", voor:[] },
    { vak:"Saxofoonensemble", richting:"klassiek", loc:"kortrijk", dag:"wo", van:"16:00", tot:"17:00", lkr:"L. Deryckere", voor:["saxofoon"] },
    { vak:"Dubbel Riet", richting:"klassiek", loc:"kortrijk", dag:"wo", van:"17:00", tot:"18:00", lkr:"K. Pieters", voor:["hobo","fagot"] },
    { vak:"Koor Volwassenen", richting:"klassiek", traject:"volwassenen", loc:"kortrijk", dag:"wo", van:"19:00", tot:"20:00", lkr:"V. Matthys", voor:[] },

    // Kleine ensembles klassiek
    { vak:"Begeleidingspraktijk orgel", richting:"klassiek", loc:"kortrijk", dag:"wo", van:"14:30", tot:"15:30", lkr:"C. Deslee", voor:["orgel"] },
    { vak:"Begeleidingspraktijk orgel", richting:"klassiek", loc:"kortrijk", dag:"vr", van:"16:00", tot:"17:00", lkr:"C. Deslee", voor:["orgel"] },
    { vak:"Begeleidingspraktijk piano", richting:"klassiek", loc:"avelgem",  dag:"ma", van:"18:00", tot:"19:00", lkr:"C. Speckstadt", voor:["piano"] },
    { vak:"Begeleidingspraktijk piano", richting:"klassiek", loc:"kortrijk", dag:"ma", van:"16:30", tot:"19:30", lkr:"C. Deslee", voor:["piano"], blok:true },
    { vak:"Begeleidingspraktijk piano", richting:"klassiek", loc:"kortrijk", dag:"di", van:"16:30", tot:"20:30", lkr:"C. Deslee", voor:["piano"], blok:true },
    { vak:"Begeleidingspraktijk piano", richting:"klassiek", loc:"kortrijk", dag:"vr", van:"17:30", tot:"19:30", lkr:"C. Speckstadt", voor:["piano"], blok:true },
    { vak:"Begeleidingspraktijk piano", richting:"klassiek", loc:"kortrijk", dag:"za", van:"09:30", tot:"10:30", lkr:"C. Speckstadt", voor:["piano"] },
    { vak:"Groepsmusiceren accordeon", richting:"klassiek", loc:"kortrijk", dag:"di", van:"18:30", tot:"19:30", lkr:"B. Ardenois", voor:["accordeon"] },
    { vak:"Groepsmusiceren gitaar", richting:"klassiek", loc:"avelgem",  dag:"wo", van:"18:15", tot:"19:15", lkr:"K. Boucquet", voor:["gitaar"] },
    { vak:"Groepsmusiceren gitaar", richting:"klassiek", loc:"kortrijk", dag:"di", van:"18:30", tot:"19:30", lkr:"A. Maeckelberghe", voor:["gitaar"] },
    { vak:"Groepsmusiceren gitaar (3e/4e graad)", richting:"klassiek", loc:"kortrijk", dag:"wo", van:"18:00", tot:"19:00", lkr:"A. Maeckelberghe", voor:["gitaar"], controleren:true },
    { vak:"Groepsmusiceren gitaar (3e/4e graad)", richting:"klassiek", loc:"kortrijk", dag:"vr", van:"18:30", tot:"19:30", lkr:"K. Boucquet", voor:["gitaar"], controleren:true },
    // "Groepsmusiceren - Jong Talent" (12:00-15:00, H. Jacobs) staat in de pdf zonder leesbare dag: niet opgenomen.
    { vak:"Kamermuziek", richting:"klassiek", loc:"kortrijk", dag:"za", van:"09:30", tot:"13:30", lkr:"R. Ackaert", voor:[], blok:true },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"aalbeke",  dag:"wo", van:"14:30", tot:"15:30", lkr:"E. Masschelein", voor:["piano"] },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"aalbeke",  dag:"za", van:"11:30", tot:"12:30", lkr:"E. Masschelein", voor:["piano"] },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"avelgem",  dag:"wo", van:"14:00", tot:"15:00", lkr:"A. Naessens", voor:["piano"] },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"avelgem",  dag:"do", van:"17:00", tot:"18:00", lkr:"M. Peeters", voor:["piano"] },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"avelgem",  dag:"vr", van:"17:15", tot:"18:15", lkr:"L. Deryckere", voor:["piano"] },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"heule",    dag:"wo", van:"17:00", tot:"18:00", lkr:"H. Coppé", voor:["piano"] },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"kortrijk", dag:"di", van:"15:00", tot:"16:00", lkr:"A. Naessens", voor:["piano"] },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"kortrijk", dag:"do", van:"17:30", tot:"18:30", lkr:"J. Brys", voor:["piano"] },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"kortrijk", dag:"do", van:"19:30", tot:"20:30", lkr:"A. Gevaert", voor:["piano"] },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"kortrijk", dag:"vr", van:"17:30", tot:"18:30", lkr:"H. Coppé", voor:["piano"] },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"kortrijk", dag:"za", van:"12:30", tot:"13:30", lkr:"H. Coppé", voor:["piano"] },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"gullegem", dag:"di", van:"19:00", tot:"20:00", lkr:"M. Ntibanoboka", voor:["piano"] },
    { vak:"Groepsmusiceren piano", richting:"klassiek", loc:"gullegem", dag:"wo", van:"16:00", tot:"17:00", lkr:"A. Gevaert", voor:["piano"] },
    // Onderstaande rijen staan in de pdf met de dag één regel verschoven; dag nagekeken op logica, graag bevestigen.
    { vak:"Groepsmusiceren slagwerk", richting:"klassiek", loc:"avelgem",  dag:"di", van:"19:15", tot:"20:15", lkr:"P. Bernaert", voor:["slagwerk"], controleren:true },
    { vak:"Groepsmusiceren slagwerk", richting:"klassiek", loc:"kortrijk", dag:"za", van:"09:30", tot:"10:30", lkr:"P. De Block", voor:["slagwerk"], controleren:true },
    { vak:"Groepsmusiceren slagwerk", richting:"klassiek", loc:"kortrijk", dag:"za", van:"11:30", tot:"12:30", lkr:"P. De Block", voor:["slagwerk"], controleren:true },
    { vak:"Groepsmusiceren strijkers", richting:"klassiek", loc:"avelgem", dag:"di", van:"17:15", tot:"19:15", lkr:"R. Ackaert", voor:["viool","cello","contrabas"], blok:true, controleren:true },
    { vak:"Groepsmusiceren fluit", richting:"klassiek", loc:"kortrijk", dag:"za", van:"08:30", tot:"10:30", lkr:"T. Vrijens", voor:["dwarsfluit"], blok:true, controleren:true },
    { vak:"Groepsmusiceren fluit", richting:"klassiek", loc:"kortrijk", dag:"za", van:"09:30", tot:"10:30", lkr:"H. Jacobs", voor:["dwarsfluit"], controleren:true },
    { vak:"Groepsmusiceren fluit", richting:"klassiek", loc:"kortrijk", dag:"za", van:"13:00", tot:"14:00", lkr:"H. Jacobs", voor:["dwarsfluit"], controleren:true },
    { vak:"Groepsmusiceren houtblazers", richting:"klassiek", loc:"avelgem", dag:"vr", van:"17:15", tot:"18:15", lkr:"L. Deryckere", voor:["dwarsfluit","hobo","klarinet","fagot","saxofoon"], controleren:true },
    { vak:"Groepsmusiceren klarinet", richting:"klassiek", loc:"heule", dag:"vr", van:"17:15", tot:"18:15", lkr:"L. Van Duffel", voor:["klarinet"], controleren:true },
    { vak:"Mini-strijkorkest", richting:"klassiek", loc:"kortrijk", dag:"wo", van:"15:00", tot:"16:00", lkr:"I. Brys", voor:["viool","cello","contrabas"], controleren:true },
    { vak:"Instrumentale improvisatie klassiek", richting:"klassiek", loc:"kortrijk", dag:"wo", van:"15:00", tot:"16:00", lkr:"B. Ardenois", voor:[], controleren:true },

    // Groepsmusiceren Jazz-Pop-Rock
    { vak:"Begeleidingspraktijk JPR", richting:"jpr", loc:"kortrijk", dag:"ma", van:"15:30", tot:"18:30", lkr:"M. Weyler", voor:["piano"], blok:true },
    { vak:"Begeleidingspraktijk JPR", richting:"jpr", loc:"kortrijk", dag:"za", van:"10:30", tot:"12:30", lkr:"R. Vantomme", voor:["piano"], blok:true },
    { vak:"Combo", richting:"jpr", loc:"kortrijk", dag:"ma", van:"18:30", tot:"20:30", lkr:"M. Weyler", voor:[], blok:true },
    { vak:"Combo", richting:"jpr", loc:"kortrijk", dag:"ma", van:"19:30", tot:"20:30", lkr:"I. Verbelen", voor:[] },
    { vak:"Combo", richting:"jpr", loc:"kortrijk", dag:"di", van:"20:45", tot:"21:45", lkr:"F. Foulon", voor:[] },
    { vak:"Combo", richting:"jpr", loc:"kortrijk", dag:"di", van:"19:30", tot:"20:30", lkr:"M. Vercammen", voor:[] },
    { vak:"Combo", richting:"jpr", loc:"kortrijk", dag:"wo", van:"16:00", tot:"17:00", lkr:"A. Steyaert", voor:[] },
    { vak:"Combo", richting:"jpr", loc:"kortrijk", dag:"wo", van:"18:00", tot:"19:00", lkr:"A. Steyaert", voor:[] },
    { vak:"Combo", richting:"jpr", loc:"kortrijk", dag:"wo", van:"15:00", tot:"16:00", lkr:"R. Banken", voor:[] },
    { vak:"Combo", richting:"jpr", loc:"kortrijk", dag:"wo", van:"19:00", tot:"20:00", lkr:"F.-J. Pauwels", voor:[] },
    { vak:"Combo", richting:"jpr", loc:"kortrijk", dag:"za", van:"12:30", tot:"13:30", lkr:"D. Elegheert", voor:[] },
    { vak:"Combo", richting:"jpr", loc:"kortrijk", dag:"za", van:"11:30", tot:"12:30", lkr:"D. Vantomme", voor:[] },
    { vak:"Creative Combo Lab (enkel richting Creërend Muzikant)", richting:"jpr", loc:"kortrijk", dag:"ma", van:"20:30", tot:"21:30", lkr:"M. Weyler", voor:[], enkelCreerend:true }
  ],

  /* PAD: individuele lessen Live/Studio Electronics (venster, 1 uur afspreken) */
  PAD_INDIVIDUEEL: [
    ["Live/Studio Electronics","kortrijk","ma","17:00","18:00","A. Malfait"],
    ["Live/Studio Electronics","kortrijk","ma","20:00","22:00","A. Malfait"],
    ["Live/Studio Electronics","kortrijk","di","18:00","22:00","T. Bosschaert"]
  ],

  /* Instrumentencarrousel: [instrument, locatie, dag, van, tot, leerkracht] */
  CARROUSEL: [
    ["viool","kortrijk","ma","18:30","19:30","Silvia Valletta"],
    ["accordeon","kortrijk","wo","13:00","14:00","Barbara Ardenois"],
    ["cello","kortrijk","wo","13:00","14:00","Isabelle Brys"],
    ["klarinet & saxofoon","kortrijk","wo","13:00","14:00","Livine De Ryckere"],
    ["piano","kortrijk","wo","13:00","14:00","Marith Van Nes"],
    ["zang","kortrijk","wo","14:30","15:30","Louke Vandorpe"],
    ["gitaar","kortrijk","vr","15:30","17:30","Lio Lazoore"],
    ["harp","kortrijk","vr","16:30","17:30","Fran Vancoillie"],
    ["dwarsfluit","kortrijk","za","11:30","12:30","Tom Vrijens"],
    ["fagot","kortrijk","za","09:00","10:00","Christine Pieters"],
    ["hobo","kortrijk","za","08:30","09:30","Anouk Vandenbussche"],
    ["klarinet","kortrijk","za","14:00","15:00","Lut Van Duffel"],
    ["koper","kortrijk","za","09:00","11:00","Tuur Verstaen"],
    ["piano","kortrijk","za","08:30","09:30","Esmee Breye"],
    ["piano","kortrijk","za","13:30","15:30","Robin Vantomme"],
    ["slagwerk","kortrijk","za","15:30","16:30","Ramses Vandewalle"],
    ["viool","kortrijk","za","10:00","11:00","Anouk Vandenbussche"],
    ["viool","avelgem","wo","14:00","15:00","Ashley Vandenbroucke"],
    ["gitaar","avelgem","wo","15:00","16:00","Claire Dognaux"],
    ["klarinet & saxofoon","avelgem","vr","15:15","16:15","Livine De Ryckere"],
    ["dwarsfluit","avelgem","vr","15:00","16:00","Helga Jacobs"],
    ["piano","avelgem","za","08:30","09:30","Denise Palasanu"]
  ],

  /* Volwassenen */
  VOLWASSENEN: {
    MCV: [
      { vak:"MCV Klassiek", richting:"klassiek", lj:["2.1"], loc:"kortrijk", dag:"di", van:"18:30", tot:"20:30", lkr:"S. Valetta" },
      { vak:"MCV Klassiek", richting:"klassiek", lj:["2.2"], loc:"kortrijk", dag:"wo", van:"19:00", tot:"21:00", lkr:"L. Hauspie" },
      { vak:"MCV Klassiek", richting:"klassiek", lj:["2.3"], loc:"kortrijk", dag:"ma", van:"18:30", tot:"20:30", lkr:"L. Pauwels" },
      { vak:"MCV JPR", richting:"jpr", lj:["2.1"], loc:"kortrijk", dag:"ma", van:"18:30", tot:"20:30", lkr:"F. Foulon" },
      { vak:"MCV JPR", richting:"jpr", lj:["2.2"], loc:"kortrijk", dag:"di", van:"18:30", tot:"20:30", lkr:"F. Foulon" },
      { vak:"MCV JPR", richting:"jpr", lj:["2.3"], loc:"kortrijk", dag:"wo", van:"19:00", tot:"21:00", lkr:"F. Foulon" },
      { vak:"MCV Vocaal", richting:"vocaal", lj:["2.1"], loc:"kortrijk", dag:"wo", van:"19:00", tot:"21:00", lkr:"C. De Cooman" },
      { vak:"MCV Vocaal", richting:"vocaal", lj:["2.2"], loc:"kortrijk", dag:"do", van:"18:30", tot:"20:30", lkr:"S. Valetta" },
      { vak:"MCV Vocaal", richting:"vocaal", lj:["2.3"], loc:"kortrijk", dag:"di", van:"18:30", tot:"20:30", lkr:"E. Oosthuyse" }
    ],
    MUZIEKLAB: [
      { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.1","3.2","3.3"], loc:"kortrijk", dag:"do", van:"19:30", tot:"20:30", lkr:"K. Dessein" },
      { vak:"Muzieklab Klassiek", richting:"klassiek", lj:["3.1","3.2","3.3"], loc:"kortrijk", dag:"wo", van:"20:00", tot:"21:00", lkr:"P. Celis" },
      { vak:"Muzieklab JPR", richting:"jpr", lj:["3.1","3.2","3.3"], loc:"kortrijk", dag:"di", van:"20:30", tot:"21:30", lkr:"L. Vandorpe" }
    ],
    KEUZE: [
      { vak:"Muzikale ontdekkingstochten", loc:"kortrijk", dag:"ma", van:"18:30", tot:"20:30", lkr:"K. Dessein" },
      { vak:"Muziekcultuur A", loc:"kortrijk", dag:"wo", van:"18:00", tot:"20:00", lkr:"K. Dessein" },
      { vak:"Muziekcultuur B", loc:"kortrijk", dag:"do", van:"14:30", tot:"16:30", lkr:"K. Dessein" },
      { vak:"Muziekgeschiedenis", loc:"kortrijk", dag:"do", van:"17:30", tot:"19:30", lkr:"K. Dessein" }
    ]
  },

  /* Prelude (volwassen beginners): [instrument, locatie, dag, van, tot, leerkracht] */
  PRELUDE: [
    ["basgitaar","kortrijk","wo","17:00","18:00","Sander Verstraete"],
    ["cello","kortrijk","di","20:30","21:30","Isabelle Brys"],
    ["drums","kortrijk","di","15:30","16:30","Stanny Rijckaert"],
    ["dwarsfluit","kortrijk","wo","18:00","19:00","Tom Vrijens"],
    ["fagot","kortrijk","wo","21:00","22:00","Christine Pieters"],
    ["gitaar","kortrijk","ma","18:30","19:30","Lio Lazoore"],
    ["hobo","kortrijk","za","12:00","13:00","Anouk Vandenbussche"],
    ["klarinet","kortrijk","za","15:00","16:00","Lut Van Duffel"],
    ["koper","kortrijk","za","13:00","15:00","Tuur Verstaen"],
    ["piano","kortrijk","ma","19:30","20:30","Esmee Breye"],
    ["piano","kortrijk","wo","14:00","16:00","Marith Van Nes"],
    ["piano","kortrijk","za","09:30","10:30","Esmee Breye"],
    ["klarinet/saxofoon","kortrijk","wo","14:00","15:00","Livine De Ryckere"],
    ["slagwerk","kortrijk","za","16:30","17:30","Ramses Vandewalle"],
    ["viool","kortrijk","ma","19:30","20:30","Silvia Valletta"],
    ["viool","kortrijk","za","11:00","12:00","Anouk Vandenbussche"],
    ["zang","kortrijk","wo","20:00","21:00","Louke Vandorpe"],
    ["zang","kortrijk","vr","17:00","20:00","Chiara Paganini"]
  ]
};
