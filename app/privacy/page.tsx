import type { Metadata } from 'next';
import Link from 'next/link';
import LandingNav from '@/components/landing/LandingNav';
import LandingFooter from '@/components/landing/LandingFooter';
import { CONTACT_DETAILS, FOOTER } from '@/components/landing/content';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How Carbon Bazaar collects, uses and protects your personal data.',
  alternates: { canonical: '/privacy' },
};

/** Interim policy for this website; the full policy for the marketplace replaces it at launch. */
const EFFECTIVE_DATE = '2 December 2026';
const COMPANY = {
  legalName: 'CARBN BAZAAR PRIVATE LIMITED',
  cin: 'U62011GA2026PTC017973',
  address: 'Sr. No. 155/6, Vodlemol, Kakoda, Curchorem, South Goa, Goa 403706, India',
  email: CONTACT_DETAILS.email,
  grievanceOfficer: 'Shrinivas Inamdar',
  grievanceTitle: 'Co-Founder & COO',
};

const H2 = 'mt-12 font-gambetta text-[26px] font-semibold leading-tight !text-ink sm:text-[30px]';
const P = 'mt-4';
const UL = 'mt-4 list-disc space-y-2 pl-6';

function Mail() {
  return (
    <a href={`mailto:${COMPANY.email}`} className="font-semibold text-brand-green underline underline-offset-2">
      {COMPANY.email}
    </a>
  );
}

export default function PrivacyPolicy() {
  return (
    <>
      <LandingNav tone="paper" />
      <main className="bg-paper">
        <article className="mx-auto max-w-[820px] px-6 pb-24 pt-32 font-montserrat text-[16px] leading-relaxed text-ink/80 sm:px-10 lg:pt-40">
          <h1 className="font-gambetta text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[1.05] !text-ink">Privacy policy</h1>
          <p className="mt-4 text-[14px] text-ink/60">Effective from {EFFECTIVE_DATE}</p>

          <p className="mt-8 rounded-[14px] border border-ink/10 bg-white/70 p-5 text-[15px]">
            This is our interim privacy policy for this website and the emails we send. When our carbon credit
            marketplace opens, we will publish a fuller policy here that also covers accounts, identity checks and
            payments, and we will tell registered users before it takes effect.
          </p>

          <h2 className={H2}>1. Who we are</h2>
          <p className={P}>
            Carbon Bazaar (&quot;we&quot;, &quot;us&quot;) is run by {COMPANY.legalName}, a company registered in India (CIN{' '}
            {COMPANY.cin}), with its registered office at {COMPANY.address}. We decide how and why your personal data is
            used, so under India&apos;s Digital Personal Data Protection Act, 2023 we are the &quot;data fiduciary&quot;.
            You can reach us at <Mail />.
          </p>

          <h2 className={H2}>2. What we collect</h2>
          <ul className={UL}>
            <li>
              <strong>What you send us.</strong> When you fill in a form on this website (for example &quot;Talk to us&quot; or
              &quot;Invite us to speak&quot;), we receive your name, email address, phone number if you give it, your
              organisation, what you are contacting us about and your message. If you email us, we receive your email
              and anything in it.
            </li>
            <li>
              <strong>How you use the website.</strong> We use Google Analytics, which uses cookies to tell us which pages
              are visited, for how long, from what kind of device and browser, and from roughly which region. It does not
              give us your name or email address.
            </li>
            <li>
              <strong>Technical logs.</strong> Our hosting provider records basic technical details such as IP address,
              browser type and the time of each visit, to keep the website running and secure.
            </li>
          </ul>
          <p className={P}>We do not ask for Aadhaar, PAN, bank details or other sensitive data on this website.</p>

          <h2 className={H2}>3. How we use it</h2>
          <ul className={UL}>
            <li>to reply to your enquiry and follow up on it;</li>
            <li>to understand how the website is used and improve it;</li>
            <li>to keep the website secure and prevent misuse; and</li>
            <li>to meet our legal obligations.</li>
          </ul>
          <p className={P}>We do not sell or rent your personal data to anyone.</p>

          <h2 className={H2}>4. Emails we send</h2>
          <p className={P}>
            We send email from our own domain, carbonbazaar.co.in, only to people who contacted us or who create an account
            with us. These are messages you would expect: replies to your enquiry and, once you have an account,
            messages about it, such as email address verification, password resets, security notices, order
            confirmations, receipts and certificates. We do not send newsletters or marketing emails, and we never buy,
            rent or import email lists. If an email to you bounces or you mark it as spam, we stop sending to that
            address.
          </p>

          <h2 className={H2}>5. Who we share it with</h2>
          <p className={P}>
            We share personal data only with service providers who process it for us, under contract, and only as far as
            they need it:
          </p>
          <ul className={UL}>
            <li>Netlify, which hosts this website and stores form submissions;</li>
            <li>Google, which provides Google Analytics;</li>
            <li>our email hosting provider, which hosts the info@carbonbazaar.co.in mailbox;</li>
            <li>Amazon Web Services, which hosts our platform and delivers our emails; and</li>
            <li>
              once the marketplace is live, payment and identity verification providers (Razorpay and Cashfree) for
              people who use it.
            </li>
          </ul>
          <p className={P}>
            We may also disclose personal data where the law requires it, for example to a court or government authority.
            Some of these providers store data outside India; where they do, we rely on their contractual and security
            commitments to protect it.
          </p>

          <h2 className={H2}>6. Cookies</h2>
          <p className={P}>
            This website uses only Google Analytics cookies, which help us count visits and see which pages are useful. You
            can block or delete cookies in your browser settings, or install Google&apos;s{' '}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-green underline underline-offset-2"
            >
              Analytics opt-out add-on
            </a>
            . The website works normally without them.
          </p>

          <h2 className={H2}>7. How long we keep it</h2>
          <p className={P}>
            We keep enquiries only as long as we need them to respond and follow up, and then delete them, unless the law
            requires us to keep them longer. Google Analytics data is kept according to its own retention settings. You can
            ask us to delete your data at any time (see section 8).
          </p>

          <h2 className={H2}>8. Your rights</h2>
          <p className={P}>Under the Digital Personal Data Protection Act, 2023 you can ask us to:</p>
          <ul className={UL}>
            <li>tell you what personal data we hold about you and how we use it;</li>
            <li>correct, complete or update it;</li>
            <li>delete it, or withdraw consent you gave us; and</li>
            <li>name someone to exercise these rights for you if you cannot.</li>
          </ul>
          <p className={P}>
            Email <Mail /> with your request. We will reply as soon as we can and within the time the law allows.
          </p>

          <h2 className={H2}>9. Keeping it safe</h2>
          <p className={P}>
            This website is served only over encrypted connections (HTTPS), access to form submissions is limited to our
            team, and our providers protect stored data with encryption and access controls. No system is perfectly
            secure, but if a breach affects your data we will tell you and the authorities as the law requires.
          </p>

          <h2 className={H2}>10. Children</h2>
          <p className={P}>
            This website is meant for adults. We do not knowingly collect personal data from anyone under 18. If you think
            a child has sent us their details, please email us and we will delete them.
          </p>

          <h2 className={H2}>11. Grievance Officer</h2>
          <p className={P}>If you have a concern about how we handle your personal data, please contact our Grievance Officer:</p>
          <p className="mt-4 rounded-[14px] border border-ink/10 bg-white/70 p-5">
            <strong className="text-ink">{COMPANY.grievanceOfficer}</strong>, {COMPANY.grievanceTitle}
            <br />
            {COMPANY.legalName}
            <br />
            {COMPANY.address}
            <br />
            Email: <Mail />
          </p>
          <p className={P}>
            If you are not satisfied with our response, you may complain to the Data Protection Board of India.
          </p>

          <h2 className={H2}>12. Changes to this policy</h2>
          <p className={P}>
            We will update this policy when our services change, including when the marketplace opens. The date at the
            top shows when it last changed. If a change materially affects how we use data you have already given us, we
            will tell you before it applies.
          </p>

          <p className="mt-12 text-[14px] text-ink/60">
            © {new Date().getFullYear()} {FOOTER.legalName}.{' '}
            <Link href="/contact" className="underline underline-offset-2">
              Contact us
            </Link>
          </p>
        </article>
      </main>
      <LandingFooter />
    </>
  );
}
