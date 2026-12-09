import { useEffect } from 'react'

export default function Ventilatie() {
  useEffect(() => { document.title = "Title Here" }, [])

  return (
    <>
      <section className="![overflow:hidden] ![position:relative] [padding-bottom:100px] [padding-top:100px] m20:[padding-bottom:60px] m20:[padding-top:100px] m21:[padding-bottom:40px] m21:[padding-top:80px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[display:flex] [flex-direction:column] [gap:50px] [margin-inline:auto] [max-width:1220px] [padding-left:175px] [width:100%] m20:[padding-left:100px] m21:[gap:20px] m21:[padding-left:0]">
            <div>
              <h2 className="[font-family:var(--helvetica-condensed)] [font-size:40px] [font-weight:900] [text-transform:uppercase] m21:[font-size:30px]">
                ventilatie
              </h2>
            </div>
            <div className="[display:grid] [gap:30px] [grid-template-columns:1fr_1fr] m21:[display:grid] m21:[gap:20px] m21:[grid-template-columns:1fr]">
              <div className="[display:flex] [flex-direction:column] [gap:30px] m21:[gap:20px]">
                <div>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    <strong>
                      Waarom belangrijk
                    </strong>
                  </p>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    {"In je huis ontstaat contnu vervuilde lucht door o.a. ademen (CO₂), koken, douchen, wassen en drogen, huisdieren en schoonmaakmiddelen. Zonder ventilatie blijft de vervuilde lucht hangen, wat kan leiden tot hoofdpijn, slaperigheid, schimmelvorming, slechte luchtkwaliteit, houtrot of vochtproblemen. Naarmate je huis beter geïsoleerd is, wordt ventlate belangrijker. "}
                  </p>
                </div>
                <div>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    <strong>
                      Wat is het
                    </strong>
                  </p>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    {"Ventlate is het structureel verversen van lucht in je woning om gezond, droog en comfortabel te wonen. "}
                    <br />
                    {" Natuurlijke ventlate gebeurt via open ramen, roosters boven ramen, kieren en naden. Bij mechanische ventilatie zuigt een ventilatiesysteem lucht af uit badkamer, toilet en keuken. Frisse lucht komt binnen via roosters. Via kieren en ventilatie gaat ongeveer 15% van de warmte in huis verloren. "}
                  </p>
                </div>
                <div>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    <strong>
                      Kosten
                    </strong>
                  </p>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    {"De roosters in ramen/muren of ventilatieventielen kosten tussen € 70 en € 125 per rooster inclusief plaatsing. Dit zijn roosters voor frisse lucht, geen volledig systeem. De ventilatiemaatregel komt alleen voor subsidie in aanmerking als deze wordt gecombineerd met minimaal één energiebesparende isolatemaatregel. "}
                  </p>
                </div>
                <div>
                  <p className="[color:var(--primaryColor)] [font-size:20px] [font-style:italic] m20:[font-size:20px] m21:[font-size:16px]">
                    {"Let op: de exacte kosten voor jouw woning kunnen pas worden bepaald na een goede inspectie. "}
                  </p>
                </div>
              </div>
              <div className="[display:flex] [flex-direction:column] [gap:30px] m21:[gap:20px]">
                <div className="[background:#F3F8F1] [margin-left:-15px] [padding:15px]">
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    <strong>
                      Voordelen
                    </strong>
                  </p>
                  <ul className="[list-style:disc] [padding-left:20px]">
                    <li className="[font-size:20px] m21:[font-size:16px]">
                      Vervuilde lucht verdwijnt uit je huis.
                    </li>
                    <li className="[font-size:20px] m21:[font-size:16px]">
                      Relatef lage kosten.
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    <strong>
                      {"Rommel indicator "}
                      <span className="[color:var(--primaryColor)]">
                        ✱
                      </span>
                    </strong>
                  </p>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    {"Het aanbrengen van ventlateroosters geef slechts beperkte rommel. Er is sprake van licht boorwerk, meestal duurt het werk 1 tot 2 uur per raam en er kunnen resten van zaagsel of glas achterblijven. Er vindt geen hak- of breekwerk plaats in muren. "}
                  </p>
                </div>
                <div>
                  <div>
                    <img src="/images/mc38-naden-en-kieren.png" alt="" />
                  </div>
                  <div className="[background:var(--primaryColor)] [padding:20px_15px]">
                    <p className="[color:#fff] [font-size:20px] m20:[color:#fff] m20:[font-size:18px] m21:[color:#fff] m21:[font-size:16px]">
                      Via ventilatie en kieren gaat veel warmte verloren. Je kunt zelf ook maatregelen nemen om dit terug te brengen, zoals het plaatsen van tochtstrips.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <img className="[position:absolute] [right:-24px] [top:50px] m20:[max-width:35px] m20:[right:-15px] m21:[max-width:26px] m21:[right:-12px] m21:[top:30px]" src="/images/color-plate-img.png" alt="" />
        {" "}
        <a className="![display:none] [align-items:center] [font-size:24px] [font-weight:700] [gap:10px] [position:absolute] [right:70px] [top:100px] [transform:rotate(-90deg)] m3:![display:flex]" href="#">
          <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:300] [line-height:1] [text-rendering:auto] before:[content:'']" />
          {" "}
          <span>
            SCROLL
          </span>
        </a>
      </section>
      <section className="[margin-inline:auto] [max-width:1220px] [padding-bottom:60px] [width:100%]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[padding-left:175px] m20:[padding-left:100px] m21:[gap:20px] m21:[padding-left:0]">
            <ul className="[align-items:center] [display:flex] [flex-wrap:wrap] [gap:10px_60px] m21:[gap:10px_30px]">
              <li>
                <a className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:22px] [font-weight:900] hover:[color:#000] m20:[color:var(--primaryColor)] m20:[font-family:var(--helvetica-condensed)] m20:[font-size:20px] m20:[font-weight:900] m21:[font-size:16px]" href="#">
                  SPOUWMUURISOLATIE
                </a>
              </li>
              <li>
                <a className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:22px] [font-weight:900] hover:[color:#000] m20:[color:var(--primaryColor)] m20:[font-family:var(--helvetica-condensed)] m20:[font-size:20px] m20:[font-weight:900] m21:[font-size:16px]" href="#">
                  VLOERISOLATIE
                </a>
              </li>
              <li>
                <a className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:22px] [font-weight:900] hover:[color:#000] m20:[color:var(--primaryColor)] m20:[font-family:var(--helvetica-condensed)] m20:[font-size:20px] m20:[font-weight:900] m21:[font-size:16px]" href="#">
                  BODEMISOLATIE
                </a>
              </li>
              <li>
                <a className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:22px] [font-weight:900] hover:[color:#000] m20:[color:var(--primaryColor)] m20:[font-family:var(--helvetica-condensed)] m20:[font-size:20px] m20:[font-weight:900] m21:[font-size:16px]" href="#">
                  HR++ GLAS
                </a>
              </li>
              <li>
                <a className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:22px] [font-weight:900] hover:[color:#000] m20:[color:var(--primaryColor)] m20:[font-family:var(--helvetica-condensed)] m20:[font-size:20px] m20:[font-weight:900] m21:[font-size:16px]" href="#">
                  VENTILATIE
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="[background:var(--primaryColor)] [padding-bottom:100px] [padding-top:127px] [position:relative] [z-index:2] m19:[padding-bottom:90px] m19:[padding-top:100px] m20:[padding-bottom:80px] m20:[padding-top:80px] m21:[padding-bottom:70px] m21:[padding-top:49px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[align-items:start] [display:flex] [gap:49px] [margin-inline:auto] [max-width:1220px] [padding-left:175px] [width:100%] m20:[padding-left:100px] m21:[flex-direction:column] m21:[gap:30px] m21:[padding-left:0]">
            <div className="[max-width:90px] m21:[max-width:60px]">
              <img src="/images/power-icon.png" alt="" />
            </div>
            <div className="[display:flex] [flex-direction:column] [flex:1] [gap:16px] [margin-top:10px]">
              <h2 className="[color:#fff] [font-family:var(--helvetica-condensed)] [font-size:40px] [font-weight:900] m21:[font-size:30px]">
                ZET NU DE EERSTE STAP
              </h2>
              <p className="![color:rgba(var(--bs-dark-rgb),_var(--bs-text-opacity))] [--bs-text-opacity:1] [font-size:20px] m2:![display:none]">
                Kies je voor begeleiding van ZOISO, dan ziet het traject er zo uit:
              </p>
              <p className="[color:#fff] [font-size:20px]">
                {"Meld je aan voor een vrijblijvend gesprek via onderstaande knop. "}
                <br className="![display:none] m2:![display:block]" />
                {"Of bel ons op 088 - 3443 300. "}
              </p>
              <a className="[align-items:center] [background:#A7C627] [border-radius:100px] [color:var(--whiteColor)] [display:inline-flex] [font-size:20px] [font-weight:500] [gap:10px] [overflow:hidden] [padding:10px_14px] [position:relative] [transition:0.3s] [width:fit-content] [z-index:2] after:[background:#000] after:[content:''] after:[display:block] after:[height:100%] after:[position:absolute] after:[right:0] after:[top:0] after:[transition:0.4s] after:[width:0%] after:[z-index:-1] before:[background:#000] before:[content:''] before:[display:block] before:[height:100%] before:[left:0] before:[position:absolute] before:[top:0] before:[transition:0.4s] before:[width:0%] before:[z-index:-1] hover:[background:#000] hover:after:[width:100%] hover:before:[width:100%] m21:[font-size:17px]" href="#">
                <span>
                  AANMELDEN
                </span>
                {" "}
                <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] before:[content:'']" />
              </a>
            </div>
          </div>
        </div>
        <img className="[bottom:8%] [max-width:17%] [position:absolute] [right:12%] [z-index:-1] m20:[max-width:30%] m20:[right:0] m21:[max-width:30%] m21:[right:0]" src="/images/home-ractangle-colored.png" alt="" />
        <div className="[overflow:hidden] [position:absolute] [right:0] [top:-165px] [z-index:10] m21:[max-width:35px] m21:[top:110%]">
          <img className="[transform:translateX(20px)]" src="/images/color-plate-img.png" alt="" />
        </div>
      </section>
    </>
  )
}
