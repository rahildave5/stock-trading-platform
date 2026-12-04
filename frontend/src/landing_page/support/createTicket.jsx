const quickLinks = [
  ["Track account opening", "https://zrd.sh/signup"],
  ["Check segment activation", "https://zrd.sh/segment-activation"],
  ["View intraday margins", "https://zrd.sh/latest-leverage"],
  ["Read the Kite manual", "https://zrd.sh/kite-manual"],
  ["Market bulletins", "https://zerodha.com/marketintel/bulletin/"],
];

export default function SupportResources() {
  return (
    <aside className="support-resources">
      <h2>Support tickets</h2>
      <p>Sign in on Zerodha’s support portal to see your requests and replies.</p>
      <a className="support-tickets" href="https://support.zerodha.com/login?next=%2Ftickets%2F">My tickets on Zerodha ↗</a>
      <a href="https://support.zerodha.com/category/your-zerodha-account/your-profile/ticket-creation/articles/how-do-i-create-a-ticket-at-zerodha">How to create a ticket</a>
      <h2>Quick links</h2>
      <ul>{quickLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
    </aside>
  );
}
