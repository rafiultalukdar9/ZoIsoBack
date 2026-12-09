import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function LandingPage() {
  useEffect(() => { document.title = "Title Here" }, [])

  return (
    <>
      <main className="[overflow:hidden] [padding-bottom:60px] [padding-top:125px] [position:relative] [z-index:2] m20:[display:flex] m20:[flex-direction:column] m20:[padding-bottom:0] m20:[padding-top:80px] m21:[display:flex] m21:[flex-direction:column] m21:[padding-bottom:0] m21:[padding-top:50px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[align-items:start] [display:flex] [flex-direction:column] [gap:60px] m21:[gap:35px]">
            <h2 className="[font-family:var(--helvetica-condensed)] [font-size:80px] [font-weight:900] m19:[font-size:70px] m20:[font-size:70px] m21:[font-size:40px]">
              {"ZORGELOOS ISOLEREN "}
              <br />
              {" BEGINT HIER. "}
              <br />
              {" "}
              <span className="[color:var(--primaryColor)]">
                ZOISO!
              </span>
            </h2>
            <div className="[display:flex] [flex-direction:column] [gap:20px] [margin-top:20px] m21:[margin-top:0]">
              <div className="[font-size:18px] [max-width:505px]">
                <p>
                  Je huis isoleren is een goed idee. Wil je weten of jouw woning in aanmerking komt voor een subsidie. Doe hier vrijblijvend de postcodecheck. Vul je postcode in en we verwijzen je door naar de juiste startpagina van jouw gemeente.
                </p>
              </div>
              <div className="[align-items:start] [display:flex] [flex-direction:column] [gap:20px]">
                <p className="[color:var(--primaryColor)] [font-size:18px] [font-weight:600]">
                  <span>
                    VUL HIER JE POSTCODE IN
                  </span>
                </p>
                <div className="[align-items:center] [background:#E3E3DF] [border-radius:100px] [display:flex] [gap:10px] [max-width:350px] [width:100%]">
                  <input className="[color:#fff] [flex:1] [font-size:24px] [font-weight:700] [padding-inline:10px] [text-align:center] [width:100%]" type="text" defaultValue="5343 AD" />
                  {" "}
                  <button className="[align-items:center] [background:var(--primaryColor)] [border-radius:100px] [color:#fff] [display:flex] [font-size:20px] [font-weight:700] [gap:10px] [padding-bottom:15px] [padding-left:25px] [padding-right:10px] [padding-top:15px] [text-transform:uppercase] [transition:0.3s] hover:[background:#000]">
                    {"CHECK "}
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(90deg)] before:[content:'']" />
                  </button>
                </div>
              </div>
            </div>
            <div className="[align-items:center] [display:flex] [gap:80px] m19:[gap:40px] m20:[gap:40px] m21:[align-items:start] m21:[flex-direction:column] m21:[gap:40px]">
              <div className="[background:#FDE4D2] [display:flex] [flex-direction:column] [gap:20px] [padding:20px]">
                <h4 className="[font-family:var(--helvetica-condensed)] [font-size:25px] [font-weight:900]">
                  {"Er is subsidie beschikbaar "}
                  <br />
                  {"voor de volgende isolatie: "}
                </h4>
                <ul className="[list-style:disc] [padding-left:20px]">
                  <li>
                    <Link className="[font-weight:700] hover:[color:var(--primaryColor)]" to="/vloerisolatie">
                      Vloerisolatie
                    </Link>
                  </li>
                  <li>
                    <Link className="[font-weight:700] hover:[color:var(--primaryColor)]" to="/bodemisolatie">
                      Bodemisolatie
                    </Link>
                  </li>
                  <li>
                    <Link className="[font-weight:700] hover:[color:var(--primaryColor)]" to="/spouwmuurisolatie">
                      Spouwmuurisolatie
                    </Link>
                  </li>
                  <li>
                    <Link className="[font-weight:700] hover:[color:var(--primaryColor)]" to="/isolatie">
                      Isolatieglas
                    </Link>
                  </li>
                  <li>
                    <Link className="[font-weight:700] hover:[color:var(--primaryColor)]" to="/dakisolatie">
                      Dakisolatie (plat dak en schuin dak)
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="[display:flex] [flex-direction:column] [gap:30px]">
                <div className="[display:flex] [flex-direction:column] [gap:10px]">
                  <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [display:flex] [height:70px] [justify-content:center] [padding:15px] [width:70px]">
                    <img src="/images/analysis.png" alt="" />
                  </div>
                  <h4 className="[font-family:var(--helvetica-condensed)] [font-size:25px] [font-weight:900]">
                    VOORDELEN OP RIJ
                  </h4>
                </div>
                <ul className="[list-style:disc] [padding-left:20px]">
                  <li>
                    <a className="[font-weight:700]" href="#">
                      Lagere energierekening
                    </a>
                  </li>
                  <li>
                    <a className="[font-weight:700]" href="#">
                      Meer wooncomfort
                    </a>
                  </li>
                  <li>
                    <a className="[font-weight:700]" href="#">
                      Waardestijging huis
                    </a>
                  </li>
                  <li>
                    <a className="[font-weight:700]" href="#">
                      Bijdrage aan beter milieu
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="[font-size:14px] [font-weight:700] [text-transform:uppercase]">
              {"ZOISO is een initiatief van de gemeente Bernheze, Boekel, Boxtel, ‘s-Hertogenbosch, Sint-Michielsgestel, Maashorst, Meierijstad, Oss EN Vught "}
            </div>
          </div>
        </div>
        <img className="[bottom:0] [max-width:820px] [position:absolute] [right:0] [width:50%] [z-index:-1] m20:[margin-left:auto] m20:[margin-top:50px] m20:[position:unset] m20:[width:80%] m21:[margin-left:auto] m21:[margin-top:50px] m21:[position:unset] m21:[width:80%]" src="/images/landing-page-img.png" alt="" />
        {" "}
        <img className="![display:none] [bottom:-45px] [left:-45px] [max-width:780px] [position:absolute] [width:100%] [z-index:-2] m3:![display:block]" src="/images/home-ractangle.png" alt="" />
      </main>
    </>
  )
}
