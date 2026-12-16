/** Big serif page title with a short lede on the right, as on the Work page. */
export function PageHead({ title, lede }: { title: string; lede: React.ReactNode }) {
  return (
    <section className="wp-head site-grid">
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
    </section>
  );
}
