import { useEffect } from 'react'
import LogoMarquee from '../components/LogoMarquee'

export default function OverOns() {
  useEffect(() => { document.title = "Title Here" }, [])

  return (
    <>
      <section className="![background-position:center] ![background-size:cover] ![background:url(/images/hero-bg5.jpg)_no-repeat] [overflow:hidden] [position:relative] m20:[background-position:bottom] m21:[background-position-x:center] m21:[background-position-y:bottom] m21:[background-size:cover] m21:[background:url(/images/hero-bg-mb1.jpg)_no-repeat]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%]">
          <div className="[align-items:end] [display:flex] [justify-content:end] [margin-inline:auto] [max-width:1220px] [min-height:920px] [padding-block:100px] [width:100%] m19:[min-height:750px] m20:[justify-content:center] m20:[min-height:625px] m20:[padding-bottom:40px] m21:[justify-content:center] m21:[min-height:455px] m21:[padding-bottom:40px]">
            <div className="[background:#fff] [border-radius:150px] [max-width:610px] [padding:50px_60px] [position:relative] m19:[max-width:580px] m20:[max-width:480px] m20:[padding:40px_45px] m21:[max-width:460px] m21:[padding:25px_45px]">
              <h2 className="[font-family:var(--helvetica-condensed)] [font-size:45px] [font-weight:900] m19:[font-size:50px] m20:[font-size:35px] m21:[font-size:26px]">
                {"WIJ KUNNEN ALLES REGELEN? "}
                <span className="[color:#2EA836]">
                  ZOISO!
                </span>
              </h2>
              <a className="[align-items:center] [background:var(--primaryColor)] [border-radius:100px] [bottom:-20px] [color:#fff] [display:flex] [font-size:20px] [font-weight:500] [gap:10px] [left:50%] [overflow:hidden] [padding-bottom:10px] [padding-inline:15px] [padding-left:10px] [padding-right:10px] [padding-top:10px] [position:absolute] [text-transform:uppercase] [transform:translateX(-50%)] [transition:0.3s] [white-space:nowrap] after:[background:#000] after:[content:''] after:[display:block] after:[height:100%] after:[position:absolute] after:[right:0] after:[top:0] after:[transition:0.4s] after:[width:0%] after:[z-index:-1] before:[background:#000] before:[content:''] before:[display:block] before:[height:100%] before:[left:0] before:[position:absolute] before:[top:0] before:[transition:0.4s] before:[width:0%] before:[z-index:-1] hover:after:[width:100%] hover:before:[width:100%] m20:[font-size:20px] m21:[font-size:13px]" href="#">
                <span>
                  CHECK JOUW MOGELIJKHEDEN
                </span>
                {" "}
                <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:18px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(90deg)] before:[content:''] m21:[font-size:12px]" />
              </a>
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
      <section className="![overflow:hidden] ![position:relative] [padding-bottom:100px] [padding-top:100px] m20:[padding-bottom:60px] m20:[padding-top:100px] m21:[padding-bottom:40px] m21:[padding-top:80px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[display:flex] [flex-direction:column] [gap:50px] [margin-inline:auto] [max-width:1220px] [padding-left:175px] [width:100%] m20:[padding-left:100px] m21:[gap:20px] m21:[padding-left:0]">
            <div className="[display:grid] [gap:30px] [grid-template-columns:1fr_1fr] m21:[display:grid] m21:[gap:20px] m21:[grid-template-columns:1fr]">
              <div className="[display:flex] [flex-direction:column] [gap:30px] m21:[gap:20px]">
                <div>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    <strong className="[color:var(--primaryColor)]">
                      ZOISO is een initatef van de gemeenten Bernheze, Boekel, Boxtel, ‘s-Hertogenbosch, Maashorst, Meierijstad, Sint-Michielsgestel, Vught en Oss.Vught en Oss.
                    </strong>
                    {" Wij helpen jou als huiseigenaar met onafhankelijk advies. Je krijgt duidelijk inzicht in subsidies en kosten. Als je dat wilt, begeleiden we je ook volledig bij de uitvoering. "}
                  </p>
                </div>
                <div>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    Voor ZOISO werken we samen met De Woonpas.
                  </p>
                </div>
                <div>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    De Woonpas heef onafankelijke adviseurs, die al jouw wensen en vragen met je bespreken. Ook lopen zij samen met jou door je huis om te kijken naar de mogelijkheden.
                  </p>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    Je ontvangt van de adviseur een voorstel dat precies past bij jouw situatie. In dit voorstel lees je welke isolatie mogelijk is, wat de kosten zijn, welke subsidies je kunt krijgen en hoeveel je kunt besparen met isolate.
                  </p>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    De adviseur is tjdens het hele traject jouw vaste aanspreekpunt. Je kunt hier terecht met al je vragen.
                  </p>
                </div>
              </div>
              <div className="[display:flex] [flex-direction:column] [gap:30px] m21:[gap:20px]">
                <div className="[display:flex] [width:100%]">
                  <img className="[aspect-ratio:1/1] [border-radius:50%] [object-fit:cover] [width:80%]" src="/images/content-image5.jpg" alt="" />
                </div>
                <div>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    Voor de uitvoering van de isolatie werkt De Woonpas met bedrijven die voldoen aan strenge eisen voor kwaliteit, garanties, duurzaamheid, continuïteit en prijs. Waar mogelijk wordt samengewerkt met lokale bedrijven.
                  </p>
                </div>
                <div>
                  <p className="![font-weight:700] [color:var(--primaryColor)] [font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    Garantes
                  </p>
                  <p className="[font-size:20px] m20:[font-size:20px] m21:[font-size:16px]">
                    {"Op alle isolatemaatregelen krijg je 10 jaar garante. "}
                    <span className="[color:#E41F1B]">
                      (ook als je het zelf doet?
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <LogoMarquee className="" itemClassName="[align-items:center] [display:flex] [justify-content:center] [padding:20px]" items={[
        <>
          <div className="[align-items:center] [display:flex] [justify-content:center] [padding:20px]">
            <img src="/images/brands1.jpeg" />
          </div>
        </>,
        <>
          <div className="[align-items:center] [display:flex] [justify-content:center] [padding:20px]">
            <img src="/images/brands2.jpg" />
          </div>
        </>,
        <>
          <div className="[align-items:center] [display:flex] [justify-content:center] [padding:20px]">
            <img src="/images/brands3.png" />
          </div>
        </>,
        <>
          <div className="[align-items:center] [display:flex] [justify-content:center] [padding:20px]">
            <img src="/images/brands4.png" />
          </div>
        </>,
        <>
          <div className="[align-items:center] [display:flex] [justify-content:center] [padding:20px]">
            <img src="/images/brands5.png" />
          </div>
        </>,
        <>
          <div className="[align-items:center] [display:flex] [justify-content:center] [padding:20px]">
            <img src="/images/brands6.png" />
          </div>
        </>,
        <>
          <div className="[align-items:center] [display:flex] [justify-content:center] [padding:20px]">
            <img src="/images/brands7.png" />
          </div>
        </>,
        <>
          <div className="[align-items:center] [display:flex] [justify-content:center] [padding:20px]">
            <img src="/images/brands8.png" />
          </div>
        </>,
        <>
          <div className="[align-items:center] [display:flex] [justify-content:center] [padding:20px]">
            <img src="/images/brands9.png" />
          </div>
        </>
      ]} />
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
