import { useEffect, useState } from 'react'

export default function Faq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  useEffect(() => { document.title = "VEELGESTELDE VRAGEN" }, [])

  return (
    <>
      <section className="![overflow:hidden] ![position:relative] [padding-bottom:100px] [padding-top:100px] m20:[padding-bottom:60px] m20:[padding-top:100px] m21:[padding-bottom:40px] m21:[padding-top:80px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[display:flex] [flex-direction:column] [gap:50px] [margin-inline:auto] [max-width:1220px] [padding-left:175px] [width:100%] m20:[padding-left:100px] m21:[gap:20px] m21:[padding-left:0]">
            <div className="[align-items:start] [display:flex] [flex-direction:column] [gap:20px] [width:100%]">
              <h4 className="[font-family:var(--helvetica-condensed)] [font-size:45px] [font-weight:900] m20:[font-size:36px] m21:[font-size:30px]">
                VEELGESTELDE VRAGEN
              </h4>
              <div className="[display:flex] [flex-direction:column] [gap:20px] [width:100%]">
                <div className="[align-items:start] [display:flex] [flex-direction:column]">
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 0 ? null : 0)} data-active={openFaq === 0 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 0 ? null : 0) } } } aria-expanded={openFaq === 0}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      1. Over ZOISO
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 0 ? '' : undefined}>
                    <div className="[display:flex] [flex-direction:column] [gap:25px] [padding-block:30px]">
                      <div>
                        <p className="[color:var(--primaryColor)] [font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          <strong>
                            Wat is ZOISO?
                          </strong>
                        </p>
                        <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          ZOISO is een initatef van 9 gemeenten. Zij werken samen met onafankelijke adviseurs en uitvoerende bedrijven.
                        </p>
                        <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          ZOISO helpt jou als huiseigenaar om je huis beter te isoleren. Je krijgt duidelijk advies over isolatemaatregelen, besparingen en beschikbare subsidies. Als je wilt, wordt alles voor je geregeld.
                        </p>
                      </div>
                      <div>
                        <p className="[color:var(--primaryColor)] [font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          <strong>
                            Voor wie is ZOISO bedoeld?
                          </strong>
                        </p>
                        <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          ZOISO is bedoeld voor huiseigenaren met een koopwoning, waarvan de ingang zich bevindt op de begane grond. Vooral huizen die nog niet goed geïsoleerd zijn, komen in aanmerking.
                        </p>
                      </div>
                      <div>
                        <p className="[color:var(--primaryColor)] [font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          <strong>
                            Is ZOISO onafhankelijk?
                          </strong>
                        </p>
                        <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          Ja. De ZOISO adviseur kijkt naar wat het beste past bij jouw huis en situatie. Je krijgt eerlijk en duidelijk advies.
                        </p>
                      </div>
                      <div>
                        <p className="[color:var(--primaryColor)] [font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          <strong>
                            Werkt ZOISO samen met commerciële partijen?
                          </strong>
                        </p>
                        <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          Ja. Voor de uitvoering van isolatie wordt samengewerkt met bedrijven. Deze bedrijven voldoen aan scherpe kwaliteitseisen.
                        </p>
                      </div>
                      <div>
                        <p className="[color:var(--primaryColor)] [font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          <strong>
                            Wat maakt ZOISO anders dan zelf een isolatiebedrijf zoeken?
                          </strong>
                        </p>
                        <p className="[font-size:24px] m20:[font-size:20px] m21:[font-size:18px]">
                          Met ZOISO krijg je onafhankelijk advies, hulp bij subsidie en begeleiding tijdens het hele proces. Je hoeft zelf minder uit te zoeken en te regelen.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[align-items:start] [display:flex] [flex-direction:column]">
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 1 ? null : 1)} data-active={openFaq === 1 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 1 ? null : 1) } } } aria-expanded={openFaq === 1}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      2. Ontzorgingsproces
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
                      3. Kosten, besparing en rendement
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
                      {"4. Subsidies "}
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
                      {"5. Leningen "}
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
                      6. Zelf isoleren of laten doen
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
                <div className="[align-items:start] [display:flex] [flex-direction:column]">
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 6 ? null : 6)} data-active={openFaq === 6 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 6 ? null : 6) } } } aria-expanded={openFaq === 6}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      {"7. Comfort, gezondheid en ventilatie "}
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 6 ? '' : undefined}>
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
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 7 ? null : 7)} data-active={openFaq === 7 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 7 ? null : 7) } } } aria-expanded={openFaq === 7}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      {"8. Isolatiematerialen "}
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 7 ? '' : undefined}>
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
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 8 ? null : 8)} data-active={openFaq === 8 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 8 ? null : 8) } } } aria-expanded={openFaq === 8}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      {"9. Praktische vragen "}
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 8 ? '' : undefined}>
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
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 9 ? null : 9)} data-active={openFaq === 9 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 9 ? null : 9) } } } aria-expanded={openFaq === 9}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      {"10. Speciale gevallen "}
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 9 ? '' : undefined}>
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
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 10 ? null : 10)} data-active={openFaq === 10 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 10 ? null : 10) } } } aria-expanded={openFaq === 10}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      11. Woningwaarde en toekomst
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 10 ? '' : undefined}>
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
                  <div className="[align-items:center] [background:#DADAD8] [border-radius:100px] [cursor:pointer] [display:flex] [justify-content:space-between] [max-width:550px] [padding:10px_20px] [width:100%] group/g11" onClick={() => setOpenFaq(openFaq === 11 ? null : 11)} data-active={openFaq === 11 ? '' : undefined} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenFaq(openFaq === 11 ? null : 11) } } } aria-expanded={openFaq === 11}>
                    <h5 className="[flex:1] [font-size:24px] m20:[flex:1] m20:[font-size:20px] m21:[font-size:18px]">
                      12. Twijfels
                    </h5>
                    <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(59deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)] group-data-[active]/g11:[color:var(--primaryColor)]" />
                  </div>
                  <div className="[display:none] hidden data-[open]:!block data-[open]:animate-[faqIn_.3s_ease-out]" data-open={openFaq === 11 ? '' : undefined}>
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
