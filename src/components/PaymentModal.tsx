import { useState } from 'react';

const methods = ['카드', '무통장입금', '카카오 페이'];

// [조건-컴포넌트] 결제 수단 선택 팝업 컴포넌트입니다.
const PaymentModal = ({
  totalPrice,
  onClose,
  onConfirm
}: {
  totalPrice: number;
  onClose: () => void;
  onConfirm: (method: string) => void;
}) => {
  // [조건-Hook] useState: 결제 수단 선택 상태를 관리합니다.
  const [selectedMethod, setSelectedMethod] = useState('');

  return (
    <div className="modal-backdrop">
      <div className="payment-modal">
        <h2>결제 수단 선택</h2>
        <p className="payment-price">총 결제 금액: {totalPrice.toLocaleString()}원</p>
        <div className="payment-methods">
          {methods.map((method) => (
            <button
              key={method}
              type="button"
              className={selectedMethod === method ? 'method active' : 'method'}
              onClick={() => setSelectedMethod(method)}
            >
              {method}
            </button>
          ))}
        </div>
        <div className="modal-actions">
          <button type="button" className="secondary-button" onClick={onClose}>취소</button>
          <button
            type="button"
            className="primary-button"
            disabled={!selectedMethod}
            onClick={() => onConfirm(selectedMethod)}
          >
            결제하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
