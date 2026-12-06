const edgeMap =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="90" viewBox="0 0 500 90" preserveAspectRatio="none"><defs><linearGradient id="x"><stop stop-color="#138080"/><stop offset=".035" stop-color="#808080"/><stop offset=".965" stop-color="#808080"/><stop offset="1" stop-color="#ec8080"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#801a80"/><stop offset=".17" stop-color="#808080" stop-opacity="0"/><stop offset=".83" stop-color="#808080" stop-opacity="0"/><stop offset="1" stop-color="#80e680"/></linearGradient></defs><path fill="url(#x)" d="M0 0h500v90H0z"/><path fill="url(#y)" d="M0 0h500v90H0z"/></svg>',
  )
export function GlassFilter() {
  return (
    <svg
      className="optical-defs"
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter
          id="lens-edge"
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={edgeMap}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="map"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            scale="13"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  )
}
