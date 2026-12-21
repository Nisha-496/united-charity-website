import { useContext } from 'react'
import { DonateContext } from '../context/donate-context'

function useDonate() {
  const context = useContext(DonateContext)
  if (!context) throw new Error('useDonate must be used inside <DonateProvider>')
  return context
}

export default useDonate
