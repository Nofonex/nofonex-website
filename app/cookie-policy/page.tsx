import type { Metadata } from "next"

// Text approved by the owner on 2026-12-12 (nofonex-ecosystem: projects/nofonex-website/cookie-inventaris.md).
// Update this page before the site starts using any other cookie.

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Which cookies nofonex.com uses: only sign-in cookies and a language cookie.",
}

const OPERATOR =
  "Nofonex PST, registered with the KKF (Chamber of Commerce and Industry of Suriname) under file number 62527, owner Xenofon Martokarijo, Paramaribo, Suriname"

export default function CookiePolicyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content text-center max-w-3xl mx-auto">
            <h1>Cookie Policy</h1>
            <p className="text-xl text-gray-600">Which cookies nofonex.com uses, and why.</p>
          </div>
        </div>
      </section>

      {/* Cookie Policy Content */}
      <section className="py-16">
        <div className="container">
          <div className="legal-container">
            <p className="legal-date">Last updated: December 12, 2026</p>

            <div className="legal-section">
              <p>This policy explains which cookies nofonex.com uses. The website is operated by {OPERATOR}.</p>
            </div>

            <div className="legal-section">
              <h2>What we use</h2>
              <p>
                We only use cookies that are needed for the website to work, and one cookie that remembers a choice
                you make yourself. We do not use cookies for analytics, advertising or social media, and we do not
                load scripts or content from third parties that set cookies.
              </p>
              <div className="overflow-x-auto mt-4">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200 text-left">
                      <th className="py-2 pr-4">Cookie</th>
                      <th className="py-2 pr-4">Purpose</th>
                      <th className="py-2">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100 align-top">
                      <td className="py-2 pr-4">
                        Sign-in cookies (names starting with <code>next-auth</code>)
                      </td>
                      <td className="py-2 pr-4">Keep you signed in and protect the sign-in form</td>
                      <td className="py-2">
                        Until you sign out or the session ends; some last about 15 minutes
                      </td>
                    </tr>
                    <tr className="align-top">
                      <td className="py-2 pr-4">
                        <code>NEXT_LOCALE</code>
                      </td>
                      <td className="py-2 pr-4">Remembers the language you chose for this website</td>
                      <td className="py-2">1 year</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4">
                The sign-in cookies are only set when you open the sign-in or registration page or sign in. The
                language cookie is only set when you choose a language.
              </p>
            </div>

            <div className="legal-section">
              <h2>Signing in with Google</h2>
              <p>
                If you choose to sign in with Google, you are taken to Google&apos;s website, where Google&apos;s own
                cookie and privacy policies apply.
              </p>
            </div>

            <div className="legal-section">
              <h2>SoFoWo</h2>
              <p>
                The SoFoWo app (https://sofowo.app) has its own privacy policy, which describes how the app stores
                data on your device:{" "}
                <a href="https://sofowo.app/en/privacy" className="text-primary hover:underline">
                  https://sofowo.app/en/privacy
                </a>
                .
              </p>
            </div>

            <div className="legal-section">
              <h2>Your choices</h2>
              <p>
                You can delete cookies or block them in your browser settings. If you block the sign-in cookies, you
                cannot sign in on this website.
              </p>
            </div>

            <div className="legal-section">
              <h2>Changes</h2>
              <p>
                If we start using other cookies, we will update this policy first and, where required, ask for your
                consent.
              </p>
            </div>

            <div className="legal-contact">
              <h3>Contact</h3>
              <p>
                Questions:{" "}
                <a href="mailto:privacy@nofonex.com" className="text-primary hover:underline">
                  privacy@nofonex.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
