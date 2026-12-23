# Dakwerken RB

Voorstel voor een website, gemaakt door Samuel. Nog geen officiële site: bovenaan staat een demobalk en zoekmachines worden geweigerd (`noindex`).

**Probleem:** De zaak heeft geen eigen site en krijgt aanvragen via platforms die per aanvraag geld vragen en dezelfde klant aan meerdere dakwerkers geven. Een klant met een lek schrijft vaak alleen dat het lekt, dus de dakwerker moet eerst terugbellen of ter plaatse gaan kijken.

**Oplossing:** De klant tikt op het huis waar het lekt, leest wat hij nu zelf veilig kan doen, en stuurt plaats, dringendheid, foto's en adres in één bericht. De dakwerker weet meteen welk materiaal hij moet meenemen en betaalt geen tussenpersoon.

## Feiten en bronnen
| Feit | Bron |
|---|---|
| Adres Pinksterbloemstraat 10, gsm +32 471 90 65 38 | Google Maps |
| BV, BE 1011.830.061 | Companyweb |
| Platte en hellende daken, goten, zink, koper, EPDM, isolatie, herstellingen, gevels en voegen | Trustlocal, Solvari en Google Maps |
| 9,6 op 10 bij 26 beoordelingen | Trustlocal, december 2026 |
| Foto van de stelling met nieuwe rode pannen | Google Maps |

## Nog na te vragen bij de zaak
- Of WhatsApp op dit nummer werkt en of aanvragen daar mogen binnenkomen.
- Hoe ver hij rijdt en hoe snel hij bij een lek kan zijn.
- Of de tips bij elk onderdeel kloppen met hoe hij het zelf uitlegt.
- Eigen foto's van voor en na, met toestemming van de klant.
- Een logo als dat er is.
- De juiste schrijfwijze van de vennootschap.

## Hoe het werkt
Gewone HTML, CSS en JavaScript, geen bouwstap. Openen kan met `index.html`, online zetten kan met GitHub Pages (branch `main`, map `/`).

- `js/zaak.js`: gegevens van de zaak (openingsuren, telefoon). Hier pas je de uren aan.
- `js/site.js`: de functies van deze site. `js/basis.js`: menu, live openingsuren, berichtvenster. `js/laad.js`: laadscherm.
- `css/site.css`: de stijl van de zaak. `css/basis.css`: gedeelde bouwstenen.
- `3d/`: het 3D-model met de viewer (three.js). `img/` bevat een gewone foto ervan voor toestellen zonder 3D.
- Testen op een ander moment: zet `?nu=5-10:30` achter het adres (0 is maandag, dan het uur).

Zodra de zaak akkoord is: demobalk weg, `noindex` weg, foto's van de zaak erin en de knoppen laten versturen in plaats van het voorbeeld tonen.
