import { useEffect, useState } from 'react'

export default function PrivacyStatement() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  useEffect(() => { document.title = "Privacy Statement" }, [])

  return (
    <>
      <section className="![overflow:hidden] ![position:relative] [padding-bottom:100px] [padding-top:100px] m20:[padding-bottom:60px] m20:[padding-top:100px] m21:[padding-bottom:40px] m21:[padding-top:80px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[display:flex] [flex-direction:column] [gap:50px] [margin-inline:auto] [max-width:1220px] [padding-left:175px] [width:100%] m20:[padding-left:100px] m21:[gap:20px] m21:[padding-left:0]">
            <div className="[align-items:start] [display:flex] [flex-direction:column] [gap:20px] [width:100%]">
              <h4 className="[font-family:var(--helvetica-condensed)] [font-size:45px] [font-weight:900] m20:[font-size:36px] m21:[font-size:30px]">
                PRIVACY STATEMENT
              </h4>
              <div className="[display:flex] [flex-direction:column] [gap:20px]">
                <div>
                  <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                    BijDeWoonpashechtenwe veel waardeaan uw privacy. Wij vinden dat privacy draait om transparantie, vertrouwen en veiligheid.
                  </p>
                  <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                    De Woonpas hanteert daarom de volgende basisprincipes:
                  </p>
                  <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                    We zorgen ervoor dat u weet welke gegevens wij van of over u gebruiken, waarom wij deze gebruiken, hoe lang wij deze gebruiken en wie deze gegevens kunnen gebruiken.
                  </p>
                  <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                    Uw gegevens zijn uw eigendom. We gebruiken deze alleen voor het doel waarvoor u deze aan ons hebt verstrekt. Wanneer u het niet eens bent met de manier waarop wij dit doen, dan heeft u een aantal rechten om hiertegen bezwaar te maken.
                  </p>
                  <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                    Wij beschermen uw gegevens zo goed mogelijk om te voorkomen dat deze in verkeerde handen vallen. We houden ons aan de geldende Europese privacywetgeving (AVG). De Europese privacywetgeving wordt in het algemeen beschouwd als de strengste ter wereld. Dit resulteert in een hoge mate van bescherming, omdat we uw gegevens alleen mogen gebruiken wanneer we voldoen aan de strenge voorwaarden van deze wet.
                  </p>
                  <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                    U kunt er als cliënt van De Woonpas dus op vertrouwen dat wij zorgvuldig met uw gegevens omgaan.
                  </p>
                </div>
              </div>
              <div className="[display:flex] [flex-direction:column] [gap:20px]">
                <div>
                  <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                    Wilt u meer weten? Lees dan verder. In dit privacy statement leggen wij uit hoe wij uw persoonsgegevens verwerken, met welk doel, hoe de bescherming wordt gewaarborgd en wat uw rechten zijn met betrekking tot de verwerking van deze gegevens.
                  </p>
                </div>
              </div>
              <div className="[display:flex] [flex-direction:column] [gap:20px] [width:100%]">
                <div className="[align-items:start] [display:flex] [flex-direction:column]">
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 0 ? null : 0)} data-active={openFaq === 0 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 0 ? null : 0) } } } aria-expanded={openFaq === 0}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      1. Welke gegevens verwerken wij van u?
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 0 ? '' : undefined}>
                    <div className="[display:flex] [flex-direction:column] [gap:25px] [padding-block:30px]">
                      <div>
                        <p className="[color:var(--primaryColor)] [font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          <strong>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                          </strong>
                        </p>
                        <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis ea repellendus iure soluta ipsam libero ad atque placeat molestiae dolorem, facere consequuntur similique, labore dolores mollitia accusantium error. Sunt, quos!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[align-items:start] [display:flex] [flex-direction:column]">
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 1 ? null : 1)} data-active={openFaq === 1 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 1 ? null : 1) } } } aria-expanded={openFaq === 1}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      2. Waarvoor gebruiken wij uw gegevens?
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 1 ? '' : undefined}>
                    <div className="[display:flex] [flex-direction:column] [gap:25px] [padding-block:30px]">
                      <div>
                        <p className="[color:var(--primaryColor)] [font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          <strong>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                          </strong>
                        </p>
                        <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis ea repellendus iure soluta ipsam libero ad atque placeat molestiae dolorem, facere consequuntur similique, labore dolores mollitia accusantium error. Sunt, quos!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[align-items:start] [display:flex] [flex-direction:column]">
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 2 ? null : 2)} data-active={openFaq === 2 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 2 ? null : 2) } } } aria-expanded={openFaq === 2}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      3. Waarom mogen wij uw gegevens verwerken?
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 2 ? '' : undefined}>
                    <div className="[display:flex] [flex-direction:column] [gap:25px] [padding-block:30px]">
                      <div>
                        <p className="[color:var(--primaryColor)] [font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          <strong>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                          </strong>
                        </p>
                        <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis ea repellendus iure soluta ipsam libero ad atque placeat molestiae dolorem, facere consequuntur similique, labore dolores mollitia accusantium error. Sunt, quos!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[align-items:start] [display:flex] [flex-direction:column]">
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 3 ? null : 3)} data-active={openFaq === 3 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 3 ? null : 3) } } } aria-expanded={openFaq === 3}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      4. Met wie delen wij uw persoonsgegevens?
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 3 ? '' : undefined}>
                    <div className="[display:flex] [flex-direction:column] [gap:25px] [padding-block:30px]">
                      <div>
                        <p className="[color:var(--primaryColor)] [font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          <strong>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                          </strong>
                        </p>
                        <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis ea repellendus iure soluta ipsam libero ad atque placeat molestiae dolorem, facere consequuntur similique, labore dolores mollitia accusantium error. Sunt, quos!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[align-items:start] [display:flex] [flex-direction:column]">
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 4 ? null : 4)} data-active={openFaq === 4 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 4 ? null : 4) } } } aria-expanded={openFaq === 4}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      5. Hoe beveiligen wij uw persoonsgegevens?
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 4 ? '' : undefined}>
                    <div className="[display:flex] [flex-direction:column] [gap:25px] [padding-block:30px]">
                      <div>
                        <p className="[color:var(--primaryColor)] [font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          <strong>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                          </strong>
                        </p>
                        <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis ea repellendus iure soluta ipsam libero ad atque placeat molestiae dolorem, facere consequuntur similique, labore dolores mollitia accusantium error. Sunt, quos!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[align-items:start] [display:flex] [flex-direction:column]">
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 5 ? null : 5)} data-active={openFaq === 5 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 5 ? null : 5) } } } aria-expanded={openFaq === 5}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      6. Wat zijn uw rechten?
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 5 ? '' : undefined}>
                    <div className="[display:flex] [flex-direction:column] [gap:25px] [padding-block:30px]">
                      <div>
                        <p className="[color:var(--primaryColor)] [font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          <strong>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                          </strong>
                        </p>
                        <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis ea repellendus iure soluta ipsam libero ad atque placeat molestiae dolorem, facere consequuntur similique, labore dolores mollitia accusantium error. Sunt, quos!
                        </p>
                      </div>
                    </div>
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
      </section>
    </>
  )
}
