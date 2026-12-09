// Generated from the original stylesheets: element-level rules, :root variables and keyframes.
export const baseStyles: Record<string, unknown> = {
 ":root": {
  "--bs-blue": "#0d6efd",
  "--bs-indigo": "#6610f2",
  "--bs-purple": "#6f42c1",
  "--bs-pink": "#d63384",
  "--bs-red": "#dc3545",
  "--bs-orange": "#fd7e14",
  "--bs-yellow": "#ffc107",
  "--bs-green": "#198754",
  "--bs-teal": "#20c997",
  "--bs-cyan": "#0dcaf0",
  "--bs-black": "#000",
  "--bs-white": "#fff",
  "--bs-gray": "#6c757d",
  "--bs-gray-dark": "#343a40",
  "--bs-gray-100": "#f8f9fa",
  "--bs-gray-200": "#e9ecef",
  "--bs-gray-300": "#dee2e6",
  "--bs-gray-400": "#ced4da",
  "--bs-gray-500": "#adb5bd",
  "--bs-gray-600": "#6c757d",
  "--bs-gray-700": "#495057",
  "--bs-gray-800": "#343a40",
  "--bs-gray-900": "#212529",
  "--bs-primary": "#0d6efd",
  "--bs-secondary": "#6c757d",
  "--bs-success": "#198754",
  "--bs-info": "#0dcaf0",
  "--bs-warning": "#ffc107",
  "--bs-danger": "#dc3545",
  "--bs-light": "#f8f9fa",
  "--bs-dark": "#212529",
  "--bs-primary-rgb": "13, 110, 253",
  "--bs-secondary-rgb": "108, 117, 125",
  "--bs-success-rgb": "25, 135, 84",
  "--bs-info-rgb": "13, 202, 240",
  "--bs-warning-rgb": "255, 193, 7",
  "--bs-danger-rgb": "220, 53, 69",
  "--bs-light-rgb": "248, 249, 250",
  "--bs-dark-rgb": "33, 37, 41",
  "--bs-primary-text-emphasis": "#052c65",
  "--bs-secondary-text-emphasis": "#2b2f32",
  "--bs-success-text-emphasis": "#0a3622",
  "--bs-info-text-emphasis": "#055160",
  "--bs-warning-text-emphasis": "#664d03",
  "--bs-danger-text-emphasis": "#58151c",
  "--bs-light-text-emphasis": "#495057",
  "--bs-dark-text-emphasis": "#495057",
  "--bs-primary-bg-subtle": "#cfe2ff",
  "--bs-secondary-bg-subtle": "#e2e3e5",
  "--bs-success-bg-subtle": "#d1e7dd",
  "--bs-info-bg-subtle": "#cff4fc",
  "--bs-warning-bg-subtle": "#fff3cd",
  "--bs-danger-bg-subtle": "#f8d7da",
  "--bs-light-bg-subtle": "#fcfcfd",
  "--bs-dark-bg-subtle": "#ced4da",
  "--bs-primary-border-subtle": "#9ec5fe",
  "--bs-secondary-border-subtle": "#c4c8cb",
  "--bs-success-border-subtle": "#a3cfbb",
  "--bs-info-border-subtle": "#9eeaf9",
  "--bs-warning-border-subtle": "#ffe69c",
  "--bs-danger-border-subtle": "#f1aeb5",
  "--bs-light-border-subtle": "#e9ecef",
  "--bs-dark-border-subtle": "#adb5bd",
  "--bs-white-rgb": "255, 255, 255",
  "--bs-black-rgb": "0, 0, 0",
  "--bs-font-sans-serif": "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", \"Liberation Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\"",
  "--bs-font-monospace": "SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
  "--bs-gradient": "linear-gradient(180deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0))",
  "--bs-body-font-family": "var(--bs-font-sans-serif)",
  "--bs-body-font-size": "1rem",
  "--bs-body-font-weight": "400",
  "--bs-body-line-height": "1.5",
  "--bs-body-color": "#212529",
  "--bs-body-color-rgb": "33, 37, 41",
  "--bs-body-bg": "#fff",
  "--bs-body-bg-rgb": "255, 255, 255",
  "--bs-emphasis-color": "#000",
  "--bs-emphasis-color-rgb": "0, 0, 0",
  "--bs-secondary-color": "rgba(33, 37, 41, 0.75)",
  "--bs-secondary-color-rgb": "33, 37, 41",
  "--bs-secondary-bg": "#e9ecef",
  "--bs-secondary-bg-rgb": "233, 236, 239",
  "--bs-tertiary-color": "rgba(33, 37, 41, 0.5)",
  "--bs-tertiary-color-rgb": "33, 37, 41",
  "--bs-tertiary-bg": "#f8f9fa",
  "--bs-tertiary-bg-rgb": "248, 249, 250",
  "--bs-heading-color": "inherit",
  "--bs-link-color": "#0d6efd",
  "--bs-link-color-rgb": "13, 110, 253",
  "--bs-link-decoration": "underline",
  "--bs-link-hover-color": "#0a58ca",
  "--bs-link-hover-color-rgb": "10, 88, 202",
  "--bs-code-color": "#d63384",
  "--bs-highlight-color": "#212529",
  "--bs-highlight-bg": "#fff3cd",
  "--bs-border-width": "1px",
  "--bs-border-style": "solid",
  "--bs-border-color": "#dee2e6",
  "--bs-border-color-translucent": "rgba(0, 0, 0, 0.175)",
  "--bs-border-radius": "0.375rem",
  "--bs-border-radius-sm": "0.25rem",
  "--bs-border-radius-lg": "0.5rem",
  "--bs-border-radius-xl": "1rem",
  "--bs-border-radius-xxl": "2rem",
  "--bs-border-radius-2xl": "var(--bs-border-radius-xxl)",
  "--bs-border-radius-pill": "50rem",
  "--bs-box-shadow": "0 0.5rem 1rem rgba(0, 0, 0, 0.15)",
  "--bs-box-shadow-sm": "0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)",
  "--bs-box-shadow-lg": "0 1rem 3rem rgba(0, 0, 0, 0.175)",
  "--bs-box-shadow-inset": "inset 0 1px 2px rgba(0, 0, 0, 0.075)",
  "--bs-focus-ring-width": "0.25rem",
  "--bs-focus-ring-opacity": "0.25",
  "--bs-focus-ring-color": "rgba(13, 110, 253, 0.25)",
  "--bs-form-valid-color": "#198754",
  "--bs-form-valid-border-color": "#198754",
  "--bs-form-invalid-color": "#dc3545",
  "--bs-form-invalid-border-color": "#dc3545",
  "--bs-breakpoint-xs": "0",
  "--bs-breakpoint-sm": "576px",
  "--bs-breakpoint-md": "768px",
  "--bs-breakpoint-lg": "992px",
  "--bs-breakpoint-xl": "1200px",
  "--bs-breakpoint-xxl": "1400px",
  "--fa-font-brands": "normal 400 1em/1 \"Font Awesome 6 Brands\"",
  "--fa-font-duotone": "normal 900 1em/1 \"Font Awesome 6 Duotone\"",
  "--fa-font-light": "normal 300 1em/1 \"Font Awesome 6 Pro\"",
  "--fa-font-regular": "normal 400 1em/1 \"Font Awesome 6 Pro\"",
  "--fa-font-solid": "normal 900 1em/1 \"Font Awesome 6 Pro\"",
  "--fa-font-thin": "normal 100 1em/1 \"Font Awesome 6 Pro\"",
  "--primarycolor": "#2EA836",
  "--helvetica-neue": "'Helvetica Neue', sans-serif",
  "--helvetica-condensed": "'Helvetica Neue Condensed'",
  "--font-calibri": "'Calibri', sans-serif",
  "--font-nunito": "'Nunito', sans-serif",
  "--whitecolor": "#fff",
  "--blackcolor": "#000",
  "--helveticalt": "'HelveticaLT'"
 },
 "*": {
  "box-sizing": "border-box"
 },
 "*::before": {
  "box-sizing": "border-box"
 },
 "*::after": {
  "box-sizing": "border-box"
 },
 "@media (prefers-reduced-motion: no-preference)": {
  ":root": {
   "scroll-behavior": "smooth"
  }
 },
 "body": {
  "margin": "0",
  "font-family": "var(--font-calibri)",
  "font-size": "16px",
  "font-weight": "400",
  "line-height": "var(--bs-body-line-height)",
  "color": "#000",
  "text-align": "var(--bs-body-text-align)",
  "background-color": "var(--bs-body-bg)",
  "-webkit-text-size-adjust": "100%",
  "-webkit-tap-highlight-color": "rgba(0, 0, 0, 0)",
  "background": "var(--whiteColor)"
 },
 "hr": {
  "margin": "1rem 0",
  "color": "inherit",
  "border": "0",
  "border-top": "var(--bs-border-width) solid",
  "opacity": "0.25"
 },
 "h6": {
  "margin-top": "0",
  "margin-bottom": "0.5rem",
  "font-weight": "700",
  "line-height": "1.2",
  "color": "var(--bs-heading-color)",
  "font-size": "1rem",
  "margin": "0"
 },
 "h5": {
  "margin-top": "0",
  "margin-bottom": "0.5rem",
  "font-weight": "700",
  "line-height": "1.2",
  "color": "var(--bs-heading-color)",
  "font-size": "1.25rem",
  "margin": "0"
 },
 "h4": {
  "margin-top": "0",
  "margin-bottom": "0.5rem",
  "font-weight": "700",
  "line-height": "1.2",
  "color": "var(--bs-heading-color)",
  "font-size": "calc(1.275rem + 0.3vw)",
  "margin": "0"
 },
 "h3": {
  "margin-top": "0",
  "margin-bottom": "0.5rem",
  "font-weight": "700",
  "line-height": "1.2",
  "color": "var(--bs-heading-color)",
  "font-size": "calc(1.3rem + 0.6vw)",
  "margin": "0"
 },
 "h2": {
  "margin-top": "0",
  "margin-bottom": "0.5rem",
  "font-weight": "700",
  "line-height": "1.2",
  "color": "var(--bs-heading-color)",
  "font-size": "calc(1.325rem + 0.9vw)",
  "margin": "0"
 },
 "h1": {
  "margin-top": "0",
  "margin-bottom": "0.5rem",
  "font-weight": "700",
  "line-height": "1.2",
  "color": "var(--bs-heading-color)",
  "font-size": "calc(1.375rem + 1.5vw)",
  "margin": "0"
 },
 "@media (min-width: 1200px)": {
  "h1": {
   "font-size": "2.5rem"
  },
  "h2": {
   "font-size": "2rem"
  },
  "h3": {
   "font-size": "1.75rem"
  },
  "h4": {
   "font-size": "1.5rem"
  },
  "legend": {
   "font-size": "1.5rem"
  }
 },
 "p": {
  "margin-top": "0",
  "margin-bottom": "1rem",
  "margin": "0"
 },
 "address": {
  "margin-bottom": "1rem",
  "font-style": "normal",
  "line-height": "inherit"
 },
 "ol": {
  "padding-left": "2rem",
  "margin-top": "0",
  "margin-bottom": "1rem"
 },
 "ul": {
  "padding-left": "2rem",
  "margin-top": "0",
  "margin-bottom": "1rem",
  "list-style-type": "none",
  "padding": "0",
  "margin": "0"
 },
 "dl": {
  "margin-top": "0",
  "margin-bottom": "1rem"
 },
 "ol ol": {
  "margin-bottom": "0"
 },
 "ul ul": {
  "margin-bottom": "0"
 },
 "ol ul": {
  "margin-bottom": "0"
 },
 "ul ol": {
  "margin-bottom": "0"
 },
 "dt": {
  "font-weight": "700"
 },
 "dd": {
  "margin-bottom": "0.5rem",
  "margin-left": "0"
 },
 "blockquote": {
  "margin": "0 0 1rem"
 },
 "b": {
  "font-weight": "bolder"
 },
 "strong": {
  "font-weight": "bolder"
 },
 "small": {
  "font-size": "inherit"
 },
 "mark": {
  "padding": "0.1875em",
  "color": "var(--bs-highlight-color)",
  "background-color": "var(--bs-highlight-bg)"
 },
 "sub": {
  "position": "relative",
  "font-size": "0.75em",
  "line-height": "0",
  "vertical-align": "baseline",
  "bottom": "-0.25em"
 },
 "sup": {
  "position": "relative",
  "font-size": "0.75em",
  "line-height": "0",
  "vertical-align": "baseline",
  "top": "-0.5em"
 },
 "a": {
  "color": "inherit",
  "text-decoration": "none",
  "display": "inline-block",
  "transition": "0.2s all ease",
  "-webkit-transition": "0.2s all ease"
 },
 "a:hover": {
  "--bs-link-color-rgb": "var(--bs-link-hover-color-rgb)",
  "text-decoration": "none"
 },
 "pre": {
  "font-family": "var(--bs-font-monospace)",
  "font-size": "0.875em",
  "display": "block",
  "margin-top": "0",
  "margin-bottom": "1rem",
  "overflow": "auto"
 },
 "code": {
  "font-family": "var(--bs-font-monospace)",
  "font-size": "0.875em",
  "color": "var(--bs-code-color)",
  "word-wrap": "break-word"
 },
 "kbd": {
  "font-family": "var(--bs-font-monospace)",
  "font-size": "0.875em",
  "padding": "0.1875rem 0.375rem",
  "color": "var(--bs-body-bg)",
  "background-color": "var(--bs-body-color)",
  "border-radius": "0.25rem"
 },
 "samp": {
  "font-family": "var(--bs-font-monospace)",
  "font-size": "1em"
 },
 "pre code": {
  "font-size": "inherit",
  "color": "inherit",
  "word-break": "normal"
 },
 "a > code": {
  "color": "inherit"
 },
 "kbd kbd": {
  "padding": "0",
  "font-size": "1em"
 },
 "figure": {
  "margin": "0"
 },
 "img": {
  "vertical-align": "middle",
  "max-width": "100%"
 },
 "svg": {
  "vertical-align": "middle"
 },
 "table": {
  "caption-side": "bottom",
  "border-collapse": "collapse"
 },
 "caption": {
  "padding-top": "0.5rem",
  "padding-bottom": "0.5rem",
  "color": "var(--bs-secondary-color)",
  "text-align": "left"
 },
 "th": {
  "text-align": "-webkit-match-parent",
  "border-color": "inherit",
  "border-style": "solid",
  "border-width": "0"
 },
 "thead": {
  "border-color": "inherit",
  "border-style": "solid",
  "border-width": "0"
 },
 "tbody": {
  "border-color": "inherit",
  "border-style": "solid",
  "border-width": "0"
 },
 "tfoot": {
  "border-color": "inherit",
  "border-style": "solid",
  "border-width": "0"
 },
 "tr": {
  "border-color": "inherit",
  "border-style": "solid",
  "border-width": "0"
 },
 "td": {
  "border-color": "inherit",
  "border-style": "solid",
  "border-width": "0"
 },
 "label": {
  "display": "inline-block",
  "margin": "0"
 },
 "button": {
  "border-radius": "0",
  "margin": "0",
  "font-family": "inherit",
  "font-size": "inherit",
  "line-height": "inherit",
  "text-transform": "none",
  "-webkit-appearance": "button",
  "background-color": "transparent",
  "border": "1px solid transparent",
  "outline": "none",
  "transition": "0.2s all ease",
  "-webkit-transition": "0.2s all ease"
 },
 "button:focus:not(:focus-visible)": {
  "outline": "0"
 },
 "input": {
  "margin": "0",
  "font-family": "inherit",
  "font-size": "inherit",
  "line-height": "inherit",
  "background-color": "transparent",
  "border": "1px solid transparent",
  "outline": "none",
  "transition": "0.2s all ease",
  "-webkit-transition": "0.2s all ease"
 },
 "select": {
  "margin": "0",
  "font-family": "inherit",
  "font-size": "inherit",
  "line-height": "inherit",
  "text-transform": "none",
  "word-wrap": "normal",
  "cursor": "pointer",
  "-webkit-appearance": "none",
  "-moz-appearance": "none",
  "appearance": "none",
  "background-image": "url(/images/select-input-arrow.png)",
  "background-repeat": "no-repeat",
  "background-size": "15px",
  "background-position": "calc(100% - 15px) 50%"
 },
 "optgroup": {
  "margin": "0",
  "font-family": "inherit",
  "font-size": "inherit",
  "line-height": "inherit"
 },
 "textarea": {
  "margin": "0",
  "font-family": "inherit",
  "font-size": "inherit",
  "line-height": "inherit",
  "resize": "vertical"
 },
 "select:disabled": {
  "opacity": "1"
 },
 "button:not(:disabled)": {
  "cursor": "pointer"
 },
 "::-moz-focus-inner": {
  "padding": "0",
  "border-style": "none"
 },
 "fieldset": {
  "min-width": "0",
  "padding": "0",
  "margin": "0",
  "border": "0"
 },
 "legend": {
  "float": "left",
  "width": "100%",
  "padding": "0",
  "margin-bottom": "0.5rem",
  "font-size": "calc(1.275rem + 0.3vw)",
  "line-height": "inherit"
 },
 "legend + *": {
  "clear": "left"
 },
 "::-webkit-datetime-edit-fields-wrapper": {
  "padding": "0"
 },
 "::-webkit-datetime-edit-text": {
  "padding": "0"
 },
 "::-webkit-datetime-edit-minute": {
  "padding": "0"
 },
 "::-webkit-datetime-edit-hour-field": {
  "padding": "0"
 },
 "::-webkit-datetime-edit-day-field": {
  "padding": "0"
 },
 "::-webkit-datetime-edit-month-field": {
  "padding": "0"
 },
 "::-webkit-datetime-edit-year-field": {
  "padding": "0"
 },
 "::-webkit-inner-spin-button": {
  "height": "auto"
 },
 "::-webkit-search-decoration": {
  "-webkit-appearance": "none"
 },
 "::-webkit-color-swatch-wrapper": {
  "padding": "0"
 },
 "::-webkit-file-upload-button": {
  "font": "inherit",
  "-webkit-appearance": "button"
 },
 "::file-selector-button": {
  "font": "inherit",
  "-webkit-appearance": "button"
 },
 "output": {
  "display": "inline-block"
 },
 "iframe": {
  "border": "0"
 },
 "summary": {
  "display": "list-item",
  "cursor": "pointer"
 },
 "progress": {
  "vertical-align": "baseline"
 },
 ":host": {
  "--fa-font-brands": "normal 400 1em/1 \"Font Awesome 6 Brands\"",
  "--fa-font-duotone": "normal 900 1em/1 \"Font Awesome 6 Duotone\"",
  "--fa-font-light": "normal 300 1em/1 \"Font Awesome 6 Pro\"",
  "--fa-font-regular": "normal 400 1em/1 \"Font Awesome 6 Pro\"",
  "--fa-font-solid": "normal 900 1em/1 \"Font Awesome 6 Pro\"",
  "--fa-font-thin": "normal 100 1em/1 \"Font Awesome 6 Pro\""
 },
 "html": {
  "scroll-behavior": "smooth"
 },
 "input::-webkit-outer-spin-button": {
  "-webkit-appearance": "none",
  "appearance": "none",
  "margin": "0"
 },
 "input::-webkit-inner-spin-button": {
  "-webkit-appearance": "none",
  "appearance": "none",
  "margin": "0"
 },
 "::selection": {
  "color": "var(--whiteColor)",
  "background": "var(--primaryColor)"
 },
 "::-webkit-selection": {
  "color": "var(--whiteColor)",
  "background": "var(--primaryColor)"
 },
 "::-moz-selection": {
  "color": "var(--whiteColor)",
  "background": "var(--primaryColor)"
 },
 "@keyframes progress-bar-stripes": {
  "0%": {
   "background-position-x": "1rem"
  }
 },
 "@keyframes spinner-border": {
  "to": {
   "transform": "rotate(360deg)"
  }
 },
 "@keyframes spinner-grow": {
  "0%": {
   "transform": "scale(0)"
  },
  "50%": {
   "opacity": "1",
   "transform": "none"
  }
 },
 "@keyframes placeholder-glow": {
  "50%": {
   "opacity": "0.2"
  }
 },
 "@keyframes placeholder-wave": {
  "100%": {
   "-webkit-mask-position": "-200% 0%",
   "mask-position": "-200% 0%"
  }
 },
 "@-webkit-keyframes fa-beat": {
  "0%,90%": {
   "-webkit-transform": "scale(1)",
   "transform": "scale(1)"
  },
  "45%": {
   "-webkit-transform": "scale(var(--fa-beat-scale,1.25))",
   "transform": "scale(var(--fa-beat-scale,1.25))"
  }
 },
 "@keyframes fa-beat": {
  "0%,90%": {
   "-webkit-transform": "scale(1)",
   "transform": "scale(1)"
  },
  "45%": {
   "-webkit-transform": "scale(var(--fa-beat-scale,1.25))",
   "transform": "scale(var(--fa-beat-scale,1.25))"
  }
 },
 "@-webkit-keyframes fa-bounce": {
  "0%": {
   "-webkit-transform": "scale(1) translateY(0)",
   "transform": "scale(1) translateY(0)"
  },
  "10%": {
   "-webkit-transform": "scale(var(--fa-bounce-start-scale-x,1.1),var(--fa-bounce-start-scale-y,.9)) translateY(0)",
   "transform": "scale(var(--fa-bounce-start-scale-x,1.1),var(--fa-bounce-start-scale-y,.9)) translateY(0)"
  },
  "30%": {
   "-webkit-transform": "scale(var(--fa-bounce-jump-scale-x,.9),var(--fa-bounce-jump-scale-y,1.1)) translateY(var(--fa-bounce-height,-.5em))",
   "transform": "scale(var(--fa-bounce-jump-scale-x,.9),var(--fa-bounce-jump-scale-y,1.1)) translateY(var(--fa-bounce-height,-.5em))"
  },
  "50%": {
   "-webkit-transform": "scale(var(--fa-bounce-land-scale-x,1.05),var(--fa-bounce-land-scale-y,.95)) translateY(0)",
   "transform": "scale(var(--fa-bounce-land-scale-x,1.05),var(--fa-bounce-land-scale-y,.95)) translateY(0)"
  },
  "57%": {
   "-webkit-transform": "scale(1) translateY(var(--fa-bounce-rebound,-.125em))",
   "transform": "scale(1) translateY(var(--fa-bounce-rebound,-.125em))"
  },
  "64%": {
   "-webkit-transform": "scale(1) translateY(0)",
   "transform": "scale(1) translateY(0)"
  },
  "to": {
   "-webkit-transform": "scale(1) translateY(0)",
   "transform": "scale(1) translateY(0)"
  }
 },
 "@keyframes fa-bounce": {
  "0%": {
   "-webkit-transform": "scale(1) translateY(0)",
   "transform": "scale(1) translateY(0)"
  },
  "10%": {
   "-webkit-transform": "scale(var(--fa-bounce-start-scale-x,1.1),var(--fa-bounce-start-scale-y,.9)) translateY(0)",
   "transform": "scale(var(--fa-bounce-start-scale-x,1.1),var(--fa-bounce-start-scale-y,.9)) translateY(0)"
  },
  "30%": {
   "-webkit-transform": "scale(var(--fa-bounce-jump-scale-x,.9),var(--fa-bounce-jump-scale-y,1.1)) translateY(var(--fa-bounce-height,-.5em))",
   "transform": "scale(var(--fa-bounce-jump-scale-x,.9),var(--fa-bounce-jump-scale-y,1.1)) translateY(var(--fa-bounce-height,-.5em))"
  },
  "50%": {
   "-webkit-transform": "scale(var(--fa-bounce-land-scale-x,1.05),var(--fa-bounce-land-scale-y,.95)) translateY(0)",
   "transform": "scale(var(--fa-bounce-land-scale-x,1.05),var(--fa-bounce-land-scale-y,.95)) translateY(0)"
  },
  "57%": {
   "-webkit-transform": "scale(1) translateY(var(--fa-bounce-rebound,-.125em))",
   "transform": "scale(1) translateY(var(--fa-bounce-rebound,-.125em))"
  },
  "64%": {
   "-webkit-transform": "scale(1) translateY(0)",
   "transform": "scale(1) translateY(0)"
  },
  "to": {
   "-webkit-transform": "scale(1) translateY(0)",
   "transform": "scale(1) translateY(0)"
  }
 },
 "@-webkit-keyframes fa-fade": {
  "50%": {
   "opacity": "var(--fa-fade-opacity,.4)"
  }
 },
 "@keyframes fa-fade": {
  "50%": {
   "opacity": "var(--fa-fade-opacity,.4)"
  }
 },
 "@-webkit-keyframes fa-beat-fade": {
  "0%,to": {
   "opacity": "var(--fa-beat-fade-opacity,.4)",
   "-webkit-transform": "scale(1)",
   "transform": "scale(1)"
  },
  "50%": {
   "opacity": "1",
   "-webkit-transform": "scale(var(--fa-beat-fade-scale,1.125))",
   "transform": "scale(var(--fa-beat-fade-scale,1.125))"
  }
 },
 "@keyframes fa-beat-fade": {
  "0%,to": {
   "opacity": "var(--fa-beat-fade-opacity,.4)",
   "-webkit-transform": "scale(1)",
   "transform": "scale(1)"
  },
  "50%": {
   "opacity": "1",
   "-webkit-transform": "scale(var(--fa-beat-fade-scale,1.125))",
   "transform": "scale(var(--fa-beat-fade-scale,1.125))"
  }
 },
 "@-webkit-keyframes fa-flip": {
  "50%": {
   "-webkit-transform": "rotate3d(var(--fa-flip-x,0),var(--fa-flip-y,1),var(--fa-flip-z,0),var(--fa-flip-angle,-180deg))",
   "transform": "rotate3d(var(--fa-flip-x,0),var(--fa-flip-y,1),var(--fa-flip-z,0),var(--fa-flip-angle,-180deg))"
  }
 },
 "@keyframes fa-flip": {
  "50%": {
   "-webkit-transform": "rotate3d(var(--fa-flip-x,0),var(--fa-flip-y,1),var(--fa-flip-z,0),var(--fa-flip-angle,-180deg))",
   "transform": "rotate3d(var(--fa-flip-x,0),var(--fa-flip-y,1),var(--fa-flip-z,0),var(--fa-flip-angle,-180deg))"
  }
 },
 "@-webkit-keyframes fa-shake": {
  "0%": {
   "-webkit-transform": "rotate(-15deg)",
   "transform": "rotate(-15deg)"
  },
  "4%": {
   "-webkit-transform": "rotate(15deg)",
   "transform": "rotate(15deg)"
  },
  "8%,24%": {
   "-webkit-transform": "rotate(-18deg)",
   "transform": "rotate(-18deg)"
  },
  "12%,28%": {
   "-webkit-transform": "rotate(18deg)",
   "transform": "rotate(18deg)"
  },
  "16%": {
   "-webkit-transform": "rotate(-22deg)",
   "transform": "rotate(-22deg)"
  },
  "20%": {
   "-webkit-transform": "rotate(22deg)",
   "transform": "rotate(22deg)"
  },
  "32%": {
   "-webkit-transform": "rotate(-12deg)",
   "transform": "rotate(-12deg)"
  },
  "36%": {
   "-webkit-transform": "rotate(12deg)",
   "transform": "rotate(12deg)"
  },
  "40%,to": {
   "-webkit-transform": "rotate(0deg)",
   "transform": "rotate(0deg)"
  }
 },
 "@keyframes fa-shake": {
  "0%": {
   "-webkit-transform": "rotate(-15deg)",
   "transform": "rotate(-15deg)"
  },
  "4%": {
   "-webkit-transform": "rotate(15deg)",
   "transform": "rotate(15deg)"
  },
  "8%,24%": {
   "-webkit-transform": "rotate(-18deg)",
   "transform": "rotate(-18deg)"
  },
  "12%,28%": {
   "-webkit-transform": "rotate(18deg)",
   "transform": "rotate(18deg)"
  },
  "16%": {
   "-webkit-transform": "rotate(-22deg)",
   "transform": "rotate(-22deg)"
  },
  "20%": {
   "-webkit-transform": "rotate(22deg)",
   "transform": "rotate(22deg)"
  },
  "32%": {
   "-webkit-transform": "rotate(-12deg)",
   "transform": "rotate(-12deg)"
  },
  "36%": {
   "-webkit-transform": "rotate(12deg)",
   "transform": "rotate(12deg)"
  },
  "40%,to": {
   "-webkit-transform": "rotate(0deg)",
   "transform": "rotate(0deg)"
  }
 },
 "@-webkit-keyframes fa-spin": {
  "0%": {
   "-webkit-transform": "rotate(0deg)",
   "transform": "rotate(0deg)"
  },
  "to": {
   "-webkit-transform": "rotate(1turn)",
   "transform": "rotate(1turn)"
  }
 },
 "@keyframes fa-spin": {
  "0%": {
   "-webkit-transform": "rotate(0deg)",
   "transform": "rotate(0deg)"
  },
  "to": {
   "-webkit-transform": "rotate(1turn)",
   "transform": "rotate(1turn)"
  }
 },
 "@keyframes lab_top_up": {
  "0%": {
   "transform": "translateY(-15px)"
  },
  "50%": {
   "transform": "translateY(0px)"
  },
  "100%": {
   "transform": "translateY(-15px)"
  }
 },
 "@keyframes pluse_animate": {
  "0%": {
   "opacity": "1",
   "-webkit-transform": "translate(-50%, -50%) scale(0.3)",
   "transform": "translate(-50%, -50%) scale(0.3)"
  },
  "100%": {
   "opacity": "0",
   "-webkit-transform": "translate(-50%, -50%) scale(2)",
   "transform": "translate(-50%, -50%) scale(2)"
  }
 }
}

export const screens: Record<string, { raw: string }> = {
 "m1": {
  "raw": "(min-width: 576px)"
 },
 "m2": {
  "raw": "(min-width: 768px)"
 },
 "m3": {
  "raw": "(min-width: 992px)"
 },
 "m0": {
  "raw": "(min-width: 1200px)"
 },
 "m4": {
  "raw": "(min-width: 1400px)"
 },
 "m9": {
  "raw": "(max-width: 1399.98px)"
 },
 "m15": {
  "raw": "(max-width: 1399.98px) and (prefers-reduced-motion: reduce)"
 },
 "m8": {
  "raw": "(max-width: 1199.98px)"
 },
 "m14": {
  "raw": "(max-width: 1199.98px) and (prefers-reduced-motion: reduce)"
 },
 "m7": {
  "raw": "(max-width: 991.98px)"
 },
 "m13": {
  "raw": "(max-width: 991.98px) and (prefers-reduced-motion: reduce)"
 },
 "m6": {
  "raw": "(max-width: 767.98px)"
 },
 "m12": {
  "raw": "(max-width: 767.98px) and (prefers-reduced-motion: reduce)"
 },
 "m21": {
  "raw": "screen and (max-width: 767px)"
 },
 "m5": {
  "raw": "(max-width: 575.98px)"
 },
 "m11": {
  "raw": "(max-width: 575.98px) and (prefers-reduced-motion: reduce)"
 },
 "m22": {
  "raw": "screen and (max-width: 575px)"
 },
 "m10": {
  "raw": "(prefers-reduced-motion: reduce)"
 },
 "m16": {
  "raw": "print"
 },
 "m17": {
  "raw": "(prefers-reduced-motion:reduce)"
 },
 "m18": {
  "raw": "screen and (min-width: 1200px) and (max-width: 1399px)"
 },
 "m19": {
  "raw": "screen and (min-width: 992px) and (max-width: 1199px)"
 },
 "m20": {
  "raw": "screen and (min-width: 768px) and (max-width: 991px)"
 }
}
