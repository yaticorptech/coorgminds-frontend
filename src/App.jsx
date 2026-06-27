// Landing page: the imported "Coorg Minds" design.
// The design is a self-contained Claude Design bundle (its own runtime, jsPDF
// quote calculator, bilingual EN/KN content, particle/animation effects) served
// as a static page from /public/coorg-minds.html, mounted full-viewport here.
function App() {
  return (
    <iframe
      src="/coorg-minds.html"
      title="Coorg Minds — Transform your business with AI"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        border: 'none',
      }}
    />
  )
}

export default App
