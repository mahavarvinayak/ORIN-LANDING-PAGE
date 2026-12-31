import { Link } from "@tanstack/react-router";

import horizon from "@/assets/horizon.webp";

export function Closing() {
  return (
    <section className="closing">
      <img src={horizon} alt="" width={1792} height={1008} loading="lazy" decoding="async" />
      <div className="wrap closing-copy">
        <h2>Put the team to work</h2>
        <p>Tell us who you sell to. We will reply by email about getting ORIN on your PC.</p>
        <Link to="/request-access" className="btn">
          Request access
        </Link>
      </div>
    </section>
  );
}
