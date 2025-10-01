import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '@pages/CheckoutForm';
import { stripePromise } from '../../stripeConfig';

export default function CheckoutWrapper() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}
