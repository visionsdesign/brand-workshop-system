import Script from 'next/script';

// Marker.io: the team's feedback and bug-report widget, on the packages pages only
const MARKER = `
  window.markerConfig = { project: '6b16c807eaac47dfb6cf3676', source: 'snippet' };
  !function(e,r,a){if(!e.__Marker){e.__Marker={};var t=[],n={__cs:t};["show","hide","isVisible","capture","cancelCapture","unload","reload","isExtensionInstalled","setReporter","clearReporter","setCustomData","on","off"].forEach(function(e){n[e]=function(){var r=Array.prototype.slice.call(arguments);r.unshift(e),t.push(r)}}),e.Marker=n;var s=r.createElement("script");s.async=1,s.src="https://edge.marker.io/latest/shim.js";var i=r.getElementsByTagName("script")[0];i.parentNode.insertBefore(s,i)}}(window,document);
`;

export default function PackagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Script id="marker-io" strategy="afterInteractive">{MARKER}</Script>
    </>
  );
}
