import { useEffect, useRef, useState } from 'react';
import { GHL } from '../../config/site.js';

// Embeds a GoHighLevel form. `src` can be passed to override the default widget URL
// (the assessment uses this to send scores as query parameters).
export default function GhlEmbed({ formId, title, height, src, className = '', waiting = false }) {
  const [loaded, setLoaded] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const url = src || `${GHL.host}/widget/form/${formId}`;
  const classes = ['embed-box', className, waiting && !loaded ? 'is-wait' : '', loaded ? 'is-loaded' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={{ '--h': `${height}px` }}>
      <iframe
        src={url}
        id={formId ? `inline-${formId}` : undefined}
        title={title}
        allow="payment"
        style={{ width: '100%', height: `${height}px`, border: 0, borderRadius: 0 }}
        onLoad={() => {
          timer.current = setTimeout(() => setLoaded(true), 700);
        }}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name={title}
        data-height={height}
        data-layout-iframe-id={formId ? `inline-${formId}` : undefined}
        data-form-id={formId}
      />
    </div>
  );
}
