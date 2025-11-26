import React from "react";
import { useNavigate } from "react-router-dom";
import "./style/PrivacyPolicy.css";

const PrivacyPage = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/Profile");
  };

  return (
    <div className="privacy-container">
      <div className="privacy-content">
        <div>
          <h2 className="privacy-header">
            Past Paper AI Privacy Notice – Young‐Person Friendly
          </h2>
          <p className="privacy-sub-header">Last updated 29 April 2025</p>

          <h3 className="privacy-quick-read-header">Quick read</h3>
          <p className="privacy-text">
            <ul>
              <li>
                <strong>Who are we?</strong> We’re{" "}
                <strong>Past Paper AI</strong> – the people who run this
                revision website.
              </li>
              <li>
                <strong>What do we keep?</strong> Just your{" "}
                <strong>email</strong> and a <strong>password</strong> (we
                scramble the password so even we can’t read it) and your{" "}
                <strong>IP address</strong> for security.
              </li>
              <li>
                <strong>Why? </strong> So you can log in, save your progress and
                keep your account safe.
              </li>
              <li>
                <strong>Do we sell or share it?</strong> No. We keep it inside
                our own system. We only pass the email to our secure
                code‐hosting service (GitHub) where it’s stored in an encrypted
                database.
              </li>
              <li>
                <strong>Cookies?</strong> Just one cookie to keep you signed‐in.
                Nothing for ads or tracking.
              </li>
              <li>
                <strong> Delete or get a copy?</strong> Email{" "}
                <strong>farouk@pastpaperai.com</strong> and we’ll remove your
                account or send you your data within <strong>30 days</strong>.
              </li>
              <li>
                <strong>Need help?</strong> Message us any time at the email
                above.
              </li>
            </ul>
          </p>

          <p className="privacy-text">
            Scroll down for the full‐length (legal) version if you’d like more
            detail.
          </p>
          <hr />
          <h4 className="privacy-section-header">Full Privacy Notice</h4>
          <p className="privacy-text">
            This privacy notice tells you what to expect us to do with your
            personal information. We have written it in plain English so that
            students aged 16–18 can understand it easily. If anything is
            unclear, please contact us.
          </p>
          <h4 className="privacy-section-header">Contents</h4>
          <p className="privacy-text">
            <ol>
              <li>Contact details</li>
              <li>What information we collect, use and why</li>
              <li>Lawful bases & your rights</li>
              <li>Where we get personal information from</li>
              <li>How long we keep information</li>
              <li>Who we share information with</li>
              <li>How to complain</li>
              <li>Changes to this notice</li>
            </ol>
          </p>
          <hr />
          <h4 className="privacy-section-header">1 Contact details</h4>
          <p className="privacy-text">
            <strong>Phone:</strong> +44 7389 750 050 <br />
            <strong>Email: </strong>farouk@pastpaperai.com
          </p>
          <hr />
          <div style={{ marginTop: "50px", marginBottom: "50px" }}>
            <table className="privacy-table">
              <thead>
                <tr>
                  <th className="privacy-table-header">Purpose</th>
                  <th className="privacy-table-header">Data we use</th>
                  <th className="privacy-table-header">Why we need it</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="privacy-table-cell">
                    Run your account &amp; let you log in
                  </td>
                  <td className="privacy-table-cell">• Email address</td>
                  <td className="privacy-table-cell">So that you are able to login.</td>
                </tr>
                <tr>
                  <td className="privacy-table-cell">
                    To create your account, keep you signed in and send
                    password-reset links
                  </td>
                  <td className="privacy-table-cell">• Scrambled (hashed) password</td>
                  <td className="privacy-table-cell">
                    We will not be able to access or see this password.
                  </td>
                </tr>
                <tr>
                  <td className="privacy-table-cell" rowSpan={2}>
                    Keep the site secure
                  </td>
                  <td className="privacy-table-cell">• IP address</td>
                  <td className="privacy-table-cell">
                    To spot suspicious activity and protect your account
                  </td>
                </tr>
                <tr>
                  <td className="privacy-table-cell">• Login attempts</td>
                  <td className="privacy-table-cell">
                    To spot suspicious activity and protect your account
                  </td>
                </tr>
                <tr>
                  <td className="privacy-table-cell">
                    Tell you about new features (optional)
                  </td>
                  <td className="privacy-table-cell">• Email address</td>
                  <td className="privacy-table-cell">
                    Only if you tick the marketing box – you can change your
                    mind any time
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <h4 className="privacy-section-header">
            2 What other information we collect, use and why
          </h4>
          <p className="privacy-text">
            We <strong>do not</strong> collect special‐category data (health,
            race, biometrics, etc.).
          </p>
          <hr />
          <h4 className="privacy-section-header">
            3 Lawful bases & your data‐protection rights
          </h4>
          <p className="privacy-text">
            Under UK GDPR we must have a legal reason – called a lawful basis –
            for each way we use your data.
          </p>
          <table className="privacy-table">
            <thead>
              <tr>
                <th className="privacy-table-header">Purpose</th>
                <th className="privacy-table-header">Lawful basis</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="privacy-table-cell">Account creation &amp; login</td>
                <td className="privacy-table-cell">
                  <strong>Contract</strong> – we need the data to provide the
                  service you asked for
                </td>
              </tr>
              <tr>
                <td className="privacy-table-cell">Security logging</td>
                <td className="privacy-table-cell">
                  <strong>Legitimate interests</strong> – it keeps everyone’s
                  accounts safe and has low privacy impact
                </td>
              </tr>
              <tr>
                <td className="privacy-table-cell">Marketing emails</td>
                <td className="privacy-table-cell">
                  <strong>Consent</strong> – only if you give us clear
                  permission
                </td>
              </tr>
            </tbody>
          </table>
          <h4 className="privacy-section-header">Your rights (short version)</h4>
          <p className="privacy-text">
            <ul>
              <li>
                <strong>Access –</strong> ask for a copy of the data we hold.
              </li>
              <li>
                <strong>Fix –</strong> correct anything that’s wrong.
              </li>
              <li>
                <strong>Delete –</strong> ask us to erase your data.
              </li>
              <li>
                <strong>Object – </strong> say no to certain uses, like
                marketing.
              </li>
              <li>
                <strong>Portability –</strong> get your data in a common format.
              </li>
              <li>
                <strong>Withdraw consent –</strong> stop marketing emails at any
                time.
              </li>
            </ul>
            To use any of these rights, email privacy@pastpaperai.com. We’ll
            reply within one month.
          </p>
          <hr />
          <h4 className="privacy-section-header">
            4 Where we get personal information from
          </h4>
          <p className="privacy-text">
            We get it directly from you when you sign up or update your profile.
          </p>
          <hr />
          <h4 className="privacy-section-header">5 How long we keep information</h4>
          <p className="privacy-text">
            Your data stays on our system while your account is active. If you
            delete your account, we erase all personal data within 3 months
            (usually much sooner). The three‐month buffer lets us fix any
            technical issues and honour legal obligations.
          </p>
          <hr />
          <h4 className="privacy-section-header">6 Who we share information with</h4>
          <table className="privacy-table">
            <thead>
              <tr>
                <th className="privacy-table-header">Recipient</th>
                <th className="privacy-table-header">What they do</th>
                <th className="privacy-table-header">Safeguards</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="privacy-table-cell">
                  <strong>GitHub (Azure UK region)</strong>
                </td>
                <td className="privacy-table-cell">
                  Stores the encrypted database that contains your email
                </td>
                <td className="privacy-table-cell">
                  Industry-standard encryption; access restricted to Past Paper
                  AI engineers only
                </td>
              </tr>
            </tbody>
          </table>
          <p className="privacy-text">
            {" "}
            We never sell or rent your personal data.
          </p>
          <hr />
          <h4 className="privacy-section-header">7 How to complain{" "}</h4>
          <p className="privacy-text">
            If you’re worried about how we use your data, contact us first at
            farouk@pastpaperai.com. We hope to resolve any issue quickly. If
            you’re still unhappy, you can complain to the Information
            Commissioner’s Office (ICO): <br></br>
            <br></br>
            <strong> Website:</strong> ico.org.uk/make‐a‐complaint
            <br /> <strong>Phone:</strong> 0303 123 1113
            <br />
            <strong>Post:</strong> ICO, Wycliffe House, Water Lane, Wilmslow,
            Cheshire SK9 5AF
          </p>
          <hr />
          <h4 className="privacy-section-header">8 Changes to this notice</h4>
          <p className="privacy-text">
            We might update this notice if the law or our service changes. We’ll
            post the new version here and email you if the changes are major.
          </p>
          <hr />
          <h4 className="privacy-section-header">
            Key points for students under 18
          </h4>
          <p className="privacy-text">
            <ul>
              <li>
                We keep your privacy settings at the{" "}
                <strong>highest level by default</strong>.
              </li>
              <li>We avoid using any tracking or cookies.</li>
              <li>We write everything in clear, plain English.</li>
              <li>
                You can always ask a parent, carer or teacher to contact us on
                your behalf.
              </li>
            </ul>
          </p>
          <hr />
          <p>
            <i>End of notice</i>
          </p>
          <div className="privacy-button-container">
            <button onClick={handleClick} className="privacy-button">
              I AGREE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
