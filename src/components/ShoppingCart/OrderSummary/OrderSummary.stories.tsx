import { expect } from 'storybook/test'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { toCurrency } from '../../../helpers'
import { cartItems } from '../../../stub/cart-items'

import { OrderSummary } from './OrderSummary'

const meta = {
  title: 'Components/OrderSummary',
  component: OrderSummary,
  play: async ({ args, canvas }) => {
    const total = args.cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0)
    const amount = canvas.getByRole('heading', { name: toCurrency(total) })
    await expect(amount).toBeVisible()
    await expect(amount.scrollWidth).toBeLessThanOrEqual(amount.clientWidth)
  },
} satisfies Meta<typeof OrderSummary>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    cartItems,
  },
}

export const CateringOrder: Story = {
  args: {
    cartItems: [{ ...cartItems[1], quantity: 120 }],
  },
}
