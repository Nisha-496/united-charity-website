import Navbar from './components/layout/Navbar'
import Container from './components/layout/Container'
import Footer from './components/layout/Footer'

function App() {
  return (
    <>
      <Navbar />

      {/* Temporary placeholder until the Home page sections are built */}
      <main className="section-y">
        <Container className="text-center">
          <h1 className="text-4xl md:text-6xl">Dedicated to Change</h1>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Empowering lives, inspiring hope and creating change — one community at a
            time.
          </p>
        </Container>
      </main>

      <Footer />
    </>
  )
}

export default App
