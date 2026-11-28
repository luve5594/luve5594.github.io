'use client';
import { Fragment } from 'react';

import profile from '@/data/profile.json';

const CONTACT_ADDRESS = profile.email;
const [CONTACT_LOCAL_PART, CONTACT_DOMAIN] = CONTACT_ADDRESS.split('@');

const MAILTO = `mailto:${encodeURIComponent(CONTACT_LOCAL_PART)}@${CONTACT_DOMAIN}`;

export default function EmailLink() {
  return (
    <div className="contact-email-container">
      <a
        href={MAILTO}
        className="contact-email-link"
      >
        <span className="contact-email-prefix">
          <span dir="ltr">{CONTACT_LOCAL_PART}</span>
        </span>

        <span className="contact-email-domain">
          @
          {CONTACT_DOMAIN.split('.').map((part, index) => (
            <Fragment key={index}>
              {index > 0 && (
                <>
                  <wbr />.
                </>
              )}
              {part}
            </Fragment>
          ))}
        </span>
      </a>
    </div>
  );
}