import { useEffect, useState } from 'react'

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a className="[-moz-transition:all_0.3s_ease] [-webkit-transition:all_0.3s_ease] [animation:lab_top_up_5s_linear_infinite] [background:var(--primaryColor)] [border-radius:50%] [bottom:25px] [color:#ffffff] [display:none] [font-size:22px] [height:40px] [line-height:40px] [position:fixed] [right:30px] [text-align:center] [transition:all_0.3s_ease] [width:40px] [z-index:200] transition-opacity duration-300 data-[hidden]:pointer-events-none data-[hidden]:opacity-0" href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }) }} data-hidden={visible ? undefined : ''} aria-label="Terug naar boven">
      <i className="[-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [color:var(--whiteColor)] [display:var(--fa-display,inline-block)] [font-family:'Font_Awesome_6_Pro'] [font-style:normal] [font-variant:normal] [font-weight:400] [line-height:1] [text-rendering:auto] before:[content:'']" aria-hidden="true" />
      {" "}
      <span className="[left:-8px] [position:relative] [top:10px] [z-index:-1] after:[background:transparent] after:[border-radius:50%] after:[content:''] after:[display:block] after:[height:30px] after:[left:0] after:[margin-left:-15px] after:[margin-top:-15px] after:[position:absolute] after:[top:2px] after:[width:30px] before:[-webkit-animation:pluse_animate_2.5s_infinite_linear] before:[animation:pluse_animate_2.5s_infinite_linear] before:[background:var(--primaryColor)] before:[border-radius:50%] before:[content:''] before:[display:block] before:[height:40px] before:[left:0] before:[position:absolute] before:[top:2px] before:[width:40px]" />
      {" "}
      <span className="[left:-8px] [position:relative] [top:10px] [z-index:-1] after:[background:transparent] after:[border-radius:50%] after:[content:''] after:[display:block] after:[height:30px] after:[left:0] after:[margin-left:-15px] after:[margin-top:-15px] after:[position:absolute] after:[top:2px] after:[width:30px] before:[-webkit-animation:pluse_animate_3s_infinite_linear] before:[animation:pluse_animate_3s_infinite_linear] before:[background:var(--primaryColor)] before:[border-radius:50%] before:[content:''] before:[display:block] before:[height:40px] before:[left:0] before:[position:absolute] before:[top:2px] before:[width:40px]" />
    </a>
  )
}
