import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ePayWalletVerifyAction } from '../redux/actions/ePayWalletAction';
import {
  ipsVerificationPayment,
  pgVerificationPayment,
} from '../redux/actions/paymentAction';
import { startLoading, stopLoading } from '../redux/actions/loadingAction';

const usePaymentVerification = ({
  bookingType,
  redirectUrl,
  encodedData,
  pidxKhalti,
  tidx,
  txnId,
  txnAmt,
}) => {
  const executed = useRef(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const urlParams = new URLSearchParams(location.search);
  const merchantTxnId = urlParams.get('MerchantTxnId');

  const handlePaymentSuccess = (result) => {
    navigate('/pdf-viewer', { state: { result } });
    toast.success('Payment Completed! Redirecting to the PDF ...');
  };

  const verifyPayment = (params) => {
    dispatch(ePayWalletVerifyAction(params)).then((response) => {
      if (response && response.success && response.result) {
        handlePaymentSuccess(response.result);
        console.log('Api response', response.result);
      } else {
        toast.warning(response?.message || 'Payment failed. Please try again.');
      }
    });
  };

  const verifyOnePGPayment = (params) => {
    dispatch(pgVerificationPayment(params))
      .then((response) => {
        if (response && response.success && response.result) {
          dispatch(startLoading());
          handlePaymentSuccess(response.result);
          console.log('OnePG Api response', response.result);
        } else {
          toast.warning('An error occurred during OnePG payment verification.');
        }
      })
      .finally(() => {
        dispatch(stopLoading());
      });
  };

  const verifyConnectIpsPayment = (params) => {
    dispatch(startLoading());
    console.log('inside verifyConnectIpsPayment');
    dispatch(ipsVerificationPayment(params))
      .then((response) => {
        if (response && response.success && response.result) {
          handlePaymentSuccess(response.result);
          console.log('ConnectIps Api response', response.result);
        } else {
          toast.warning(
            'An error occurred during ConnectIps payment verification.'
          );
        }
      })
      .finally(() => {
        dispatch(stopLoading());
      });
  };

  useEffect(() => {
    if (executed.current) return;
    executed.current = true;

    const transUuid = localStorage.getItem('transUuid');
    const bookingId = sessionStorage.getItem('bookingId');
    console.log(transUuid, bookingId, txnId);

    if (!transUuid || !bookingId) {
      return;
    }

    // For eSewa
    if (encodedData) {
      const decodedData = atob(encodedData);
      const parsedData = JSON.parse(decodedData);

      const eSewaParams = {
        product_code: parsedData.product_code,
        status: parsedData.status,
        paymentGateway: 'esewa',
        bookingType,
        transUuid,
        total_amount: parsedData.total_amount,
        transaction_uuid: parsedData.transaction_uuid,
        bookingId,
      };

      verifyPayment(eSewaParams);
    }

    // For Khalti
    if (pidxKhalti && tidx) {
      const khaltiParams = {
        pidx: pidxKhalti,
        total_amount: urlParams.get('total_amount'),
        tidx,
        status: urlParams.get('status'),
        paymentGateway: 'khalti',
        bookingType,
        transUuid,
        product_code: urlParams.get('purchase_order_id'),
        bookingId,
      };
      verifyPayment(khaltiParams);
    }

    // For OnePG
    if (merchantTxnId) {
      if (merchantTxnId === 'N/A') {
        toast.error('Payment was unsuccessful. Please try again.');
        return;
      }

      const onePGParams = {
        merchantTxnId: merchantTxnId,
        paymentGateway: 'onepg',
        bookingType,
        transUuid,
        bookingId,
      };
      verifyOnePGPayment(onePGParams);
    }

    // For ConnectIps
    if (txnId) {
      if (txnId === '') {
        toast.error('Payment was unsuccessful. Please try again.');
        return;
      }
      const connectIpsParams = {
        txnId,
        txnAmt,
        paymentGateway: 'connectips',
        bookingType,
        transUuid,
        bookingId,
      };
      verifyConnectIpsPayment(connectIpsParams);
    }
  }, [
    encodedData,
    pidxKhalti,
    tidx,
    merchantTxnId,
    txnId,
    bookingType,
    redirectUrl,
    dispatch,
    navigate,
  ]);
};

export default usePaymentVerification;
