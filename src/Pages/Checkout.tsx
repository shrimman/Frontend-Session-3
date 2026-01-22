import React, { useState, useRef, useEffect } from 'react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { useSelector } from 'react-redux'
import { toast, ToastContainer } from 'react-toastify'

function Checkout() {
  const cartItems = useSelector((state: any) => state.cart)
  const [showCoupon, setShowCoupon] = useState(false)
  const [couponValue, setCouponValue] = useState<number>(0)
  const couponInputRef = useRef<HTMLInputElement>(null)

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0)
  const finalPrice = Math.max(0, totalPrice - couponValue)

  useEffect(() => {
    if (showCoupon && couponInputRef.current) {
      couponInputRef.current.focus()
    }
  }, [showCoupon])

  const handleCouponChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? 0 : Math.max(0, parseInt(e.target.value, 10) || 0)
    setCouponValue(value)
  }

  const purchase = () => {
    toast.info(`Purchase completed! Total amount: $${finalPrice.toFixed(2)}`)
  }

  return (
    <div className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Checkout</h1>

      <ToastContainer />

      <div className="space-y-2">
        <p className="text-lg">Subtotal: ${totalPrice.toFixed(2)}</p>
        {couponValue > 0 && (
          <p className="text-sm text-green-600">Coupon Discount: -${couponValue.toFixed(2)}</p>
        )}
        <p className="text-xl font-semibold">Total: ${finalPrice.toFixed(2)}</p>
      </div>

      {!showCoupon && (
        <button
          onClick={() => setShowCoupon(true)}
          className="text-blue-600 hover:underline text-sm"
        >
          Have a Coupon?
        </button>
      )}

      {showCoupon && (
        <div className="flex gap-2 items-end">
          <div className="flex flex-col gap-1">
            <label htmlFor="coupon" className="text-sm font-medium">Enter Coupon Value</label>
            <Input
              ref={couponInputRef}
              id="coupon"
              type="number"
              placeholder="Enter coupon value"
              value={couponValue || ''}
              onChange={handleCouponChange}
              min="0"
              className="w-40"
            />
          </div>
          <Button onClick={() => setShowCoupon(false)} variant="outline" size="sm">
            Done
          </Button>
        </div>
      )}

      <Button className="w-full" onClick={purchase} >Complete Purchase</Button>
    </div>
  )
}

export default Checkout