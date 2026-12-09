import { useEffect } from 'react'
import SwiperLite from '../components/SwiperLite'

export default function Home() {
  useEffect(() => { document.title = "Home" }, [])

  return (
    <>
      <section className="[background-position:50%_70%] [background-size:cover] [background:url(/images/hero-img1.jpg)_no-repeat] [overflow:hidden] [position:relative] m20:[background-position:bottom] m21:[background-position-x:center] m21:[background-position-y:bottom] m21:[background-size:cover] m21:[background:url(/images/hero-bg-mb1.jpg)_no-repeat]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%]">
          <div className="[align-items:end] [display:flex] [justify-content:end] [margin-inline:auto] [max-width:1220px] [min-height:920px] [padding-block:100px] [width:100%] m19:[min-height:750px] m20:[justify-content:center] m20:[min-height:625px] m20:[padding-bottom:40px] m21:[justify-content:center] m21:[min-height:455px] m21:[padding-bottom:40px]">
            <div className="[background:#fff] [border-radius:150px] [max-width:610px] [padding:50px_60px] [position:relative] m19:[max-width:580px] m20:[max-width:480px] m20:[padding:40px_45px] m21:[max-width:460px] m21:[padding:25px_45px]">
              <h2 className="[font-family:var(--helvetica-condensed)] [font-size:45px] [font-weight:900] m19:[font-size:50px] m20:[font-size:35px] m21:[font-size:26px]">
                {"ZORGELOOS ISOLEREN BEGINT HIER. "}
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
      <section className="[padding-bottom:56px] [padding-top:96px] m20:[padding-bottom:50px] m20:[padding-top:70px] m21:[padding-bottom:50px] m21:[padding-top:59px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[display:flex] [flex-direction:column] [gap:58px] [margin-inline:auto] [max-width:1220px] [padding-left:175px] [width:100%] m20:[display:flex] m20:[flex-direction:column] m20:[gap:58px] m20:[padding-left:100px] m21:[display:flex] m21:[flex-direction:column] m21:[gap:51px] m21:[padding-left:0]">
            <p className="[font-size:20px] [font-weight:700] [line-height:1.5] m20:[font-size:18px] m21:[font-size:16px] m21:[line-height:1.7]">
              <span className="[color:var(--primaryColor)]">
                Je huis isoleren is een goed idee.
              </span>
              {" Je energierekening gaat omlaag, je woont prettig en je huis wordt meer waard. Toch twijfelen veel huiseigenaren. Dat is heel normaal. Isoleren lijkt vaak lastig. Er is veel informatie en adviezen spreken elkaar soms tegen. Het is niet altijd duidelijk wie je kunt vertrouwen. Ook de kosten en het regelwerk kunnen zorgen voor stress. "}
            </p>
            <p className="[font-size:20px] [font-weight:700] [line-height:1.5] m20:[font-size:18px] m21:[font-size:16px] m21:[line-height:1.7]">
              <span className="[color:var(--primaryColor)]">
                ZOISO helpt je hierbij
              </span>
              {". We geven je inzicht in kosten en besparingen, nemen veel werk uit handen en zorgen dat isoleren ook mogelijk is als je geen spaargeld hebt. En als je dat wilt, begeleiden we je van begin tot eind. "}
            </p>
          </div>
        </div>
      </section>
      <section className="[background:#F0F0EE] [padding-block:78px] m21:[padding-block:55px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[align-items:start] [display:flex] [gap:95px] [margin-inline:auto] [max-width:1220px] [padding-left:175px] [width:100%] m19:[gap:70px] m20:[flex-direction:column-reverse] m20:[gap:70px] m20:[padding-left:100px] m21:[flex-direction:column-reverse] m21:[gap:20px] m21:[padding-left:0]">
            <div className="[display:flex] [flex-direction:column] [flex:1] [gap:30px]">
              <div className="[align-items:center] [display:flex] [gap:62px] [margin-bottom:26px] m19:[gap:40px] m20:[gap:40px] m21:[align-items:start] m21:[flex-direction:column] m21:[gap:16px] m21:[margin-bottom:0]">
                <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [display:flex] [height:90px] [justify-content:center] [width:90px] m21:[height:60px] m21:[padding:5px] m21:[width:60px]">
                  <img src="/images/user-icon.png" alt="" />
                </div>
                <h4 className="[flex:1] [font-family:var(--helvetica-condensed)] [font-size:40px] [font-weight:900] m19:[font-size:40px] m20:[font-size:40px] m21:[font-size:30px]">
                  VOOR WIE?
                </h4>
              </div>
              <div className="[max-width:750px]">
                <p className="[font-size:20px] [font-weight:700] [line-height:1.5] m20:[font-size:20px] m21:[font-size:16px]">
                  Als je een koophuis hebt met de ingang op de begane grond, kun je meedoen met ZOISO. De gemeente stelt subsidie beschikbaar voor isolatie. Aan de subsidie zijn voorwaarden verboden. Check hieronder of je recht hebt op subsidie.
                </p>
              </div>
              <a className="[align-items:center] [background:var(--primaryColor)] [border-radius:100px] [color:var(--whiteColor)] [display:inline-flex] [font-size:20px] [font-weight:500] [gap:10px] [overflow:hidden] [padding:10px_14px] [position:relative] [transition:0.3s] [width:fit-content] [z-index:2] after:[background:#000] after:[content:''] after:[display:block] after:[height:100%] after:[position:absolute] after:[right:0] after:[top:0] after:[transition:0.4s] after:[width:0%] after:[z-index:-1] before:[background:#000] before:[content:''] before:[display:block] before:[height:100%] before:[left:0] before:[position:absolute] before:[top:0] before:[transition:0.4s] before:[width:0%] before:[z-index:-1] hover:after:[width:100%] hover:before:[width:100%] m21:[font-size:17px]" href="#">
                <span>
                  {"HEB IK RECHT OP SUBSIDIE? "}
                </span>
                {" "}
                <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] before:[content:'']" />
              </a>
            </div>
            <div className="[flex:1] [max-width:400px]">
              <div>
                <img className="[aspect-ratio:1/1] [border-radius:50%] [object-fit:cover] [width:100%]" src="/images/voor-img.jpg" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="[padding-bottom:61px] [padding-top:133px] m20:[padding-bottom:50px] m20:[padding-top:100px] m21:[padding-bottom:37px] m21:[padding-top:25px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[margin-inline:auto] [max-width:1220px] [padding-left:175px] [width:100%] m20:[padding-left:100px] m21:[gap:20px] m21:[padding-left:0]">
            <div className="[align-items:center] [display:flex] [gap:50px] m20:[gap:40px] m21:[align-items:start] m21:[flex-direction:column] m21:[gap:20px]">
              <div className="[align-items:center] [aspect-ratio:1/1] [background:var(--primaryColor)] [border-radius:50%] [display:flex] [height:90px] [justify-content:center] [padding:20px] [width:90px] m21:[height:60px] m21:[padding:15px] m21:[width:60px]">
                <img className="[width:100%]" src="/images/home-ractangle.png" alt="" />
              </div>
              <div className="[display:flex] [flex-direction:column] [flex:1] [gap:10px]">
                <h2 className="[font-family:var(--helvetica-condensed)] [font-size:40px] [font-weight:900] m19:[font-size:40px] m20:[font-size:40px] m21:[font-size:30px]">
                  ZO WERKT VOLLEDIGE ONTZORGING
                </h2>
                <p className="[font-size:20px] m21:[font-size:16px] m21:[max-width:235px]">
                  Kies je voor begeleiding van ZOISO, dan ziet het stappenplan er zo uit:
                </p>
              </div>
            </div>
            <div className="![display:none] [gap:30px] [grid-template-columns:repeat(5,_1fr)] [margin-top:80px] m19:[grid-template-columns:repeat(4,_1fr)] m19:[margin-top:60px] m20:[grid-template-columns:repeat(3,_1fr)] m20:[margin-top:60px] m21:[grid-template-columns:1fr] m21:[margin-top:35px] m2:![display:grid]">
              <div className="[display:flex] [flex-direction:column] m21:[padding-left:15px] m21:[position:relative]">
                <div className="[background:#F3F3F1] [border-radius:200px] [display:flex] [flex-direction:column] [font-size:20px] [font-weight:700] [gap:15px] [min-height:370px] [padding:45px_20px] [text-align:center] m21:[align-items:start] m21:[font-size:15px] m21:[gap:9px] m21:[line-height:1.25] m21:[min-height:fit-content] m21:[padding:20px_25px] m21:[text-align:left]">
                  <p>
                    {"Meld je "}
                    <br />
                    {" aan via "}
                    <br />
                    {" deze website "}
                    <br />
                    {" of bel ons op "}
                    <br />
                    {" "}
                    <a href="#">
                      088 - 344 3300
                    </a>
                  </p>
                </div>
                <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [margin-top:-30px] m21:[left:0] m21:[margin:0] m21:[position:absolute] m21:[top:50%] m21:[transform:translateY(-50%)]">
                  <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [color:#fff] [display:flex] [font-family:var(--helvetica-condensed)] [font-size:47px] [font-weight:900] [height:60px] [justify-content:center] [width:60px] m21:[font-size:17px] m21:[height:30px] m21:[width:30px]">
                    1
                  </div>
                  <h4 className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:700] m21:[color:var(--primaryColor)] m21:[font-family:var(--helvetica-condensed)] m21:[font-size:15px] m21:[font-weight:900]">
                    AANMELDEN
                  </h4>
                </div>
              </div>
              <div className="[display:flex] [flex-direction:column] m21:[padding-left:15px] m21:[position:relative]">
                <div className="[background:#F3F3F1] [border-radius:200px] [display:flex] [flex-direction:column] [font-size:20px] [font-weight:700] [gap:15px] [min-height:370px] [padding:45px_20px] [text-align:center] m21:[align-items:start] m21:[font-size:15px] m21:[gap:9px] m21:[line-height:1.25] m21:[min-height:fit-content] m21:[padding:20px_25px] m21:[text-align:left]">
                  <p>
                    {"Een onafhankelijk adviseur bespreekt jouw wensen "}
                    <br />
                    {" en vragen"}
                  </p>
                </div>
                <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [margin-top:-30px] m21:[left:0] m21:[margin:0] m21:[position:absolute] m21:[top:50%] m21:[transform:translateY(-50%)]">
                  <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [color:#fff] [display:flex] [font-family:var(--helvetica-condensed)] [font-size:47px] [font-weight:900] [height:60px] [justify-content:center] [width:60px] m21:[font-size:17px] m21:[height:30px] m21:[width:30px]">
                    2
                  </div>
                  <h4 className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:700]">
                    INTAKE
                  </h4>
                </div>
              </div>
              <div className="[display:flex] [flex-direction:column] m21:[padding-left:15px] m21:[position:relative]">
                <div className="[background:#F3F3F1] [border-radius:200px] [display:flex] [flex-direction:column] [font-size:20px] [font-weight:700] [gap:15px] [min-height:370px] [padding:45px_20px] [text-align:center] m21:[align-items:start] m21:[font-size:15px] m21:[gap:9px] m21:[line-height:1.25] m21:[min-height:fit-content] m21:[padding:20px_25px] m21:[text-align:left]">
                  <p>
                    De adviseur bekijkt samen met jou de mogelijkheden bij jou thuis
                  </p>
                </div>
                <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [margin-top:-30px] m21:[left:0] m21:[margin:0] m21:[position:absolute] m21:[top:50%] m21:[transform:translateY(-50%)]">
                  <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [color:#fff] [display:flex] [font-family:var(--helvetica-condensed)] [font-size:47px] [font-weight:900] [height:60px] [justify-content:center] [width:60px] m21:[font-size:17px] m21:[height:30px] m21:[width:30px]">
                    3
                  </div>
                  <h4 className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:700] m21:[color:var(--primaryColor)] m21:[font-family:var(--helvetica-condensed)] m21:[font-size:15px] m21:[font-weight:900]">
                    INSPECTIE
                  </h4>
                </div>
              </div>
              <div className="[display:flex] [flex-direction:column] m21:[padding-left:15px] m21:[position:relative]">
                <div className="[background:#F3F3F1] [border-radius:200px] [display:flex] [flex-direction:column] [font-size:20px] [font-weight:700] [gap:15px] [min-height:370px] [padding:45px_20px] [text-align:center] m21:[align-items:start] m21:[font-size:15px] m21:[gap:9px] m21:[line-height:1.25] m21:[min-height:fit-content] m21:[padding:20px_25px] m21:[text-align:left]">
                  <p>
                    Je ontvangt
                    <br />
                    {" een persoonlijk advies, inclusief "}
                    <br />
                    {" kosten en besparingen"}
                  </p>
                </div>
                <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [margin-top:-30px] m21:[left:0] m21:[margin:0] m21:[position:absolute] m21:[top:50%] m21:[transform:translateY(-50%)]">
                  <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [color:#fff] [display:flex] [font-family:var(--helvetica-condensed)] [font-size:47px] [font-weight:900] [height:60px] [justify-content:center] [width:60px] m21:[font-size:17px] m21:[height:30px] m21:[width:30px]">
                    4
                  </div>
                  <h4 className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:700] m21:[color:var(--primaryColor)] m21:[font-family:var(--helvetica-condensed)] m21:[font-size:15px] m21:[font-weight:900]">
                    AANBOD OP MAAT
                  </h4>
                </div>
              </div>
              <div className="[display:flex] [flex-direction:column] m21:[padding-left:15px] m21:[position:relative]">
                <div className="[background:#F3F3F1] [border-radius:200px] [display:flex] [flex-direction:column] [font-size:20px] [font-weight:700] [gap:15px] [min-height:370px] [padding:45px_20px] [text-align:center] m21:[align-items:start] m21:[font-size:15px] m21:[gap:9px] m21:[line-height:1.25] m21:[min-height:fit-content] m21:[padding:20px_25px] m21:[text-align:left]">
                  <p>
                    {"Ga je akkoord? Dan regelen wij "}
                    <br />
                    {" de uitvoering"}
                  </p>
                  <p className="![margin-top:0.25rem]">
                    <span className="[color:var(--primaryColor)]">
                      Tot je akkoord zit je nergens aan vast
                    </span>
                  </p>
                </div>
                <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [margin-top:-30px] m21:[left:0] m21:[margin:0] m21:[position:absolute] m21:[top:50%] m21:[transform:translateY(-50%)]">
                  <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [color:#fff] [display:flex] [font-family:var(--helvetica-condensed)] [font-size:47px] [font-weight:900] [height:60px] [justify-content:center] [width:60px] m21:[font-size:17px] m21:[height:30px] m21:[width:30px]">
                    5
                  </div>
                  <h4 className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:700] m21:[color:var(--primaryColor)] m21:[font-family:var(--helvetica-condensed)] m21:[font-size:15px] m21:[font-weight:900]">
                    UITVOERING
                  </h4>
                </div>
              </div>
            </div>
            <div className="[display:grid] [gap:30px] [grid-template-columns:repeat(5,_1fr)] [margin-top:80px] m19:[grid-template-columns:repeat(4,_1fr)] m19:[margin-top:60px] m20:[grid-template-columns:repeat(3,_1fr)] m20:[margin-top:60px] m21:[grid-template-columns:1fr] m21:[margin-top:35px] m2:![display:none]">
              <div className="[display:flex] [flex-direction:column] m21:[padding-left:15px] m21:[position:relative]">
                <div className="[background:#F3F3F1] [border-radius:200px] [display:flex] [flex-direction:column] [font-size:20px] [font-weight:700] [gap:15px] [min-height:370px] [padding:45px_20px] [text-align:center] m21:[align-items:start] m21:[font-size:15px] m21:[gap:9px] m21:[line-height:1.25] m21:[min-height:fit-content] m21:[padding:20px_25px] m21:[text-align:left]">
                  <h4 className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:700] m21:[color:var(--primaryColor)] m21:[font-family:var(--helvetica-condensed)] m21:[font-size:15px] m21:[font-weight:900]">
                    AANMELDEN
                  </h4>
                  <p>
                    {"Meld je aan via deze website of "}
                    <br />
                    {" bel ons op 088 - 344 3300 "}
                  </p>
                </div>
                <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [margin-top:-30px] m21:[left:0] m21:[margin:0] m21:[position:absolute] m21:[top:50%] m21:[transform:translateY(-50%)]">
                  <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [color:#fff] [display:flex] [font-family:var(--helvetica-condensed)] [font-size:47px] [font-weight:900] [height:60px] [justify-content:center] [width:60px] m21:[font-size:17px] m21:[height:30px] m21:[width:30px]">
                    1
                  </div>
                </div>
              </div>
              <div className="[display:flex] [flex-direction:column] m21:[padding-left:15px] m21:[position:relative]">
                <div className="[background:#F3F3F1] [border-radius:200px] [display:flex] [flex-direction:column] [font-size:20px] [font-weight:700] [gap:15px] [min-height:370px] [padding:45px_20px] [text-align:center] m21:[align-items:start] m21:[font-size:15px] m21:[gap:9px] m21:[line-height:1.25] m21:[min-height:fit-content] m21:[padding:20px_25px] m21:[text-align:left]">
                  <h4 className="m21:[color:var(--primaryColor)] m21:[font-family:var(--helvetica-condensed)] m21:[font-size:15px] m21:[font-weight:900]">
                    en vragen
                  </h4>
                  <p>
                    {"Een onafhankelijk adviseur bespreekt "}
                    <br />
                    {" jouw wensen en vragen "}
                  </p>
                </div>
                <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [margin-top:-30px] m21:[left:0] m21:[margin:0] m21:[position:absolute] m21:[top:50%] m21:[transform:translateY(-50%)]">
                  <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [color:#fff] [display:flex] [font-family:var(--helvetica-condensed)] [font-size:47px] [font-weight:900] [height:60px] [justify-content:center] [width:60px] m21:[font-size:17px] m21:[height:30px] m21:[width:30px]">
                    2
                  </div>
                </div>
              </div>
              <div className="[display:flex] [flex-direction:column] m21:[padding-left:15px] m21:[position:relative]">
                <div className="[background:#F3F3F1] [border-radius:200px] [display:flex] [flex-direction:column] [font-size:20px] [font-weight:700] [gap:15px] [min-height:370px] [padding:45px_20px] [text-align:center] m21:[align-items:start] m21:[font-size:15px] m21:[gap:9px] m21:[line-height:1.25] m21:[min-height:fit-content] m21:[padding:20px_25px] m21:[text-align:left]">
                  <h4 className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:700] m21:[color:var(--primaryColor)] m21:[font-family:var(--helvetica-condensed)] m21:[font-size:15px] m21:[font-weight:900]">
                    INSPECTIE
                  </h4>
                  <p>
                    {"De adviseur bekijkt samen met jou de "}
                    <br />
                    {" mogelijkheden bij jou thuis "}
                  </p>
                </div>
                <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [margin-top:-30px] m21:[left:0] m21:[margin:0] m21:[position:absolute] m21:[top:50%] m21:[transform:translateY(-50%)]">
                  <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [color:#fff] [display:flex] [font-family:var(--helvetica-condensed)] [font-size:47px] [font-weight:900] [height:60px] [justify-content:center] [width:60px] m21:[font-size:17px] m21:[height:30px] m21:[width:30px]">
                    3
                  </div>
                </div>
              </div>
              <div className="[display:flex] [flex-direction:column] m21:[padding-left:15px] m21:[position:relative]">
                <div className="[background:#F3F3F1] [border-radius:200px] [display:flex] [flex-direction:column] [font-size:20px] [font-weight:700] [gap:15px] [min-height:370px] [padding:45px_20px] [text-align:center] m21:[align-items:start] m21:[font-size:15px] m21:[gap:9px] m21:[line-height:1.25] m21:[min-height:fit-content] m21:[padding:20px_25px] m21:[text-align:left]">
                  <h4 className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:700] m21:[color:var(--primaryColor)] m21:[font-family:var(--helvetica-condensed)] m21:[font-size:15px] m21:[font-weight:900]">
                    AANBOD OP MAAT
                  </h4>
                  <p>
                    {"Je ontvangt een persoonlijk advies, "}
                    <br />
                    {" inclusief kosten en besparingen "}
                  </p>
                </div>
                <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [margin-top:-30px] m21:[left:0] m21:[margin:0] m21:[position:absolute] m21:[top:50%] m21:[transform:translateY(-50%)]">
                  <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [color:#fff] [display:flex] [font-family:var(--helvetica-condensed)] [font-size:47px] [font-weight:900] [height:60px] [justify-content:center] [width:60px] m21:[font-size:17px] m21:[height:30px] m21:[width:30px]">
                    4
                  </div>
                </div>
              </div>
              <div className="[display:flex] [flex-direction:column] m21:[padding-left:15px] m21:[position:relative]">
                <div className="[background:#F3F3F1] [border-radius:200px] [display:flex] [flex-direction:column] [font-size:20px] [font-weight:700] [gap:15px] [min-height:370px] [padding:45px_20px] [text-align:center] m21:[align-items:start] m21:[font-size:15px] m21:[gap:9px] m21:[line-height:1.25] m21:[min-height:fit-content] m21:[padding:20px_25px] m21:[text-align:left]">
                  <h4 className="m21:[color:var(--primaryColor)] m21:[font-family:var(--helvetica-condensed)] m21:[font-size:15px] m21:[font-weight:900]">
                    <h4 className="[color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:700] m21:[color:var(--primaryColor)] m21:[font-family:var(--helvetica-condensed)] m21:[font-size:15px] m21:[font-weight:900]">
                      UITVOERING
                    </h4>
                  </h4>
                  <p>
                    5Ga je akkoord? Dan regelen wij de uitvoering
                  </p>
                  <p className="![margin-top:0.25rem]">
                    <span className="[color:var(--primaryColor)]">
                      Tot je akkoord zit je nergens aan vast
                    </span>
                  </p>
                </div>
                <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [margin-top:-30px] m21:[left:0] m21:[margin:0] m21:[position:absolute] m21:[top:50%] m21:[transform:translateY(-50%)]">
                  <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [color:#fff] [display:flex] [font-family:var(--helvetica-condensed)] [font-size:47px] [font-weight:900] [height:60px] [justify-content:center] [width:60px] m21:[font-size:17px] m21:[height:30px] m21:[width:30px]">
                    5
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="[background:var(--primaryColor)] [padding-bottom:100px] [padding-top:127px] [position:relative] [z-index:2] m19:[padding-bottom:90px] m19:[padding-top:100px] m20:[padding-bottom:80px] m20:[padding-top:80px] m21:[padding-bottom:70px] m21:[padding-top:49px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[align-items:start] [display:flex] [gap:49px] [margin-inline:auto] [max-width:1220px] [padding-left:175px] [width:100%] m20:[padding-left:100px] m21:[flex-direction:column] m21:[gap:30px] m21:[padding-left:0]">
            <div className="[max-width:90px] m21:[max-width:60px]">
              <img src="/images/question-icon.png" alt="" />
            </div>
            <div className="[display:flex] [flex-direction:column] [flex:1] [gap:16px] [margin-top:10px]">
              <h2 className="[color:#fff] [font-family:var(--helvetica-condensed)] [font-size:40px] [font-weight:900] m21:[font-size:30px]">
                {"WIL JE WETEN WAT ER MOGELIJK IS? "}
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
      <section className="[background-position:center] [background-size:cover] [background:url(/images/success-bg1.jpg)_no-repeat] [padding-block:50px] m21:[background-position:38%_50%] m21:[background-size:cover]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[align-items:end] [display:flex] [gap:40px] [min-height:700px] m21:[min-height:440px]">
            <div className="m20:[max-width:200px] m21:[display:none] m21:[max-width:200px]">
              <img src="/images/color-plate-horizental.png" alt="" />
            </div>
            <div className="[color:#fff] [flex:1] [font-family:var(--font-nunito)] [font-size:46px] [font-weight:600] [line-height:62px] [max-width:730px] m20:[font-size:40px] m20:[line-height:1.4] m21:[font-size:31px] m21:[line-height:1.4]">
              {"‘ Samen met ZOISO hebben we flink kunnen besparen op onze energierekening’ "}
            </div>
          </div>
        </div>
      </section>
      <section className="[background:#F0F0EE] [padding-bottom:129px] [padding-top:134px] m20:[padding-bottom:100px] m20:[padding-top:100px] m21:[padding-bottom:70px] m21:[padding-top:96px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div>
            <SwiperLite rootClassName="" wrapperClassName="" slideClassName=""
              paginationClassName="![position:unset] [margin-top:40px]" bulletClassName="[height:15px] [width:15px]" activeBulletClassName="[background:var(--primaryColor)] [height:15px] [width:15px]"
              slides={[
                <>
                  <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [text-align:center]">
                    <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [display:flex] [height:90px] [justify-content:center] [width:90px] m20:[height:75px] m20:[padding:8px] m20:[width:75px] m21:[height:70px] m21:[padding:10px] m21:[width:70px]">
                      <img src="/images/stat-icon1.png" alt="" />
                    </div>
                    <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:10px]">
                      <p className="[color:var(--primaryColor)] [font-family:var(--helvetica-neue)] [font-size:20px] m20:[font-size:20px] m21:[font-size:17px]">
                        {"Slecht geïsoleerde "}
                        <br />
                        {" huizen verbruiken tot "}
                      </p>
                      <h4 className="[color:var(--primaryColor)] [font-family:var(--helvetica-neue)] [font-size:40px] [font-weight:800] m20:[font-size:40px] m21:[font-size:33px]">
                        {"3 keer "}
                      </h4>
                      <p className="[color:var(--primaryColor)] [font-family:var(--helvetica-neue)] [font-size:20px] m20:[font-size:20px] m21:[font-size:17px]">
                        {"meer energie dan goed "}
                        <br />
                        {" geïsoleerde huizen."}
                      </p>
                    </div>
                  </div>
                </>,
                <>
                  <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [text-align:center]">
                    <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [display:flex] [height:90px] [justify-content:center] [width:90px] m20:[height:75px] m20:[padding:8px] m20:[width:75px] m21:[height:70px] m21:[padding:10px] m21:[width:70px]">
                      <img src="/images/stat-icon2.png" alt="" />
                    </div>
                    <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:10px]">
                      <p className="[color:var(--primaryColor)] [font-family:var(--helvetica-neue)] [font-size:20px] m20:[font-size:20px] m21:[font-size:17px]">
                        {"Na isolatie kunnen "}
                      </p>
                      <p className="[color:var(--primaryColor)] [font-family:var(--helvetica-neue)] [font-size:20px] m20:[font-size:20px] m21:[font-size:17px]">
                        {"bewoners de thermostaat vaak "}
                      </p>
                      <h4 className="[color:var(--primaryColor)] [font-family:var(--helvetica-neue)] [font-size:40px] [font-weight:800] m20:[font-size:40px] m21:[font-size:33px]">
                        1 tot 2°C
                      </h4>
                      <p className="[color:var(--primaryColor)] [font-family:var(--helvetica-neue)] [font-size:20px] m20:[font-size:20px] m21:[font-size:17px]">
                        {"lager zetten terwijl het "}
                        <br />
                        {" comfort gelijk blijft. "}
                      </p>
                    </div>
                  </div>
                </>,
                <>
                  <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:20px] [text-align:center]">
                    <div className="[align-items:center] [background:var(--primaryColor)] [border-radius:50%] [display:flex] [height:90px] [justify-content:center] [width:90px] m20:[height:75px] m20:[padding:8px] m20:[width:75px] m21:[height:70px] m21:[padding:10px] m21:[width:70px]">
                      <img src="/images/stat-icon3.png" alt="" />
                    </div>
                    <div className="[align-items:center] [display:flex] [flex-direction:column] [gap:10px]">
                      <p className="[color:var(--primaryColor)] [font-family:var(--helvetica-neue)] [font-size:20px] m20:[font-size:20px] m21:[font-size:17px]">
                        {"Een beter "}
                        <br />
                        {" energielabel verhoogt "}
                        <br />
                        {" de woningwaarde "}
                        <br />
                        {" gemiddeld met "}
                      </p>
                      <h4 className="[color:var(--primaryColor)] [font-family:var(--helvetica-neue)] [font-size:40px] [font-weight:800] m20:[font-size:40px] m21:[font-size:33px]">
                        5 tot 10%.
                      </h4>
                    </div>
                  </div>
                </>
              ]} />
          </div>
        </div>
      </section>
    </>
  )
}
