import { MemoraLogo } from "./Icons";
export function Brand({ onClick }) { return <button className="notebook-brand" onClick={onClick} aria-label="Memora AI home"><MemoraLogo size={27} /><span>memora<span className="brand-ai"> AI</span></span></button>; }
