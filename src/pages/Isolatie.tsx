import { useEffect } from 'react'

export default function Isolatie() {
  useEffect(() => { document.title = "Title Here" }, [])

  return (
    <>
      <section className="[background-position:center] [background-size:cover] [background:url(/images/hero-bg3.jpg)_no-repeat] [overflow:hidden] [position:relative] m20:[background-position:bottom] m21:[background-position-x:center] m21:[background-position-y:bottom] m21:[background-size:cover] m21:[background:url(/images/hero-bg-mb1.jpg)_no-repeat]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%]">
          <div className="[align-items:end] [display:flex] [justify-content:end] [margin-inline:auto] [max-width:1220px] [min-height:920px] [padding-block:100px] [width:100%] m19:[min-height:750px] m20:[justify-content:center] m20:[min-height:625px] m20:[padding-bottom:40px] m21:[justify-content:center] m21:[min-height:455px] m21:[padding-bottom:40px]">
            <div className="[background:#fff] [border-radius:150px] [max-width:610px] [padding:50px_60px] [position:relative] m19:[max-width:580px] m20:[max-width:480px] m20:[padding:40px_45px] m21:[max-width:460px] m21:[padding:25px_45px]">
              <h2 className="[font-family:var(--helvetica-condensed)] [font-size:45px] [font-weight:900] m19:[font-size:50px] m20:[font-size:35px] m21:[font-size:26px]">
                {"ENERGIEREKENING OMLAAG? "}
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
      <section className="[padding-block:90px] m19:[padding-block:86px] m19:[padding-bottom:50px] m20:[padding-block:86px] m20:[padding-bottom:50px] m21:[padding-block:86px] m21:[padding-bottom:36px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[align-items:center] [display:flex] [gap:80px] [margin-inline:auto] [max-width:1220px] [padding-left:175px] [width:100%] m19:[gap:60px] m20:[gap:40px] m20:[padding-left:100px] m21:[flex-direction:column-reverse] m21:[gap:28px] m21:[padding-left:0]">
            <div className="[flex:1] [max-width:522px]">
              <img src="/images/energy-overview.png" alt="" />
            </div>
            <div className="[flex:1]">
              <p className="[font-size:20px] [font-weight:100] m20:[font-size:20px] m21:[font-size:18px] m21:[line-height:1.5]">
                In een gemiddeld huis gaat de meeste warmte verloren via het dak (30%). Daarna volgen de muren (25%), kieren en ventilatie (15%), ramen (15%) en de vloer (15%). Omdat er warmte ontsnapt uit je huis, gebruik je meer energie en wordt je energierekening hoger. Ook voelt je huis minder comfortabel aan. Door de warmteverliezen aan te pakken met goede isolatie, kun je flink besparen op je energiekosten.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="[background:#F0F0EE] [padding-block:64px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[margin-inline:auto] [max-width:1220px] [padding-left:175px] [width:100%] m20:[padding-left:100px] m21:[gap:20px] m21:[overflow:hidden] m21:[padding-left:0]">
            <div className="[align-items:center] [display:flex] [gap:50px] m20:[gap:40px] m21:[align-items:center] m21:[flex-direction:row] m21:[gap:20px]">
              <div className="[align-items:center] [aspect-ratio:1/1] [background:var(--primaryColor)] [border-radius:50%] [display:flex] [height:90px] [justify-content:center] [padding:20px] [width:90px] m21:[height:60px] m21:[padding:15px] m21:[width:60px]">
                <img className="[width:100%]" src="/images/measure-icon.png" alt="" />
              </div>
              <div className="[display:flex] [flex-direction:column] [flex:1] [gap:10px]">
                <h2 className="[font-family:var(--helvetica-condensed)] [font-size:40px] [font-weight:900] m19:[font-size:40px] m20:[font-size:40px] m21:[font-size:30px]">
                  KENMERKEN MAATREGELEN
                </h2>
                <p className="[font-size:20px] m21:[display:none] m21:[font-size:16px] m21:[max-width:235px]">
                  In onderstaande tabel zie je wat de verschillende isolatiemaatregelen gemiddeld kosten en hoeveel rommel het geeft. De werkelijke kosten voor jouw huis kunnen alleen berekend worden na zorgvuldige inspectie.
                </p>
              </div>
            </div>
            <div className="![margin-top:1rem] m2:![display:none]">
              <p className="[font-size:20px] m21:[display:none] m21:[font-size:16px] m21:[max-width:235px]">
                In onderstaande tabel zie je wat de verschillende isolatiemaatregelen gemiddeld kosten en hoeveel rommel het geeft. De werkelijke kosten voor jouw huis kunnen alleen berekend worden na zorgvuldige inspectie.
              </p>
            </div>
            <div className="[padding-top:50px] m21:[padding-top:10px]">
              <table className="[border-collapse:collapse] [text-align:left] [width:100%]">
                <thead>
                  <tr className="[background-color:transparent]">
                    <th className="[color:#000] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:900] [padding:10px_15px] [text-transform:uppercase] [white-space:nowrap] m19:[font-size:19px] m20:[font-size:14px] m20:[padding:6px] m21:[font-size:14px] m21:[padding:5px_6px] m22:[white-space:normal]">

                    </th>
                    <th className="![text-align:center] [color:var(--primaryColor)] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:900] [padding:10px_15px] [text-transform:uppercase] [white-space:nowrap] m19:[font-size:19px] m20:[font-size:14px] m20:[padding:6px] m21:[font-size:14px] m21:[padding:5px_6px] m22:[white-space:normal]">
                      Warmteverlies
                    </th>
                    <th className="[color:#000] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:900] [padding:10px_15px] [text-transform:uppercase] [white-space:nowrap] m19:[font-size:19px] m20:[font-size:14px] m20:[padding:6px] m21:[font-size:14px] m21:[padding:5px_6px] m22:[white-space:normal]">
                      Isolatie
                    </th>
                    <th className="[color:#000] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:900] [padding:10px_15px] [text-transform:uppercase] [white-space:nowrap] m19:[font-size:19px] m20:[font-size:14px] m20:[padding:6px] m21:[font-size:14px] m21:[padding:5px_6px] m22:[white-space:normal]">
                      Kosten per m²
                    </th>
                    <th className="[color:#000] [font-family:var(--helvetica-condensed)] [font-size:21px] [font-weight:900] [padding:10px_15px] [text-transform:uppercase] [white-space:nowrap] m19:[font-size:19px] m20:[font-size:14px] m20:[padding:6px] m21:[font-size:14px] m21:[padding:5px_6px] m22:[white-space:normal]">
                      Rommelindicator
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="[background-color:transparent]">
                    <td className="[color:#000] [font-size:20px] [font-weight:700] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      Muren
                    </td>
                    <td className="[color:var(--primaryColor)] [font-size:20px] [font-weight:700] [padding:10px_14px] [text-align:center] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      25%
                    </td>
                    <td className="[color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      Spouwmuur
                    </td>
                    <td className="![white-space:nowrap] [color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      € 15 - 30
                    </td>
                    <td className="[background-color:#ffffff] [border-bottom-right-radius:50px] [border-top-right-radius:50px] [color:var(--primaryColor)] [font-size:20px] [font-weight:600] [letter-spacing:2px] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      ✱
                    </td>
                  </tr>
                  <tr className="[background-color:transparent]">
                    <td className="[background-color:#ffffff] [border-bottom-left-radius:50px] [border-top-left-radius:50px] [color:#000] [font-size:20px] [font-weight:700] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      Dak
                    </td>
                    <td className="[background-color:#ffffff] [color:var(--primaryColor)] [font-size:20px] [font-weight:700] [padding:10px_14px] [text-align:center] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      30%
                    </td>
                    <td className="[background-color:#ffffff] [color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      Schuin dak
                    </td>
                    <td className="![white-space:nowrap] [background-color:#ffffff] [color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      € 20 - 55
                    </td>
                    <td className="[background-color:#ffffff] [border-bottom-right-radius:50px] [border-top-right-radius:50px] [color:var(--primaryColor)] [font-size:20px] [font-weight:600] [letter-spacing:2px] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      ✱✱✱
                    </td>
                  </tr>
                  <tr className="[background-color:transparent]">
                    <td className="[background-color:#ffffff] [border-bottom-left-radius:50px] [border-top-left-radius:50px] [color:#000] [font-size:20px] [font-weight:700] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      Dak
                    </td>
                    <td className="[background-color:#ffffff] [color:var(--primaryColor)] [font-size:20px] [font-weight:700] [padding:10px_14px] [text-align:center] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      30%
                    </td>
                    <td className="[color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      Plat dak
                    </td>
                    <td className="![white-space:nowrap] [color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      € 20 - 40
                    </td>
                    <td className="[background-color:#ffffff] [border-bottom-right-radius:50px] [border-top-right-radius:50px] [color:var(--primaryColor)] [font-size:20px] [font-weight:600] [letter-spacing:2px] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      ✱✱✱
                    </td>
                  </tr>
                  <tr className="[background-color:transparent]">
                    <td className="[background-color:#ffffff] [border-bottom-left-radius:50px] [border-top-left-radius:50px] [color:#000] [font-size:20px] [font-weight:700] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      Vloer
                    </td>
                    <td className="[background-color:#ffffff] [color:var(--primaryColor)] [font-size:20px] [font-weight:700] [padding:10px_14px] [text-align:center] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      15%
                    </td>
                    <td className="[background-color:#ffffff] [color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      Vloer
                    </td>
                    <td className="![white-space:nowrap] [background-color:#ffffff] [color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      € 40 - 75
                    </td>
                    <td className="[background-color:#ffffff] [border-bottom-right-radius:50px] [border-top-right-radius:50px] [color:var(--primaryColor)] [font-size:20px] [font-weight:600] [letter-spacing:2px] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      ✱
                    </td>
                  </tr>
                  <tr className="[background-color:transparent]">
                    <td className="[background-color:#ffffff] [border-bottom-left-radius:50px] [border-top-left-radius:50px] [color:#000] [font-size:20px] [font-weight:700] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      Vloer
                    </td>
                    <td className="[background-color:#ffffff] [color:var(--primaryColor)] [font-size:20px] [font-weight:700] [padding:10px_14px] [text-align:center] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      30%
                    </td>
                    <td className="[color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      Bodem
                    </td>
                    <td className="![white-space:nowrap] [color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      € 20 - 30
                    </td>
                    <td className="[background-color:#ffffff] [border-bottom-right-radius:50px] [border-top-right-radius:50px] [color:var(--primaryColor)] [font-size:20px] [font-weight:600] [letter-spacing:2px] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      ✱
                    </td>
                  </tr>
                  <tr className="[background-color:transparent]">
                    <td className="[background-color:#ffffff] [border-bottom-left-radius:50px] [border-top-left-radius:50px] [color:#000] [font-size:20px] [font-weight:700] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      Ramen
                    </td>
                    <td className="[background-color:#ffffff] [color:var(--primaryColor)] [font-size:20px] [font-weight:700] [padding:10px_14px] [text-align:center] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      15%
                    </td>
                    <td className="[background-color:#ffffff] [color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      HR++ glas
                    </td>
                    <td className="![white-space:nowrap] [background-color:#ffffff] [color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      € 110 - 170
                    </td>
                    <td className="[background-color:#ffffff] [border-bottom-right-radius:50px] [border-top-right-radius:50px] [color:var(--primaryColor)] [font-size:20px] [font-weight:600] [letter-spacing:2px] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      ✱✱
                    </td>
                  </tr>
                  <tr className="[background-color:transparent]">
                    <td className="[color:#000] [font-size:20px] [font-weight:700] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      Naden en kieren
                    </td>
                    <td className="[background-color:#ffffff] [color:var(--primaryColor)] [font-size:20px] [font-weight:700] [padding:10px_14px] [text-align:center] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      15%
                    </td>
                    <td className="[color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      {"Dichten van "}
                      <br />
                      {" naden en kieren "}
                    </td>
                    <td className="![white-space:nowrap] [color:#000] [font-size:20px] [font-weight:600] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      nvt
                    </td>
                    <td className="[background-color:#ffffff] [border-bottom-right-radius:50px] [border-top-right-radius:50px] [color:var(--primaryColor)] [font-size:20px] [font-weight:600] [letter-spacing:2px] [padding:10px_14px] m20:[font-size:14px] m20:[padding:8px_10px] m21:[font-size:12px] m21:[padding:8px_10px]">
                      ✱
                    </td>
                  </tr>
                </tbody>
              </table>
              <div>
                <p className="[color:var(--primaryColor)] [font-size:20px] [font-style:italic] [margin-top:26px] m21:[font-size:16px]">
                  Let op: de werkelijke kosten voor jouw huis kunnen alleen berekend worden na zorgvuldige inspectie.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="[padding-bottom:41px] [padding-top:111px] m20:[padding-bottom:50px] m20:[padding-top:100px] m21:[padding-bottom:48px] m21:[padding-top:37px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[margin-inline:auto] [max-width:1220px] [padding-left:175px] [width:100%] m20:[padding-left:100px] m21:[gap:20px] m21:[padding-left:0]">
            <div className="![flex-direction:row] [align-items:center] [display:flex] [gap:50px] m20:[gap:40px] m21:[align-items:start] m21:[flex-direction:column] m21:[gap:20px]">
              <div className="[align-items:center] [aspect-ratio:1/1] [background:var(--primaryColor)] [border-radius:50%] [display:flex] [height:90px] [justify-content:center] [padding:20px] [width:90px] m21:[height:60px] m21:[padding:15px] m21:[width:60px]">
                <img className="[width:100%]" src="/images/masage-icon.png" alt="" />
              </div>
              <div className="[display:flex] [flex-direction:column] [flex:1] [gap:10px]">
                <h2 className="[font-family:var(--helvetica-condensed)] [font-size:40px] [font-weight:900] m19:[font-size:40px] m20:[font-size:40px] m21:[font-size:30px]">
                  ZOISO HEEFT SUBSIDIE BESCHIKBAAR VOOR:
                </h2>
              </div>
            </div>
            <div className="[display:grid] [gap:12px_64px] [grid-template-columns:repeat(3,_1fr)] [padding-top:56px] m19:[grid-template-columns:repeat(2,_1fr)] m20:[gap:12px_40px] m20:[grid-template-columns:repeat(2,_1fr)] m20:[padding-top:40px] m21:[gap:12px_40px] m21:[grid-template-columns:repeat(1,_1fr)] m21:[padding-top:40px]">
              <a className="[align-items:center] [background:var(--primaryColor)] [border-radius:100px] [color:var(--whiteColor)] [display:inline-flex] [font-size:20px] [font-weight:500] [gap:10px] [justify-content:space-between] [overflow:hidden] [padding:10px_14px] [position:relative] [transition:0.3s] [width:100%] [z-index:2] after:[background:#000] after:[content:''] after:[display:block] after:[height:100%] after:[position:absolute] after:[right:0] after:[top:0] after:[transition:0.4s] after:[width:0%] after:[z-index:-1] before:[background:#000] before:[content:''] before:[display:block] before:[height:100%] before:[left:0] before:[position:absolute] before:[top:0] before:[transition:0.4s] before:[width:0%] before:[z-index:-1] hover:[background:#047F3A] hover:after:[width:100%] hover:before:[width:100%] m21:[font-size:17px]" href="#">
                <span>
                  {"SPOUWMUURISOLATIE "}
                </span>
                {" "}
                <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] before:[content:'']" />
              </a>
              {" "}
              <a className="[align-items:center] [background:var(--primaryColor)] [border-radius:100px] [color:var(--whiteColor)] [display:inline-flex] [font-size:20px] [font-weight:500] [gap:10px] [justify-content:space-between] [overflow:hidden] [padding:10px_14px] [position:relative] [transition:0.3s] [width:100%] [z-index:2] after:[background:#000] after:[content:''] after:[display:block] after:[height:100%] after:[position:absolute] after:[right:0] after:[top:0] after:[transition:0.4s] after:[width:0%] after:[z-index:-1] before:[background:#000] before:[content:''] before:[display:block] before:[height:100%] before:[left:0] before:[position:absolute] before:[top:0] before:[transition:0.4s] before:[width:0%] before:[z-index:-1] hover:[background:#047F3A] hover:after:[width:100%] hover:before:[width:100%] m21:[font-size:17px]" href="#">
                <span>
                  VLOERISOLATIE
                </span>
                {" "}
                <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] before:[content:'']" />
              </a>
              {" "}
              <a className="[align-items:center] [background:var(--primaryColor)] [border-radius:100px] [color:var(--whiteColor)] [display:inline-flex] [font-size:20px] [font-weight:500] [gap:10px] [justify-content:space-between] [overflow:hidden] [padding:10px_14px] [position:relative] [transition:0.3s] [width:100%] [z-index:2] after:[background:#000] after:[content:''] after:[display:block] after:[height:100%] after:[position:absolute] after:[right:0] after:[top:0] after:[transition:0.4s] after:[width:0%] after:[z-index:-1] before:[background:#000] before:[content:''] before:[display:block] before:[height:100%] before:[left:0] before:[position:absolute] before:[top:0] before:[transition:0.4s] before:[width:0%] before:[z-index:-1] hover:[background:#047F3A] hover:after:[width:100%] hover:before:[width:100%] m21:[font-size:17px]" href="#">
                <span>
                  HR++ GLAS
                </span>
                {" "}
                <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] before:[content:'']" />
              </a>
              {" "}
              <a className="[align-items:center] [background:var(--primaryColor)] [border-radius:100px] [color:var(--whiteColor)] [display:inline-flex] [font-size:20px] [font-weight:500] [gap:10px] [justify-content:space-between] [overflow:hidden] [padding:10px_14px] [position:relative] [transition:0.3s] [width:100%] [z-index:2] after:[background:#000] after:[content:''] after:[display:block] after:[height:100%] after:[position:absolute] after:[right:0] after:[top:0] after:[transition:0.4s] after:[width:0%] after:[z-index:-1] before:[background:#000] before:[content:''] before:[display:block] before:[height:100%] before:[left:0] before:[position:absolute] before:[top:0] before:[transition:0.4s] before:[width:0%] before:[z-index:-1] hover:[background:#047F3A] hover:after:[width:100%] hover:before:[width:100%] m21:[font-size:17px]" href="#">
                <span>
                  DAKISOLATIE
                </span>
                {" "}
                <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] before:[content:'']" />
              </a>
              {" "}
              <a className="[align-items:center] [background:var(--primaryColor)] [border-radius:100px] [color:var(--whiteColor)] [display:inline-flex] [font-size:20px] [font-weight:500] [gap:10px] [justify-content:space-between] [overflow:hidden] [padding:10px_14px] [position:relative] [transition:0.3s] [width:100%] [z-index:2] after:[background:#000] after:[content:''] after:[display:block] after:[height:100%] after:[position:absolute] after:[right:0] after:[top:0] after:[transition:0.4s] after:[width:0%] after:[z-index:-1] before:[background:#000] before:[content:''] before:[display:block] before:[height:100%] before:[left:0] before:[position:absolute] before:[top:0] before:[transition:0.4s] before:[width:0%] before:[z-index:-1] hover:[background:#047F3A] hover:after:[width:100%] hover:before:[width:100%] m21:[font-size:17px]" href="#">
                <span>
                  BODEMISOLATIE
                </span>
                {" "}
                <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] before:[content:'']" />
              </a>
              {" "}
              <a className="[align-items:center] [background:var(--primaryColor)] [border-radius:100px] [color:var(--whiteColor)] [display:inline-flex] [font-size:20px] [font-weight:500] [gap:10px] [justify-content:space-between] [overflow:hidden] [padding:10px_14px] [position:relative] [transition:0.3s] [width:100%] [z-index:2] after:[background:#000] after:[content:''] after:[display:block] after:[height:100%] after:[position:absolute] after:[right:0] after:[top:0] after:[transition:0.4s] after:[width:0%] after:[z-index:-1] before:[background:#000] before:[content:''] before:[display:block] before:[height:100%] before:[left:0] before:[position:absolute] before:[top:0] before:[transition:0.4s] before:[width:0%] before:[z-index:-1] hover:[background:#047F3A] hover:after:[width:100%] hover:before:[width:100%] m21:[font-size:17px]" href="#">
                <span>
                  VENTILATIE
                </span>
                {" "}
                <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] before:[content:'']" />
              </a>
            </div>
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
      <section className="[background-position:center] [background-size:cover] [background:url(/images/success-bg3.jpg)_no-repeat] [padding-block:50px] m21:[background-position:center] m21:[background-size:cover] m21:[background:url(/images/success-bg3-mb.jpg)_no-repeat]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[align-items:end] [display:flex] [gap:40px] [min-height:700px] m21:[min-height:440px]">
            <div className="m20:[max-width:200px] m21:[display:none] m21:[max-width:200px]">
              <img src="/images/color-plate-horizental.png" alt="" />
            </div>
            <div className="[color:#fff] [filter:drop-shadow(2.121px_2.121px_6.5px_rgba(0,0,0,0.57))] [flex:1] [font-family:var(--font-nunito)] [font-size:46px] [font-weight:600] [line-height:62px] [max-width:730px] m20:[font-size:40px] m20:[line-height:1.4] m21:[font-size:31px] m21:[line-height:1.4]">
              {"‘De adviseur van ZOISO was heel behulpzaam en volgde een helder stappenplan’ "}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
