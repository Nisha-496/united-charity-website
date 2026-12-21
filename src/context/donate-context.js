import { createContext } from 'react'

/**
 * Lets any component open the donation modal.
 * Value: { isOpen, campaign, openDonate(campaignSlug?), closeDonate() }
 */
export const DonateContext = createContext(null)
