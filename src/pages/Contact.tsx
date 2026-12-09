import { useEffect } from 'react'

export default function Contact() {
  useEffect(() => { document.title = "Title Here" }, [])

  return (
    <>
      <section className="[overflow:hidden] [padding-bottom:90px] [padding-top:150px] [position:relative] m21:[padding-bottom:45px] m21:[padding-top:100px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[border:1px_solid_var(--primaryColor)] [margin:0_auto] [max-width:950px] [padding:60px_50px] m20:[padding:40px_25px] m21:[padding:24px_12px]">
            <h2 className="[color:#000] [font-family:var(--helvetica-condensed)] [font-size:45px] [font-weight:900] m20:[font-size:38px] m21:[font-size:30px]">
              CHECK OF JE SUBSIDIE KAN ONTVANGEN
            </h2>
            <p className="[color:#000] [font-family:var(--font-calibri)] [font-size:20px] [font-weight:500] m21:[font-size:18px]">
              Vul de vragen in en ontdek direct welke subsidie voor jou beschikbaar is.
            </p>
            <form className="[padding:70px_50px_0] m19:[padding:55px_20px_0] m20:[padding:50px_20px_0] m21:[padding:30px_0px_0]" onSubmit={(e) => e.preventDefault()}>
              <h4 className="[color:#000] [font-family:var(--font-calibri)] [font-size:20px] [font-weight:700]">
                Vul je gegevens in
              </h4>
              <div className="[display:grid] [gap:40px] [grid-template-columns:repeat(3,_1fr)] [padding-top:45px] m19:[gap:20px] m20:[gap:20px] m20:[grid-template-columns:repeat(1,_1fr)] m20:[padding-top:20px] m21:[gap:20px] m21:[grid-template-columns:repeat(1,_1fr)] m21:[padding-top:20px]">
                <div>
                  <label className="[color:#231F20] [display:block] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500] [margin-bottom:22px] m20:[margin-bottom:18px] m21:[font-size:20px] m21:[margin-bottom:10px]" htmlFor="postcode">
                    Postcode
                  </label>
                  {" "}
                  <input className="[background:#E6E7E5] [border-radius:999px] [color:#000] [padding:16px_32px] [width:100%] focus:[border-color:var(--primaryColor)] placeholder:[color:#808285] placeholder:[font-family:var(--font-calibri)] placeholder:[font-size:22px] placeholder:[font-weight:500]" type="text" name="" id="postcode" placeholder="1234 AB" required />
                </div>
                <div>
                  <label className="[color:#231F20] [display:block] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500] [margin-bottom:22px] m20:[margin-bottom:18px] m21:[font-size:20px] m21:[margin-bottom:10px]" htmlFor="huisnummer">
                    Huisnummer
                  </label>
                  {" "}
                  <input className="[background:#E6E7E5] [border-radius:999px] [color:#000] [padding:16px_32px] [width:100%] focus:[border-color:var(--primaryColor)] placeholder:[color:#808285] placeholder:[font-family:var(--font-calibri)] placeholder:[font-size:22px] placeholder:[font-weight:500]" type="text" name="" id="huisnummer" placeholder="123" />
                </div>
                <div>
                  <label className="[color:#231F20] [display:block] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500] [margin-bottom:22px] m20:[margin-bottom:18px] m21:[font-size:20px] m21:[margin-bottom:10px]" htmlFor="toevoeging">
                    Toevoeging
                  </label>
                  {" "}
                  <input className="[background:#E6E7E5] [border-radius:999px] [color:#000] [padding:16px_32px] [width:100%] focus:[border-color:var(--primaryColor)] placeholder:[color:#808285] placeholder:[font-family:var(--font-calibri)] placeholder:[font-size:22px] placeholder:[font-weight:500]" type="text" name="" id="toevoeging" placeholder="A" />
                </div>
              </div>
              <div className="[padding-top:45px] m20:[padding-top:20px] m21:[padding-top:20px]">
                <p className="[color:#231F20] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500] [margin-bottom:22px] m21:[font-size:18px]">
                  Heb je een koopwoning?
                </p>
                <div className="[display:grid] [gap:40px] [grid-template-columns:repeat(2,_1fr)] m20:[gap:40px] m20:[grid-template-columns:repeat(1,_1fr)] m21:[gap:40px] m21:[grid-template-columns:repeat(1,_1fr)]">
                  <label className="[align-items:center] [background:#E6E7E5] [border-radius:999px] [color:#000] [cursor:pointer] [display:flex] [gap:8px] [padding:16px_32px]">
                    <input className="[display:none] peer/p12" type="radio" name="woning" />
                    {" "}
                    <span className="[border-radius:50%] [border:2px_solid_#231F20] [color:#231F20] [flex-shrink:0] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500] [height:20px] [position:relative] [width:20px] after:[background:#231F20] after:[border-radius:50%] after:[content:''] after:[height:10px] after:[left:50%] after:[position:absolute] after:[top:50%] after:[transform:translate(-50%,_-50%)_scale(0)] after:[transition:0.2s_ease] after:[width:10px] peer-checked/p12:after:[transform:translate(-50%,_-50%)_scale(1)]" />
                    {" "}
                    <span className="[color:#231F20] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500]">
                      Ja, koopwoning
                    </span>
                  </label>
                  {" "}
                  <label className="[align-items:center] [background:#E6E7E5] [border-radius:999px] [color:#000] [cursor:pointer] [display:flex] [gap:8px] [padding:16px_32px]">
                    <input className="[display:none] peer/p12" type="radio" name="woning" />
                    {" "}
                    <span className="[border-radius:50%] [border:2px_solid_#231F20] [color:#231F20] [flex-shrink:0] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500] [height:20px] [position:relative] [width:20px] after:[background:#231F20] after:[border-radius:50%] after:[content:''] after:[height:10px] after:[left:50%] after:[position:absolute] after:[top:50%] after:[transform:translate(-50%,_-50%)_scale(0)] after:[transition:0.2s_ease] after:[width:10px] peer-checked/p12:after:[transform:translate(-50%,_-50%)_scale(1)]" />
                    {" "}
                    <span className="[color:#231F20] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500]">
                      Nee, huurwoning
                    </span>
                  </label>
                </div>
              </div>
              <div className="[padding-top:45px] m20:[padding-top:20px] m21:[padding-top:20px]">
                <p className="[color:#231F20] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500] [margin-bottom:22px] m21:[font-size:18px]">
                  Ben je lid van een VvE?
                </p>
                <div className="[display:grid] [gap:40px] [grid-template-columns:repeat(2,_1fr)] m20:[gap:40px] m20:[grid-template-columns:repeat(1,_1fr)] m21:[gap:40px] m21:[grid-template-columns:repeat(1,_1fr)]">
                  <label className="[align-items:center] [background:#E6E7E5] [border-radius:999px] [color:#000] [cursor:pointer] [display:flex] [gap:8px] [padding:16px_32px]">
                    <input className="[display:none] peer/p12" type="radio" name="woning" />
                    {" "}
                    <span className="[border-radius:50%] [border:2px_solid_#231F20] [color:#231F20] [flex-shrink:0] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500] [height:20px] [position:relative] [width:20px] after:[background:#231F20] after:[border-radius:50%] after:[content:''] after:[height:10px] after:[left:50%] after:[position:absolute] after:[top:50%] after:[transform:translate(-50%,_-50%)_scale(0)] after:[transition:0.2s_ease] after:[width:10px] peer-checked/p12:after:[transform:translate(-50%,_-50%)_scale(1)]" />
                    {" "}
                    <span className="[color:#231F20] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500]">
                      Ja, VvE-lid
                    </span>
                  </label>
                  {" "}
                  <label className="[align-items:center] [background:#E6E7E5] [border-radius:999px] [color:#000] [cursor:pointer] [display:flex] [gap:8px] [padding:16px_32px]">
                    <input className="[display:none] peer/p12" type="radio" name="woning" />
                    {" "}
                    <span className="[border-radius:50%] [border:2px_solid_#231F20] [color:#231F20] [flex-shrink:0] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500] [height:20px] [position:relative] [width:20px] after:[background:#231F20] after:[border-radius:50%] after:[content:''] after:[height:10px] after:[left:50%] after:[position:absolute] after:[top:50%] after:[transform:translate(-50%,_-50%)_scale(0)] after:[transition:0.2s_ease] after:[width:10px] peer-checked/p12:after:[transform:translate(-50%,_-50%)_scale(1)]" />
                    {" "}
                    <span className="[color:#231F20] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500]">
                      Nee, geen VvE
                    </span>
                  </label>
                </div>
              </div>
              <div className="[padding-top:70px] [text-align:end] m21:[padding-top:40px]">
                <button className="[-webkit-appearance:button] [align-items:center] [background:var(--primaryColor)] [border-radius:999px] [color:#fff] [display:flex] [font-family:var(--font-calibri)] [font-size:24px] [font-weight:700] [gap:18px] [margin-left:auto] [padding:14px_30px] m22:[font-size:22px] m22:[padding:12px_20px] m22:[width:100%]" type="submit" onclick="window.location.href='contact-tow.html'">
                  <span>
                    NU CHECKEN
                  </span>
                  <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:20px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(90deg)] before:[content:'']" />
                </button>
              </div>
            </form>
          </div>
        </div>
        <img className="[position:absolute] [right:-24px] [top:50px] m20:[max-width:35px] m20:[right:-15px] m21:[max-width:26px] m21:[right:-12px] m21:[top:30px]" src="/images/color-plate-img.png" alt="" />
      </section>
    </>
  )
}
