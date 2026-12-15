import { content } from '@/config/content';
export function Footer() {
  return <footer role="contentinfo" className="site-footer">{content.footer.lines.map((text) => <p key={text}>{text}</p>)}</footer>;
}
