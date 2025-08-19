export default function Home() {
  return (
    <main style={{maxWidth:960, margin:'40px auto', fontFamily:'system-ui'}}>
      <h1>ListingLift</h1>
      <p>Upload ⇒ Enhance ⇒ Download MLS‑ready photos. Plus AI listing descriptions.</p>
      <div style={{marginTop:24, padding:16, border:'1px solid #ddd', borderRadius:8}}>
        <input type="file" multiple />
        <button style={{marginLeft:12}}>Enhance</button>
      </div>
      <p style={{marginTop:16}}>This is a placeholder UI. Hook to API endpoints and job status.</p>
    </main>
  );
}
