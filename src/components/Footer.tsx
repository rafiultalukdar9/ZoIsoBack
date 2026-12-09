import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="[position:relative] [z-index:2]">
      <div className="[overflow:hidden] [position:relative] [z-index:2]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[display:flex] [flex-direction:column] [gap:40px] [margin-inline:auto] [max-width:1210px] [padding-block:60px] [width:100%] m21:[gap:40px] m21:[padding-block:50px]">
            <div className="[display:grid] [gap:20px] [grid-template-columns:repeat(3,_1fr)] m21:[gap:20px] m21:[grid-template-columns:1fr_1fr]">
              <div>
                <Link className="[max-width:120px] m21:[max-width:120px]" to="/">
                  <img src="/images/logo.png" alt="" />
                </Link>
              </div>
              <div className="[align-items:end] [display:flex]">
                <Link to="/">
                  <img className="[width:150px] m19:[max-width:200px] m20:[max-width:200px] m21:[max-width:170px]" src="/images/oss-logo.png" alt="" />
                </Link>
              </div>
            </div>
            <div className="[display:grid] [gap:20px] [grid-template-columns:repeat(3,_1fr)] m21:[grid-template-columns:1fr]">
              <div className="[align-items:start] [display:flex] [flex-direction:column] [gap:30px] [justify-content:end] m21:[gap:20px]">
                <a className="[font-family:var(--helvetica-condensed)] [font-size:19px] [font-weight:900] [position:relative] before:[background:var(--primaryColor)] before:[content:''] before:[display:block] before:[height:2px] before:[left:0] before:[position:absolute] before:[top:100%] before:[transition:0.3s] before:[width:0%] hover:[color:#2EA836] hover:before:[width:100%] m21:[font-size:16px]" href="#">
                  ZOISO
                </a>
                <ul className="[display:flex] [flex-direction:column] [gap:10px] m21:[display:grid] m21:[gap:10px] m21:[grid-template-columns:1fr_1fr] m21:[width:100%]">
                  <li className="[font-size:18px] m21:[font-size:16px]">
                    {"Amsterdamseweg 24 "}
                  </li>
                  <li className="[font-size:18px] m21:[font-size:16px]">
                    3812 RS Amersfoort
                  </li>
                  <li className="[font-size:18px] m21:[font-size:16px]">
                    <a className="[font-family:var(--font-calibri)] [font-size:20px] [font-weight:400] [position:relative] before:[background:var(--primaryColor)] before:[content:''] before:[display:block] before:[height:2px] before:[left:0] before:[position:absolute] before:[top:100%] before:[transition:0.3s] before:[width:0%] hover:[color:#2EA836] hover:before:[width:100%] m21:[font-size:16px]" href="tel:0883443300">
                      088 - 3443 300
                    </a>
                  </li>
                  <li className="[font-size:18px] m21:[font-size:16px]">
                    <a className="[font-family:var(--font-calibri)] [font-size:20px] [font-weight:400] [position:relative] before:[background:var(--primaryColor)] before:[content:''] before:[display:block] before:[height:2px] before:[left:0] before:[position:absolute] before:[top:100%] before:[transition:0.3s] before:[width:0%] hover:[color:#2EA836] hover:before:[width:100%] m21:[font-size:16px]" href="mailto:contact@zoiso.nl">
                      contact@zoiso.nl
                    </a>
                  </li>
                </ul>
              </div>
              <div className="![display:none] [align-items:start] [flex-direction:column] [gap:30px] [justify-content:end] m21:[gap:20px] m2:![display:flex]">
                <a className="[font-family:var(--helvetica-condensed)] [font-size:19px] [font-weight:900] [position:relative] before:[background:var(--primaryColor)] before:[content:''] before:[display:block] before:[height:2px] before:[left:0] before:[position:absolute] before:[top:100%] before:[transition:0.3s] before:[width:0%] hover:[color:#2EA836] hover:before:[width:100%] m21:[font-size:16px]" href="#">
                  PERSOONLIJK ADVIES
                </a>
                {" "}
                <a className="[font-family:var(--helvetica-condensed)] [font-size:19px] [font-weight:900] [position:relative] before:[background:var(--primaryColor)] before:[content:''] before:[display:block] before:[height:2px] before:[left:0] before:[position:absolute] before:[top:100%] before:[transition:0.3s] before:[width:0%] hover:[color:#2EA836] hover:before:[width:100%] m21:[font-size:16px]" href="#">
                  ISOLATIE
                </a>
                {" "}
                <a className="[font-family:var(--helvetica-condensed)] [font-size:19px] [font-weight:900] [position:relative] before:[background:var(--primaryColor)] before:[content:''] before:[display:block] before:[height:2px] before:[left:0] before:[position:absolute] before:[top:100%] before:[transition:0.3s] before:[width:0%] hover:[color:#2EA836] hover:before:[width:100%] m21:[font-size:16px]" href="#">
                  SUBSIDIES
                </a>
              </div>
              <div className="![display:none] [align-items:start] [flex-direction:column] [gap:30px] [justify-content:end] m21:[gap:20px] m2:![display:flex]">
                <a className="[font-family:var(--helvetica-condensed)] [font-size:19px] [font-weight:900] [position:relative] before:[background:var(--primaryColor)] before:[content:''] before:[display:block] before:[height:2px] before:[left:0] before:[position:absolute] before:[top:100%] before:[transition:0.3s] before:[width:0%] hover:[color:#2EA836] hover:before:[width:100%] m21:[font-size:16px]" href="#">
                  NIEUWS / ERVARINGEN
                </a>
                {" "}
                <Link className="[font-family:var(--helvetica-condensed)] [font-size:19px] [font-weight:900] [position:relative] before:[background:var(--primaryColor)] before:[content:''] before:[display:block] before:[height:2px] before:[left:0] before:[position:absolute] before:[top:100%] before:[transition:0.3s] before:[width:0%] hover:[color:#2EA836] hover:before:[width:100%] m21:[font-size:16px]" to="/over-ons">
                  OVER ONS
                </Link>
                {" "}
                <a className="[font-family:var(--helvetica-condensed)] [font-size:19px] [font-weight:900] [position:relative] before:[background:var(--primaryColor)] before:[content:''] before:[display:block] before:[height:2px] before:[left:0] before:[position:absolute] before:[top:100%] before:[transition:0.3s] before:[width:0%] hover:[color:#2EA836] hover:before:[width:100%] m21:[font-size:16px]" href="#">
                  VEEL GESTELDE VRAGEN
                </a>
              </div>
            </div>
          </div>
        </div>
        <img className="[bottom:20px] [max-width:23%] [position:absolute] [right:10%] [z-index:-1] m21:[max-width:40%] m21:[right:-35px] m22:[max-width:250px] m22:[right:-25px]" src="/images/home-ractangle.png" alt="" />
      </div>
      <div className="[background:#2EA836] [color:#fff] [padding-block:25px]">
        <div className="[--bs-gutter-x:1.5rem] [--bs-gutter-y:0] [margin-left:auto] [margin-right:auto] [padding-inline:20px] [padding-left:calc(var(--bs-gutter-x)_*_0.5)] [padding-right:calc(var(--bs-gutter-x)_*_0.5)] [width:100%] m0:[max-width:1140px] m1:[max-width:540px] m2:[max-width:720px] m3:[max-width:960px] m4:[max-width:1440px]">
          <div className="[align-items:center] [display:flex] [flex-wrap:wrap] [font-family:var(--font-nunito)] [font-size:18px] [font-weight:250] [gap:35px] [margin-inline:auto] [max-width:1210px] [width:100%] m21:[align-items:start] m21:[flex-direction:column] m21:[font-size:16px] m21:[gap:10px]">
            <p className="m21:[order:3]">
              {"© ZOISO 2026 "}
            </p>
            <div className="[align-items:center] [display:flex] [gap:20px] m21:[align-items:start] m21:[display:flex] m21:[flex-direction:column] m21:[font-size:14px] m21:[gap:10px]">
              <a href="#">
                privacy policy
              </a>
              {" "}
              <a href="#">
                {"algemene voorwaarden "}
              </a>
            </div>
            <p className="![margin-left:auto] m20:![margin-left:0] m21:![margin-left:0] m21:[margin-top:10px]">
              ZOISO is een initiatief van o.a. de GEMEENTE OSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
