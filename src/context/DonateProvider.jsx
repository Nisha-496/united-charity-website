import { useCallback, useEffect, useMemo, useState } from 'react'
import { DonateContext } from './donate-context'
import DonateModal from '../components/donate/DonateModal'

/**
 * Holds the open/closed state of the donation modal and renders it.
 * Visiting any URL with "#donate" also opens the modal.
 */
function DonateProvider({ children }) {
  const [isOpen, setIsOpen] = useState(() => window.location.hash === '#donate')
  const [campaign, setCampaign] = useState('general')

  const openDonate = useCallback((slug = 'general') => {
    setCampaign(slug)
    setIsOpen(true)
  }, [])

  const closeDonate = useCallback(() => {
    setIsOpen(false)
    // Clean "#donate" out of the address bar without adding history
    if (window.location.hash === '#donate') {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search,
      )
    }
  }, [])

  // Support browser back/forward or manual "#donate" edits
  useEffect(() => {
    const handleHash = () => window.location.hash === '#donate' && setIsOpen(true)
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  const value = useMemo(
    () => ({ isOpen, campaign, openDonate, closeDonate }),
    [isOpen, campaign, openDonate, closeDonate],
  )

  return (
    <DonateContext.Provider value={value}>
      {children}
      <DonateModal />
    </DonateContext.Provider>
  )
}

export default DonateProvider
