import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import NavItem from './NavItem'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [subOpen, setSubOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setMenuOpen(false); setSubOpen(false) }, [pathname])
  useEffect(() => { document.body.style.overflow = menuOpen ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [menuOpen])

  return (
    <>
      <header className="[background:#F2F2F0]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="![display:none] [align-items:start] [gap:10px] [justify-content:space-between] [padding-bottom:30px] [padding-top:20px] [position:relative] m3:![display:flex]">
            <p className="[font-size:12px] [font-weight:600]">
              {"ZOISO IS EEN INITIATIEF VAN DE GEMEENTE BERNHEZE, BOEKEL, BOXTEL, "}
            </p>
            <img className="[width:150px] m19:[max-width:200px] m20:[max-width:200px] m21:[max-width:170px]" src="/images/oss-logo.png" alt="" />
            <p className="[font-size:12px] [font-weight:600]">
              {"‘S-HERTOGENBOSCH, SINT-MICHIELSGESTEL, MAASHORST, MEIERIJSTAD EN VUGHT "}
            </p>
            <a className="[bottom:13px] [position:absolute] [right:0]" href="#">
              <img className="[width:150px]" src="/images/scherm-afbeelding.png" alt="" />
            </a>
          </div>
          <div className="[display:flex] [flex-direction:column] [gap:15px] [padding-block:10px] m3:![display:none]">
            <p>
              ZOISO is een initiatief van de gemeente Bernheze, Boekel, Boxtel, ‘s-Hertogenbosch, Sint-Michielsgestel, Maashorst, Meierijstad, Vught en
            </p>
            <div className="[align-items:center] [display:flex] [justify-content:space-between]">
              <a className="[max-width:150px]" href="#">
                <img className="[width:150px] m19:[max-width:200px] m20:[max-width:200px] m21:[max-width:170px]" src="/images/oss-logo.png" alt="" />
              </a>
              {" "}
              <a href="#">
                <img className="[width:150px]" src="/images/scherm-afbeelding.png" alt="" />
              </a>
            </div>
          </div>
        </div>
      </header>
      <nav className="[background:#fff] [box-shadow:0px_2px_4px_rgba(100,_100,_111,_0.1)] [position:sticky] [top:0] [z-index:100]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[align-items:center] [display:flex] [gap:100px] m19:[gap:60px] m20:[gap:60px] m20:[position:relative] m21:[gap:60px] m21:[padding-block:5px] m21:[position:relative]">
            <Link className="[background:#fff] [border-radius:100px] [display:flex] [margin-bottom:-60px] [max-width:250px] [padding:30px] m20:[margin-inline:auto] m21:[margin-inline:auto] m21:[max-width:200px] m21:[padding:20px]" to="/">
              <img src="/images/logo.png" alt="" />
            </Link>
            <div className="![display:none] m3:![display:block]">
              <ul className="[align-items:center] [display:flex] [flex-wrap:wrap] [gap:20px_60px] m18:[gap:20px_30px] m19:[gap:5px_30px] m20:[gap:5px_30px] m21:[gap:10px_30px]">
                <li className="[position:relative] [z-index:10] group/g10">
                  <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:[color:#2EA836] group/g9 hover:[color:#2EA836] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/">
                    PERSOONLIJK ADVIES
                  </NavItem>
                </li>
                <li className="[position:relative] [z-index:10] group/g8">
                  <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:[color:#2EA836] group/g9 hover:![color:#fff] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/isolatie" also={["/spouwmuurisolatie", "/dakisolatie", "/vloerisolatie", "/hr-glas", "/ventilatie"]}>
                    ISOLATIE
                  </NavItem>
                  <div className="[color:#fff] [display:flex] [flex-direction:column] [left:50%] [opacity:0] [padding-top:20px] [position:absolute] [text-align:center] [top:90%] [transform:translateX(-50%)] [transition:0.3s] [visibility:hidden] [width:fit-content] [z-index:2] before:[background:#FF6C29] before:[border-radius:50%] before:[content:''] before:[display:block] before:[height:140%] before:[left:50%] before:[position:absolute] before:[top:-24%] before:[transform:translateX(-50%)] before:[width:140%] before:[z-index:-1] group-hover/g8:[opacity:1] group-hover/g8:[visibility:visible]">
                    <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:![color:#000] group/g9 hover:![color:#000] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/spouwmuurisolatie">
                      Spouwmuurisolatie
                    </NavItem>
                    {" "}
                    <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:![color:#000] group/g9 hover:![color:#000] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/dakisolatie">
                      Dakisolatie
                    </NavItem>
                    {" "}
                    <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:![color:#000] group/g9 hover:![color:#000] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/vloerisolatie">
                      Vloerisolatie
                    </NavItem>
                    {" "}
                    <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:![color:#000] group/g9 hover:![color:#000] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/hr-glas">
                      Hr++ glas
                    </NavItem>
                    {" "}
                    <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:![color:#000] group/g9 hover:![color:#000] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/ventilatie">
                      Ventilatie
                    </NavItem>
                  </div>
                </li>
                <li className="[position:relative] [z-index:10] group/g10">
                  <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:[color:#2EA836] group/g9 hover:[color:#2EA836] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/subsidies">
                    SUBSIDIES
                  </NavItem>
                </li>
                <li className="[position:relative] [z-index:10]">
                  <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:[color:#2EA836] group/g9 hover:[color:#2EA836] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/contact-tow">
                    AANMELDEN
                  </NavItem>
                </li>
                <li className="[position:relative] [z-index:10] group/g10">
                  <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:[color:#2EA836] group/g9 hover:[color:#2EA836] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/over-ons">
                    OVER ONS
                  </NavItem>
                </li>
                <li className="[position:relative] [z-index:10] group/g10">
                  <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:[color:#2EA836] group/g9 hover:[color:#2EA836] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/contact">
                    CONTACT
                  </NavItem>
                </li>
              </ul>
            </div>
            <button className="[font-size:40px] [position:absolute] [right:0] [top:50%] [transform:translateY(-50%)] m3:![display:none]" onClick={() => setMenuOpen(true)}>
              <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] before:[content:'']" />
            </button>
          </div>
        </div>
      </nav>
      <div className="[background:#fff] [height:100dvh] [position:fixed] [right:-100%] [top:0] [transition:0.3s] [width:100%] [z-index:200] data-[menu-activate]:[right:0]" data-menu-activate={menuOpen ? '' : undefined}>
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div>
            <div className="[align-items:center] [display:flex] [justify-content:center] [padding-block:10px] [position:relative]">
              <Link className="[max-width:150px]" to="/">
                <img src="/images/logo.png" alt="" />
              </Link>
              {" "}
              <button className="[color:#000] [font-size:50px] [position:absolute] [right:0] [top:50%] [transform:translateY(-50%)]" onClick={() => setMenuOpen(false)}>
                <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:400] [line-height:1] [text-rendering:auto] before:[content:'']" />
              </button>
            </div>
            <div className="[padding-top:20px]">
              <ul className="[align-items:start] [display:flex] [flex-direction:column] [flex-wrap:wrap] [gap:20px_60px] m18:[gap:20px_30px] m19:[gap:5px_30px] m20:[gap:5px_30px] m21:[gap:10px_30px]">
                <li className="[position:relative] [z-index:10] group/g10">
                  <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:[color:#2EA836] group/g9 hover:[color:#2EA836] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/">
                    PERSOONLIJK ADVIES
                  </NavItem>
                </li>
                <li className="[position:relative] [z-index:10] group/g10" data-active={subOpen ? '' : undefined}>
                  <div className="[align-items:center] [display:flex] [gap:10px] group-data-[active]/g10:[color:var(--primaryColor)]">
                    <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:[color:#2EA836] group/g9 hover:[color:#2EA836] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/isolatie">
                      ISOLATIE
                    </NavItem>
                    {" "}
                    <button onClick={() => setSubOpen((v) => !v)} aria-expanded={subOpen}>
                      <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-size:13px] [font-style:normal] [font-variant:normal] [font-weight:900] [line-height:1] [text-rendering:auto] [transform:rotate(180deg)] [transition:0.3s] before:[content:''] group-data-[active]/g10:[color:var(--primaryColor)] group-data-[active]/g10:[transform:rotate(360deg)]" />
                    </button>
                  </div>
                  <div className="[display:none] data-[open]:!block" data-open={subOpen ? '' : undefined}>
                    <div className="[display:flex] [flex-direction:column] [padding-left:10px]">
                      <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:![color:#000] group/g9 hover:![color:#000] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/spouwmuurisolatie">
                        Spouwmuurisolatie
                      </NavItem>
                      {" "}
                      <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:![color:#000] group/g9 hover:![color:#000] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/dakisolatie">
                        Dakisolatie
                      </NavItem>
                      {" "}
                      <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:![color:#000] group/g9 hover:![color:#000] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/vloerisolatie">
                        Vloerisolatie
                      </NavItem>
                      {" "}
                      <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:![color:#000] group/g9 hover:![color:#000] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/hr-glas">
                        Hr++ glas
                      </NavItem>
                      {" "}
                      <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:![color:#000] group/g9 hover:![color:#000] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/ventilatie">
                        Ventilatie
                      </NavItem>
                    </div>
                  </div>
                </li>
                <li className="[position:relative] [z-index:10] group/g10">
                  <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:[color:#2EA836] group/g9 hover:[color:#2EA836] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/subsidies">
                    SUBSIDIES
                  </NavItem>
                </li>
                <li className="[position:relative] [z-index:10] group/g10">
                  <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:[color:#2EA836] group/g9 hover:[color:#2EA836] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/contact-tow">
                    {"AANMELDEN "}
                  </NavItem>
                </li>
                <li className="[position:relative] [z-index:10] group/g10">
                  <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:[color:#2EA836] group/g9 hover:[color:#2EA836] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/over-ons">
                    OVER ONS
                  </NavItem>
                </li>
                <li className="[position:relative] [z-index:10] group/g10">
                  <NavItem className="[font-family:'Helvetica_Neue_Condensed'] [font-size:19px] [font-weight:800] [position:relative] [z-index:10] data-[active]:[color:#2EA836] group/g9 hover:[color:#2EA836] m18:[font-size:20px] m19:[font-size:20px] m20:[font-size:20px] m21:[font-size:18px]" to="/contact">
                    CONTACT
                  </NavItem>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
