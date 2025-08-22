import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Payment = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isTestMode, setIsTestMode] = useState(true); // Track test/live mode

  // Test mode UPI ID that always works
  const TEST_UPI_ID = 'success@razorpay';

  useEffect(() => {
    const loadScript = () => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onerror = () => {
        setError('Failed to load Razorpay SDK. Please try again.');
      };
      document.body.appendChild(script);
    };

    if (!window.Razorpay) {
      loadScript();
    }
  }, []);

  const handlePayment = async () => {
    setLoading(true);
    setError(null);

    try {
      // Make API call with query parameter (2) and body value (id: 3)
      const response = await axios.post(
        'http://localhost:5000/api/admin/create_order/2',  // user_id in URL
        {
          params: { id: 3 }  // fees_id as query parameter
        }
      );

      // Check if the response has the expected structure
      if (!response.data.success || !response.data.data?.razorpayOrder) {
        throw new Error('Failed to create order: Invalid response structure');
      }

      const { razorpayOrder, paymentDetails } = response.data.data;

      const options = {
        key: isTestMode ? 'rzp_test_nCs3rAC3yOCE7e' : 'rzp_live_YOUR_LIVE_KEY',
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: 'Your Company',
        description: 'Payment',
        order_id: razorpayOrder.id,
        image: '/logo.png',
        handler: async (response) => {
          try {
            const verificationResponse = await axios.post('http://localhost:5000/verify-payment', response);
            if (verificationResponse.data.success) {
              alert('Payment successful!');
            } else {
              throw new Error(verificationResponse.data.message || 'Verification failed');
            }
          } catch (verificationError) {
            alert(`Payment failed: ${verificationError.message}`);
          }
        },
        prefill: {
          name: 'Test User',
          email: 'test@example.com',
          contact: '9876543210'
        },
        notes: {
          mode: isTestMode ? 'test' : 'live',
          fees_id: paymentDetails.id // Include the ID from the response
        },
        theme: {
          color: '#3399cc'
        },
        modal: {
          ondismiss: () => alert('Payment cancelled')
        },
        method: {
          upi: true,
          qr_code: true
        },
        _: {
          flow: 'qr'
        }
      };

      // For test mode UPI, use Razorpay's test UPI ID
      if (isTestMode) {
        options.prefill.upi = TEST_UPI_ID;
        options.method.upi = true;
      }

      const rzp = new window.Razorpay(options);

      rzp.on('payment.failed', (response) => {
        let errorMsg = 'Payment failed';
        if (response.error.metadata?.payment_method === 'upi') {
          errorMsg = isTestMode
            ? `Use UPI ID: ${TEST_UPI_ID} in test mode`
            : 'UPI payment failed. Please try again.';
        }
        alert(errorMsg);
      });

      rzp.open();
    } catch (error) {
      setError(error.response?.data?.message || error.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div >
      {/* <h2>Make Payment {isTestMode ? '(Test Mode)' : '(Live Mode)'}</h2>

      {error && <div style={styles.error}>{error}</div>}

      <div style={styles.modeToggle}>
        <label>
          <input
            type="checkbox"
            checked={isTestMode}
            onChange={() => setIsTestMode(!isTestMode)}
          />
          Test Mode
        </label>
      </div>

      {isTestMode && (
        <div style={styles.testNote}>
          <p><strong>Test Mode Instructions:</strong></p>
          <ul>
            <li>Use UPI ID: <code>{TEST_UPI_ID}</code></li>
            <li>No real money will be deducted</li>
          </ul>
        </div>
      )} */}

      <button
        onClick={handlePayment}
        disabled={loading}
        
      >
        {loading ? 'Processing...' : 'Pay Now'}
      </button>
    </div>
  );
};

// const styles = {
//   container: {
//     maxWidth: '500px',
//     margin: '0 auto',
//     padding: '20px',
//     fontFamily: 'Arial, sans-serif'
//   },
//   error: {
//     color: 'red',
//     padding: '10px',
//     marginBottom: '15px',
//     backgroundColor: '#ffeeee',
//     borderRadius: '4px'
//   },
//   button: {
//     width: '100%',
//     padding: '12px',
//     backgroundColor: '#3399cc',
//     color: 'white',
//     border: 'none',
//     borderRadius: '4px',
//     fontSize: '16px',
//     cursor: 'pointer',
//     marginTop: '10px'
//   },
//   modeToggle: {
//     margin: '15px 0',
//     padding: '10px',
//     backgroundColor: '#f5f5f5',
//     borderRadius: '4px'
//   },
//   testNote: {
//     backgroundColor: '#fff8e1',
//     padding: '15px',
//     borderRadius: '4px',
//     marginBottom: '15px',
//     fontSize: '14px'
//   }
// };

export default Payment;