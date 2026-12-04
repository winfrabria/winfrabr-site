export function Brand({ link = false }) {
  // Three windows onto the same official raster isolate its existing blue arrow.
  // No part of the wordmark is redrawn, and the browser downloads one asset.
  const mark = <span className="brand-mark" role="img" aria-label="WinfraBR">
    {['start', 'arrow', 'end'].map((part) => <img key={part} className={`brand-piece brand-${part}`}
      src="/assets/winfra-logo.webp" width="1600" height="465" alt="" aria-hidden="true" />)}
  </span>;
  return link ? <a className="brand-link" href="#inicio" aria-label="WinfraBR — início">{mark}</a> : mark;
}
