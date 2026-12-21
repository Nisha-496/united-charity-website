import Container from './components/layout/Container'
import Button from './components/ui/Button'

function App() {
  return (
    <main className="section-y">
      <Container className="space-y-10">
        <div className="space-y-3">
          <p className="eyebrow">Design tokens</p>
          <h1 className="text-4xl md:text-6xl">Dedicated to Change</h1>
          <p className="max-w-xl text-muted">
            Empowering lives, inspiring hope and creating change — one community at a
            time.
          </p>
        </div>

        {/* Colour swatches */}
        <div className="flex flex-wrap gap-3">
          {['bg-forest-900', 'bg-forest-700', 'bg-mint-300', 'bg-mint-100', 'bg-ink'].map(
            (color) => (
              <span key={color} className={`h-14 w-14 rounded-card ${color}`} />
            ),
          )}
        </div>

        {/* Button variants */}
        <div className="flex flex-wrap items-center gap-3">
          <Button>Donate Now</Button>
          <Button variant="mint">Join the Movement</Button>
          <Button variant="outline">Learn More</Button>
          <div className="rounded-full bg-forest-900 p-2">
            <Button variant="light">Change a Life</Button>
          </div>
        </div>
      </Container>
    </main>
  )
}

export default App
