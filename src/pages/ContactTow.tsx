import { useEffect } from 'react'

export default function ContactTow() {
  useEffect(() => { document.title = "Title Here" }, [])

  return (
    <>
      <section className="[overflow:hidden] [padding-bottom:90px] [padding-top:150px] [position:relative] m21:[padding-bottom:45px] m21:[padding-top:100px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[border:1px_solid_var(--primaryColor)] [margin:0_auto] [max-width:950px] [padding:60px_50px] m20:[padding:40px_25px] m21:[padding:24px_12px]">
            <h2 className="[color:#000] [font-family:var(--helvetica-condensed)] [font-size:45px] [font-weight:900] m20:[font-size:38px] m21:[font-size:30px]">
              KIES DE ISOLATIEMAATREGEL
              <br />
              {" WAARVOOR JE EEN OFFERTE WIL"}
            </h2>
            <p className="[color:#000] [font-family:var(--font-calibri)] [font-size:20px] [font-weight:500] m21:[font-size:18px]">
              We vragen direct een offerte aan bij onze gecertificeerde uitvoerders
            </p>
            <div className="[background:#F0F1EF] [border-radius:999px] [margin:45px_0] [padding:30px_80px] m20:[padding:30px_60px] m21:[border-radius:30px] m21:[margin:20px_0] m21:[padding:20px_20px]">
              <h4 className="[color:#231F20] [font-family:var(--font-calibri)] [font-size:20px] [font-weight:700]">
                Wist je dat je meer kunt besparen met een integraal advies?
              </h4>
              <p className="[color:#231F20] [font-family:var(--font-calibri)] [font-size:20px] [font-weight:400] m21:[font-size:18px]">
                Door maatregelen slim te combineren, krijg je meer subsidie. Een adviseur bekijkt of dit ook voor jou geldt.
              </p>
              <a className="[align-items:center] [color:#31B44A] [display:flex] [font-family:var(--font-calibri)] [font-size:20px] [font-weight:700] [gap:12px] [margin-top:30px] m21:[font-size:18px] m21:[margin-top:12px]" href="#">
                <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] before:[content:'']" />
                <span>
                  Toch kiezen voor advies aan huis
                </span>
              </a>
            </div>
            <form className="![padding-top:0] [padding-bottom:0] [padding-left:50px] [padding-right:50px] m19:[padding:55px_20px_0] m20:[padding:50px_20px_0] m21:[padding:30px_0px_0]" onSubmit={(e) => e.preventDefault()}>
              <div>
                <h4 className="[color:#000] [font-family:var(--font-calibri)] [font-size:20px] [font-weight:700] [padding-bottom:32px]">
                  1. Kies je isolatiemaatregel en klik op een van de groene knoppen hieronder
                </h4>
                <div className="[column-gap:50px] [display:grid] [grid-template-columns:repeat(3,_1fr)] [row-gap:30px] [text-align:center] m20:[grid-template-columns:repeat(2,_1fr)] m21:[column-gap:30px] m21:[grid-template-columns:repeat(2,_1fr)] m22:[grid-template-columns:repeat(1,_1fr)]">
                  <label className="[cursor:pointer]">
                    <input className="[display:none] peer/p13" type="radio" name="house" />
                    {" "}
                    <img className="[border-radius:150px] [border:25px_solid_#D7EBD4] [transition:0.3s] [width:100%] m20:[max-width:200px] m21:[max-width:200px] m22:[max-width:200px] peer-checked/p13:[border-color:#31B44A]" src="/images/check-box01.png" alt="" />
                  </label>
                  {" "}
                  <label className="[cursor:pointer]">
                    <input className="[display:none] peer/p13" type="radio" name="house" />
                    {" "}
                    <img className="[border-radius:150px] [border:25px_solid_#D7EBD4] [transition:0.3s] [width:100%] m20:[max-width:200px] m21:[max-width:200px] m22:[max-width:200px] peer-checked/p13:[border-color:#31B44A]" src="/images/check-box02.png" alt="" />
                  </label>
                  {" "}
                  <label className="[cursor:pointer]">
                    <input className="[display:none] peer/p13" type="radio" name="house" />
                    {" "}
                    <img className="[border-radius:150px] [border:25px_solid_#D7EBD4] [transition:0.3s] [width:100%] m20:[max-width:200px] m21:[max-width:200px] m22:[max-width:200px] peer-checked/p13:[border-color:#31B44A]" src="/images/check-box03.png" alt="" />
                  </label>
                  {" "}
                  <label className="[cursor:pointer]">
                    <input className="[display:none] peer/p13" type="radio" name="house" />
                    {" "}
                    <img className="[border-radius:150px] [border:25px_solid_#D7EBD4] [transition:0.3s] [width:100%] m20:[max-width:200px] m21:[max-width:200px] m22:[max-width:200px] peer-checked/p13:[border-color:#31B44A]" src="/images/check-box04.png" alt="" />
                  </label>
                  {" "}
                  <label className="[cursor:pointer]">
                    <input className="[display:none] peer/p13" type="radio" name="house" />
                    {" "}
                    <img className="[border-radius:150px] [border:25px_solid_#D7EBD4] [transition:0.3s] [width:100%] m20:[max-width:200px] m21:[max-width:200px] m22:[max-width:200px] peer-checked/p13:[border-color:#31B44A]" src="/images/check-box05.png" alt="" />
                  </label>
                  {" "}
                  <label className="[cursor:pointer]">
                    <input className="[display:none] peer/p13" type="radio" name="house" />
                    {" "}
                    <img className="[border-radius:150px] [border:25px_solid_#D7EBD4] [transition:0.3s] [width:100%] m20:[max-width:200px] m21:[max-width:200px] m22:[max-width:200px] peer-checked/p13:[border-color:#31B44A]" src="/images/check-box06.png" alt="" />
                  </label>
                </div>
              </div>
              <div>
                <h4 className="[color:#000] [font-family:var(--font-calibri)] [font-size:20px] [font-weight:700] [padding-bottom:40px] [padding-top:55px] m21:[padding-bottom:30px] m21:[padding-top:40px]">
                  2. Vul je gegevens in
                </h4>
                <div className="[display:flex] [flex-direction:column] [gap:50px] m21:[gap:20px]">
                  <div>
                    <label className="[color:#231F20] [display:block] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500] [margin-bottom:22px] m21:[font-size:20px] m21:[margin-bottom:10px]" htmlFor="naam">
                      Naam
                    </label>
                    <div className="[align-items:center] [display:flex] [gap:40px] m21:[flex-direction:column] m21:[gap:20px]">
                      <input className="[background:#E6E7E5] [border-radius:999px] [border:1px_solid_transparent] [color:#000] [padding:16px_32px] [width:100%] focus:[border-color:var(--primaryColor)] placeholder:[color:#808285] placeholder:[font-family:var(--font-calibri)] placeholder:[font-size:22px] placeholder:[font-weight:500]" type="text" id="naam" placeholder="Voornaam" required />
                      {" "}
                      <input className="[background:#E6E7E5] [border-radius:999px] [border:1px_solid_transparent] [color:#000] [padding:16px_32px] [width:100%] focus:[border-color:var(--primaryColor)] placeholder:[color:#808285] placeholder:[font-family:var(--font-calibri)] placeholder:[font-size:22px] placeholder:[font-weight:500]" type="text" id="naam" placeholder="Achternaam" />
                    </div>
                  </div>
                  <div>
                    <label className="[color:#231F20] [display:block] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500] [margin-bottom:22px] m21:[font-size:20px] m21:[margin-bottom:10px]" htmlFor="email">
                      E-mailadres
                    </label>
                    {" "}
                    <input className="[background:#E6E7E5] [border-radius:999px] [border:1px_solid_transparent] [color:#000] [padding:16px_32px] [width:100%] focus:[border-color:var(--primaryColor)] placeholder:[color:#808285] placeholder:[font-family:var(--font-calibri)] placeholder:[font-size:22px] placeholder:[font-weight:500]" type="text" id="email" placeholder="naam@voorbeeld.nl" />
                  </div>
                  <div>
                    <label className="[color:#231F20] [display:block] [font-family:var(--font-calibri)] [font-size:22px] [font-weight:500] [margin-bottom:22px] m21:[font-size:20px] m21:[margin-bottom:10px]" htmlFor="tele">
                      Telefoonnummer
                    </label>
                    {" "}
                    <input className="[background:#E6E7E5] [border-radius:999px] [border:1px_solid_transparent] [color:#000] [padding:16px_32px] [width:100%] focus:[border-color:var(--primaryColor)] placeholder:[color:#808285] placeholder:[font-family:var(--font-calibri)] placeholder:[font-size:22px] placeholder:[font-weight:500]" type="text" id="tele" placeholder="06 12 34 56 78" />
                  </div>
                </div>
                <div className="[padding-top:70px] [text-align:end] m21:[padding-top:40px]">
                  <button className="[-webkit-appearance:button] [align-items:center] [background:var(--primaryColor)] [border-radius:999px] [color:#fff] [display:flex] [font-family:var(--font-calibri)] [font-size:24px] [font-weight:700] [gap:18px] [margin-left:auto] [padding:14px_30px] m22:[font-size:22px] m22:[padding:12px_20px] m22:[width:100%]" type="submit">
                    <span>
                      VRAAG OFFERTE AAN
                    </span>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:20px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(90deg)] before:[content:'']" />
                  </button>
                </div>
              </div>
            </form>
          </div>
          <img className="[position:absolute] [right:-24px] [top:50px] m20:[max-width:35px] m20:[right:-15px] m21:[max-width:26px] m21:[right:-12px] m21:[top:30px]" src="/images/color-plate-img.png" alt="" />
        </div>
      </section>
    </>
  )
}
