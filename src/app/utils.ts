import { offerPrice } from '../Checkout'

export const num = (value: number) => String(value).padStart(2, '0')
export const price = `₹${offerPrice}`
