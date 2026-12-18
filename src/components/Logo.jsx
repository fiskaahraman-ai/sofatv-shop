// Own logo mark: a sofa seen from the front, terracotta tile, drawn as inline SVG.
export function LogoMark({ size = 34 }) {
  return (
    <svg className="sf-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="11" fill="currentColor" />
      <path d="M12 29v-8a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v8" fill="none" stroke="#FBF7F2" strokeWidth="3" strokeLinecap="round" />
      <rect x="8" y="26" width="32" height="9" rx="4" fill="#FBF7F2" />
      <rect x="12" y="35" width="3" height="4" rx="1.2" fill="#FBF7F2" />
      <rect x="33" y="35" width="3" height="4" rx="1.2" fill="#FBF7F2" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="sf-logo">
      <LogoMark />
      <span className="sf-logo-word">Sofa <span>TV</span></span>
    </span>
  );
}
