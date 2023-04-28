import React from 'react';
export default function FooterCopyright({copyright}) {
  return (
      <>
      <div
        className="footer__copyright"
        // Developer provided the HTML, so assume it's safe.
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{__html: copyright}}
      />
      <div className="secondary-text">All Rights Reserved</div>
      <div className="secondary-text">All product names, logos, and brands are the property of their respective owners.</div>
    </>
  );
}
