import { useState, useEffect, useCallback } from 'react'
import Display from './Display'
import Button from './Button'
import '../styles/Calculator.css'

const buttons = [
  'C', '±', '%', '÷',
  '7', '8', '9', '×',
  '4', '5', '6', '-',
  '1', '2', '3', '+',
  '0', '.', '=',
]

function Calculator() {
  const [currentValue, setCurrentValue] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operator, setOperator] = useState(null)
  const [resetNext, setResetNext] = useState(false)

  function calculate(a, b, op) {
    const numA = parseFloat(a)
    const numB = parseFloat(b)
    switch (op) {
      case '+': return numA + numB
      case '-': return numA - numB
      case '×': return numA * numB
      case '÷': return numB === 0 ? 'Error' : numA / numB
      default: return numB
    }
  }

  function handleClick(label) {
    if (label >= '0' && label <= '9') {
      if (resetNext) {
        setCurrentValue(label)
        setResetNext(false)
      } else {
        setCurrentValue(currentValue === '0' ? label : currentValue + label)
      }
      return
    }

    if (label === '.') {
      if (resetNext) {
        setCurrentValue('0.')
        setResetNext(false)
      } else if (!currentValue.includes('.')) {
        setCurrentValue(currentValue + '.')
      }
      return
    }

    if (label === 'C') {
      setCurrentValue('0')
      setPreviousValue(null)
      setOperator(null)
      setResetNext(false)
      return
    }

    if (label === '±') {
      if (currentValue !== '0') {
        setCurrentValue(
          currentValue.startsWith('-') ? currentValue.slice(1) : '-' + currentValue
        )
      }
      return
    }

    if (label === '%') {
      setCurrentValue(String(parseFloat(currentValue) / 100))
      return
    }

    if (['+', '-', '×', '÷'].includes(label)) {
      if (previousValue && operator && !resetNext) {
        const result = calculate(previousValue, currentValue, operator)
        const resultStr = String(result)
        setPreviousValue(resultStr)
        setCurrentValue(resultStr)
      } else {
        setPreviousValue(currentValue)
      }
      setOperator(label)
      setResetNext(true)
      return
    }

    if (label === '=') {
      if (previousValue && operator) {
        const result = calculate(previousValue, currentValue, operator)
        const resultStr = String(result)
        setCurrentValue(resultStr)
        setPreviousValue(null)
        setOperator(null)
        setResetNext(true)
      }
      return
    }
  }

  const handleKeyDown = useCallback((e) => {
    const key = e.key
    if (key >= '0' && key <= '9') return handleClick(key)
    if (key === '.') return handleClick('.')
    if (key === '+') return handleClick('+')
    if (key === '-') return handleClick('-')
    if (key === '*') return handleClick('×')
    if (key === '/') { e.preventDefault(); return handleClick('÷') }
    if (key === 'Enter' || key === '=') return handleClick('=')
    if (key === 'Escape') return handleClick('C')
    if (key === '%') return handleClick('%')
    if (key === 'Backspace') return handleClick('C')
  }, [currentValue, previousValue, operator, resetNext])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  function getButtonClass(label) {
    if (['+', '-', '×', '÷', '='].includes(label)) return 'btn-operator'
    if (['C', '±', '%'].includes(label)) return 'btn-function'
    if (label === '0') return 'btn-zero'
    return ''
  }

  return (
    <div className="calculator">
      <Display value={currentValue} />
      <div className="calc-buttons">
        {buttons.map((label) => (
          <Button
            key={label}
            label={label}
            onClick={handleClick}
            className={getButtonClass(label)}
          />
        ))}
      </div>
    </div>
  )
}

export default Calculator
