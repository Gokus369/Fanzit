/** Small UI illustrations, drawn in CSS. All figures in them are sample data. */
function ZookMock() {
  return (
    <div className="relative mx-auto flex w-full max-w-[30rem] items-end justify-center gap-4 text-navy" aria-hidden="true">
      <div className="w-[46%] rounded-[1.6rem] border-[6px] border-deep bg-white p-3 shadow-[0_18px_40px_rgba(8,18,29,.35)]">
        <p className="font-display text-xl font-extrabold">ZOOK</p>
        <div className="mt-2 h-6 rounded-full bg-[#e9f1f9]" />
        <div className="mt-3 grid grid-cols-2 gap-2">
          {["bg-gold", "bg-[#d8e6f3]", "bg-[#d8e6f3]", "bg-paper"].map((c, i) => (
            <div key={i}>
              <div className={`aspect-square rounded-lg ${c}`} />
              <div className="mt-1 h-1.5 w-3/4 rounded bg-navy/25" />
              <div className="mt-1 h-1.5 w-1/2 rounded bg-navy/60" />
            </div>
          ))}
        </div>
      </div>
      <div className="mb-6 w-[50%] space-y-3">
        <div className="rounded-xl bg-sheet p-3 shadow-[0_12px_30px_rgba(8,18,29,.3)]">
          <p className="text-sm">Seller</p>
          <p className="font-display text-lg font-bold leading-tight">Verified <span className="text-blue">✓</span></p>
        </div>
        <div className="rounded-xl bg-gold p-4 text-navy shadow-[0_12px_30px_rgba(8,18,29,.3)]">
          <p className="text-sm">Seller payouts</p>
          <p className="font-display text-3xl font-extrabold">₹42,300</p>
          <div className="mt-3 flex h-10 items-end gap-1.5">
            {[40, 65, 50, 80, 60, 100].map((h, i) => (
              <span key={i} className="flex-1 rounded-sm bg-navy" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ErpMock() {
  return (
    <div className="rounded-lg border-2 border-navy bg-white p-3 text-navy" aria-hidden="true">
      <p className="font-display font-bold">Pharmacy</p>
      <div className="mt-2 grid grid-cols-3 gap-2 text-sm">
        <div className="rounded bg-navy p-2 text-sheet"><p className="text-xs">Sales today</p><p className="font-bold">₹38,450</p></div>
        <div className="rounded bg-[#e9f1f9] p-2"><p className="text-xs">Bills</p><p className="font-bold">126</p></div>
        <div className="rounded bg-[#e9f1f9] p-2"><p className="text-xs">Low stock</p><p className="font-bold">9</p></div>
      </div>
    </div>
  );
}

function PosMock() {
  return (
    <div className="rounded-lg border-2 border-navy bg-white p-3 text-sm text-navy" aria-hidden="true">
      <div className="rounded bg-[#e9f1f9] px-2 py-1 text-navy/70">Scan or search</div>
      {[["Rice", "₹310"], ["Tea", "₹95"], ["Soap", "₹45"]].map(([n, p]) => (
        <div key={n} className="flex justify-between border-b border-navy/15 py-1"><span>{n}</span><span>{p}</span></div>
      ))}
      <div className="mt-1 flex items-center justify-between font-bold"><span>Total ₹450</span><span className="rounded-full bg-gold px-3 py-0.5 text-navy">Pay</span></div>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="perf on-paper bg-paper [--perf:#10213a] px-5 pb-24 pt-24 lg:px-8 lg:pt-32">
      <div className="mx-auto max-w-[80rem]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 data-split className="text-[clamp(2.6rem,7vw,5.5rem)] font-extrabold">Our work</h2>
          <p data-reveal="fade" className="max-w-[18rem] pb-2 text-[0.95rem]">Screens here are illustrations with sample data.</p>
        </div>

        {/* The case study */}
        <article data-reveal className="mt-10 grid overflow-hidden rounded-3xl bg-sheet shadow-[0_30px_80px_-30px_rgba(8,18,29,.45)] lg:grid-cols-12">
          <div className="glow-bg flex items-center overflow-hidden bg-night px-6 py-12 lg:col-span-7 lg:px-12 lg:py-20">
            <div data-parallax="0.06" className="w-full"><ZookMock /></div>
          </div>
          <div className="px-6 py-10 lg:col-span-5 lg:px-10 lg:py-14">
            <p className="font-bold text-blue">Online marketplace</p>
            <h3 className="mt-2 text-[clamp(2.2rem,4.5vw,3.4rem)] font-extrabold">ZOOK marketplace</h3>
            <p className="mt-4 text-lg">
              A buy-and-sell marketplace where many vendors list products, get verified and are paid through one platform.
            </p>
            <ul className="draw mt-6 space-y-2 border-t border-navy/20 pt-5">
              <li className="flex gap-3"><span className="font-bold text-blue">✓</span>Vendors list and manage their own products</li>
              <li className="flex gap-3"><span className="font-bold text-blue">✓</span>Each vendor is verified before selling</li>
              <li className="flex gap-3"><span className="font-bold text-blue">✓</span>Payouts run through one platform</li>
            </ul>
            <p className="mt-6 text-[0.95rem]"><span className="font-bold">Built with</span> Flutter, NestJS and PostgreSQL</p>
          </div>
        </article>

        {/* Projects that are not finished yet, marked as such */}
        <div className="mt-14 grid gap-x-16 gap-y-12 border-t-2 border-navy pt-10 md:grid-cols-2">
          <article data-reveal="left" className="grid grid-cols-[minmax(0,11rem)_1fr] gap-5">
            <ErpMock />
            <div>
              <p className="stamp text-sm">In development</p>
              <h3 className="mt-3 text-2xl font-bold">ERP for Indian businesses</h3>
              <p className="mt-2">Billing, stock and accounts in one system, with versions for pharmacies, restaurants, schools and more.</p>
            </div>
          </article>
          <article data-reveal="right" className="grid grid-cols-[minmax(0,11rem)_1fr] gap-5">
            <PosMock />
            <div>
              <p className="stamp text-sm">Planned</p>
              <h3 className="mt-3 text-2xl font-bold">Desktop point of sale</h3>
              <p className="mt-2">A counter billing app for shops that installs on an ordinary computer.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
